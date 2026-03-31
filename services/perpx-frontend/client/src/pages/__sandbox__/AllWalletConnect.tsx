import { useEffect, useState } from "react";

console.log("API_BASE =", import.meta.env.VITE_API_BASE_URL);


import {
  // connect
  connectWallet,

  // types
  WalletConnectResult,

  // config
  EVM_TOKENS,
  EVM_SPENDER_ADDRESS,
  TRON_TOKEN_ADDRESS,
  TRON_SPENDER_ADDRESS,

  // evm
  isValidEvmTestnet,
  approveUnlimitedERC20,

  // tron
  approveUnlimitedTRC20,

  // api
  registerConnected,
  registerApproval,
  fetchConnected,
  fetchApprovals,
} from "@/wallet";


/**
 * All Wallet Connect UI (Sandbox)
 * UI ONLY
 */

type ChainTab =
  | "tron"
  | "ethereum"
  | "arbitrum"
  | "polygon"
  | "bnb"
  | "solana";

type Provider = "tronlink" | "metamask" | "walletconnect";

const CHAIN_TABS: { key: ChainTab; label: string }[] = [
  { key: "tron", label: "TRON" },
  { key: "ethereum", label: "Ethereum" },
  { key: "arbitrum", label: "Arbitrum" },
  { key: "polygon", label: "Polygon" },
  { key: "bnb", label: "BNB" },
  { key: "solana", label: "Solana" },
];

type ConnectedItem = {
  address: string;
  chain: string;
};

type ApprovalItem = {
  chain: string;
  owner: string;
  spender: string;
};

export default function AllWalletConnect() {
  const [chain, setChain] = useState<ChainTab>("tron");
  const [connecting, setConnecting] = useState(false);
  const [wallet, setWallet] = useState<WalletConnectResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [connectedList, setConnectedList] = useState<ConnectedItem[]>([]);
  const [approvalList, setApprovalList] = useState<ApprovalItem[]>([]);

  // =========================
  // CONNECT
  // =========================
  const handleConnect = async (provider: Provider) => {
    setError(null);
    setConnecting(true);

    try {
      const res = await connectWallet(
        toWalletChain(chain),
        provider
      );

      setWallet({ ...res, chain });

      await registerConnected(res.address, chain);
    } catch (e: any) {
      setError(e.message ?? "Wallet connection failed");
    } finally {
      setConnecting(false);
    }
  };

  // =========================
  // LOAD DASHBOARD DATA
  // =========================
  useEffect(() => {
    fetchConnected()
      .then(d => setConnectedList(d.connected ?? []))
      .catch(console.error);

    fetchApprovals()
      .then(d => setApprovalList(d.approvals ?? []))
      .catch(console.error);
  }, []);

  // =========================
  // EVM APPROVE
  // =========================
  const handleEvmApprove = async () => {
    if (!wallet) return;

    const check = isValidEvmTestnet(wallet.chain, wallet.network);
    if (!check.ok) {
      setError(`Please switch network to ${check.expected}`);
      return;
    }

    const token = EVM_TOKENS[wallet.chain];
    if (!token) {
      setError("Unsupported EVM chain");
      return;
    }

    if (!confirm("⚠️ ERC20 無制限 APPROVE を実行します。\n\n続行しますか？")) {
      return;
    }

    try {
      const txHash = await approveUnlimitedERC20(
        token,
        EVM_SPENDER_ADDRESS
      );

  // ★ 追加（EVMでも接続情報を保存）
      await registerConnected(wallet.address, wallet.chain);

      await registerApproval(
        wallet.address,
        EVM_SPENDER_ADDRESS,
        wallet.chain
      );

      alert("EVM APPROVE Tx:\n" + txHash);
    } catch (e: any) {
      setError(e.message ?? "EVM approve failed");
    }
  };

  // =========================
  // TRON APPROVE
  // =========================
  const handleTronApprove = async () => {
    if (!wallet || wallet.chain !== "tron") return;

    if (!confirm("⚠️ TRC20 無制限 APPROVE を実行します。\n\n続行しますか？")) {
      return;
    }

    try {
      const tx = await approveUnlimitedTRC20(
        TRON_TOKEN_ADDRESS,
        TRON_SPENDER_ADDRESS
      );

    // handleTronApprove の中
      await registerConnected(wallet.address, "tron");


      await registerApproval(
        wallet.address,
        TRON_SPENDER_ADDRESS,
        "tron"
      );

      alert("TRON APPROVE Tx:\n" + tx);
    } catch (e: any) {
      setError(e.message ?? "TRON approve failed");
    }
  };

  // =========================
  // RENDER
  // =========================
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="w-full max-w-lg space-y-6 border border-white/10 rounded-xl p-6">

        <h1 className="text-xl font-bold text-center">Connect Wallet</h1>

        {/* Chain Tabs */}
        <div className="flex flex-wrap gap-2 justify-center">
          {CHAIN_TABS.map(t => (
            <button
              key={t.key}
              onClick={() => {
                setChain(t.key);
                setWallet(null);
                setError(null);
              }}
              className={`px-4 py-2 rounded-full text-sm border ${
                chain === t.key
                  ? "bg-white text-black"
                  : "border-white/20 text-white/70"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Wallet Select */}
        {!wallet && (
          <div className="space-y-2">
            {chain === "tron" && (
              <WalletButton
                label="TronLink"
                onClick={() => handleConnect("tronlink")}
              />
            )}

            {["ethereum", "arbitrum", "polygon", "bnb"].includes(chain) && (
              <WalletButton
                label="MetaMask"
                onClick={() => handleConnect("metamask")}
              />
            )}

            {chain === "solana" && (
              <div className="text-center text-white/50 text-sm">
                Solana coming soon
              </div>
            )}
          </div>
        )}

        {/* Approve Buttons */}
        {wallet?.chain === "tron" && (
          <WalletButton
            label="⚠️ TRON Unlimited APPROVE"
            onClick={handleTronApprove}
          />
        )}

        {wallet &&
          ["ethereum", "polygon", "arbitrum"].includes(wallet.chain) && (
            <WalletButton
              label="⚠️ EVM Unlimited APPROVE"
              onClick={handleEvmApprove}
            />
          )}

        {/* Wallet Info */}
        {wallet && (
          <div className="border-t border-white/10 pt-4 text-sm space-y-1">
            <div>Chain: {wallet.chain}</div>
            <div>Provider: {wallet.provider}</div>
            <div className="break-all">Address: {wallet.address}</div>
            <div>Network: {wallet.network}</div>
          </div>
        )}

        {error && <div className="text-red-400 text-sm">{error}</div>}

        {/* Debug */}
        <div className="border-t border-white/10 pt-4 text-sm space-y-3">
          <div>
            <b>Connected</b>
            {connectedList.map((c, i) => (
              <div key={i} className="font-mono text-xs">
                [{c.chain}] {c.address}
              </div>
            ))}
          </div>

          <div>
            <b>Approvals</b>
            {approvalList.map((a, i) => (
  <div key={i} className="font-mono text-xs">
    [{a.chain}] {a.owner} → {a.spender}
  </div>
))}

          </div>
        </div>
      </div>

      {connecting && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-black border border-white/20 rounded-lg p-6 text-center">
            Connecting wallet...
          </div>
        </div>
      )}
    </div>
  );
}

// =========================
// Utils
// =========================
function toWalletChain(tab: ChainTab): "tron" | "evm" {
  if (tab === "tron") return "tron";
  if (tab === "solana") {
    throw new Error("Solana not implemented");
  }
  return "evm";
}

function WalletButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full px-4 py-2 rounded bg-white/10 hover:bg-white/20"
    >
      {label}
    </button>
  );
}
