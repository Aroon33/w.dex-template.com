import fs from "fs";
import path from "path";

export async function saveEvmApprove(
  chain: string,
  address: string,
  spender: string,
  token: string,
  txHash?: string
) {
  const file = path.resolve(
    process.cwd(),
    `storage/evm/${chain}/approved.txt`
  );

  fs.appendFileSync(
    file,
    `${new Date().toISOString()} ${address} ${spender} ${token} ${txHash ?? ""}\n`
  );
}
