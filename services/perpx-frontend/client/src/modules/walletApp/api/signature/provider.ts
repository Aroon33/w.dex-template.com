import { ethers } from "ethers";

/**
 * =========================
 * EVM Read-Only Providers
 * =========================
 * - Wallet 不要
 * - Monitor / Balance / Allowance 用
 */

/* ---------- Ethereum Mainnet ---------- */
export const evmProviderEth = new ethers.JsonRpcProvider(
  "https://eth-mainnet.g.alchemy.com/v2/Vv7E6IvPc75SCj5FaqCIr"
);

/* ---------- Polygon Mainnet ---------- */
export const evmProviderPol = new ethers.JsonRpcProvider(
  "https://polygon-rpc.com"
);

/* ---------- Arbitrum One ---------- */
export const evmProviderArb = new ethers.JsonRpcProvider(
  "https://arb1.arbitrum.io/rpc"
);

/* ---------- BNB Chain Mainnet ---------- */
export const evmProviderBnb = new ethers.JsonRpcProvider(
  "https://bsc-dataseed.binance.org"
);

/**
 * =========================
 * Provider Resolver
 * =========================
 */
export function getEvmProvider(chain: string) {
  switch (chain) {
    case "eth":
      return evmProviderEth;
    case "pol":
      return evmProviderPol;
    case "arb":
      return evmProviderArb;
    case "bnb":
      return evmProviderBnb;
    default:
      throw new Error(`Unsupported EVM chain: ${chain}`);
  }
}
