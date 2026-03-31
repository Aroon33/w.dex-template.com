import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useWallet } from "@/contexts/WalletContext";
import { loadStatsConfig } from "@/lib/statsConfigStore";
import { useEffect, useMemo, useState } from "react";
import {
  TrendingUp,
  DollarSign,
  Award,
  BarChart3,
} from "lucide-react";

export default function Dashboard() {
  const { t } = useLanguage();
  const { isConnected } = useWallet();
  const config = loadStatsConfig();
  const [refPrice, setRefPrice] = useState<number>(0);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`https://api.binance.com/api/v3/ticker/price?symbol=${config.referenceSymbol}`);
        const json = await res.json();
        setRefPrice(Number(json?.price ?? 0));
      } catch {
        setRefPrice(0);
      }
    };
    load();
  }, [config.referenceSymbol]);

  const model = useMemo(() => {
    const totalVolume = refPrice * config.users * config.volumeFactor * config.days;
    const pnl = totalVolume * 0.012;
    const points = Math.round(config.users * config.activeRatio * 10);
    const rank = Math.max(1, Math.round(500000 / Math.max(config.users, 1)));
    return { totalVolume, pnl, points, rank };
  }, [refPrice, config]);

  return (
    <div className="min-h-screen bg-background">
      {/* */}

      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
        {!isConnected && (
          <div className="mb-6 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
            Wallet未接続でも推定データを表示中（接続すると個人データも表示）
          </div>
        )}
                {/* Stage Header - AsterDEX Style */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                {t('dashboard.stage')} 3 • <span className="text-primary">{t('dashboard.dawn')}</span>
              </h1>
              <p className="text-sm sm:text-base text-white/70">
                {t('dashboard.subtitle')}
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-4 mb-6 sm:mb-8">
          <Card className="glass-card border-white/10">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <DollarSign className="h-5 w-5 text-primary" />
                </div>
              </div>
              <div className="text-xs sm:text-sm text-white/60 mb-1">{t('dashboard.totalVolume')}</div>
              <div className="text-lg sm:text-2xl font-bold text-white">${model.totalVolume.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/10">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                </div>
              </div>
              <div className="text-xs sm:text-sm text-white/60 mb-1">{t('dashboard.pnl')}</div>
              <div className="text-lg sm:text-2xl font-bold text-green-500">${model.pnl.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/10">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Award className="h-5 w-5 text-primary" />
                </div>
              </div>
              <div className="text-xs sm:text-sm text-white/60 mb-1">{t('dashboard.points')}</div>
              <div className="text-lg sm:text-2xl font-bold text-white">{model.points.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/10">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <BarChart3 className="h-5 w-5 text-primary" />
                </div>
              </div>
               <div className="text-xs sm:text-sm text-white/60 mb-1">{t('dashboard.rank')}</div>
              <div className="text-lg sm:text-2xl font-bold text-white">#{model.rank}</div>
            </CardContent>
          </Card>
        </div>

        {/* Empty State */}
        <Card className="glass-card border-white/10">
          <CardContent className="p-8 sm:p-12 text-center">
            <div className="mb-4">
              <BarChart3 className="h-12 w-12 sm:h-16 sm:w-16 text-white/20 mx-auto" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">No Trading Activity</h3>
            <p className="text-sm sm:text-base text-white/60 mb-6">
              Connect your wallet and start trading to see your dashboard statistics
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

