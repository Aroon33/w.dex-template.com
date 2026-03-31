// monitor-server/tron/tronClient.ts
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const TronWebPkg = require("tronweb");

/**
 * tronweb は環境によって export 形が違うため吸収
 */
const TronWeb =
  TronWebPkg.TronWeb ??
  TronWebPkg.default ??
  TronWebPkg;

/**
 * 読み取り専用 TronWeb
 * - balanceOf
 * - allowance
 * - call only
 */
export const tronWeb = new TronWeb({
  fullHost: "https://api.nileex.io", // ← testnet
});
