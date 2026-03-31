import { MonitorItem } from "./index";

export async function fetchEvmMonitor(): Promise<MonitorItem[]> {
  const res = await fetch("/api/monitor/evm");
  if (!res.ok) {
    throw new Error("EVM monitor fetch failed");
  }

  const json = await res.json();
  return json.items as MonitorItem[];
}
