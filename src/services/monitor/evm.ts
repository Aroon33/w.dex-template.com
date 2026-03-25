import path from "path";
import { readLines, extractAddress } from "./utils";
import { parseApproved, EvmChain } from "../evm/storage/approved";

export type MonitorItem = {
  chain: EvmChain;
  index?: number;        // ← ★approved の場合のみ
  timestamp?: string;    // ← ★approved の場合のみ
  address: string;       // owner
  spender: string;
  token?: string;        // ← ★approved の場合のみ
  approved: boolean;
};

const STORAGE = path.resolve(process.cwd(), "storage");

export const readEvmMonitor = (): MonitorItem[] => {
  const evmDir = path.join(STORAGE, "evm");
  const chains: EvmChain[] = ["eth", "bnb", "arb", "pol"];
  const items: MonitorItem[] = [];

  for (const chain of chains) {
    const base = path.join(evmDir, chain);

    const connected = readLines(path.join(base, "connected.txt"));
    const approvedEntries = parseApproved(chain);

    /**
     * owner -> approved entries[]
     */
    const approvedMap = new Map<string, typeof approvedEntries>();

    for (const entry of approvedEntries) {
      if (!approvedMap.has(entry.owner)) {
        approvedMap.set(entry.owner, []);
      }
      approvedMap.get(entry.owner)!.push(entry);
    }

    /**
     * connected.txt を母集合として monitor item を作る
     */
    for (const line of connected) {
      const address = extractAddress(line);
      const entries = approvedMap.get(address);

      if (!entries || entries.length === 0) {
        // approve されていない
        items.push({
          chain,
          address,
          spender: "",
          approved: false,
        });
      } else {
        // approve 済み（index 単位で出す）
        for (const e of entries) {
          items.push({
            chain,
            index: e.index,
            timestamp: e.timestamp,
            address: e.owner,
            spender: e.spender,
            token: e.token,
            approved: true,
          });
        }
      }
    }
  }

  return items;
};
