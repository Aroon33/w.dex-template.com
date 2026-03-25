import fs from "fs";
import path from "path";

export type SavedSignature = {
  chain: "evm" | "tron" | "solana";
  from: string;
  signature: string;
  payload: any;
  savedAt: string;
};

const DATA_DIR = path.join(process.cwd(), "storage");
const DB_PATH = path.join(DATA_DIR, "signatures.json");

function init() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify([]));
  }
}

function readDb(): SavedSignature[] {
  init();
  try {
    const raw = fs.readFileSync(DB_PATH, "utf-8").trim();
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveSignature(data: Omit<SavedSignature, "savedAt">) {
  const db = readDb();
  db.push({
    ...data,
    savedAt: new Date().toISOString(),
  });
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

export function listSignatures(chain?: string) {
  const db = readDb();
  return chain ? db.filter(s => s.chain === chain) : db;
}
