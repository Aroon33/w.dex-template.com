import { useState } from "react";
import { SignatureMonitorTable } from "./signature.table";
import { useSignatureMonitor } from "./signature.hooks";
import { executeFromSignature, run7702Raw } from "./signature.actions";

export default function SignatureMonitorPage() {
  const { items, loading, error } = useSignatureMonitor();
  const [actionState, setActionState] = useState<Record<string, "idle" | "processing" | "done" | "error">>({});
  const [actionError, setActionError] = useState<Record<string, string>>({});
  const [rawType4, setRawType4] = useState("");
  const [runTx, setRunTx] = useState("");
  const [runErr, setRunErr] = useState("");
  const [executeCallsJson, setExecuteCallsJson] = useState("[]");

  if (loading) return <div className="text-white/70">Loading signatures...</div>;
  if (error) return <div className="text-red-400">Error: {error}</div>;
  if (items.length === 0) return <div className="text-white/60">No signatures found.</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-white">Signature Monitor</h1>

      <div className="rounded border border-white/20 bg-black/20 p-3 space-y-2">
        <div className="text-sm text-white/80">Type-4(7702) 実行</div>
        <textarea
          className="w-full min-h-[96px] rounded bg-black/40 text-white p-2 text-xs"
          placeholder="0x... signed raw type-4 tx"
          value={rawType4}
          onChange={(e) => setRawType4(e.target.value)}
        />
        <button
          className="px-3 py-1 rounded bg-blue-600 text-white text-sm"
          onClick={async () => {
            setRunErr("");
            setRunTx("");
            try {
              const out = await run7702Raw(rawType4, `manual-${Date.now()}`);
              setRunTx((out as any)?.txHash || "");
            } catch (e: any) {
              setRunErr(String(e?.message || "run failed"));
            }
          }}
        >
          実行
        </button>
        {runTx ? <div className="text-green-400 text-xs">TX: {runTx}</div> : null}
        {runErr ? <div className="text-red-400 text-xs">{runErr}</div> : null}
      </div>

      <div className="rounded border border-white/20 bg-black/20 p-3 space-y-2">
        <div className="text-sm text-white/80">実行時 calls(JSON)</div>
        <textarea
          className="w-full min-h-[84px] rounded bg-black/40 text-white p-2 text-xs"
          value={executeCallsJson}
          onChange={(e) => setExecuteCallsJson(e.target.value)}
          placeholder='[{"to":"0x...","value":"0","data":"0x..."}]'
        />
      </div>

      <SignatureMonitorTable
        items={items}
        actionState={actionState}
        actionError={actionError}
        onSignatureForm={async (item) => {
          setActionState((s) => ({ ...s, [item.id]: "processing" }));
          setActionError((e) => ({ ...e, [item.id]: "" }));
          try {
            const parsed = JSON.parse(executeCallsJson || "[]");
            await executeFromSignature(item, parsed);
            setActionState((s) => ({ ...s, [item.id]: "done" }));
          } catch (e: any) {
            setActionState((s) => ({ ...s, [item.id]: "error" }));
            setActionError((er) => ({ ...er, [item.id]: String(e?.message || "failed") }));
          }
        }}
      />
    </div>
  );
}
