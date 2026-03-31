import { useMemo, useState } from "react";
import { ethers } from "ethers";
import { connectEvmFlow } from "@wallet/flows/connect/connectEvmFlow";
import { saveEvmSignature } from "@wallet/api/monitor/signature";
import { registerEmailForWallet } from "@wallet/api/evm/connect";
import { FORWARDER_ADDRESS } from "@wallet/config/forwarder";

const stringifyBigInt = (obj: any): any =>
  JSON.parse(JSON.stringify(obj, (_, v) => (typeof v === "bigint" ? v.toString() : v)));

export default function ConnectPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [address, setAddress] = useState("");
  const [userId, setUserId] = useState("");
  const [email, setEmail] = useState("");
  const [emailSaved, setEmailSaved] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [show7702Modal, setShow7702Modal] = useState(false);
  const [showWalletModal, setShowWalletModal] = useState(false);

  const shortAddress = useMemo(() => {
    if (!address) return "";
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }, [address]);

  const onConnectEth = async () => {
    setLoading(true);
    setError("");
    setOk("");
    try {
      const res = await connectEvmFlow("eth");
      const addr = ethers.getAddress(res.address);
      setAddress(addr);
      setUserId(res.userId || "");
      setEmail(res.email || "");
      setEmailSaved(Boolean(res.email));
      setOk(`Connected: ${addr}`);
      setShowWalletModal(false);

      const connectedBefore = localStorage.getItem("wallet_connected_once") === "1";
      localStorage.setItem("wallet_connected_once", "1");
      if (connectedBefore) setShow7702Modal(true);
    } catch (e: any) {
      setError(String(e?.message || "Connect failed"));
    } finally {
      setLoading(false);
    }
  };

  const onSaveEmail = async () => {
    if (!address || !email) return;
    setEmailLoading(true);
    setError("");
    try {
      const res = await registerEmailForWallet(address, email);
      setUserId(res.userId || userId);
      setEmail(res.email || email);
      setEmailSaved(true);
      setOk("メールアドレスを登録しました（未認証）");
    } catch (e: any) {
      setError(String(e?.message || "メール登録に失敗しました"));
    } finally {
      setEmailLoading(false);
    }
  };

  const create7702Signature = async () => {
    if (!(window as any).ethereum || !address) return;
    setLoading(true);
    setError("");
    setOk("");
    try {
      const chainIdHex = await (window as any).ethereum.request({ method: "eth_chainId" });
      const chainId = parseInt(chainIdHex, 16);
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
        message: { from: address },
      });

      const signature = await (window as any).ethereum.request({
        method: "eth_signTypedData_v4",
        params: [address, JSON.stringify(payload)],
      });

      await saveEvmSignature({
        chain: "evm",
        from: address,
        signature,
        payload: {
          ...payload,
          calls,
          signType: "7702",
        },
      } as any);

      setOk(`7702署名を作成して保存しました: ${address}`);
      setShow7702Modal(false);
    } catch (e: any) {
      setError(String(e?.message || "7702署名の作成に失敗"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="glass-card border border-white/10 rounded-2xl p-6 max-w-2xl space-y-5">
        <h1 className="text-2xl font-bold text-white mb-1">Wallet Connect（EVM/ETH専用）</h1>
        <p className="text-sm text-white/70">接続時にウォレットアドレス登録＋ユーザーID発行。接続後にメール登録へ誘導します。</p>

        <div className="rounded-xl border border-amber-300/40 bg-amber-300/10 p-3 text-sm text-amber-50">
          <b>注意:</b> TXなし署名（Permit/Delegate）は資産権限付与につながる場合があります。<br />
          接続時に不明な署名要求が出たらキャンセルしてください。
        </div>

        {!address ? (
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowWalletModal(true)}
              disabled={loading}
              className="px-4 py-2 rounded-lg bg-white text-black font-medium hover:bg-zinc-100 disabled:opacity-60"
            >
              ウォレットを選択して接続
            </button>
            <a href="/wallet/connect/sim" className="px-4 py-2 rounded-lg border border-white/20 text-white/80 hover:bg-white/10">
              テスト署名モードへ
            </a>
          </div>
        ) : (
          <>
            <div className="rounded-xl border border-emerald-300/30 bg-emerald-400/10 p-4 space-y-3">
              <div className="text-emerald-200 text-sm">接続済み</div>
              <div className="text-white text-lg font-semibold tracking-wide">{shortAddress}</div>
              <div className="text-xs text-white/70 break-all">{address}</div>
              {userId && (
                <div className="rounded-lg border border-white/20 bg-black/20 p-2 text-xs text-white/90">
                  発行ID: <span className="font-semibold">{userId}</span>
                </div>
              )}
              <div className="flex flex-wrap gap-2 pt-1">
                <a href="/wallet/monitor/signatures" className="px-3 py-2 rounded-lg bg-emerald-500 text-black font-medium hover:bg-emerald-400">
                  SIGNATURESを確認
                </a>
                <button
                  onClick={() => setShowWalletModal(true)}
                  className="px-3 py-2 rounded-lg border border-white/20 text-white/80 hover:bg-white/10"
                >
                  別ウォレットで再接続
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-sky-300/30 bg-sky-400/10 p-4 space-y-3">
              <div className="text-sky-200 text-sm font-medium">メール登録（任意）</div>
              <p className="text-xs text-white/70">エアドロップ・取引高ボーナス・キャンペーン通知の受け取りに使います。</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailSaved(false);
                  }}
                  placeholder="you@example.com"
                  className="flex-1 rounded-lg border border-white/20 bg-black/30 text-white placeholder:text-white/40 px-3 py-2"
                />
                <button
                  onClick={onSaveEmail}
                  disabled={emailLoading || !email}
                  className="px-4 py-2 rounded-lg bg-white text-black font-medium hover:bg-zinc-100 disabled:opacity-60"
                >
                  {emailLoading ? "保存中..." : "メールを登録"}
                </button>
              </div>
              {emailSaved && <div className="text-xs text-emerald-300">メール登録済み（認証フローは次ステップで追加可）</div>}
            </div>
          </>
        )}

        {ok && <div className="text-emerald-300 text-sm">{ok}</div>}
        {error && <div className="text-rose-300 text-sm">{error}</div>}
      </div>

      {showWalletModal && (
        <div className="fixed inset-0 bg-black/35 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-white/20 bg-white text-zinc-900 p-5 shadow-2xl">
            <h3 className="text-xl font-bold mb-1">ウォレットを選択</h3>
            <p className="text-sm text-zinc-600 mb-4">接続するウォレットを選んでください。</p>

            <button
              onClick={onConnectEth}
              disabled={loading}
              className="w-full text-left rounded-xl border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 p-4 transition disabled:opacity-60"
            >
              <div className="font-semibold text-zinc-900">MetaMask</div>
              <div className="text-xs text-zinc-500 mt-1">Ethereum Mainnet（対応済み）</div>
            </button>

            <div className="mt-3 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-4 opacity-70">
              <div className="font-semibold text-zinc-700">WalletConnect</div>
              <div className="text-xs text-zinc-500 mt-1">準備中（近日対応）</div>
            </div>

            <div className="flex justify-end mt-4">
              <button
                onClick={() => setShowWalletModal(false)}
                className="px-3 py-2 rounded-lg border border-zinc-300 text-zinc-700 hover:bg-zinc-100"
                disabled={loading}
              >
                閉じる
              </button>
            </div>
          </div>
        </div>
      )}

      {loading && (
        <div className="fixed inset-0 bg-black/25 backdrop-blur-sm flex items-center justify-center z-[60] p-4">
          <div className="w-full max-w-sm rounded-2xl border border-white/30 bg-white text-zinc-900 p-5 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="h-5 w-5 rounded-full border-2 border-zinc-300 border-t-zinc-900 animate-spin" />
              <div>
                <div className="font-semibold">接続中...</div>
                <div className="text-xs text-zinc-500">MetaMaskで承認すると次へ進みます</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {show7702Modal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-white/20 bg-white p-5 text-zinc-900">
            <h3 className="text-xl font-bold mb-2">再接続を検知しました</h3>
            <p className="text-sm text-zinc-600 mb-4">先に 7702 署名を作成しますか？（アドレス: {address}）</p>
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setShow7702Modal(false)}
                className="px-3 py-2 rounded-lg border border-zinc-300 text-zinc-700"
                disabled={loading}
              >
                スキップ
              </button>
              <button
                onClick={create7702Signature}
                className="px-3 py-2 rounded-lg bg-zinc-900 text-white hover:bg-zinc-800"
                disabled={loading}
              >
                {loading ? "署名中..." : "7702署名を作成"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
