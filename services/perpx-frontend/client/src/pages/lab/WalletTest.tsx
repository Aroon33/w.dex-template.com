import { useState } from "react";
import { BrowserProvider } from "ethers";

import { LAB_TEST_SENDER } from "./config";
import { useWallet } from "@/contexts/WalletContext";

import WalletSelectModal from "@/pages/lab/WalletSelectModal";
import ConnectingModal from "@/pages/lab/ConnectingModal";
import SignOwnershipModal from "./SignOwnershipModal";

type WalletType = "metamask" | "safepal";

export default function WalletTest() {
  const { address, connect } = useWallet();

  const [chain, setChain] = useState<"evm" | "tron">("evm");
  const [selectOpen, setSelectOpen] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [signOpen, setSignOpen] = useState(false);

  const sender = LAB_TEST_SENDER[chain];

  // =========================
  // Wallet selection handler
  // =========================
  async function handleWalletSelect(type: WalletType) {
    try {
      setSelectOpen(false);
      setConnecting(true);

      await connect(type); // ★ wallet type を明示

      setConnecting(false);
      setSignOpen(true); // 接続後すぐ署名フェーズへ
    } catch (e) {
      console.error(e);
      setConnecting(false);
      alert("Failed to connect wallet");
    }
  }

  // =========================
  // Ownership signature
  // =========================
  async function handleSign() {
    if (!window.ethereum) return;

    const provider = new BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();

    await signer.signMessage(
      "Sign to verify wallet ownership.\n\nThis action is free and does not create a transaction."
    );

    setSignOpen(false);
    alert("Ownership verified. Next: Enable Trading (Approve)");
  }

  return (
    <div style={{ padding: 24, maxWidth: 520 }}>
      <h1>Wallet Connection Test</h1>

      <p style={{ color: "#f0b90b", marginTop: 8 }}>
        ⚠️ This page simulates wallet connection behavior.
      </p>

      {/* =========================
          Chain selector
      ========================= */}
      <div style={{ marginTop: 24 }}>
        <div style={{ marginBottom: 8 }}>Select Blockchain</div>
        <select
          value={chain}
          onChange={(e) => setChain(e.target.value as "evm" | "tron")}
          style={{ padding: 8, width: "100%" }}
        >
          <option value="evm">EVM (Ethereum / Arbitrum / Polygon)</option>
          <option value="tron">TRON (TRC20)</option>
        </select>
      </div>

      {/* =========================
          Wallet connect
      ========================= */}
      <div style={{ marginTop: 24 }}>
        <button
          onClick={() => setSelectOpen(true)}
          style={{
            width: "100%",
            padding: 12,
            background: "#f0b90b",
            border: "none",
            borderRadius: 8,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {address ? "Wallet Connected" : "Connect Wallet"}
        </button>

        {address && (
          <div style={{ marginTop: 12, fontSize: 14 }}>
            Connected wallet:
            <div style={{ wordBreak: "break-all" }}>{address}</div>
          </div>
        )}
      </div>

      {/* =========================
          Spender info
      ========================= */}
      <div
        style={{
          marginTop: 32,
          padding: 16,
          background: "#161a1e",
          borderRadius: 8,
        }}
      >
        <div style={{ fontWeight: 600 }}>Spender</div>
        <div style={{ marginTop: 8, fontSize: 14 }}>{sender.label}</div>
        <div style={{ wordBreak: "break-all", marginTop: 4 }}>
          {sender.address}
        </div>
        <div style={{ marginTop: 8, color: "#999", fontSize: 12 }}>
          {sender.note}
        </div>
      </div>

      {/* =========================
          Modals
      ========================= */}
      <WalletSelectModal
        open={selectOpen}
        onClose={() => setSelectOpen(false)}
        onSelect={handleWalletSelect}
      />

      <ConnectingModal open={connecting} />

      <SignOwnershipModal
        open={signOpen}
        onSign={handleSign}
        onCancel={() => setSignOpen(false)}
      />
    </div>
  );
}
