import path from "path";
import { readLines, extractAddress } from "./utils";

/**
 * =========================
 * Tron Monitor Item
 * =========================
 */
export type TronMonitorItem = {
  chain: "tron";
  timestamp: string;
  address: string; // owner
  spender: string;
  token: string;
  approved: boolean;
};

const STORAGE = path.resolve(process.cwd(), "storage");

/**
 * =========================
 * Read TRON Monitor
 * =========================
 *
 * approved.txt format:
 * [timestamp] [owner] [spender] [token] [txHash]
 */
export const readTronMonitor = (): TronMonitorItem[] => {
  const base = path.join(STORAGE, "tron");

  const connected = readLines(path.join(base, "connected.txt"));
  const approved = readLines(path.join(base, "approved.txt"));

  /**
   * owner -> (spender -> token)
   */
  const approvedMap = new Map<string, Map<string, string>>();

  // -----------------------
  // Parse approved.txt
  // -----------------------
  for (const line of approved) {
    const parts = line.trim().split(/\s+/);

    // 必須: timestamp owner spender token
    if (parts.length < 4) continue;

    const owner = parts[1];
    const spender = parts[2];
    const token = parts[3];
    // const txHash = parts[4]; // 今回は使わない（将来用）

    if (!approvedMap.has(owner)) {
      approvedMap.set(owner, new Map());
    }

    approvedMap.get(owner)!.set(spender, token);
  }

  const items: TronMonitorItem[] = [];
  const timestamp = new Date().toISOString();

  // -----------------------
  // Build monitor items
  // -----------------------
  for (const line of connected) {
    const address = extractAddress(line);
    const spenderMap = approvedMap.get(address);

    if (!spenderMap || spenderMap.size === 0) {
      items.push({
        chain: "tron",
        timestamp,
        address,
        spender: "",
        token: "",
        approved: false,
      });
    } else {
      for (const [spender, token] of spenderMap.entries()) {
        items.push({
          chain: "tron",
          timestamp,
          address,
          spender,
          token,
          approved: true,
        });
      }
    }
  }

  return items;
};
