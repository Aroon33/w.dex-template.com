export type WalletTokenConfig = {
  symbol: string;
  decimals: number;
  address?: string;
  mint?: string;
};

export const WALLET_TOKENS = {
  EVM: {
    symbol: "USDT",
    decimals: 6,
    address: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
  },
  TRON: {
    symbol: "USDT",
    decimals: 6,
    address: "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t",
  },
  SOLANA: {
    symbol: "USDC",
    decimals: 6,
    mint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
  },
} as const;
