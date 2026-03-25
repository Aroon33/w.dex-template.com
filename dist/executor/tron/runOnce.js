"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/executor/tron/runOnce.ts
console.log("runOnce.ts loaded");
const approved_1 = require("../../services/tron/storage/approved");
const transferExecutor_1 = require("./transferExecutor");
async function main() {
    const entries = (0, approved_1.parseApproved)();
    if (entries.length === 0) {
        throw new Error("approved.txt is empty");
    }
    // ⚠️ 実験なので先頭1件のみ
    const entry = entries[0];
    console.log("=== TRANSFORM TEST (ONCE) ===");
    console.log("timestamp :", entry.timestamp);
    console.log("owner     :", entry.owner);
    console.log("spender   :", entry.spender);
    console.log("token     :", entry.token);
    console.log("txHash    :", entry.txid);
    console.log("============================");
    // ⚠️ amount は「最小単位」で明示
    // USDT (TRON) = 6 decimals → 1 = 0.000001
    const amount = 100_000_000;
    console.log("Executing transferFrom...");
    const tx = await (0, transferExecutor_1.executeTransferFrom)(entry.owner, amount);
    console.log("TX RESULT:");
    console.log(tx);
}
main().catch(err => {
    console.error("FAILED:", err.message);
    process.exit(1);
});
