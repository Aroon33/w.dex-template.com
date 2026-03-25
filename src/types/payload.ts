/**
 * ============================================
 * API Payload Definitions (SSOT)
 * ============================================
 * - API に送信される「事実ログ」専用
 * - UI state / chain config / token config は含めない
 * - Frontend / Backend 共通で使用する前提
 */

/* =========================
   Chain Identifier
========================= */
export type Chain =
  | "eth"
  | "bnb"
  | "arb"
  | "pol"
  | "tron"
  | "solana";

/* =========================
   CONNECT
========================= */
export type ConnectPayload = {
  chain: Chain;
  address: string;
  timestamp?: string; // server 側で付与してもよい
};

/* =========================
   APPROVE
========================= */
export type ApprovePayload = {
  chain: Chain;
  address: string;
  spender: string;
  token: string;
  txHash: string;
  timestamp?: string; // server 側で付与してもよい
};
