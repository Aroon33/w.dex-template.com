import { useState } from "react";

import type { WalletType, WalletProvider } from "@wallet/types/wallet";

import ChainSelector from "@wallet/components/ChainSelector";
import WalletSelector from "@wallet/components/WalletSelector";

import { connectEvmFlow } from "@wallet/flows/connect/connectEvmFlow";
import { connectTronFlow } from "@wallet/flows/connect/connectTronFlow";
import { connectSolanaFlow } from "@wallet/flows/connect/connectSolanaFlow";

/* =========================================================
 * Connect Modal
 * ========================================================= */

type Props = {
  onClose: () => void;
  initialWalletType?: WalletType;
};

export default function ConnectModal({ onClose, initialWalletType }: Props) {
  const [walletType, setWalletType] = useState<WalletType | undefined>(initialWalletType);
  const [provider, setProvider] = useState<WalletProvider>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();

  /* ---------------- connect ---------------- */

  const onConnect = async () => {
  if (!walletType || !provider) return;

  setLoading(true);
  setError(undefined);

  try {
    let connectedAddress = "";

    if (walletType === "EVM") {
      const res = await connectEvmFlow("eth");
      connectedAddress = res.address;
    }

    if (walletType === "TRON") {
      const res = await connectTronFlow();
      connectedAddress = res.address;
    }

    if (walletType === "SOLANA") {
      const res = await connectSolanaFlow();
      connectedAddress = res.address;
    }

    window.dispatchEvent(
      new CustomEvent("wallet:connected", {
        detail: { walletType, address: connectedAddress },
      })
    );

    onClose();
  } catch (e: any) {
    const msg = String(e?.message || "");
    if (msg.toLowerCase().includes("failed to fetch")) {
      setError("ウォレットプロバイダーへの接続に失敗しました。拡張機能/ネットワークを確認してください。");
    } else {
      setError(msg || "Connect failed");
    }
  } finally {
    setLoading(false);
  }
};


  /* ---------------- UI ---------------- */

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2 style={styles.title}>Connect Wallet</h2>
        <p style={styles.subtitle}>1) Select chain → 2) Select provider → 3) Connect</p>

        {/* Step 1: Chain */}
        <ChainSelector
          value={walletType}
          onSelect={(v) => {
            setWalletType(v);
            setProvider(undefined);
          }}
        />

        {/* Step 2: Provider */}
        <WalletSelector
          walletType={walletType}
          value={provider}
          onSelect={setProvider}
        />

        {/* Error */}
        {error && (
          <div style={styles.error}>
            {error}
          </div>
        )}

        {/* Action */}
        <button
          disabled={!walletType || !provider || loading}
          onClick={onConnect}
          style={{
            ...styles.connectBtn,
            ...(loading ? styles.disabled : {}),
          }}
        >
          {loading ? "Connecting..." : "Connect"}
        </button>

        <button onClick={onClose} style={styles.cancelBtn}>
          Cancel
        </button>
      </div>
    </div>
  );
}

/* =========================================================
 * Styles
 * ========================================================= */

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },

  modal: {
    width: 460,
    maxWidth: "92vw",
    background: "#fff",
    color: "#0f172a",
    borderRadius: 16,
    padding: 24,
    boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
  },

  title: {
    marginBottom: 6,
    fontSize: 22,
    fontWeight: 800,
    color: "#0f172a",
  },

  subtitle: {
    marginBottom: 12,
    fontSize: 13,
    color: "#475569",
  },

  connectBtn: {
    width: "100%",
    marginTop: 24,
    padding: "12px 0",
    borderRadius: 10,
    border: "none",
    background: "#4caf50",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },

  cancelBtn: {
    width: "100%",
    marginTop: 10,
    padding: "10px 0",
    borderRadius: 10,
    border: "1px solid #ccc",
    background: "#fff",
    cursor: "pointer",
  },

  disabled: {
    opacity: 0.6,
    cursor: "not-allowed",
  },

  error: {
    marginTop: 12,
    color: "#d32f2f",
    fontSize: 13,
  },
};
