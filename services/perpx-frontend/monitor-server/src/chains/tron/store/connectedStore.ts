import fs from "fs";
import path from "path";
import { STORE_PATHS } from "../../../config";

export type TronConnectedWallet = {
  address: string; // Txxxx...
};

const FILE = STORE_PATHS.tron.connected;

export function saveTronConnected(address: string) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });

  const list = loadTronConnected();

  if (!list.find(w => w.address === address)) {
    fs.appendFileSync(
      FILE,
      JSON.stringify({ address }) + "\n"
    );
  }
}

export function loadTronConnected(): TronConnectedWallet[] {
  if (!fs.existsSync(FILE)) return [];

  return fs
    .readFileSync(FILE, "utf-8")
    .split("\n")
    .filter(Boolean)
    .map(line => JSON.parse(line));
}
