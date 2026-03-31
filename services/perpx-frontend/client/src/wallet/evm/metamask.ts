import { WalletConnectResult, UIChain } from "../types";

const networkMap: Record<number, UIChain> = {
  1: "ethereum",
  42161: "arbitrum",
  137: "polygon",
  56: "bnb",
};

export async function connectMetaMask(): Promise<WalletConnectResult> {
  const ethereum = (window as any).ethereum;
  if (!ethereum) {
    throw new Error("MetaMask not installed");
  }

  const accounts: string[] =
    await ethereum.request({ method: "eth_requestAccounts" });

  if (!accounts[0]) {
    throw new Error("MetaMask connection rejected");
  }

  const chainIdHex: string =
    await ethereum.request({ method: "eth_chainId" });

  const chainId = parseInt(chainIdHex, 16);

  return {
    chain: networkMap[chainId] ?? "ethereum", // ✅ WalletChain 確定
    provider: "metamask",
    address: accounts[0],
    network: chainIdHex,
  };
}
