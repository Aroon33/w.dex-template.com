import { useEffect, useMemo, useState } from "react";

type Campaign = {
  id: string;
  name: string;
  token: string;
  chain: string;
  totalAmount: number;
  status: string;
};

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api/airdrop${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  const json = await res.json();
  if (!res.ok || json?.success === false) {
    throw new Error(json?.error?.message || `HTTP ${res.status}`);
  }
  return json.payload as T;
}

export default function WalletAirdropPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [name, setName] = useState("");
  const [token, setToken] = useState("USDT");
  const [chain, setChain] = useState("eth");
  const [totalAmount, setTotalAmount] = useState("1000");
  const [selectedCampaignId, setSelectedCampaignId] = useState("");
  const [bulkInput, setBulkInput] = useState("0xabc...123,100\n0xdef...456,200");
  const [wallet, setWallet] = useState("");
  const [summary, setSummary] = useState<{ total: number; claimed: number; pending: number; count: number } | null>(null);
  const [error, setError] = useState("");

  const current = useMemo(
    () => campaigns.find((x) => x.id === selectedCampaignId) || campaigns[0],
    [campaigns, selectedCampaignId]
  );

  const canCreateCampaign = name.trim() && token.trim() && chain.trim() && Number(totalAmount) > 0;

  async function refresh() {
    const p = await api<{ campaigns: Campaign[] }>("/campaigns");
    setCampaigns(p.campaigns || []);
    if (!selectedCampaignId && p.campaigns?.[0]?.id) setSelectedCampaignId(p.campaigns[0].id);
  }

  async function createCampaign() {
    if (!canCreateCampaign) return setError("campaign入力が不足しています");
    setError("");
    await api("/campaigns", {
      method: "POST",
      body: JSON.stringify({ name, token, chain, totalAmount: Number(totalAmount) }),
    });
    await refresh();
  }

  async function importAllocations() {
    if (!current?.id) return setError("campaignを先に選択してください");
    const allocations = bulkInput
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [w, a] = line.split(",").map((x) => x.trim());
        return { wallet: w, amount: Number(a) };
      })
      .filter((x) => x.wallet && x.amount > 0);

    if (!allocations.length) return setError("allocations形式が不正です（wallet,amount）");

    setError("");
    await api("/allocations/import", {
      method: "POST",
      body: JSON.stringify({ campaignId: current.id, allocations }),
    });
    alert("allocations imported");
  }

  async function fetchSummary() {
    if (!wallet.trim()) return setError("walletを入力してください");
    setError("");
    const p = await api<{ total: number; claimed: number; pending: number; count: number }>(`/summary?wallet=${encodeURIComponent(wallet.trim())}`);
    setSummary(p);
  }

  useEffect(() => {
    refresh().catch((e) => setError(e.message || "load error"));
  }, []);

  return (
    <div className="min-h-screen bg-background p-6 space-y-6 text-white">
      <h1 className="text-2xl font-bold">Airdrop</h1>
      {error && <div className="text-sm text-red-400">{error}</div>}

      <section className="glass-card border border-white/10 rounded-xl p-4 space-y-3">
        <h2 className="text-lg font-semibold">Campaign 作成</h2>
        <div className="grid md:grid-cols-4 gap-2">
          <input className="bg-black/30 p-2 rounded" placeholder="campaign name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="bg-black/30 p-2 rounded" placeholder="token" value={token} onChange={(e) => setToken(e.target.value)} />
          <input className="bg-black/30 p-2 rounded" placeholder="chain" value={chain} onChange={(e) => setChain(e.target.value)} />
          <input className="bg-black/30 p-2 rounded" placeholder="total" value={totalAmount} onChange={(e) => setTotalAmount(e.target.value)} />
        </div>
        <button className="px-4 py-2 rounded bg-blue-600 disabled:opacity-50" disabled={!canCreateCampaign} onClick={createCampaign}>作成</button>
      </section>

      <section className="glass-card border border-white/10 rounded-xl p-4 space-y-3">
        <h2 className="text-lg font-semibold">Campaign 一覧</h2>
        <select className="bg-black/30 p-2 rounded min-w-[280px]" value={current?.id || ""} onChange={(e) => setSelectedCampaignId(e.target.value)}>
          {campaigns.map((c) => (
            <option key={c.id} value={c.id}>{c.name} ({c.token}/{c.chain})</option>
          ))}
        </select>
      </section>

      <section className="glass-card border border-white/10 rounded-xl p-4 space-y-3">
        <h2 className="text-lg font-semibold">Allocation 取込（wallet,amount）</h2>
        <textarea className="w-full h-28 bg-black/30 p-2 rounded" value={bulkInput} onChange={(e) => setBulkInput(e.target.value)} />
        <button className="px-4 py-2 rounded bg-emerald-600" onClick={importAllocations}>取込</button>
      </section>

      <section className="glass-card border border-white/10 rounded-xl p-4 space-y-3">
        <h2 className="text-lg font-semibold">ユーザー Summary</h2>
        <div className="flex gap-2">
          <input className="bg-black/30 p-2 rounded flex-1" placeholder="wallet address" value={wallet} onChange={(e) => setWallet(e.target.value)} />
          <button className="px-4 py-2 rounded bg-violet-600" onClick={fetchSummary}>取得</button>
        </div>
        {summary && <pre className="text-xs bg-black/30 rounded p-3">{JSON.stringify(summary, null, 2)}</pre>}
      </section>
    </div>
  );
}
