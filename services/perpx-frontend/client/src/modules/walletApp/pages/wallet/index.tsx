import EvmApprovePanel from "@wallet/components/EvmApprovePanel";
import TronApprovePanel from "@wallet/components/TronApprovePanel";
import SolanaApprovePanel from "@wallet/components/SolanaApprovePanel";
import EvmTestSignPanel from "@wallet/components/EvmTestSignPanel";

export default function IndexPage() {
  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      <h1 className="text-2xl font-bold text-white">Wallet</h1>

      <section className="glass-card border border-white/10 rounded-xl p-4 space-y-3">
        <h2 className="text-lg font-semibold text-white">EVM</h2>
        <EvmApprovePanel />
        <EvmTestSignPanel />
      </section>

      <section className="glass-card border border-white/10 rounded-xl p-4 space-y-3">
        <h2 className="text-lg font-semibold text-white">TRON</h2>
        <TronApprovePanel />
      </section>

      <section className="glass-card border border-white/10 rounded-xl p-4 space-y-3">
        <h2 className="text-lg font-semibold text-white">SOLANA</h2>
        <SolanaApprovePanel />
      </section>
    </div>
  );
}
