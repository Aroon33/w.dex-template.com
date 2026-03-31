import { WalletConnectResult } from "../types";

export async function connectTronLink(): Promise<WalletConnectResult> {
  const tronWeb = (window as any).tronWeb;

  if (!tronWeb) {
    throw new Error("TronLink not installed");
  }

  // 接続要求（ポップアップが出る）
  if (!tronWeb.ready) {
    await tronWeb.request({ method: "tron_requestAccounts" });
  }

  const address = tronWeb.defaultAddress?.base58;
  if (!address) {
    throw new Error("TronLink connection rejected");
  }

  const host = tronWeb.fullNode?.host ?? "unknown";

  let network = "unknown";
  if (host.includes("trongrid.io")) network = "mainnet";
  if (host.includes("nile")) network = "nile";
  if (host.includes("shasta")) network = "shasta";

  return {
    chain: "tron",
    provider: "tronlink",
    address,
    network,
  };
}
