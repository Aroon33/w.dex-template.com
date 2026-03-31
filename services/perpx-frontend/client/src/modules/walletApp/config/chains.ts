import type { WalletType, WalletProvider } from "@wallet/types/wallet";

/* =========================================================
 * Chain UI Definition
 * ========================================================= */

export type ChainUI = {
  walletType: WalletType;
  label: string;
  icon: string;
  providers: {
    id: WalletProvider;
    label: string;
    icon: string;
  }[];
};

/* =========================================================
 * Chains (requested simple mapping)
 * - EVM   -> MetaMask only
 * - TRON  -> TronLink only
 * - SOLANA-> Phantom only
 * ========================================================= */

export const CHAINS: ChainUI[] = [
  {
    walletType: "EVM",
    label: "Ethereum",
    icon: "/icons/eth.svg",
    providers: [
      {
        id: "metamask",
        label: "MetaMask",
        icon: "/icons/metamask.svg",
      },
    ],
  },
  {
    walletType: "TRON",
    label: "Tron",
    icon: "/icons/tron.svg",
    providers: [
      {
        id: "tronlink",
        label: "TronLink",
        icon: "/icons/tronlink.svg",
      },
    ],
  },
  {
    walletType: "SOLANA",
    label: "Solana",
    icon: "/icons/solana.svg",
    providers: [
      {
        id: "phantom",
        label: "Phantom",
        icon: "/icons/phantom.svg",
      },
    ],
  },
];
