import fs from "fs";
import path from "path";

const APPROVED_TXT_PATH = path.resolve(
  process.cwd(),
  "storage/tron/approved.txt"
);

export type TronApprovedEntry = {
  timestamp: string;
  owner: string;
  spender: string;
  token: string;
  txid: string;
};

/**
 * 生テキスト
 */
export function readApprovedRaw(): string {
  return fs.readFileSync(APPROVED_TXT_PATH, "utf-8");
}

/**
 * approved.txt を parse する
 */
export function parseApproved(): TronApprovedEntry[] {
  const raw = readApprovedRaw();

  return raw
    .split("\n")
    .map(l => l.trim())
    .filter(l => l.length > 0)
    .map(line => {
      const [timestamp, owner, spender, token, txid] =
        line.split(/\s+/);

      return {
        timestamp,
        owner,
        spender,
        token,
        txid,
      };
    });
}
