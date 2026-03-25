import fs from "fs";
import path from "path";

export async function saveSolanaApprove(
  address: string,
    spender: string,
    token: string,
    txHash?: string
  ) {
    const file = path.resolve(
      __dirname,
      `../../storage/solana/approved.txt`
    );
  
    fs.appendFileSync(
      file,
      `${new Date().toISOString()} ${address} ${spender} ${token} ${txHash ?? ""}\n`
    );
  }
