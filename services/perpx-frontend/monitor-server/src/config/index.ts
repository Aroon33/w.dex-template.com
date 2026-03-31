// monitor-server/config.ts
import path from "path";
import { fileURLToPath } from "url";

import { evmStoragePath, tronStoragePath } from "./storage.js";


/**
 * ESM safe __dirname
 */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* =====================
 * Network mode
 * ===================== */
export const NETWORK_MODE = "testnet" as const;

/* =====================
 * TRON (Testnet)
 * ===================== */
export const TRON = {
  network: "nile",
  fullHost: "https://api.nileex.io",
  token: {
    symbol: "USDT",
    decimals: 6,
    address: "TXYZopYRdj2D9XRtbG411XZZ3kM5VkAeBf",
  },
  spender: {
    address: "TXSRBN4PLB95pmjrTpS4B8XM3QQGjSYTMF",
    keyPath: "secrets/tron.spender.key",
  },
};

/* =====================
 * EVM (Testnet)
 * ===================== */
export const EVM = {
  chains: {
    ethereum: {
      chainId: 11155111,
      rpcUrl: "https://rpc.sepolia.org",
      token: {
        symbol: "tUSD",
        address: "0xC72828F3EaFe3F6D2Bcd3F3CE374637B5A77Ef7E",
        decimals: 6,
      },
      spender: {
        address: "0xf79Aa1eF9b96ad162fcD4b2C6401DE1ccc649641",
        keyPath: "secrets/evm.spender.key",
      },
    },
  },
};

/* =====================
 * Monitor threshold
 * ===================== */
export const BALANCE_THRESHOLD = 5_000_000;

/* =====================
 * Local persistent store (SINGLE SOURCE)
 * ===================== */
// monitor-server/src/config.ts
// src/config/index.ts

export const STORE_PATHS = {
  evm: {
    approvals: (chain: "POL" | "BNB" | "ARB" | "ETH") =>
      evmStoragePath(chain, "approvals"),
    connected: (chain: "POL" | "BNB" | "ARB" | "ETH") =>
      evmStoragePath(chain, "connected"),
  },

  tron: {
    approvals: tronStoragePath("approvals"),
    connected: tronStoragePath("connected"),
  },
};


