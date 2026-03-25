import fs from "fs";

/**
 * 1行ログを配列で読む
 */
export const readLines = (file: string): string[] => {
  if (!fs.existsSync(file)) return [];
  return fs
    .readFileSync(file, "utf-8")
    .split("\n")
    .map(l => l.trim())
    .filter(Boolean);
};

/**
 * "timestamp ADDRESS" 形式から ADDRESS を抽出
 * 例: "2026-01-30T08:04:40.906Z TXYZ123..."
 */
export const extractAddress = (line: string): string => {
  const parts = line.split(" ");
  return parts.length > 1 ? parts[1] : line;
};
export type MonitorChain =
  | "eth"
  | "bnb"
  | "arb"
  | "pol";

export type MonitorItem = {
  chain: MonitorChain;

  // approved のときのみ存在
  index?: number;
  timestamp?: string;
  token?: string;

  address: string;   // owner
  spender: string;
  approved: boolean;
};

export type TronMonitorItem = {
  chain: "tron";
  timestamp: string;
  address: string;
  spender: string;
  token: string;
  approved: boolean;
};

export type SolanaMonitorItem = {
  chain: "solana";
  timestamp: string;
  address: string;
  spender: string;
  token: string;
  approved: boolean;
};