import { tronWeb } from "../client/tronClient.js";
import { TRON } from "../../../config";

const TOKEN_ADDRESS = TRON.token.address;

export async function getBalance(owner: string): Promise<number> {
  if (!tronWeb.address.isAddress(owner)) {
    throw new Error("invalid tron address: " + owner);
  }

  const ownerHex = tronWeb.address.toHex(owner);

  const contract = await tronWeb.contract().at(TOKEN_ADDRESS);
  const raw = await contract.balanceOf(ownerHex).call();

  return Number(raw.toString());
}
