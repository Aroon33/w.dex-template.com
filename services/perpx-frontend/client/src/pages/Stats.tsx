import { useEffect, useMemo, useState } from "react";
import { TrendingUp, TrendingDown, BarChart3 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { loadStatsConfig } from "@/lib/statsConfigStore";

type TickerMap = Record<string, number>;

const SYMBOLS = ["BTCUSDT", "ETHUSDT", "SOLUSDT", "XRPUSDT", "DOGEUSDT"];

function fmtMoney(v: number) {
  if (v >= 1_000_000_000) return `$${(v / 1_000_000_000).toFixed(2)}B`;
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(2)}M`;
  return `$${v.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
}

export default function Stats() {
  const { t } = useLanguage();
  const [tickers, setTickers] = useState<TickerMap>({});
  const config = loadStatsConfig();

  useEffect(() => {
    const load = async () => {
      const next: TickerMap = {};
      await Promise.all(
        SYMBOLS.map(async (s) => {
          try {
            const res = await fetch(`https://api.binance.com/api/v3/ticker/price?symbol=${s}`);
            const json = await res.json();
            next[s] = Number(json?.price ?? 0);
          } catch {
            next[s] = 0;
          }
        })
      );
      setTickers(next);
    };
    load();
  }, []);

  const model = useMemo(() => {
    const ref = tickers[config.referenceSymbol] ?? 0;
    const volume24h = ref * config.users * config.volumeFactor;
    const totalVolume = volume24h * config.days;
    const activeTraders = Math.round(config.users * config.activeRatio);
    const totalTrades = Math.round(activeTraders * config.tradeFactor);
    const openInterest = volume24h * 0.26;
    return { ref, volume24h, totalVolume, activeTraders, totalTrades, openInterest };
  }, [tickers, config]);

  const stats = [
    { labelKey: "stats.volume24h", value: fmtMoney(model.volume24h), change: "+--", trend: "up" },
    { labelKey: "stats.totalVolume", value: fmtMoney(model.totalVolume), change: "+--", trend: "up" },
    { labelKey: "stats.totalUsers", value: config.users.toLocaleString(), change: "+--", trend: "up" },
    { labelKey: "stats.openInterest", value: fmtMoney(model.openInterest), change: "--", trend: "down" },
    { labelKey: "stats.totalTrades", value: model.totalTrades.toLocaleString(), change: "+--", trend: "up" },
    { labelKey: "stats.activeTraders", value: model.activeTraders.toLocaleString(), change: "+--", trend: "up" },
  ];

  const topMarkets = [
    { pair: "BTC/USDT", symbol: "BTCUSDT", share: 0.36 },
    { pair: "ETH/USDT", symbol: "ETHUSDT", share: 0.24 },
    { pair: "SOL/USDT", symbol: "SOLUSDT", share: 0.16 },
    { pair: "XRP/USDT", symbol: "XRPUSDT", share: 0.13 },
    { pair: "DOGE/USDT", symbol: "DOGEUSDT", share: 0.11 },
  ].map((m) => ({
    ...m,
    price: tickers[m.symbol] ?? 0,
    volume: model.volume24h * m.share,
  }));

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">{t("stats.title")}</h1>
          <p className="text-white/60">{t("stats.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="glass-card rounded-xl p-6 border border-white/10">
              <div className="flex items-start justify-between mb-4">
                <div className="text-sm text-white/60">{t(stat.labelKey)}</div>
                {stat.trend === "up" ? (
                  <TrendingUp className="h-5 w-5 text-green-500" />
                ) : (
                  <TrendingDown className="h-5 w-5 text-red-500" />
                )}
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-xs text-white/50">Model: Price × Users × Volume</div>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-xl p-6 mb-8 border border-white/10">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            {t("stats.topMarkets")}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-sm font-medium text-white/60">{t("stats.pair")}</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-white/60">{t("stats.price")}</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-white/60">{t("stats.volume24h")}</th>
                </tr>
              </thead>
              <tbody>
                {topMarkets.map((market) => (
                  <tr key={market.pair} className="border-b border-white/5">
                    <td className="py-4 px-4 text-white font-medium">{market.pair}</td>
                    <td className="py-4 px-4 text-right text-white">
                      {market.price ? `$${market.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}` : "--"}
                    </td>
                    <td className="py-4 px-4 text-right text-white">{fmtMoney(market.volume)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
