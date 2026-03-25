import { JsonRpcProvider, Log } from "ethers";
import { loadEip7702Config } from "./config";
import { RunResult } from "./types";

const TRANSFER_TOPIC =
  "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef";

export async function fetchExecutionResult(txHash: string): Promise<RunResult> {
  const cfg = loadEip7702Config();
  const provider = new JsonRpcProvider(cfg.rpc, cfg.chainId);
  const receipt = await provider.getTransactionReceipt(txHash);
  if (!receipt) throw new Error(`Receipt not found: ${txHash}`);

  const events = receipt.logs
    .filter((l: Log) => {
      if (!l.topics || l.topics.length === 0) return false;
      if (l.topics[0] === TRANSFER_TOPIC) return true;
      // keep everything emitted by delegated address as comparison data
      return l.address.toLowerCase() === cfg.delegatedAddress.toLowerCase();
    })
    .map((l: Log) => ({
      name: l.topics[0] === TRANSFER_TOPIC ? "Transfer" : "DelegatedEvent",
      address: l.address,
      topics: [...l.topics],
    }));

  return {
    txHash: receipt.hash,
    blockNumber: receipt.blockNumber,
    status: receipt.status ?? 0,
    events,
  };
}
