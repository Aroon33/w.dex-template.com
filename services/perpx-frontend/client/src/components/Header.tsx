/**
 * =====================================================
 * Unified Header Component (FINAL – BUILD SAFE)
 * =====================================================
 */

import { Link, useLocation } from "wouter";
import { Menu, X, Globe, Check, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

import { useLanguage } from "@/contexts/LanguageContext";
import { useWallet } from "@/contexts/WalletContext";
import { useAccount } from "@/contexts/AccountContext";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import ConnectModal from "@/modules/walletApp/flows/connect/ConnectModal";
import type { WalletType } from "@/modules/walletApp/types/wallet";

export default function Header() {
  /* ======================
     State
  ====================== */
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
  const [awaitingInlineConnect, setAwaitingInlineConnect] = useState(false);
  const [showTxWaitNotice, setShowTxWaitNotice] = useState(false);
  const [selectedWalletType, setSelectedWalletType] = useState<WalletType>("EVM");

  type WalletTab = "deposit" | "withdraw";
  const [walletTab, setWalletTab] = useState<WalletTab>("deposit");

  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");

  const [location] = useLocation();

  /* ======================
     Contexts
  ====================== */
  const { language, setLanguage, t } = useLanguage();
  const { address, isConnected, disconnect } = useWallet();
  const {
  availableBalance,
  walletTokenBalance,
  deposit,
  withdraw,
  isDepositing,
  isWithdrawing,
} = useAccount();


  /* ======================
     Page Flags
  ====================== */
  const isHomePage = location === "/";
  const isLegalPage =
    location.startsWith("/privacy") || location.startsWith("/terms");

  /* ======================
     Navigation
  ====================== */
  const navItems = [
    { label: "Perpetual", href: "/trade/new" },
    { label: "Portfolio", href: "/dashboard" },
    { label: "Referral", href: "/referral" },
    { label: "Rewards", href: "/rewards" },
    { label: "Earn", href: "/earn" },
    { label: "Stake", href: "/stake" },
    { label: "Stats", href: "/stats" },
  ];

  const moreItems = [
    { label: "Trade", href: "/trade" },
    { label: "Wallet", href: "/wallet" },
    { label: "Monitor", href: "/wallet/monitor" },
    { label: "Admin Metrics", href: "/admin/metrics" },
    { label: "Admin Feeds", href: "/admin/feeds" },
    { label: "Admin Pairs", href: "/admin/pairs" },
    { label: "Admin Pricing", href: "/admin/pricing" },
    { label: "Feedback", href: "/feedback" },
    { label: "VIP", href: "/vip" },
    { label: "API", href: "/api" },
    { label: "Documentation", href: "/docs" },
    { label: "Blog", href: "/blog" },
    {
      label: "Discord",
      href: "https://discord.gg/perpx",
      external: true,
    },
  ];

  /* ======================
     Language
  ====================== */
  const languageNames = {
    en: "English",
    jp: "日本語",
    cn: "中文",
  };

  /* ======================
     Handlers
  ====================== */
  const handleDeposit = async () => {
    if (!depositAmount || Number(depositAmount) <= 0) return;
    if (!address) return;

    try {
      await deposit(depositAmount);
      setDepositAmount("");
    } catch (e) {
      console.error(e);
    }
  };

  const handleWithdraw = async () => {
    if (!withdrawAmount || Number(withdrawAmount) <= 0) return;
    if (!address) return;

    try {
      await withdraw(withdrawAmount);
      setWithdrawAmount("");
    } catch (e) {
      console.error(e);
    }
  };

  const formatAddress = (addr: string) =>
    `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  useEffect(() => {
    if (awaitingInlineConnect && isConnected) {
      setAwaitingInlineConnect(false);
      setIsConnectModalOpen(false);
      setShowTxWaitNotice(true);
    }
  }, [awaitingInlineConnect, isConnected]);

  /* ======================
     Render
  ====================== */
  return (
    <>
      {/* ================= Desktop Header ================= */}
      <nav className="border-b border-white/10 bg-card/30 backdrop-blur-sm sticky top-0 z-50">
        <div className="px-3 sm:px-4 lg:px-6 py-2 sm:py-3">
          <div className="flex items-center justify-between">
            {/* ===== Left ===== */}
            <div className="flex items-center gap-2 sm:gap-4">
              {!isLegalPage && (
                <button
                  className="lg:hidden p-2"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </button>
              )}

              <Link href="/">
                <a className="flex items-center gap-2">
                  <img src="/perpx-icon.png" alt="PerpX" className="h-6 w-6" />
                  <span className="text-lg sm:text-xl font-bold text-white">
                    PerpX
                  </span>
                </a>
              </Link>

              <div className="hidden lg:flex items-center gap-4 ml-6">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <a
                      className={`text-sm font-medium ${
                        location === item.href
                          ? "text-primary"
                          : "text-white/70 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </a>
                  </Link>
                ))}

                <div className="relative">
                  <button
                    onClick={() => setIsMoreOpen(!isMoreOpen)}
                    className="text-sm font-medium text-white/70 hover:text-white flex items-center gap-1"
                  >
                    More
        <ChevronDown
          className={`h-4 w-4 transition-transform ${
            isMoreOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isMoreOpen && (
        <>
          {/* 背景クリックで閉じる */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsMoreOpen(false)}
          />

          {/* メニュー本体 */}
          <div className="absolute right-0 mt-2 w-56 bg-[#0B1320] border border-white/15 rounded-lg shadow-2xl z-20 overflow-hidden">
            {moreItems.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block px-4 py-2 text-sm text-white/80 hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMoreOpen(false)}
                  className="block px-4 py-2 text-sm text-white/80 hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </Link>
              )
            )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* ===== Right ===== */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Language */}
              <div className="relative">
                <button
                  onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                  className="p-2 hover:bg-white/5 rounded-lg"
                >
                  <Globe className="h-5 w-5" />
                </button>

                {isLanguageOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setIsLanguageOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-40 bg-[#0B1320] border border-white/15 rounded-lg shadow-2xl z-20">
                      <div className="p-2">
                        {(Object.keys(languageNames) as Array<
                          keyof typeof languageNames
                        >).map((code) => (
                          <button
                            key={code}
                            onClick={() => {
                              setLanguage(code);
                              setIsLanguageOpen(false);
                            }}
                            className="w-full flex justify-between px-3 py-2 text-sm hover:bg-white/5"
                          >
                            <span>{languageNames[code]}</span>
                            {language === code && (
                              <Check className="h-4 w-4 text-primary" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Chain Selector (for Connect Modal) */}
              {!isHomePage && !isLegalPage && (
                <select
                  value={selectedWalletType}
                  onChange={(e) => setSelectedWalletType(e.target.value as WalletType)}
                  className="px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-white/80"
                >
                  <option value="EVM">ETH</option>
                  <option value="TRON">TRON</option>
                  <option value="SOLANA">SOLANA</option>
                </select>
              )}

              {/* Wallet */}
              {(isHomePage || isLegalPage) ? (
                <Link href="/trade/new">
                  <a className="px-4 py-2 bg-primary text-white rounded-lg text-sm">
                    {t("button.launchApp")}
                  </a>
                </Link>
              ) : !isConnected ? (
                <button
                  onClick={() => {
                    setAwaitingInlineConnect(true);
                    setIsConnectModalOpen(true);
                  }}
                  className="px-4 py-2 bg-primary text-white rounded-lg text-sm"
                >
                  {t("button.connectWallet")}
                </button>
              ) : (
                <div className="relative">
                  <button
                    onClick={() => setIsWalletOpen(!isWalletOpen)}
                    className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm"
                  >
                    🦊 {formatAddress(address!)}
                    <ChevronDown className="h-4 w-4 opacity-70" />
                  </button>

                  {isWalletOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsWalletOpen(false)}
                      />
                      <div className="absolute right-0 mt-2 w-64 bg-[#0B1320] border border-white/15 rounded-lg shadow-2xl z-20 p-3 space-y-3">
                        <div className="text-xs text-white/60">Wallet</div>
                        <div className="text-sm break-all">{address}</div>

                        <div className="rounded-lg bg-white/5 border border-white/10 px-3 py-2">
  <div className="text-xs text-white/60">
    {walletTab === "deposit" ? "Wallet Balance" : "Available Balance"}
  </div>
  <div className="text-sm font-medium text-white">
    {walletTab === "deposit"
      ? walletTokenBalance.toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
      : availableBalance.toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}{" "}
    USDT
  </div>
</div>


                        {/* Tabs */}
                        <div className="flex border border-white/10 rounded-lg overflow-hidden">
                          <button
                            onClick={() => setWalletTab("deposit")}
                            className={`flex-1 py-2 text-xs ${
                              walletTab === "deposit"
                                ? "bg-primary text-white"
                                : "text-white/60"
                            }`}
                          >
                            Deposit
                          </button>
                          <button
                            onClick={() => setWalletTab("withdraw")}
                            className={`flex-1 py-2 text-xs ${
                              walletTab === "withdraw"
                                ? "bg-primary text-white"
                                : "text-white/60"
                            }`}
                          >
                            Withdraw
                          </button>
                        </div>

                        {/* Amount */}
                        {walletTab === "deposit" ? (
                          <>
                            <Input
                              type="number"
                              placeholder="Amount"
                              value={depositAmount}
                              onChange={(e) =>
                                setDepositAmount(e.target.value)
                              }
                              disabled={isDepositing}
                            />
                            <Button
                              size="sm"
                              className="w-full"
                              onClick={handleDeposit}
                              disabled={isDepositing}
                            >
                              {isDepositing ? "Depositing..." : "Deposit"}
                            </Button>
                          </>
                        ) : (
                          <>
                            <Input
                              type="number"
                              placeholder="Amount"
                              value={withdrawAmount}
                              onChange={(e) =>
                                setWithdrawAmount(e.target.value)
                              }
                              disabled={isWithdrawing}
                            />
                            <Button
                              size="sm"
                              variant="outline"
                              className="w-full"
                              onClick={handleWithdraw}
                              disabled={isWithdrawing}
                            >
                              {isWithdrawing ? "Withdrawing..." : "Withdraw"}
                            </Button>
                          </>
                        )}

                        <div className="border-t border-white/10 pt-2">
                          <button
                            onClick={() => {
                              disconnect();
                              setIsWalletOpen(false);
                            }}
                            className="w-full text-left text-sm text-red-400"
                          >
                            Disconnect
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {isConnectModalOpen && (
        <ConnectModal
          initialWalletType={selectedWalletType}
          onClose={() => {
            setIsConnectModalOpen(false);
            setAwaitingInlineConnect(false);
          }}
        />
      )}

      {showTxWaitNotice && (
        <div className="fixed inset-0 z-[70] bg-black/60 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-xl border border-white/15 bg-[#0B1320] p-5 shadow-2xl">
            <div className="text-lg font-semibold text-white mb-2">Wallet Connected</div>
            <div className="text-sm text-white/70 leading-relaxed">
              TXはまだ発生していません。署名・接続確認の完了までこのままお待ちください。
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setShowTxWaitNotice(false)}
                className="px-4 py-2 rounded bg-primary text-white text-sm hover:bg-primary/90"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= Mobile Menu ================= */}
      {mobileMenuOpen && !isLegalPage && (
        <div className="lg:hidden fixed inset-0 z-50 bg-background/95">
          <div className="p-4">
            <div className="flex justify-between mb-6">
              <Link href="/">
                <a className="flex gap-2">
                  <img src="/perpx-icon.png" className="h-6 w-6" />
                  <span className="text-xl font-bold">PerpX</span>
                </a>
              </Link>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-4">
  {/* Main Nav */}
  {navItems.map((item) => (
    <Link key={item.href} href={item.href}>
      <a className="text-lg">{item.label}</a>
    </Link>
  ))}

  {/* Divider */}
  <div className="my-4 border-t border-border" />

  {/* More Section */}
  <div className="text-sm text-muted-foreground">
    More
  </div>

  {moreItems.map((item) =>
    item.external ? (
      <a
        key={item.href}
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-lg"
      >
        {item.label}
      </a>
    ) : (
      <Link key={item.href} href={item.href}>
        <a className="text-lg">{item.label}</a>
      </Link>
    )
  )}
</nav>

          </div>
        </div>
      )}
    </>
  );
}
