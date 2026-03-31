// src/executor/evm/runOnce.ts
import { parseApproved } from "../../services/evm/storage/approved";
import { executeTransferFrom } from "./transferExecutor";

async function main() {
  const chain = (process.argv[2] ?? "eth") as "eth" | "bnb" | "arb" | "pol";

  console.log("runOnce chain =", chain);

  const entries = parseApproved(chain);

  if (entries.length === 0) {
    throw new Error(`${chain}/approved.txt is empty`);
  }

  const e = entries[0];

  console.log("=== EVM TRANSFORM TEST (ONCE) ===");
  console.log(e);
  console.log("================================");

  const amount = 1n;

  console.log("Executing transferFrom...");
  const receipt = await executeTransferFrom(
    e.token,
    e.owner,
    amount
  );

  console.log("TX CONFIRMED:");
  console.log(receipt.transactionHash);
}

main().catch(err => {
  console.error("FAILED:", err.message);
  process.exit(1);
});
