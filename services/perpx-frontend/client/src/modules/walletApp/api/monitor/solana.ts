import { MonitorItem } from "./index";

export async function fetchSolanaMonitor(): Promise<MonitorItem[]> {
  const res = await fetch("http://localhost:3001/api/monitor/solana");
  if (!res.ok) throw new Error("Solana monitor fetch failed");
  const json = await res.json();
  return json.items as MonitorItem[];
}
