import { ChainType, WalletProvider } from "./types";

export const CHAIN_PROVIDERS: Record<ChainType, WalletProvider[]> = {
  EVM: ["MetaMask", "WalletConnect"],
  TRON: ["TronLink"],
};
