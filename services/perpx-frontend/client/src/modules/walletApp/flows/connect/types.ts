export type ChainType = "EVM" | "TRON";

export type WalletProvider =
  | "MetaMask"
  | "WalletConnect"
  | "TronLink";

export type ConnectState = {
  chain?: ChainType;
  provider?: WalletProvider;
};
