import fs from "fs";
import path from "path";

export async function saveTronApprove(
  address: string,
  spender: string,
  token: string,
  txHash?: string
) {
  const file = path.resolve(
    process.cwd(),
    `storage/tron/approved.txt`
  );

  fs.appendFileSync(
    file,
    `${new Date().toISOString()} ${address} ${spender} ${token} ${txHash ?? ""}\n`
  );
}
