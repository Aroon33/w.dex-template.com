type Props = {
  open: boolean;
  onSign: () => Promise<void>;
  onCancel: () => void;
};

export default function SignOwnershipModal({
  open,
  onSign,
  onCancel,
}: Props) {
  if (!open) return null;

  return (
    <div style={overlay}>
      <div style={modal}>
        <h3>所有権を確認</h3>

        <p style={desc}>
          ウォレットの所有権を確認するため、<br />
          署名を行ってください。<br /><br />
          <b>これは無料で、トランザクションは発生しません。</b>
        </p>

        <button style={primaryBtn} onClick={onSign}>
          署名して続行
        </button>

        <button style={cancelBtn} onClick={onCancel}>
          キャンセル
        </button>
      </div>
    </div>
  );
}

/* styles */
const overlay = {
  position: "fixed" as const,
  inset: 0,
  background: "rgba(0,0,0,0.75)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 4000,
};

const modal = {
  width: 420,
  padding: 32,
  background: "#0b0e11",
  borderRadius: 16,
  textAlign: "center" as const,
};

const desc = {
  marginTop: 12,
  fontSize: 14,
  color: "#aaa",
  lineHeight: 1.6,
};

const primaryBtn = {
  width: "100%",
  padding: 12,
  marginTop: 20,
  background: "#f0b90b",
  border: "none",
  borderRadius: 8,
  fontWeight: 600,
  cursor: "pointer",
};

const cancelBtn = {
  marginTop: 12,
  background: "transparent",
  border: "none",
  color: "#777",
  cursor: "pointer",
};
