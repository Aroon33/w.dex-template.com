import { useEffect, useState } from "react";

type MonitorItem = {
  chain: "solana";
  address: string;
  approved: boolean;
};

export default function SolanaMonitorPage() {
  const [items, setItems] = useState<MonitorItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/monitor/solana");
        if (!res.ok) throw new Error("Failed to load monitor data");

        const json = await res.json();
        setItems(json.items ?? []);
      } catch (e: any) {
        setError(e.message ?? "unknown error");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) return <div className="text-white/70">Loading solana monitor…</div>;
  if (error) return <div className="text-red-400">Error: {error}</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-white">Solana Wallet Monitor</h1>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-white/60">
              <th className="p-2 text-left">Chain</th>
              <th className="p-2 text-left">Address</th>
              <th className="p-2 text-left">Approved</th>
              <th className="p-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr>
                <td colSpan={4} className="p-3 text-center text-white/60">
                  No data
                </td>
              </tr>
            )}

            {items.map((item) => (
              <tr key={item.address} className="border-b border-white/5">
                <td className="p-2 uppercase text-white">SOLANA</td>
                <td className="p-2 font-mono text-white/90">{item.address}</td>
                <td className="p-2 text-white/90">{item.approved ? "✅ YES" : "❌ NO"}</td>
                <td className="p-2">
                  {item.approved && (
                    <button
                      onClick={() => {
                        alert(`Transform (UI only)\n\nChain: solana\nAddress:\n${item.address}`);
                      }}
                      className="px-3 py-1 text-xs rounded border border-white/20 hover:bg-white/5"
                    >
                      Transform
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-xs text-white/50">※ This page is read-only. No transaction is executed.</div>
    </div>
  );
}
