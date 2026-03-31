import { apiFetch } from "@wallet/api";

export type TronMonitorApiItem = {
  chain: "tron";
  timestamp: string;
  address: string;
  spender: string;
  token: string;
  approved: boolean;
};

export async function fetchTronMonitor(): Promise<TronMonitorApiItem[]> {
  const res = await apiFetch<{ items: TronMonitorApiItem[] }>(
    "/api/monitor/tron"
  );
  return res.items ?? [];
}
