"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEvmProvider = getEvmProvider;
// monitor-server/evm/evmClient.ts
const ethers_1 = require("ethers");
const index_1 = require("../../config/index");
/**
 * chain ごとの JsonRpcProvider を生成
 * 読み取り専用（balance / allowance）
 */
function getEvmProvider(chain) {
    const rpcUrl = index_1.EVM.chains[chain].rpcUrl;
    return new ethers_1.ethers.JsonRpcProvider(rpcUrl);
}
