import React from "react";
import { useWallet } from "@wallet/contexts/WalletContext";
import ChainDropdown from "./ChainDropdown";

type Props = {
  onClose?: () => void;
};

export default function WalletPopover({ onClose }: Props) {
  const { wallet, reset } = useWallet();

  // ✅ ログはここ
  console.log("POPOVER WALLET:", wallet);

  return (
    <div style={styles.box}>
      {!wallet.connected && <ChainDropdown />}

      {wallet.connected && (
        <>
          <div style={styles.section}>
            <strong>Wallet</strong>
            <div>{wallet.address}</div>
          </div>

          <div style={styles.section}>
            <strong>Balance</strong>
            <div>0.00</div>
          </div>

          <div style={styles.actions}>
            <button>Deposit</button>
            <button>Withdraw</button>
          </div>

          <button style={styles.disconnect} onClick={reset}>
            Disconnect
          </button>
        </>
      )}
    </div>
  );
}

/* styles */
const styles: Record<string, React.CSSProperties> = {
  box: {
    position: "absolute",
    right: 0,
    top: "110%",
    width: 260,
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 14,
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    zIndex: 100,
  },
  section: {
    marginBottom: 12,
    fontSize: 13,
  },
  actions: {
    display: "flex",
    gap: 8,
    marginBottom: 12,
  },
  disconnect: {
    width: "100%",
    background: "#fee2e2",
    border: "none",
    padding: 8,
    borderRadius: 8,
    cursor: "pointer",
  },
};
