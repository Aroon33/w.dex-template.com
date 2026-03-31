import { useState } from "react";
import { connectEvmFlow } from "@wallet/flows/connect/connectEvmFlow";
import { approveEvmFlow } from "@wallet/flows/approve/approveEvmFlow";
import { EvmSubChain } from "@wallet/types/wallet";
import { EVM_TEST_SPENDERS } from "@wallet/constants/spenders/evm.test";
import { getEvmTestTokenBySubChain } from "@wallet/constants/tokens/evm.test";

export default function EvmApprovePanel() {
  const [selectedChain, setSelectedChain] = useState<EvmSubChain>("eth");
  const [connectedChain, setConnectedChain] =
    useState<EvmSubChain | null>(null);

  const [address, setAddress] = useState<`0x${string}` | "">("");
  const [txHash, setTxHash] = useState<`0x${string}` | "">("");
  const [log, setLog] = useState("");

  /* SPENDER は constants から取得 */
  const spender: `0x${string}` | undefined =
    connectedChain ? EVM_TEST_SPENDERS[connectedChain] : undefined;

  /* ---------------- CONNECT ---------------- */

  const onConnect = async () => {
    try {
      const res = await connectEvmFlow(selectedChain);

      setConnectedChain(selectedChain);
      setAddress(res.address);
      setTxHash("");
      setLog(`Connected [${selectedChain}] ${res.address}`);
    } catch (e: any) {
      setLog("EVM connect error: " + e.message);
    }
  };

  /* ---------------- APPROVE ---------------- */

  const onApprove = async () => {
    if (!connectedChain || !address || !spender) {
      setLog("Not ready (connect first)");
      return;
    }

    try {
      const token = getEvmTestTokenBySubChain(connectedChain);

      const result = await approveEvmFlow({
        chain: connectedChain,
        address,
        spender,
        token,
      });

      setTxHash(result.txHash);
      setLog(`Approve TX sent [${connectedChain}]`);
    } catch (e: any) {
      setLog("EVM approve error: " + e.message);
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <div style={{ border: "1px solid #ccc", padding: 16 }}>
      <h2>EVM APPROVE</h2>

      <div>
        <strong>SubChain:</strong>{" "}
        <select
          value={selectedChain}
          onChange={(e) =>
            setSelectedChain(e.target.value as EvmSubChain)
          }
        >
          <option value="eth">eth</option>
          <option value="bnb">bnb</option>
          <option value="arb">arb</option>
          <option value="pol">pol</option>
        </select>
      </div>

      <br />

      <button onClick={onConnect}>Connect</button>
      <button onClick={onApprove} style={{ marginLeft: 8 }}>
        Approve
      </button>

      {connectedChain && (
        <div style={{ marginTop: 12 }}>
          <div><strong>Chain:</strong> {connectedChain}</div>
          <div><strong>Address:</strong> {address}</div>
          <div><strong>Spender:</strong> {spender}</div>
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
