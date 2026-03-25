// src/client/tron/tronExecutorClient.ts
import fs from "fs";
import path from "path";
import { KEY_PATHS } from "../../secrets/keyPaths";

// tronweb は CommonJS で読む
// eslint-disable-next-line @typescript-eslint/no-var-requires
const TronWebPkg = require("tronweb");
const TronWeb = TronWebPkg.TronWeb ?? TronWebPkg;

const privateKey = fs
  .readFileSync(
    path.resolve(process.cwd(), KEY_PATHS.tron.spender),
    "utf-8"
  )
  .trim();

export const executorTronWeb = new TronWeb({
  fullHost: "https://api.nileex.io", // Nile testnet
  privateKey,
});
