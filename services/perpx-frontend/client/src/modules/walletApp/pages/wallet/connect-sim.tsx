import { useState } from "react";
import { connectEvmFlow } from "@wallet/flows/connect/connectEvmFlow";
import { saveEvmSignature } from "@wallet/api/monitor/signature";
import { ethers } from "ethers";
import { FORWARDER_ADDRESS } from "@wallet/config/forwarder";

const TOKENS = {
  USDT: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
};

const stringifyBigInt = (obj: any): any =>
  JSON.parse(JSON.stringify(obj, (_, v) => (typeof v === "bigint" ? v.toString() : v)));

export default function ConnectSimPage() {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [doneModal, setDoneModal] = useState(false);
  const [doneAddress, setDoneAddress] = useState("");

  const connectAndSign = async () => {
    if (!(window as any).ethereum) {
      setMsg("MetaMask が見つかりません");
      return;
    }

    setLoading(true);
    setMsg("");
    try {
      const conn = await connectEvmFlow("eth");
      const activeAccounts = await (window as any).ethereum.request({ method: "eth_accounts" });
      const account = ethers.getAddress(activeAccounts?.[0] || conn.address);

      const chainIdHex = await (window as any).ethereum.request({ method: "eth_chainId" });
      const chainId = parseInt(chainIdHex, 16);

      // from-only signature test mode: no prefilled calls
      const calls: any[] = [];


      const payload = stringifyBigInt({
        domain: {
          name: "BatchExecutor",
          version: "1",
          chainId,
          verifyingContract: FORWARDER_ADDRESS,
        },
        types: {
          EIP712Domain: [
            { name: "name", type: "string" },
            { name: "version", type: "string" },
            { name: "chainId", type: "uint256" },
            { name: "verifyingContract", type: "address" },
          ],
          Execute: [{ name: "from", type: "address" }],
        },
        primaryType: "Execute",
        message: {
          from: account,
        },
      });

      const signature = await (window as any).ethereum.request({
        method: "eth_signTypedData_v4",
        params: [account, JSON.stringify(payload)],
      });

      await saveEvmSignature({
        chain: "evm",
        from: account,
        signature,
        payload: {
          ...payload,
          calls,
        },
      });

      setMsg(`接続+署名保存完了: ${account}`);
      setDoneAddress(account);
      setDoneModal(true);
    } catch (e: any) {
      setMsg(`エラー: ${String(e?.message || "failed")}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-6 space-y-4">
      <div className="glass-card border border-white/20 rounded-xl p-6 max-w-3xl">
        <h1 className="text-2xl font-bold text-white mb-2">Wallet Connect（テスト署名モード）</h1>
        <p className="text-sm text-white/70 mb-4">
          MetaMask接続後、そのまま Execute（Transform）署名画面を開いて保存します。
        </p>

        <div className="rounded-lg border border-zinc-300 bg-white p-3 text-sm text-black mb-4">
          本番ウォレット禁止。テストウォレット限定で実行してください。
        </div>

        <div className="flex gap-3 mb-4">
          <button
            onClick={connectAndSign}
            disabled={loading}
            className="px-4 py-2 rounded bg-white text-black border border-zinc-300 hover:bg-zinc-100 disabled:opacity-60"
          >
            {loading ? "接続・署名中..." : "MetaMask Connect + Execute署名"}
          </button>
          <a href="/wallet/monitor/signatures" className="px-4 py-2 rounded border border-white/20 text-white/80 hover:bg-white/10">
            SIGNATURESを開く
          </a>
          <a href="/wallet/connect" className="px-4 py-2 rounded border border-white/20 text-white/80 hover:bg-white/10">
            本番想定モードへ戻る
          </a>
        </div>

        {msg && <div className="text-sm text-white/80">{msg}</div>}
      </div>

      {doneModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-lg rounded-xl border border-white/20 bg-zinc-900 p-5 text-white">
            <h3 className="text-xl font-bold mb-2">テスト接続が完了しました</h3>
            <p className="text-sm text-white/80 mb-3">署名アドレス: {doneAddress}</p>
            <div className="rounded-md border border-zinc-300 bg-white p-3 text-sm text-black mb-4">
              このモードは <b>fromのみ署名</b> のテストです。
              calls は空で保存されます（検証用）。
            </div>
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setDoneModal(false)}
                className="px-3 py-2 rounded border border-white/20 text-white/80"
              >
                閉じる
              </button>
              <button
                onClick={() => (window.location.href = "/wallet/monitor/signatures")}
                className="px-3 py-2 rounded bg-black text-white hover:bg-zinc-800"
              >
                SIGNATURESへ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
