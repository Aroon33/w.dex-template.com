/**
 * =====================================================
 * Protocol Constants
 * -----------------------------------------------------
 * 仕様として固定の値のみを定義
 * =====================================================
 */

import { ethers } from "ethers";

/**
 * Trading Pairs
 */
export const PAIRS = {
  TUSD: ethers.encodeBytes32String("tUSD"),
} as const;

/**
 * Decimals
 */
export const DECIMALS = {
  PRICE: 8,      // Oracle price decimals
  TOKEN: 18,     // tUSD
};

/**
 * Display helpers
 */
export const ZERO = 0n;
