export default function ConnectingModal({ open }: { open: boolean }) {
  if (!open) return null;

  return (
    <div style={overlay}>
      <div style={modal}>
        <h3>ウォレットに接続中…</h3>

        <p style={{ marginTop: 12, fontSize: 14, opacity: 0.8 }}>
          2つのウォレットポップアップが表示されます。<br />
          何も表示されない場合は、<br />
          ウォレットアプリまたはブラウザ拡張をご確認ください。
        </p>
      </div>
    </div>
  );
}

const overlay = {
  position: "fixed" as const,
  inset: 0,
  background: "rgba(0,0,0,0.7)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 2000,
};

const modal = {
  width: 400,
  background: "#111",
  padding: 28,
  borderRadius: 12,
  textAlign: "center" as const,
};
