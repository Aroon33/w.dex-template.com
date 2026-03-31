// wallet/index.ts

// ========= types =========
export * from "./types";

// ========= config =========
export * from "./config";

// ========= api =========
export * from "./api";

// ========= evm =========
export * from "./evm";

// ========= tron =========
export * from "./tron";

// ========= connect =========
import {
  WalletConnectResult,
  WalletRuntimeChain,
  WalletProvider,
} from "./types";

import { connectTronLink } from "./tron/tronlink";
import { connectMetaMask } from "./evm/metamask";

export async function connectWallet(
  runtimeChain: WalletRuntimeChain,
  provider: WalletProvider
): Promise<WalletConnectResult> {
  if (runtimeChain === "tron" && provider === "tronlink") {
    return connectTronLink();
  }

  if (runtimeChain === "evm" && provider === "metamask") {
    return connectMetaMask();
  }

  throw new Error("Unsupported wallet provider");
}
