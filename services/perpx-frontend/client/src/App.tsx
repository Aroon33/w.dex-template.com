import { Toaster } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import NotFound from "./pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { DemoTradingProvider } from "./contexts/DemoTradingContext";
import { WalletProvider } from "./contexts/WalletContext";
import { AccountProvider } from "./contexts/AccountContext";
import { LimitOrderProvider } from "@/contexts/LimitOrderContext";
import AppLayout from "./layouts/AppLayout";

import WalletApp from "@/modules/walletApp/app";



/* =====================
 * Pages
 * ===================== */
import Home from "./pages/Home";
import Trade from "@/pages/Trade";
import Dashboard from "./pages/Dashboard";
import Points from "./pages/Points";
import Referral from "./pages/Referral";
import Stats from "./pages/Stats";
import Rewards from "./pages/Rewards";
import Stake from "./pages/Stake";
import Earn from "./pages/Earn";
import Airdrop from "./pages/Airdrop";
import Feedback from "./pages/Feedback";
import VIP from "./pages/VIP";
import API from "./pages/API";
import Docs from "./pages/Docs";
import Blog from "./pages/Blog";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import DevToolPanel from "./pages/DevToolPanel";
import TradeNew from "./pages/New/TradeNew";

/* =====================
 * Sandbox
 * ===================== */
import AllWalletConnect from "./pages/__sandbox__/AllWalletConnect";

/* =====================
 * Monitor (NEW / SINGLE)
 * ===================== */
import MonitorPage from "@/pages/__monitor__/MonitorPage";

/* =====================
 * Admin
 * ===================== */
import AdminLayout from "./pages/Admin/AdminLayout";
import AdminPairs from "./pages/Admin/AdminPairs";
import AdminPricing from "./pages/Admin/AdminPricing";
import AdminFeeds from "./pages/Admin/AdminFeeds";
import AdminMetrics from "./pages/Admin/AdminMetrics";

/* =====================
 * Legacy Admin
 * ===================== */
import TradeAdmin from "@/pages/TradeAdmin";

/* =========================
 * App Router (NORMAL APP)
 * ========================= */
function AppRouter() {
  return (
    <AppLayout>
      <Switch>
        {/* Public */}
        <Route path="/" component={Home} />
        <Route path="/trade" component={Trade} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/points" component={Points} />
        <Route path="/referral" component={Referral} />
        <Route path="/stats" component={Stats} />
        <Route path="/rewards" component={Rewards} />
        <Route path="/stake" component={Stake} />
        <Route path="/earn" component={Earn} />
        <Route path="/airdrop" component={Airdrop} />
        <Route path="/feedback" component={Feedback} />
        <Route path="/vip" component={VIP} />
        <Route path="/api" component={API} />
        <Route path="/docs" component={Docs} />
        <Route path="/blog" component={Blog} />
        <Route path="/privacy-policy" component={PrivacyPolicy} />
        <Route path="/terms-of-service" component={TermsOfService} />
        <Route path="/dev" component={DevToolPanel} />

        {/* Sandbox */}
        <Route path="/sandbox/wallet-connect" component={AllWalletConnect} />

        {/* Trade */}
        <Route path="/trade/new" component={Trade} />

        {/* Admin */}
        <Route path="/admin/pairs">
          <AdminLayout>
            <AdminPairs />
          </AdminLayout>
        </Route>

        <Route path="/admin/pricing">
          <AdminLayout>
            <AdminPricing />
          </AdminLayout>
        </Route>

        <Route path="/admin/feeds">
          <AdminLayout>
            <AdminFeeds />
          </AdminLayout>
        </Route>

        <Route path="/admin/metrics">
          <AdminLayout>
            <AdminMetrics />
          </AdminLayout>
        </Route>

        {/* Wallet app routes (explicit to avoid wildcard mismatch in production) */}
        <Route path="/wallet" component={WalletApp} />
        <Route path="/wallet/connect/sim" component={WalletApp} />
        <Route path="/wallet/connect" component={WalletApp} />
        <Route path="/wallet/connect/:mode" component={WalletApp} />
        <Route path="/wallet/monitor" component={WalletApp} />
        <Route path="/wallet/monitor/:section" component={WalletApp} />
        <Route path="/wallet/monitor/:section/:id" component={WalletApp} />

        {/* Monitor (独立・Context非依存) */}
        <Route path="/monitor" component={MonitorPage} />

        {/* Legacy Admin */}
        <Route path="/trade/admin" component={TradeAdmin} />

        {/* 404 */}
        <Route>
          <NotFound />
        </Route>
      </Switch>
    </AppLayout>
  );
}

/* =========================
 * App (SINGLE Switch / SINGLE TREE)
 * ========================= */
export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <LanguageProvider>
          <WalletProvider>
            <AccountProvider>
              <LimitOrderProvider>
                <DemoTradingProvider>
                  <TooltipProvider>
                    <Toaster />
                    <AppRouter />
                  </TooltipProvider>
                </DemoTradingProvider>
              </LimitOrderProvider>
            </AccountProvider>
          </WalletProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
