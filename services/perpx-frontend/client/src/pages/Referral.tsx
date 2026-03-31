import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/contexts/LanguageContext";
import { useWallet } from "@/contexts/WalletContext";
import { loadStatsConfig } from "@/lib/statsConfigStore";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Copy, ExternalLink } from "lucide-react";

export default function Referral() {
  const { t } = useLanguage();
  const { isConnected } = useWallet();
  const config = loadStatsConfig();

  const totalVolume = config.users * config.days * config.volumeFactor * 1200;
  const rewards = totalVolume * 0.015;
  const friends = Math.round(config.users * 0.08);
  const tradedFriends = Math.round(friends * config.activeRatio);
  const code = `PERPX-${String(config.users).slice(-5)}`;
  const link = `https://front.dex-template.com/ref/${code}`;

  return (
    <div className="min-h-screen bg-background">
      

      <main className="container mx-auto px-3 sm:px-4 lg:px-6 py-6 sm:py-8 lg:py-12">
                {!isConnected && (
          <div className="mb-6 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
            Wallet未接続でも推定データを表示中（接続すると紹介実績が反映）
          </div>
        )}
        {/* Hero Section */}
        <div className="mb-8 sm:mb-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2 sm:mb-3">
                {t('referral.title')}
              </h1>
              <p className="text-sm sm:text-base text-white/70 mb-4">
                {t('referral.subtitle')}
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
              >
                {t('referral.learnMore')}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <div className="hidden sm:block">
              <img
                src="/logo-horizontal.png"
                alt="Referral"
                className="w-48 sm:w-60 md:w-64 opacity-80"
              />
            </div>
          </div>
        </div>

        {/* Invite & Summary Cards */}
        <div className="grid gap-4 sm:gap-6 md:gap-8 lg:grid-cols-2 mb-8 sm:mb-12">
          {/* Invite Now Card */}
          <Card className="glass-card border-white/10">
            <CardHeader className="border-b border-white/10">
              <CardTitle className="text-base sm:text-lg text-white">{t('referral.inviteNow')}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-white/60 mb-1">{t('referral.youReceive')}</div>
                  <div className="text-primary font-semibold">{(config.volumeFactor * 100).toFixed(1)}%</div>
                </div>
                <div>
                  <div className="text-white/60 mb-1">{t('referral.inviteeReceive')}</div>
                  <div className="text-primary font-semibold">{(config.volumeFactor * 50).toFixed(1)}%</div>
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm text-white/80">{t('referral.code')}</label>
                    <button className="text-white/60 hover:text-white transition-colors">
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Input
                      value={code}
                      readOnly
                      className="bg-card border-white/10 text-white/60 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm text-white/80">{t('referral.link')}</label>
                    <button className="text-white/60 hover:text-white transition-colors">
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Input
                      value={link}
                      readOnly
                      className="bg-card border-white/10 text-white/60 text-sm"
                    />
                  </div>
                </div>
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                Share referral link
              </Button>
            </CardContent>
          </Card>

          {/* Summary Card */}
          <Card className="glass-card border-white/10">
            <CardHeader className="border-b border-white/10">
              <CardTitle className="text-base sm:text-lg text-white">{t('referral.summary')}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6">
              <dl className="grid grid-cols-1 gap-4 sm:gap-6">
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-white/60">{t('referral.totalVolume')}</dt>
                  <dd className="text-sm text-white font-semibold">
                    ${totalVolume.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-white/60">{t('referral.rewards')}</dt>
                  <dd className="text-sm text-white font-semibold">
                    ${rewards.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-white/60">{t('referral.friends')}</dt>
                  <dd className="text-sm text-white font-semibold">
                    {friends.toLocaleString()}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-white/60">Friends who traded</dt>
                  <dd className="text-sm text-white font-semibold">
                    {tradedFriends.toLocaleString()}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </div>

        {/* Referral Tiers */}
        <Card className="glass-card border-white/10 mb-8 sm:mb-12">
          <CardHeader className="border-b border-white/10">
            <CardTitle className="text-base sm:text-lg text-white">{t('referral.tiers')}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-white/10 hover:bg-transparent">
                     <TableHead className="text-white/60 text-xs sm:text-sm">{t('referral.tier')}</TableHead>
                    <TableHead className="text-white/60 text-xs sm:text-sm">{t('referral.commission')}</TableHead>
                    <TableHead className="text-white/60 text-xs sm:text-sm">{t('referral.tradingVolume')}</TableHead>
                    <TableHead className="text-white/60 text-xs sm:text-sm">Friend Discount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="border-white/10 hover:bg-white/5">
                    <TableCell className="text-white text-xs sm:text-sm">Tier 1</TableCell>
                    <TableCell className="text-white/80 text-xs sm:text-sm">≥ $0</TableCell>
                    <TableCell className="text-primary text-xs sm:text-sm">10%</TableCell>
                    <TableCell className="text-green-500 text-xs sm:text-sm">5%</TableCell>
                  </TableRow>
                  <TableRow className="border-white/10 hover:bg-white/5">
                    <TableCell className="text-white text-xs sm:text-sm">Tier 2</TableCell>
                    <TableCell className="text-white/80 text-xs sm:text-sm">≥ $100K</TableCell>
                    <TableCell className="text-primary text-xs sm:text-sm">15%</TableCell>
                    <TableCell className="text-green-500 text-xs sm:text-sm">7%</TableCell>
                  </TableRow>
                  <TableRow className="border-white/10 hover:bg-white/5">
                    <TableCell className="text-white text-xs sm:text-sm">Tier 3</TableCell>
                    <TableCell className="text-white/80 text-xs sm:text-sm">≥ $500K</TableCell>
                    <TableCell className="text-primary text-xs sm:text-sm">20%</TableCell>
                    <TableCell className="text-green-500 text-xs sm:text-sm">10%</TableCell>
                  </TableRow>
                  <TableRow className="border-white/10 hover:bg-white/5">
                    <TableCell className="text-white text-xs sm:text-sm">Tier 4</TableCell>
                    <TableCell className="text-white/80 text-xs sm:text-sm">≥ $1M</TableCell>
                    <TableCell className="text-primary text-xs sm:text-sm">25%</TableCell>
                    <TableCell className="text-green-500 text-xs sm:text-sm">12%</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Referral List */}
        <Card className="glass-card border-white/10">
          <CardHeader className="border-b border-white/10">
            <CardTitle className="text-base sm:text-lg text-white">{t('referral.list')}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-white/10 hover:bg-transparent">
                    <TableHead className="text-white/60 text-xs sm:text-sm">Address</TableHead>
                    <TableHead className="text-white/60 text-xs sm:text-sm">Volume (USDT)</TableHead>
                    <TableHead className="text-white/60 text-xs sm:text-sm">Your rewards (USDT)</TableHead>
                    <TableHead className="text-white/60 text-xs sm:text-sm">Date joined</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-12 text-white/60 text-sm">
                      Please connect your wallet first
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

