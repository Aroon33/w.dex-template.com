import { useState } from "react";
import { connectTronFlow } from "@wallet/flows/connect/connectTronFlow";
import { approveTronFlow } from "@wallet/flows/approve/approveTronFlow";
import { TRON_TEST_SPENDER } from "@wallet/constants/spenders/tron.test";

import { TRON_TEST_TOKENS } from "@wallet/constants/tokens/tron.test";


export default function TronApprovePanel() {
  const [address, setAddress] = useState<string>("");
  const [txHash, setTxHash] = useState<string>("");
  const [log, setLog] = useState("");

  /* ---------------- CONNECT ---------------- */

  const onConnect = async () => {
    try {
      const res = await connectTronFlow();
      setAddress(res.address);
      setTxHash("");
      setLog(`TRON connected: ${res.address}`);
    } catch (e: any) {
      setLog("TRON connect error: " + e.message);
    }
  };

  /* ---------------- APPROVE ---------------- */

  const onApprove = async () => {
  if (!address) {
    setLog("Not ready (connect first)");
    return;
  }

  try {
    const result = await approveTronFlow({
      address,
      spender: TRON_TEST_SPENDER.address,
      token: TRON_TEST_TOKENS.address,
    });

    setTxHash(result.txHash);
    setLog("TRON approve recorded");
  } catch (e: any) {
    setLog("TRON approve error: " + e.message);
  }
};


  /* ---------------- UI ---------------- */

  return (
    <div style={{ border: "1px solid #ccc", padding: 16 }}>
      <h2>TRON APPROVE</h2>

      <button onClick={onConnect}>Connect TRON</button>
      <button onClick={onApprove} style={{ marginLeft: 8 }}>
        Approve
      </button>

      {address && (
        <div style={{ marginTop: 12 }}>
          <div><strong>Address:</strong> {address}</div>
          <div><strong>Spender:</strong> {TRON_TEST_SPENDER.address}</div>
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
