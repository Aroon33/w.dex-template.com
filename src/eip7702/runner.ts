import fs from "fs";
import path from "path";
import { sendSignedType4Raw } from "./type4";
import { fetchExecutionResult } from "./logs";
import { RunResult } from "./types";

export type RunnerInput = {
  shouldRun: boolean;
  rawSignedType4Tx: string;
  onceKey: string;
};

export type RunnerOutput = {
  fired: boolean;
  txHash?: string;
  result?: RunResult;
};

const STATE_DIR = path.resolve(process.cwd(), "storage");

function statePath(onceKey: string): string {
  return path.join(STATE_DIR, `7702-runner-${onceKey}.json`);
}

function hasFired(onceKey: string): boolean {
  const p = statePath(onceKey);
  return fs.existsSync(p);
}

function markFired(onceKey: string, txHash: string): void {
  if (!fs.existsSync(STATE_DIR)) fs.mkdirSync(STATE_DIR, { recursive: true });
  fs.writeFileSync(
    statePath(onceKey),
    JSON.stringify({ firedAt: new Date().toISOString(), txHash }, null, 2),
    "utf-8"
  );
}

export async function runOnce7702(input: RunnerInput): Promise<RunnerOutput> {
  if (!input.shouldRun) return { fired: false };
  if (hasFired(input.onceKey)) return { fired: false };

  const txHash = await sendSignedType4Raw(input.rawSignedType4Tx);
  markFired(input.onceKey, txHash);

  const result = await fetchExecutionResult(txHash);
  return { fired: true, txHash, result };
}
