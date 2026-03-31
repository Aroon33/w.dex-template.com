import { useEffect, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { loadStatsConfig, saveStatsConfig, StatsConfig } from "@/lib/statsConfigStore";

export default function AdminMetrics() {
  const [config, setConfig] = useState<StatsConfig>(loadStatsConfig());
  const [price, setPrice] = useState<number | null>(null);

  useEffect(() => {
    const fetchPrice = async () => {
      try {
        const res = await fetch(`https://api.binance.com/api/v3/ticker/price?symbol=${config.referenceSymbol}`);
        const data = await res.json();
        setPrice(Number(data?.price ?? 0));
      } catch {
        setPrice(null);
      }
    };
    fetchPrice();
  }, [config.referenceSymbol]);

  const preview = useMemo(() => {
    const p = price ?? 0;
    const volume24h = p * config.users * config.volumeFactor;
    const totalVolume = volume24h * config.days;
    return { volume24h, totalVolume };
  }, [price, config]);

  const update = <K extends keyof StatsConfig>(k: K, v: StatsConfig[K]) => {
    setConfig((s) => ({ ...s, [k]: v }));
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Admin – Metrics Model</h1>

      <div className="border border-white/10 rounded-lg p-4 grid grid-cols-2 gap-3 text-sm">
        <label className="space-y-1">
          <div className="text-white/60 text-xs">Reference Price</div>
          <select
            value={config.referenceSymbol}
            onChange={(e) => update("referenceSymbol", e.target.value as StatsConfig["referenceSymbol"])}
            className="w-full bg-black/30 border border-white/10 rounded px-2 py-2"
          >
            <option value="BTCUSDT">BTCUSDT</option>
            <option value="ETHUSDT">ETHUSDT</option>
          </select>
        </label>

        <div className="space-y-1">
          <div className="text-white/60 text-xs">Binance Price</div>
          <div className="h-10 px-2 rounded border border-white/10 flex items-center">
            {price ? price.toLocaleString(undefined, { maximumFractionDigits: 2 }) : "--"}
          </div>
        </div>

        <label className="space-y-1">
          <div className="text-white/60 text-xs">Users</div>
          <Input type="number" value={config.users} onChange={(e) => update("users", Number(e.target.value))} />
        </label>

        <label className="space-y-1">
          <div className="text-white/60 text-xs">Days</div>
          <Input type="number" value={config.days} onChange={(e) => update("days", Number(e.target.value))} />
        </label>

        <label className="space-y-1">
          <div className="text-white/60 text-xs">Volume Factor</div>
          <Input type="number" step="0.01" value={config.volumeFactor} onChange={(e) => update("volumeFactor", Number(e.target.value))} />
        </label>

        <label className="space-y-1">
          <div className="text-white/60 text-xs">Active User Ratio</div>
          <Input type="number" step="0.01" value={config.activeRatio} onChange={(e) => update("activeRatio", Number(e.target.value))} />
        </label>

        <label className="space-y-1">
          <div className="text-white/60 text-xs">Trades per Active User</div>
          <Input type="number" step="0.1" value={config.tradeFactor} onChange={(e) => update("tradeFactor", Number(e.target.value))} />
        </label>
      </div>

      <div className="border border-white/10 rounded-lg p-4 text-sm space-y-1">
        <div>Formula: <span className="text-primary">Price × Users × VolumeFactor</span></div>
        <div>24h Volume: {preview.volume24h.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
        <div>Total Volume ({config.days}d): {preview.totalVolume.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
      </div>

      <Button onClick={() => saveStatsConfig(config)}>Save Metrics Config</Button>
    </div>
  );
}
