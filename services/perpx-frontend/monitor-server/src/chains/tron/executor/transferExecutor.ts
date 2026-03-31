import { executorTronWeb } from "../client/tronExecutorClient.js";
import { logExecute } from "../../../shared/monitorLogger.js";
import { TRON } from "../../../config";

const TOKEN_ADDRESS = TRON.token.address;

export async function executeTransferFrom(
  owner: string,
  amount: number
) {
  const spender = executorTronWeb.defaultAddress.base58;

  try {
    const contract = await executorTronWeb
      .contract()
      .at(TOKEN_ADDRESS);

    const tx = await contract
      .transferFrom(owner, spender, amount)
      .send({ feeLimit: 8_000_000 });

    logExecute({ owner, spender, amount, tx });
    return tx;

  } catch (e: any) {
    logExecute({
      owner,
      spender,
      amount,
      error: e.message,
    });
    throw e;
  }
}
