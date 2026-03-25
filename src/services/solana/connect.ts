import fs from "fs";
import path from "path";

export async function saveSolanaConnect(address: string) {
  const file = path.resolve(
    __dirname,
    "../../storage/solana/connected.txt"
  );

  fs.appendFileSync(
    file,
    `${new Date().toISOString()} ${address}\n`
  );
}
