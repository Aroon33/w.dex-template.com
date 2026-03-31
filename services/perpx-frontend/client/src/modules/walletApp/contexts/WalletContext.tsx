import { createContext, useContext, useState } from "react";
import type {
  WalletType,
  WalletProvider,
  Chain,
} from "@wallet/types/wallet";

type WalletState = {
  connected: boolean;
  walletType?: WalletType;
  chain?: Chain;
  provider?: WalletProvider;
  address?: string;
};

type WalletContextValue = {
  wallet: WalletState;
  setWallet: (w: WalletState) => void;
  reset: () => void;
};

const WalletContext = createContext<WalletContextValue | null>(null);

export function WalletProviderRoot({ children }: { children: React.ReactNode }) {
  const [wallet, setWallet] = useState<WalletState>({
    connected: false,
  });

  return (
    <WalletContext.Provider
      value={{
        wallet,
        setWallet,
        reset: () => setWallet({ connected: false }),
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error("WalletContext missing");
  return ctx;
}
