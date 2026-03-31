import { createEvmSigner } from "./evmExecutorClient.js";
import { EVM } from "../../../config";

export async function executeEvmTransferFrom(
  chain: "ethereum",
  owner: string,
  amount: bigint
) {
  const signer = createEvmSigner(chain);

  const spender = await signer.getAddress();
  // 👉 ここが 0xf79Aa1eF9b96ad162fcD4b2C6401DE1ccc649641 になる

  // allowance / transferFrom 実行…
}
