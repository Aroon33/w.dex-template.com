import { useEffect, useState } from "react";

type Pool = {
  id: string;
  name: string;
  stakeToken: string;
  rewardToken: string;
  apr: number;
  lockDays: number;
};

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api/staking${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  const json = await res.json();
  if (!res.ok || json?.success === false) {
    throw new Error(json?.error?.message || `HTTP ${res.status}`);
  }
  return json.payload as T;
}

export default function WalletStakingPage() {
  const [pools, setPools] = useState<Pool[]>([]);
  const [name, setName] = useState("USDT Pool");
  const [stakeToken, setStakeToken] = useState("USDT");
  const [rewardToken, setRewardToken] = useState("USDT");
  const [apr, setApr] = useState("12");
  const [wallet, setWallet] = useState("");
  const [amount, setAmount] = useState("10");
  const [error, setError] = useState("");

  const canCreatePool = name.trim() && stakeToken.trim() && rewardToken.trim() && Number(apr) >= 0;
  const canAction = wallet.trim() && Number(amount) > 0;

  async function refresh() {
    const p = await api<{ pools: Pool[] }>("/pools");
    setPools(p.pools || []);
  }

  async function createPool() {
    if (!canCreatePool) return setError("pool入力が不足しています");
    setError("");
    await api("/pools", {
      method: "POST",
      body: JSON.stringify({ name, stakeToken, rewardToken, apr: Number(apr), lockDays: 7 }),
    });
    await refresh();
  }

  async function stake(poolId: string) {
    if (!canAction) return setError("wallet/amount を入力してください");
    setError("");
    await api("/stake", { method: "POST", body: JSON.stringify({ poolId, wallet: wallet.trim(), amount: Number(amount) }) });
    alert("stake done");
  }

  async function claim(poolId: string) {
    if (!wallet.trim()) return setError("wallet を入力してください");
    setError("");
    await api("/claim", { method: "POST", body: JSON.stringify({ poolId, wallet: wallet.trim() }) });
    alert("claim done");
  }

  useEffect(() => {
    refresh().catch((e) => setError(e.message || "load error"));
  }, []);

  return (
    <div className="min-h-screen bg-background p-6 space-y-6 text-white">
      <h1 className="text-2xl font-bold">Staking</h1>
      {error && <div className="text-sm text-red-400">{error}</div>}

      <section className="glass-card border border-white/10 rounded-xl p-4 space-y-3">
        <h2 className="text-lg font-semibold">Pool 作成</h2>
        <div className="grid md:grid-cols-4 gap-2">
          <input className="bg-black/30 p-2 rounded" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="bg-black/30 p-2 rounded" value={stakeToken} onChange={(e) => setStakeToken(e.target.value)} />
          <input className="bg-black/30 p-2 rounded" value={rewardToken} onChange={(e) => setRewardToken(e.target.value)} />
          <input className="bg-black/30 p-2 rounded" value={apr} onChange={(e) => setApr(e.target.value)} />
        </div>
        <button className="px-4 py-2 rounded bg-blue-600 disabled:opacity-50" disabled={!canCreatePool} onClick={createPool}>作成</button>
      </section>

      <section className="glass-card border border-white/10 rounded-xl p-4 space-y-3">
        <h2 className="text-lg font-semibold">Stake / Claim</h2>
        <div className="flex gap-2">
          <input className="bg-black/30 p-2 rounded flex-1" placeholder="wallet" value={wallet} onChange={(e) => setWallet(e.target.value)} />
          <input className="bg-black/30 p-2 rounded w-32" placeholder="amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>
        <div className="space-y-2">
          {pools.map((pool) => (
            <div key={pool.id} className="border border-white/10 rounded p-3 flex items-center justify-between">
              <div>
                <div className="font-semibold">{pool.name}</div>
                <div className="text-sm text-white/70">{pool.stakeToken} → {pool.rewardToken} / APR {pool.apr}%</div>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 rounded bg-emerald-600" onClick={() => stake(pool.id)}>Stake</button>
                <button className="px-3 py-1 rounded bg-violet-600" onClick={() => claim(pool.id)}>Claim</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
