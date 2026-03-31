import { useState } from "react";
import { executeApprove } from "./useApprove";
import { ApproveContext } from "./types";

type Props = {
  context: ApproveContext;
  onDone?: () => void;
};

export default function ApproveFlow({
  context,
  onDone,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleApprove = async () => {
    setLoading(true);
    setError(null);

    try {
      const hash = await executeApprove(context);
      setTxHash(hash);
      onDone?.();
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 border border-white/10 rounded-lg space-y-4">
      <h2 className="font-semibold text-lg">
        Approve Transaction
      </h2>

      <div className="text-xs break-all">
        <div>Chain: {context.chain}</div>
        <div>Owner: {context.owner}</div>
        <div>Spender: {context.spender}</div>
      </div>

      {error && (
        <div className="text-red-400 text-sm">
          {error}
        </div>
      )}

      {txHash ? (
        <div className="text-green-400 text-sm">
          Tx sent: {txHash}
        </div>
      ) : (
        <button
          disabled={loading}
          onClick={handleApprove}
          className="px-4 py-2 bg-green-600 rounded hover:bg-green-500 disabled:opacity-50"
        >
          {loading ? "Approving..." : "Approve"}
        </button>
      )}
    </div>
  );
}
