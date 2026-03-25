import path from "path";
import { readLines, extractAddress } from "./utils";


export type SolanaMonitorItem = {
  chain: "solana";
  timestamp: string;
  address: string;
  spender: string;
  approved: boolean;
};

const STORAGE = path.resolve(process.cwd(), "storage");

export const readSolanaMonitor = (): SolanaMonitorItem[] => {
  const base = path.join(STORAGE, "solana");
  const connected = readLines(path.join(base, "connected.txt"));
  const approved = readLines(path.join(base, "approved.txt"));

  const approvedMap = new Map<string, Set<string>>();
  
    for (const line of approved) {
      const parts = line.split(" ");
      if (parts.length < 3) continue;
  
      const owner = parts[1];
      const spender = parts[2];
  
      if (!approvedMap.has(owner)) {
        approvedMap.set(owner, new Set());
      }
      approvedMap.get(owner)!.add(spender);
    }
  
    const items: SolanaMonitorItem[] = [];
  
    for (const line of connected) {
      const address = extractAddress(line);
      const spenders = approvedMap.get(address);
      const timestamp = new Date().toISOString();

    if (!spenders || spenders.size === 0) {
      items.push({
        chain: "solana",
        timestamp,
        address,
        spender: "",
        approved: false,
      });
    } else {
      for (const spender of spenders) {
        items.push({
          chain: "solana",
          timestamp,
          address,
          spender,
          approved: true,
        });
      }
    }
  }

  return items;
};
