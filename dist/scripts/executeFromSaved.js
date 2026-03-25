"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * executeFromSaved.ts
 *
 * 前提:
 * - SaferForwarder がデプロイ済み
 * - storage/signatures.json に
 *   callsHash を含む Execute 署名データが保存されている
 * - calls は payload.message.calls に存在する
 */
const { ethers } = require("hardhat");
const fs_1 = __importDefault(require("fs"));
const abiCoder = ethers.AbiCoder.defaultAbiCoder();
async function main() {
    // =====================================
    // ① 実行者（Bot / 第三者）
    // =====================================
    const [executor] = await ethers.getSigners();
    console.log("Executor:", executor.address);
    // =====================================
    // ② 保存済み署名を読み込み
    // =====================================
    const raw = fs_1.default.readFileSync("storage/signatures.json", "utf8");
    const saved = JSON.parse(raw)[0];
    if (!saved) {
        throw new Error("No saved signature found");
    }
    // =====================================
    // ③ Forwarder（SaferForwarder）
    // =====================================
    const FORWARDER = saved.payload.domain.verifyingContract;
    console.log("Forwarder:", FORWARDER);
    // ABI は execute のみで十分
    const abi = [
        "function execute((address from,uint256 nonce,uint256 deadline,bytes32 callsHash),address[],bytes[],bytes)"
    ];
    const forwarder = new ethers.Contract(FORWARDER, abi, executor);
    // =====================================
    // ④ Execute 構造体を復元
    // =====================================
    const message = saved.payload.message;
    if (!message.callsHash) {
        throw new Error("callsHash is missing in saved payload.message");
    }
    const exec = {
        from: message.from,
        nonce: BigInt(message.nonce),
        deadline: BigInt(message.deadline),
        callsHash: message.callsHash,
    };
    console.log("Execute struct:", exec);
    // =====================================
    // ⑤ calls を復元（署名外データ）
    // =====================================
    const calls = saved.payload.calls;
    if (!Array.isArray(calls)) {
        throw new Error("payload.calls is missing or not an array");
    }
    const targets = calls.map((c, i) => {
        if (!c.to)
            throw new Error(`calls[${i}].to missing`);
        return c.to;
    });
    const datas = calls.map((c, i) => {
        if (!c.data)
            throw new Error(`calls[${i}].data missing`);
        return c.data;
    });
    console.log("Targets:", targets);
    console.log("Datas:", datas);
    const recomputedHash = ethers.keccak256(abiCoder.encode(["address[]", "bytes[]"], [targets, datas]));
    console.log("Saved callsHash:     ", exec.callsHash);
    console.log("Recomputed callsHash:", recomputedHash);
    // =====================================
    // ⑥ execute 実行（ガス代は executor）
    // =====================================
    const tx = await forwarder.execute(exec, targets, datas, saved.signature);
    console.log("TX sent:", tx.hash);
    const receipt = await tx.wait();
    console.log("EXECUTED. Block:", receipt.blockNumber);
}
main().catch((err) => {
    console.error("EXECUTION FAILED");
    console.error(err);
    process.exit(1);
});
