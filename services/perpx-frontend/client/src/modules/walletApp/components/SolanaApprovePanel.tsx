import { useState } from "react";
import { connectSolanaFlow } from "@wallet/flows/connect/connectSolanaFlow";
import { approveSolanaFlow } from "@wallet/flows/approve/approveSolanaFlow";

/**
 * 今回は TRON と同じ形式を優先するため
 * 定数は仮で直書き or 後で差し替え前提
 */
const SOLANA_TEST_SPENDER = {
  address: "So11111111111111111111111111111111111111112",
};

const SOLANA_TEST_TOKEN = {
  address: "So11111111111111111111111111111111111111112",
};

export default function SolanaApprovePanel() {
  const [address, setAddress] = useState<string>("");
  const [txHash, setTxHash] = useState<string>("");
  const [log, setLog] = useState("");

  /* ---------------- CONNECT ---------------- */

  const onConnect = async () => {
    try {
      const res = await connectSolanaFlow();
      setAddress(res.address);
      setTxHash("");
      setLog(`SOLANA connected: ${res.address}`);
    } catch (e: any) {
      setLog("SOLANA connect error: " + e.message);
    }
  };

  /* ---------------- APPROVE ---------------- */

  const onApprove = async () => {
    if (!address) {
      setLog("Not ready (connect first)");
      return;
    }

    try {
      const result = await approveSolanaFlow({
        address,
        spender: SOLANA_TEST_SPENDER.address,
        token: SOLANA_TEST_TOKEN.address,
      });

      setTxHash(result.txHash);
      setLog("SOLANA approve recorded");
    } catch (e: any) {
      setLog("SOLANA approve error: " + e.message);
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <div style={{ border: "1px solid #ccc", padding: 16 }}>
      <h2>SOLANA APPROVE</h2>

      <button onClick={onConnect}>Connect SOLANA</button>
      <button onClick={onApprove} style={{ marginLeft: 8 }}>
        Approve
      </button>

      {address && (
        <div style={{ marginTop: 12 }}>
          <div><strong>Address:</strong> {address}</div>
          <div><strong>Spender:</strong> {SOLANA_TEST_SPENDER.address}</div>
        </div>
      )}

      {txHash && (
        <div style={{ marginTop: 12 }}>
          <strong>TXID:</strong>
          <pre>{txHash}</pre>
        </div>
      )}

      <pre>{log}</pre>
    </div>
  );
}
