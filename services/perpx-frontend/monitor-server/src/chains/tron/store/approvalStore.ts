// monitor-server/tron/approvalStore.ts
import fs from "fs";
import path from "path";
import { STORE_PATHS } from "../../../config";


export type TronApprovalRecord = {
  owner: string;
  spender: string;
};

const FILE = STORE_PATHS.tron.approvals;

export function saveTronApproval(owner: string, spender: string) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });

  const line = `${owner},${spender}`;
  const list = fs.existsSync(FILE)
    ? fs.readFileSync(FILE, "utf-8").split("\n")
    : [];

  if (!list.includes(line)) {
    fs.appendFileSync(FILE, line + "\n");
  }
}

export function loadTronApprovals(): TronApprovalRecord[] {
  if (!fs.existsSync(FILE)) return [];

  return fs
    .readFileSync(FILE, "utf-8")
    .split("\n")
    .filter(Boolean)
    .map(line => {
      const [owner, spender] = line.split(",");
      return { owner, spender };
    });
}
