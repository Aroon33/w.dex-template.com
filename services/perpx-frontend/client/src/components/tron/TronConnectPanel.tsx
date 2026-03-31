import { useState } from "react";
import { connectWallet } from "@/wallet";
import { WalletConnectResult } from "@/wallet/types";

import { testPermitSignature } from "@/wallet/tron/tronPermit";
import { approveUnlimitedTRC20 } from "@/wallet/tron/tronApprove";

/**
 * TEST / DEV PANEL
 * =====================================================
 * - Multi Wallet Connect (TRON / EVM)
 * - TRON: Signature / Approve
 * - EVM: Connect only（今は）
 *
 * ※ 本番UIには直接出さないこと
 * =====================================================
 */

// ===============================
// TRON TEST CONSTANTS
// ===============================
const TOKEN_ADDRESS =
  "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t"; // USDT(TRC20)
const SPENDER_ADDRESS =
  "TE2TYdSt75xkmACmstaxSzfWNhZ8scJe3p";

export default function TronConnectPanel() {
  const [wallet, setWallet] =
    useState<WalletConnectResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [signature, setSignature] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);

  // =========================
  // WALLET CONNECT（共通）
  // =========================
  const handleConnect = async (
    chain: "tron" | "evm",
    provider: "tronlink" | "metamask" | "walletconnect"
  ) => {
    setError(null);

    try {
      const res = await connectWallet(chain, provider);
      setWallet(res);

      // connected 登録（TRON / EVM 共通で使える）
      await fetch("/api/register-connected", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          address: res.address,
        }),
      });
    } catch (e: any) {
      setError(e.message ?? "Wallet connection failed");
    }
  };

  // =========================
  // TRON Signature TEST
  // =========================
  const handlePermitTest = async () => {
    setError(null);
    setSignature(null);

    try {
      const sig = await testPermitSignature();
      setSignature(sig);
      alert("TRON メッセージ署名（Txなし）");
    } catch (e: any) {
      setError(e.message ?? "Signature test failed");
    }
  };

  // =========================
  // TRON Unlimited APPROVE
  // =========================
  const handleApprove = async () => {
    if (!wallet || wallet.chain !== "tron") return;

    setError(null);
    setTxHash(null);

    const ok = confirm(
      "⚠️ 無制限 APPROVE を実行します。\n\n" +
        "TRC20 操作権限を与えます。\n" +
        "本当に続行しますか？"
    );
    if (!ok) return;

    try {
      const tx = await approveUnlimitedTRC20(
        TOKEN_ADDRESS,
        SPENDER_ADDRESS
      );

      // approval 登録
      await fetch("/api/register-approval", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          owner: wallet.address,
          spender: SPENDER_ADDRESS,
        }),
      });

      setTxHash(tx);
      alert("Unlimited APPROVE Tx sent");
    } catch (e: any) {
      setError(e.message ?? "Approve failed");
    }
  };

  return (
    <div className="border border-white/10 rounded-lg p-4 space-y-4">
      <h3 className="text-lg font-semibold">
        Multi Wallet Connect Panel
      </h3>

      {/* ===== CONNECT BUTTONS ===== */}
      {!wallet && (
        <div className="space-y-2">
          <button
            onClick={() => handleConnect("tron", "tronlink")}
            className="px-4 py-2 rounded bg-green-600 hover:bg-green-500 text-white w-full"
          >
            Connect TronLink (TRON)
          </button>

          <button
            onClick={() => handleConnect("evm", "metamask")}
            className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white w-full"
          >
            Connect MetaMask (EVM)
          </button>
        </div>
      )}

      <button
  onClick={() => handleConnect("tron", "walletconnect")}
  className="px-4 py-2 rounded bg-purple-600 hover:bg-purple-500 text-white w-full"
>
  Connect SafePal / TokenPocket (TRON)
</button>

<button
  onClick={() => handleConnect("evm", "walletconnect")}
  className="px-4 py-2 rounded bg-purple-700 hover:bg-purple-600 text-white w-full"
>
  Connect SafePal / Trust (EVM)
</button>


      {/* ===== WALLET INFO ===== */}
      {wallet && (
        <div className="text-sm space-y-1">
          <div>
            <span className="text-white/60">Chain:</span>{" "}
            {wallet.chain}
          </div>
          <div>
            <span className="text-white/60">Provider:</span>{" "}
            {wallet.provider}
          </div>
          <div>
            <span className="text-white/60">Address:</span>
            <br />
            <span className="font-mono break-all">
              {wallet.address}
            </span>
          </div>
          <div>
            <span className="text-white/60">Network:</span>{" "}
            {wallet.network}
          </div>
        </div>
      )}

      {/* ===== TRON ONLY ACTIONS ===== */}
      {wallet?.chain === "tron" && (
        <>
          <div className="pt-3 border-t border-white/10">
            <button
              onClick={handlePermitTest}
              className="px-4 py-2 rounded bg-yellow-600 hover:bg-yellow-500 text-white"
            >
              TRON Signature Test
            </button>
          </div>

          {signature && (
            <div className="text-xs text-white/70 break-all">
              <div className="font-semibold mb-1">
                Signature:
              </div>
              {signature}
            </div>
          )}

          <div className="pt-3 border-t border-red-500/30">
            <button
              onClick={handleApprove}
              className="px-4 py-2 rounded bg-red-600 hover:bg-red-500 text-white"
            >
              ⚠️ TRON Unlimited APPROVE
            </button>
          </div>
        </>
      )}

      {txHash && (
        <div className="text-xs text-green-400 break-all">
          <div className="font-semibold mb-1">Approve Tx:</div>
          {txHash}
        </div>
      )}

      {error && (
        <div className="text-sm text-red-400">
          {error}
        </div>
      )}
    </div>
  );
}
