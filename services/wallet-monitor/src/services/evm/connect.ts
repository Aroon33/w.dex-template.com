import fs from "fs";
import path from "path";

export async function saveEvmConnect(subChain: string, address: string) {
  const file = path.resolve(process.cwd(), `storage/evm/${subChain}/connected.txt`);
  const dir = path.dirname(file);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  fs.appendFileSync(file, `${new Date().toISOString()} ${address}\n`);
}
