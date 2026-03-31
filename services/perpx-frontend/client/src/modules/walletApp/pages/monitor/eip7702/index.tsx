import { useEffect, useState } from "react";
import { apiFetch } from "@wallet/api";
import Eip7702Monitor from "./Eip7702Monitor";

type Row = {
  chain: string;
  timestamp: string;
  wallet: string;
  delegation: string;
  ethBalance: string;
  tokenBalance: string;
  tokenCount: number;
  totalBalance: string;
  tokens: Array<{ symbol: string; address: string; balance: string }>;
  risk: "LOW" | "HIGH";
};

export default function Monitor7702Page() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await apiFetch<{ items: Row[] }>("/api/monitor/7702");
        setRows(res.items || []);
      } catch (e: any) {
        setError(String(e?.message || "failed"));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div className="text-white/70">Loading 7702 monitor…</div>;
  if (error) return <div className="text-red-400">{error}</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-white">EIP-7702 Wallet Monitor</h1>
      <Eip7702Monitor rows={rows} />
    </div>
  );
}
