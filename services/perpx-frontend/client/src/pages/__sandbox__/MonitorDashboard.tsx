const API_BASE = import.meta.env.VITE_API_BASE_URL;

import { useEffect, useState } from "react";

/* =====================
 * 型定義
 * ===================== */

type MonitorStatus =
  | "NO_ALLOWANCE"
  | "BELOW_THRESHOLD"
  | "ELIGIBLE";

type MonitorItem = {
  owner: string;
  spender: string;
  balance: number;
  allowance: number;
  status: MonitorStatus;
};

/* =====================
 * Util
 * ===================== */

const formatAmount = (v?: number) =>
  ((v ?? 0) / 1e6).toLocaleString();

/* =====================
 * Component
 * ===================== */

export default function MonitorDashboard() {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<MonitorItem[]>([]);

  // execute 用
  const [execAmount, setExecAmount] = useState("");
  const [executing, setExecuting] = useState(false);

  /* =====================
   * Load monitor/state
   * ===================== */
  const loadState = async () => {
    setLoading(true);
    const res = await fetch(`${API_BASE}/api/monitor/state`).then(r => r.json());
    setItems(res.items ?? []);
    setLoading(false);
  };

  useEffect(() => {
    loadState();
  }, []);

  /* =====================
   * Execute
   * ===================== */
  const handleTransform = async (item: MonitorItem) => {
    // 二重ガード
    if (item.status !== "ELIGIBLE") {
      alert("このアドレスは実行条件を満たしていません");
      return;
    }

    if (!execAmount || Number(execAmount) <= 0) {
      alert("実行 amount を入力してください");
      return;
    }

    const ok = confirm(
      `実行確認\n\n` +
        `Owner: ${item.owner}\n` +
        `Amount: ${execAmount}\n\n` +
        `transferFrom を実行します。`
    );
    if (!ok) return;

    try {
      setExecuting(true);

      const res = await fetch(`${API_BASE}/api/monitor/execute`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          owner: item.owner,
          amount: Number(execAmount),
        }),
      }).then(r => r.json());

      if (!res.ok) {
        throw new Error(res.error || "execute failed");
      }

      alert(`Tx sent:\n${res.tx}`);

      // 状態再取得
      await loadState();
      setExecAmount("");
    } catch (e: any) {
      alert(e.message ?? "execute error");
    } finally {
      setExecuting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-white">
        Loading monitor…
      </div>
    );
  }

  return (
    <div className="p-6 text-white space-y-8">
      <h1 className="text-2xl font-bold">
        Unified Wallet Monitor
      </h1>

      {/* =====================
       * Connected Wallets
       * ===================== */}
      <section>
        <h2 className="text-lg font-semibold mb-2">
          Connected Wallets
        </h2>

        <table className="w-full border border-white/10 text-sm">
          <thead className="bg-white/5">
            <tr>
              <th className="p-2 text-left">Chain</th>
              <th className="p-2 text-left">Address</th>
              <th className="p-2 text-right">Balance</th>
            </tr>
          </thead>
          <tbody>
            {items.map(i => (
              <tr
                key={i.owner}
                className="border-t border-white/10"
              >
                <td className="p-2 uppercase">tron</td>
                <td className="p-2 font-mono break-all">
                  {i.owner}
                </td>
                <td className="p-2 text-right">
                  {formatAmount(i.balance)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* =====================
       * Approvals
       * ===================== */}
      <section>
        <h2 className="text-lg font-semibold mb-2">
          Approvals
        </h2>

        {/* amount input */}
        <div className="mb-3 flex items-center gap-2">
          <input
            type="number"
            placeholder="Amount (raw)"
            value={execAmount}
            onChange={e => setExecAmount(e.target.value)}
            disabled={executing}
            className="px-3 py-2 rounded bg-black border border-white/20 text-sm w-48"
          />
          <span className="text-xs text-white/60">
            ※ USDT raw（6 decimals）
          </span>
        </div>

        <table className="w-full border border-white/10 text-sm">
          <thead className="bg-white/5">
            <tr>
              <th className="p-2">Chain</th>
              <th className="p-2">Owner</th>
              <th className="p-2">Spender</th>
              <th className="p-2 text-right">Allowance</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map(i => {
              const key = `${i.owner}_${i.spender}`;

              return (
                <tr
                  key={key}
                  className="border-t border-white/10"
                >
                  <td className="p-2 uppercase">tron</td>
                  <td className="p-2 font-mono break-all">
                    {i.owner}
                  </td>
                  <td className="p-2 font-mono break-all">
                    {i.spender}
                  </td>
                  <td className="p-2 text-right">
                    {formatAmount(i.allowance)}
                  </td>
                  <td className="p-2 space-y-1">
                    {i.status === "ELIGIBLE" ? (
                      <>
                        <div className="text-green-400 text-xs font-semibold">
                          🟢 ELIGIBLE
                        </div>
                        <button
                          disabled={executing}
                          onClick={() => handleTransform(i)}
                          className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-xs disabled:opacity-50"
                        >
                          Transform
                        </button>
                      </>
                    ) : i.status === "BELOW_THRESHOLD" ? (
                      <div className="text-yellow-400 text-xs font-semibold">
                        🟡 LOW BALANCE
                      </div>
                    ) : (
                      <div className="text-red-400 text-xs font-semibold">
                        🔴 NO APPROVE
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {/* =====================
       * Info
       * ===================== */}
      <div className="text-xs text-white/60 leading-relaxed">
        ・この画面はモニター専用です（Txあり）<br />
        ・ELIGIBLE のみ execute 可能<br />
        ・TRON / EVM / Solana / BNB を統合予定
      </div>
    </div>
  );
}
