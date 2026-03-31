import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from 'react';

// Extend Window interface to include ethereum
declare global {
  interface Window {
    ethereum?: any;
  }
}

interface WalletContextType {
  address: string | null;
  walletType: "EVM" | "TRON" | "SOLANA" | null;
  isConnected: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
}

type ConnectedDetail = {
  walletType: "EVM" | "TRON" | "SOLANA";
  address: string;
};

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [walletType, setWalletType] = useState<"EVM" | "TRON" | "SOLANA" | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  /* ============================================================
     Initial sync & MetaMask listeners
  ============================================================ */
  useEffect(() => {
    const savedAddress = localStorage.getItem("wallet:lastAddress");
    const savedType = localStorage.getItem("wallet:lastType") as "EVM" | "TRON" | "SOLANA" | null;
    if (savedAddress) {
      setAddress(savedAddress);
      setWalletType(savedType || "EVM");
      setIsConnected(true);
    }

    if (window.ethereum) {
      // 初回ロード時：すでに接続済みか確認
      window.ethereum
        .request({ method: 'eth_accounts' })
        .then((accounts: string[]) => {
          if (accounts && accounts.length > 0) {
            setAddress(accounts[0]);
            setWalletType("EVM");
            setIsConnected(true);
            localStorage.setItem("wallet:lastAddress", accounts[0]);
            localStorage.setItem("wallet:lastType", "EVM");
          }
        })
        .catch(() => {});

      // アカウント切り替え監視
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length > 0) {
          setAddress(accounts[0]);
          setWalletType("EVM");
          setIsConnected(true);
          localStorage.setItem("wallet:lastAddress", accounts[0]);
          localStorage.setItem("wallet:lastType", "EVM");
        } else {
          setAddress(null);
          setWalletType(null);
          setIsConnected(false);
          localStorage.removeItem("wallet:lastAddress");
          localStorage.removeItem("wallet:lastType");
        }
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);

      const handleCustomConnected = (ev: Event) => {
        const detail = (ev as CustomEvent<ConnectedDetail>).detail;
        if (!detail?.address) return;
        setAddress(detail.address);
        setWalletType(detail.walletType);
        setIsConnected(true);
        localStorage.setItem("wallet:lastAddress", detail.address);
        localStorage.setItem("wallet:lastType", detail.walletType);
      };

      window.addEventListener("wallet:connected", handleCustomConnected);

      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.removeEventListener("wallet:connected", handleCustomConnected);
      };
    }

    const handleCustomConnected = (ev: Event) => {
      const detail = (ev as CustomEvent<ConnectedDetail>).detail;
      if (!detail?.address) return;
      setAddress(detail.address);
      setWalletType(detail.walletType);
      setIsConnected(true);
      localStorage.setItem("wallet:lastAddress", detail.address);
      localStorage.setItem("wallet:lastType", detail.walletType);
    };

    window.addEventListener("wallet:connected", handleCustomConnected);
    return () => {
      window.removeEventListener("wallet:connected", handleCustomConnected);
    };
  }, []);

  const connect = useCallback(async () => {
    try {
      if (typeof window.ethereum !== 'undefined') {
        const accounts = await window.ethereum.request({
          method: 'eth_requestAccounts',
        });
        if (accounts && accounts.length > 0) {
          setAddress(accounts[0]);
          setWalletType("EVM");
          setIsConnected(true);
          localStorage.setItem("wallet:lastAddress", accounts[0]);
          localStorage.setItem("wallet:lastType", "EVM");
        }
      } else {
        alert('Please install MetaMask or another Web3 wallet');
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  }, []);

  const disconnect = useCallback(() => {
    setAddress(null);
    setWalletType(null);
    setIsConnected(false);
    localStorage.removeItem("wallet:lastAddress");
    localStorage.removeItem("wallet:lastType");
  }, []);

  return (
    <WalletContext.Provider
      value={{ address, walletType, isConnected, connect, disconnect }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}