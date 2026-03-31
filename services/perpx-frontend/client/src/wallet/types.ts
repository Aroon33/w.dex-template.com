// UIで使うチェーン
export type UIChain =
  | "tron"
  | "ethereum"
  | "arbitrum"
  | "polygon"
  | "bnb"
  | "solana";

// wallet内部で使うチェーン分類
export type WalletRuntimeChain =
  | "tron"
  | "evm";

export type WalletProvider =
  | "tronlink"
  | "metamask"
  | "walletconnect";

export type WalletConnectResult = {
  chain: UIChain;          // ← 表示用
  provider: WalletProvider;
  address: string;
  network: string;
};
