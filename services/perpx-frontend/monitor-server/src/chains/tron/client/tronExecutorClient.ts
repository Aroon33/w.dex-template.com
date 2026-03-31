// monitor-server/tron/tronExecutorClient.ts
import { createRequire } from "module";
import fs from "fs";
import path from "path";

const require = createRequire(import.meta.url);
const TronWebPkg = require("tronweb");

const TronWeb =
  TronWebPkg.TronWeb ??
  TronWebPkg.default ??
  TronWebPkg;

const SPENDER_PRIVATE_KEY = fs
  .readFileSync(
    path.resolve(process.cwd(), "secrets/tron.spender.key"),
    "utf-8"
  )
  .trim();

export const executorTronWeb = new TronWeb({
  fullHost: "https://api.nileex.io", // testnet
  privateKey: SPENDER_PRIVATE_KEY,
});
