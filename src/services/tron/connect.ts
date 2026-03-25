import fs from "fs";
import path from "path";

export async function saveTronConnect(address: string) {
  const file = path.resolve(
    process.cwd(),
    `storage/tron/connected.txt`
  );

  fs.appendFileSync(file, `${new Date().toISOString()} ${address}\n`);
}
