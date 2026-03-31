import { useState } from "react";
import { useWallet } from "@wallet/contexts/WalletContext";
import WalletPopover from "./WalletPopover";

export default function WalletButton() {
  const { wallet } = useWallet();
  const [open, setOpen] = useState(false);

  const label = wallet.connected && wallet.address
    ? `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}`
    : "Connect Wallet";

  return (
    <div style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(!open)}
        style={styles.button}
      >
        {label} ▼
      </button>

      {open && <WalletPopover />}


    </div>
  );
}

const styles = {
  button: {
    padding: "8px 14px",
    borderRadius: 8,
    background: "#fff",
    border: "1px solid #e5e7eb",
    cursor: "pointer",
    fontWeight: 600,
  },
};
