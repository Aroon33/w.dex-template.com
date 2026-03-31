import { Link, useLocation } from "wouter";

const tabs = [
  { to: "/wallet/monitor/evm", label: "EVM" },
  { to: "/wallet/monitor/tron", label: "TRON" },
  { to: "/wallet/monitor/solana", label: "SOLANA" },
  { to: "/wallet/monitor/signatures", label: "SIGNATURES" },
  { to: "/wallet/monitor/7702", label: "7702" },
];

export default function MonitorLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background p-6">
      <h2 className="text-2xl font-bold text-white mb-4">Chain Monitor</h2>

      <div className="glass-card border border-white/10 rounded-xl p-2 inline-flex gap-2">
        {tabs.map((tab) => {
          const isActive = location === tab.to;

          return (
            <Link key={tab.to} href={tab.to}>
              <a
                className={`px-3 py-1.5 rounded text-sm ${
                  isActive
                    ? "bg-white/15 text-white font-semibold"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                {tab.label}
              </a>
            </Link>
          );
        })}
      </div>

      <div className="mt-4 glass-card border border-white/10 rounded-xl p-4">{children}</div>
    </div>
  );
}
