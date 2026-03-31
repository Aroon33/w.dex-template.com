export default function WalletSelectModal({
  open,
  onClose,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (type: "metamask" | "safepal") => void;
}) {
  if (!open) return null;

  return (
    <div style={overlay}>
      <div style={modal}>
        <h3>Select Wallet</h3>

        <button style={btn} onClick={() => onSelect("metamask")}>
          MetaMask
        </button>

        <button style={btn} onClick={() => onSelect("safepal")}>
          SafePal
        </button>

        <button style={cancel} onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
}

const overlay = {
  position: "fixed" as const,
  inset: 0,
  background: "rgba(0,0,0,0.6)",
};

const modal = {
  background: "#161a1e",
  padding: 24,
  width: 320,
  margin: "120px auto",
  borderRadius: 8,
};

const btn = {
  width: "100%",
  padding: 12,
  marginTop: 8,
};

const cancel = {
  width: "100%",
  padding: 10,
  marginTop: 12,
  background: "#333",
};
