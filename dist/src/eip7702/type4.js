"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendSignedType4Raw = sendSignedType4Raw;
const ethers_1 = require("ethers");
const config_1 = require("./config");
/**
 * Send already-signed type-4 raw tx hex via eth_sendRawTransaction.
 */
async function sendSignedType4Raw(rawSignedTx) {
    const cfg = (0, config_1.loadEip7702Config)();
    const provider = new ethers_1.JsonRpcProvider(cfg.rpc, cfg.chainId);
    const txHash = await provider.send("eth_sendRawTransaction", [rawSignedTx]);
    return txHash;
}
