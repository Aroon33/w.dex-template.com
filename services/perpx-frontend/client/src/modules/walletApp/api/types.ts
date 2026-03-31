export type Chain =
  | "ethereum"
  | "tron"
  | "arbitrum"
  | "polygon"
  | "bnb"
  | "solana";

export type MonitorItem = {
  owner: string;
  spender: string;
  chain: Chain;
  balance: number;
  allowance: number;
};
