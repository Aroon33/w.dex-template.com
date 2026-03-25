/* =========================================================
 * Wallet / Chain / Provider Definitions
 * ========================================================= */

/* ---------- Wallet Type ---------- */
export type WalletType = "EVM" | "TRON" | "SOLANA";

/* ---------- Sub Chains ---------- */
export type EvmSubChain = "eth" | "bnb" | "arb" | "pol";
export type TronSubChain = "tron";
export type SolanaSubChain = "solana";

/* ---------- Unified Chain ---------- */
export type Chain =
  | EvmSubChain
  | TronSubChain
  | SolanaSubChain;

/* ---------- Wallet Provider ---------- */
export type WalletProvider =
  | "metamask"
  | "walletconnect"
  | "safepal"
  | "tronlink"
  | "phantom";

/* ---------- Provider by Wallet ---------- */
export const WALLET_PROVIDERS: Record<WalletType, WalletProvider[]> = {
  EVM: ["metamask", "walletconnect", "safepal"],
  TRON: ["tronlink", "walletconnect", "safepal"],
  SOLANA: ["phantom", "walletconnect"],
};

/* ---------- Address Format ---------- */
export type AddressFormat = {
  prefix: string;
  regex: RegExp;
};

export const ADDRESS_FORMATS: Record<WalletType, AddressFormat> = {
  EVM: {
    prefix: "0x",
    regex: /^0x[a-fA-F0-9]{40}$/,
  },
  TRON: {
    prefix: "T",
    regex: /^T[a-zA-Z0-9]{33}$/,
  },
  SOLANA: {
    prefix: "",
    regex: /^[1-9A-HJ-NP-Za-km-z]{32,44}$/,
  },
};

/* ---------- Connection / Approval State ---------- */
export type ConnectionState =
  | "disconnected"
  | "connected"
  | "approved";

export type ApproveState =
  | "none"
  | "limited"
  | "unlimited";

/* ---------- Monitor Item (UI & API 共通) ---------- */
export type MonitorItem = {
  walletType: WalletType;
  chain: Chain;
  provider?: WalletProvider;
  address: string;
  connectionState: ConnectionState;
  approveState: ApproveState;
};
