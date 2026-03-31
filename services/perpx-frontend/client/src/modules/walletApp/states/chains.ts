export type MainChain = "EVM" | "SOL" | "TRON";

export type SubChain =
  | "ETH"
  | "BNB"
  | "ARB"
  | "POL"
  | "SOL"
  | "TRON";

export type SelectedChain = {
  chain: MainChain;
  subChain: SubChain;
};
