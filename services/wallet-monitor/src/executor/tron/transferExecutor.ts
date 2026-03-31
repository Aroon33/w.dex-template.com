// src/executor/tron/transferExecutor.ts
import { executorTronWeb } from "../../client/tron/tronExecutorClient";

const TOKEN_ADDRESS = "TXYZopYRdj2D9XRtbG411XZZ3kM5VkAeBf"; // USDT (Nile)

/**
 * ⚠️ approve 済み前提
 * owner の資産を spender が引き出す
 */
export async function executeTransferFrom(
  owner: string,
  amount: number
) {
  const spender = executorTronWeb.defaultAddress.base58;

  const contract = await executorTronWeb
    .contract()
    .at(TOKEN_ADDRESS);

  const tx = await contract
    .transferFrom(owner, spender, amount)
    .send({ feeLimit: 8_000_000 });

  return tx;
}
