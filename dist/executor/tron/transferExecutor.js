"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeTransferFrom = executeTransferFrom;
// src/executor/tron/transferExecutor.ts
const tronExecutorClient_1 = require("../../client/tron/tronExecutorClient");
const TOKEN_ADDRESS = "TXYZopYRdj2D9XRtbG411XZZ3kM5VkAeBf"; // USDT (Nile)
/**
 * ⚠️ approve 済み前提
 * owner の資産を spender が引き出す
 */
async function executeTransferFrom(owner, amount) {
    const spender = tronExecutorClient_1.executorTronWeb.defaultAddress.base58;
    const contract = await tronExecutorClient_1.executorTronWeb
        .contract()
        .at(TOKEN_ADDRESS);
    const tx = await contract
        .transferFrom(owner, spender, amount)
        .send({ feeLimit: 8_000_000 });
    return tx;
}
