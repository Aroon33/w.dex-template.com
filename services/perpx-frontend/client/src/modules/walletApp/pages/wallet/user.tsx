import { useState } from "react";

async function api<T>(wallet: string): Promise<T> {
  const res = await fetch(`/api/user/summary?wallet=${encodeURIComponent(wallet)}`);
  const json = await res.json();
  if (!res.ok || json?.success === false) {
    throw new Error(json?.error?.message || `HTTP ${res.status}`);
  }
  return json.payload as T;
}

export default function WalletUserPage() {
  const [wallet, setWallet] = useState("");
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");

  async function fetchSummary() {
    setError("");
    try {
      const p = await api<any>(wallet);
      setData(p);
    } catch (e: any) {
      setError(e?.message || "failed");
    }
  }

  return (
    <div className="min-h-screen bg-background p-6 space-y-4 text-white">
      <h1 className="text-2xl font-bold">User</h1>
      <div className="glass-card border border-white/10 rounded-xl p-4 space-y-3">
        <div className="flex gap-2">
          <input className="bg-black/30 p-2 rounded flex-1" placeholder="wallet address" value={wallet} onChange={(e) => setWallet(e.target.value)} />
          <button className="px-4 py-2 rounded bg-blue-600" onClick={fetchSummary}>取得</button>
        </div>
        {error && <div className="text-red-400 text-sm">{error}</div>}
        {data && <pre className="text-xs bg-black/30 rounded p-3 overflow-auto">{JSON.stringify(data, null, 2)}</pre>}
      </div>
    </div>
  );
}
