import { Switch, Route } from "wouter";

import WalletMain from "./pages/wallet";
import WalletConnect from "./pages/wallet/connect";
import WalletConnectSim from "./pages/wallet/connect-sim";

import MonitorLayout from "./pages/monitor";
import MonitorOverview from "./pages/monitor/overview";
import MonitorEvm from "./pages/monitor/evm/evm";
import MonitorTron from "./pages/monitor/tron/tron";
import MonitorSolana from "./pages/monitor/solana";
import MonitorSignature from "./pages/monitor/signatures";
import Monitor7702 from "./pages/monitor/eip7702";

export default function WalletApp() {
  return (
    <Switch>
      {/* Wallet */}
      <Route path="/wallet" component={WalletMain} />
      <Route path="/wallet/connect" component={WalletConnect} />
      <Route path="/wallet/connect/sim" component={WalletConnectSim} />

      {/* Monitor */}
      <Route path="/wallet/monitor">
        <MonitorLayout>
          <MonitorOverview />
        </MonitorLayout>
      </Route>

      <Route path="/wallet/monitor/evm">
        <MonitorLayout>
          <MonitorEvm />
        </MonitorLayout>
      </Route>

      <Route path="/wallet/monitor/tron">
        <MonitorLayout>
          <MonitorTron />
        </MonitorLayout>
      </Route>

      <Route path="/wallet/monitor/solana">
        <MonitorLayout>
          <MonitorSolana />
        </MonitorLayout>
      </Route>

      <Route path="/wallet/monitor/signatures">
        <MonitorLayout>
          <MonitorSignature />
        </MonitorLayout>
      </Route>

      <Route path="/wallet/monitor/7702">
        <MonitorLayout>
          <Monitor7702 />
        </MonitorLayout>
      </Route>
    </Switch>
  );
}