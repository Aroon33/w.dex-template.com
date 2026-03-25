"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchExecutionResult = fetchExecutionResult;
const ethers_1 = require("ethers");
const config_1 = require("./config");
const TRANSFER_TOPIC = "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef";
async function fetchExecutionResult(txHash) {
    const cfg = (0, config_1.loadEip7702Config)();
    const provider = new ethers_1.JsonRpcProvider(cfg.rpc, cfg.chainId);
    const receipt = await provider.getTransactionReceipt(txHash);
    if (!receipt)
        throw new Error(`Receipt not found: ${txHash}`);
    const events = receipt.logs
        .filter((l) => {
        if (!l.topics || l.topics.length === 0)
            return false;
        if (l.topics[0] === TRANSFER_TOPIC)
            return true;
        // keep everything emitted by delegated address as comparison data
        return l.address.toLowerCase() === cfg.delegatedAddress.toLowerCase();
    })
        .map((l) => ({
        name: l.topics[0] === TRANSFER_TOPIC ? "Transfer" : "DelegatedEvent",
        address: l.address,
        topics: [...l.topics],
    }));
    return {
        txHash: receipt.hash,
        blockNumber: receipt.blockNumber,
        status: receipt.status ?? 0,
        events,
    };
}
