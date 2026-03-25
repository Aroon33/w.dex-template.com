"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.postExecuteSignature = exports.getSignatures = exports.postSignature = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const ethers_1 = require("ethers");
const signatures_service_1 = require("../../services/signatures/signatures.service");
const keyPaths_1 = require("../../secrets/keyPaths");
const postSignature = (req, res) => {
    const { chain, from, signature, payload } = req.body;
    if (!chain || !from || !signature || !payload) {
        return res.status(400).json({ error: "invalid payload" });
    }
    (0, signatures_service_1.saveSignature)({ chain, from, signature, payload });
    res.json({ ok: true });
};
exports.postSignature = postSignature;
const getSignatures = (req, res) => {
    const { chain } = req.query;
    const data = (0, signatures_service_1.listSignatures)(chain);
    res.json({ items: data });
};
exports.getSignatures = getSignatures;
const postExecuteSignature = async (req, res) => {
    try {
        const { signatureId, signature, payload } = req.body || {};
        if (!signature || !payload) {
            return res.status(400).json({ ok: false, error: "signature and payload are required" });
        }
        const message = payload?.message || {};
        const calls = payload?.calls;
        const verifyingContract = payload?.domain?.verifyingContract;
        const chainId = Number(payload?.domain?.chainId || 1);
        if (!verifyingContract || !Array.isArray(calls) || !message?.from) {
            return res.status(400).json({ ok: false, error: "invalid payload structure" });
        }
        const privateKey = fs_1.default
            .readFileSync(path_1.default.resolve(process.cwd(), keyPaths_1.KEY_PATHS.evm.ethereum.spender), "utf-8")
            .trim();
        const rpc = chainId === 1
            ? process.env.MAINNET_RPC_URL || "https://eth-mainnet.g.alchemy.com/v2/jFXkWVwPTYCaYldjYZNoe"
            : process.env.SEPOLIA_RPC_URL || "https://eth-sepolia.g.alchemy.com/v2/jFXkWVwPTYCaYldjYZNoe";
        const provider = new ethers_1.ethers.JsonRpcProvider(rpc);
        const signer = new ethers_1.ethers.Wallet(privateKey, provider);
        const abi = [
            "function execute((address from),(address to,uint256 value,bytes data)[],bytes)",
        ];
        const forwarder = new ethers_1.ethers.Contract(verifyingContract, abi, signer);
        const exec = {
            from: message.from,
        };
        const normalizedCalls = calls.map((c) => ({
            to: c.to,
            value: BigInt(c.value ?? 0),
            data: c.data,
        }));
        const tx = await forwarder.execute(exec, normalizedCalls, signature);
        const receipt = await tx.wait();
        return res.json({
            ok: true,
            mode: "signature-execute",
            signatureId: signatureId || null,
            txHash: receipt?.hash || tx.hash,
            blockNumber: receipt?.blockNumber,
        });
    }
    catch (e) {
        return res.status(500).json({ ok: false, error: e?.message || "execute failed" });
    }
};
exports.postExecuteSignature = postExecuteSignature;
