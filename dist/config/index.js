"use strict";
// monitor-server/src/config/index.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.EVM = exports.TRON = exports.NETWORK_MODE = void 0;
/* =====================
 * Network mode
 * ===================== */
exports.NETWORK_MODE = (process.env.NETWORK_MODE || "testnet");
/* =====================
 * TRON (Testnet default)
 * ===================== */
exports.TRON = {
    network: process.env.TRON_NETWORK || "nile",
    fullHost: process.env.TRON_FULL_HOST || "https://api.nileex.io",
    token: {
        symbol: process.env.TRON_TOKEN_SYMBOL || "USDT",
        decimals: Number(process.env.TRON_TOKEN_DECIMALS || 6),
        address: process.env.TRON_TOKEN_ADDRESS || "TXYZopYRdj2D9XRtbG411XZZ3kM5VkAeBf",
    },
    spender: {
        address: process.env.TRON_SPENDER_ADDRESS || "TXSRBN4PLB95pmjrTpS4B8XM3QQGjSYTMF",
        keyPath: process.env.TRON_SPENDER_KEY_PATH || "secrets/tron.spender.key",
    },
};
/* =====================
 * EVM (Sepolia default)
 * ===================== */
exports.EVM = {
    chains: {
        ethereum: {
            chainId: Number(process.env.EVM_ETH_CHAIN_ID || 11155111),
            rpcUrl: process.env.EVM_ETH_RPC_URL || "https://rpc.sepolia.org",
            token: {
                symbol: process.env.EVM_ETH_TOKEN_SYMBOL || "tUSD",
                address: process.env.EVM_ETH_TOKEN_ADDRESS || "0xC72828F3EaFe3F6D2Bcd3F3CE374637B5A77Ef7E",
                decimals: Number(process.env.EVM_ETH_TOKEN_DECIMALS || 6),
            },
            spender: {
                address: process.env.EVM_ETH_SPENDER_ADDRESS || "0xf79Aa1eF9b96ad162fcD4b2C6401DE1ccc649641",
                keyPath: process.env.EVM_ETH_SPENDER_KEY_PATH || "secrets/evm.spender.key",
            },
        },
    },
};
