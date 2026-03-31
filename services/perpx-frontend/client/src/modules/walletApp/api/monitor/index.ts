import { fetchEvmMonitor } from "./evm";
import { fetchTronMonitor } from "./tron";
import { fetchSolanaMonitor } from "./solana";

export type MonitorItem = {
  chain: string;
  address: string;
  spender: string;
  token: string;
  approved: boolean;
};

/**
 * 全チェーンの monitor をまとめて取得
 */
export async function fetchMonitorState(): Promise<MonitorItem[]> {
  const [evm, tron, solana] = await Promise.all([
    fetchEvmMonitor(),
    fetchTronMonitor(),
    fetchSolanaMonitor(),
  ]);

  return [...evm, ...tron, ...solana];
}
