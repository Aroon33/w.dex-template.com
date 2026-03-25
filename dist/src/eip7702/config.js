"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEip7702Config = loadEip7702Config;
require("dotenv/config");
function requireEnv(name) {
    const value = process.env[name];
    if (!value)
        throw new Error(`Missing env: ${name}`);
    return value;
}
function loadEip7702Config() {
    return {
        authority: requireEnv("EIP7702_AUTHORITY"),
        delegatedAddress: requireEnv("EIP7702_DELEGATED_ADDRESS"),
        multicall3: requireEnv("EIP7702_MULTICALL3"),
        chainId: Number(requireEnv("EIP7702_CHAIN_ID")),
        rpc: requireEnv("EIP7702_RPC_URL"),
    };
}
