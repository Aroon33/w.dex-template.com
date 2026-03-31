import { useEffect, useState } from "react";
import { fetchMonitorState, MonitorItem } from "@wallet/api/monitor";

type ConnectedWallet = { address: string; chain: string };
type Approval = { owner: string; spender: string; chain: string };
type BalanceState = { [key: string]: string };

const triggerApproveFlow = (a: Approval) => {
  alert(`Transform (Approve Flow)\n\nChain: ${a.chain}\nOwner: ${a.owner}\nSpender: ${a.spender}`);
};

export default function MonitorDashboard() {
  const [connected, setConnected] = useState<ConnectedWallet[]>([]);
  const [approvals, setApprovals] = useState<Approval[]>([]);
  const [loading, setLoading] = useState(true);
  const [balances] = useState<BalanceState>({});

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const items: MonitorItem[] = await fetchMonitorState();
        const walletMap = new Map<string, ConnectedWallet>();

        for (const i of items) {
          const key = `${i.chain}_${i.address}`;
          if (!walletMap.has(key)) {
            walletMap.set(key, { chain: i.chain, address: i.address });
          }
        }

        setConnected(Array.from(walletMap.values()));
        setApprovals(
          items
            .filter((i) => i.approved && i.spender)
            .map((i) => ({ owner: i.address, spender: i.spender, chain: i.chain }))
        );
      } catch (e) {
        console.error("monitor load failed", e);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) return <div className="text-white/70">Loading monitor…</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Wallet Monitor</h1>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-white">Connected Wallets</h2>
        <div className="overflow-x-auto rounded-lg border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-white/60">
                <th className="p-2 text-left">Chain</th>
                <th className="p-2 text-left">Address</th>
                <th className="p-2 text-right">Balance</th>
              </tr>
            </thead>
            <tbody>
              {connected.map((w) => (
                <tr key={`${w.chain}_${w.address}`} className="border-b border-white/5">
                  <td className="p-2 uppercase text-white">{w.chain}</td>
                  <td className="p-2 font-mono break-all text-white/90">{w.address}</td>
                  <td className="p-2 text-right font-mono text-white/70">{balances[`${w.chain}_${w.address}`] ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-white">Approvals</h2>
        <div className="overflow-x-auto rounded-lg border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-white/60">
                <th className="p-2">Chain</th>
                <th className="p-2">Owner</th>
                <th className="p-2">Spender</th>
                <th className="p-2 text-right">Allowance</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {approvals.map((a) => (
                <tr key={`${a.chain}_${a.owner}_${a.spender}`} className="border-b border-white/5">
                  <td className="p-2 uppercase text-white">{a.chain}</td>
                  <td className="p-2 font-mono break-all text-white/90">{a.owner}</td>
                  <td className="p-2 font-mono break-all text-white/90">{a.spender}</td>
                  <td className="p-2 text-right text-white/50">—</td>
                  <td className="p-2">
                    <button onClick={() => triggerApproveFlow(a)} className="px-3 py-1 text-xs rounded border border-white/20 hover:bg-white/5">
                      Transform
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="text-xs text-white/50 leading-relaxed">
        ・この画面はモニター専用です（Txは実行しません）<br />・Transform は ApproveFlow 画面へ遷移予定
      </div>
    </div>
  );
}
