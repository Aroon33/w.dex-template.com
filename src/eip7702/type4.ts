import { JsonRpcProvider } from "ethers";
import { loadEip7702Config } from "./config";

/**
 * Send already-signed type-4 raw tx hex via eth_sendRawTransaction.
 */
export async function sendSignedType4Raw(rawSignedTx: string): Promise<string> {
  const cfg = loadEip7702Config();
  const provider = new JsonRpcProvider(cfg.rpc, cfg.chainId);
  const txHash = await provider.send("eth_sendRawTransaction", [rawSignedTx]);
  return txHash as string;
}
