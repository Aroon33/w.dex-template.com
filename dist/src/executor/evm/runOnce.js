"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/executor/evm/runOnce.ts
const approved_1 = require("../../services/evm/storage/approved");
const transferExecutor_1 = require("./transferExecutor");
async function main() {
    const chain = (process.argv[2] ?? "eth");
    console.log("runOnce chain =", chain);
    const entries = (0, approved_1.parseApproved)(chain);
    if (entries.length === 0) {
        throw new Error(`${chain}/approved.txt is empty`);
    }
    const e = entries[0];
    console.log("=== EVM TRANSFORM TEST (ONCE) ===");
    console.log(e);
    console.log("================================");
    const amount = 1n;
    console.log("Executing transferFrom...");
    const receipt = await (0, transferExecutor_1.executeTransferFrom)(e.token, e.owner, amount);
    console.log("TX CONFIRMED:");
    console.log(receipt.transactionHash);
}
main().catch(err => {
    console.error("FAILED:", err.message);
    process.exit(1);
});
