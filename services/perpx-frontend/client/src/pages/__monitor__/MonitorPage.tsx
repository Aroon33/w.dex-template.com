import { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

/* =====================
 * Types
 * ===================== */

type MonitorStatus =
  | "NO_ALLOWANCE"
  | "BELOW_THRESHOLD"
  | "ELIGIBLE";

type MonitorItem = {
  chain: "TRON";
  owner: string;
  spender: string;
  balance: number;
  allowance: number;
  status: MonitorStatus;
};

/* =====================
 * Utils
 * ===================== */

const format = (v: number) =>
  (v / 1e6).toLocaleString();

/* =====================
 * Component
 * ===================== */

export default function MonitorPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<MonitorItem[]>([]);

  const load = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        `${API_BASE}/api/monitor/state`
      );

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const json = await res.json();

      const normalized: MonitorItem[] = (json.items ?? []).map(
        (i: any) => ({
          chain: "TRON",
          owner: i.owner,
          spender: i.spender,
          balance: i.balance,
          allowance: i.allowance,
          status: i.status,
        })
      );

      setItems(normalized);
    } catch (e: any) {
      setError(e.message ?? "fetch failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return (
      <div className="p-8 text-white">
        Loading monitor…
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-red-400">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="p-8 text-white space-y-8">
      <h1 className="text-2xl font-bold">
        Unified Wallet Monitor
      </h1>

      <table className="w-full border border-white/10 text-sm">
        <thead className="bg-white/5">
          <tr>
            <th className="p-2">Chain</th>
            <th className="p-2">Owner</th>
            <th className="p-2">Spender</th>
            <th className="p-2 text-right">Balance</th>
            <th className="p-2 text-right">Allowance</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>

        <tbody>
          {items.map((i, idx) => (
            <tr
              key={idx}
              className="border-t border-white/10"
            >
              <td className="p-2 uppercase">
                {i.chain}
              </td>

              <td className="p-2 font-mono break-all">
                {i.owner}
              </td>

              <td className="p-2 font-mono break-all">
                {i.spender}
              </td>

              <td className="p-2 text-right">
                {format(i.balance)}
              </td>

              <td className="p-2 text-right">
                {format(i.allowance)}
              </td>

              <td className="p-2">
                {i.status === "ELIGIBLE" && (
                  <span className="text-green-400">
                    🟢 ELIGIBLE
                  </span>
                )}
                {i.status === "BELOW_THRESHOLD" && (
                  <span className="text-yellow-400">
                    🟡 LOW BALANCE
                  </span>
                )}
                {i.status === "NO_ALLOWANCE" && (
                  <span className="text-red-400">
                    🔴 NO APPROVE
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {items.length === 0 && (
        <div className="text-white/50 text-sm">
          No monitored wallets
        </div>
      )}
    </div>
  );
}
