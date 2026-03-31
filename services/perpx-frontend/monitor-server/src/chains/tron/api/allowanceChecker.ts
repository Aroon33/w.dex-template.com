import { tronWeb } from "../client/tronClient.js";
import { TRON } from "../../../config";

const TOKEN_ADDRESS = TRON.token.address;

export async function getAllowance(
  owner: string,
  spender: string
): Promise<number> {
  const contract = await tronWeb.contract().at(TOKEN_ADDRESS);

  const raw = await contract.allowance(owner, spender).call();

  return Number(raw.toString());
}
