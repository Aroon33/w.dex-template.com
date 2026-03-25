// src/executor/tron/runOnce.ts
console.log("runOnce.ts loaded");


import { parseApproved } from "../../services/tron/storage/approved";
import { executeTransferFrom } from "./transferExecutor";

async function main() {
  const entries = parseApproved();

  if (entries.length === 0) {
    throw new Error("approved.txt is empty");
  }

  // ⚠️ 実験なので先頭1件のみ
  const entry = entries[0];

  console.log("=== TRANSFORM TEST (ONCE) ===");
  console.log("timestamp :", entry.timestamp);
  console.log("owner     :", entry.owner);
  console.log("spender   :", entry.spender);
  console.log("token     :", entry.token);
  console.log("txHash    :", entry.txid);
  console.log("============================");

  // ⚠️ amount は「最小単位」で明示
  // USDT (TRON) = 6 decimals → 1 = 0.000001
  const amount = 100_000_000;

  console.log("Executing transferFrom...");
  const tx = await executeTransferFrom(entry.owner, amount);

  console.log("TX RESULT:");
  console.log(tx);
}

main().catch(err => {
  console.error("FAILED:", err.message);
  process.exit(1);
});
