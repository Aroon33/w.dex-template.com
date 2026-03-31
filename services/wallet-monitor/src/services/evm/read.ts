import fs from "fs";
import path from "path";

const BASE = path.resolve(__dirname, "../../storage/evm");

export function readEvmApprovals() {
  const chains = ["eth", "arb", "bnb", "pol"] as const;
  const results: any[] = [];

  for (const chain of chains) {
    const file = path.join(BASE, chain, "approved.txt");
    if (!fs.existsSync(file)) continue;

    const lines = fs.readFileSync(file, "utf-8").split("\n").filter(Boolean);

    for (const line of lines) {
      const [timestamp, owner, spender, txHash] = line.split(" ");
      results.push({ chain, owner, spender, txHash, timestamp });
    }
  }

  return results;
}
