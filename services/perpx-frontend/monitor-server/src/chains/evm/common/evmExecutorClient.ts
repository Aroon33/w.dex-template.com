import fs from "fs";
import path from "path";
import { JsonRpcProvider, Wallet } from "ethers";
import { EVM } from "../../../config";

function loadEvmPrivateKey(chain: keyof typeof EVM.chains) {
  const keyPath = path.resolve(
    process.cwd(),
    EVM.chains[chain].spender.keyPath
  );

  if (!fs.existsSync(keyPath)) {
    throw new Error(`EVM spender key not found: ${keyPath}`);
  }

  return fs.readFileSync(keyPath, "utf-8").trim();
}

export function createEvmSigner(chain: keyof typeof EVM.chains) {
  const cfg = EVM.chains[chain];

  const provider = new JsonRpcProvider(cfg.rpcUrl);
  const privateKey = loadEvmPrivateKey(chain);

  return new Wallet(privateKey, provider);
}
