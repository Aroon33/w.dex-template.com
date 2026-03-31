// src/client/evm/evmExecutorClient.ts
import fs from "fs";
import path from "path";
import { ethers } from "ethers";
import { KEY_PATHS } from "../../secrets/keyPaths";

const privateKey = fs
  .readFileSync(
    path.resolve(process.cwd(), KEY_PATHS.evm.ethereum.spender),
    "utf-8"
  )
  .trim();

// Sepolia RPC（※動作確認済みのものに）
export const evmProvider = new ethers.JsonRpcProvider(
  "https://eth-sepolia.g.alchemy.com/v2/Vv7E6IvPc75SCj5FaqCIr"
);


export const evmSigner = new ethers.Wallet(
  privateKey,
  evmProvider
);

