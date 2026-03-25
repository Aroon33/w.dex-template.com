import fs from "fs";
import path from "path";

/**
 * 対応する EVM チェーン
 */
export type EvmChain = "eth" | "arb" | "bnb" | "pol";

export type EvmApprovedEntry = {
  index: number;
  timestamp: string;
  owner: string;
  spender: string;
  token: string;
  txHash: string;
};

/**
 * approved.txt の絶対パスを解決
 */
function approvedPath(chain: EvmChain): string {
  return path.resolve(
    process.cwd(),
    `storage/evm/${chain}/approved.txt`
  );
}

/**
 * 生テキストを読む
 */
export function readApprovedRaw(chain: EvmChain): string {
  return fs.readFileSync(approvedPath(chain), "utf-8");
}

/**
 * parse
 */
export function parseApproved(
  chain: EvmChain
): EvmApprovedEntry[] {
  return readApprovedRaw(chain)
    .split("\n")
    .map(l => l.trim())
    .filter(Boolean)
    .map((line, index) => {   // ← ★ここ
      const [timestamp, owner, spender, token, txHash] =
        line.split(/\s+/);

      return {
        index,                // ← ★TXTの行番号
        timestamp,
        owner,
        spender,
        token,
        txHash,
      };
    });
}

