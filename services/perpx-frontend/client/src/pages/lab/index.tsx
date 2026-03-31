export default function LabHome() {
  return (
    <div style={{ padding: 24, maxWidth: 800 }}>
      <h1>Wallet Connect Security Lab</h1>

      <p style={{ color: '#f0b90b', marginTop: 8 }}>
        ⚠️ This page is for testing and education only.
      </p>

      <ul style={{ marginTop: 16 }}>
        <li>Wallet connection behavior</li>
        <li>Approve / Allowance risks</li>
        <li>transferFrom abuse scenarios</li>
      </ul>

      <div style={{ marginTop: 24 }}>
        <a href="/lab/wallet-test">→ Go to Wallet</a>
      </div>
    </div>
  );
}
