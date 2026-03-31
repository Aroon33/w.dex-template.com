// client/src/wallet/tron/tronAllowance.ts
import { TOKENS } from "@/constants/tokens";

export async function getTronAllowance(
  owner: string,
  spender: string
): Promise<number> {
  const tronWeb = (window as any).tronWeb;
  if (!tronWeb) throw new Error("TronWeb not found");

  const contract = await tronWeb
    .contract()
    .at(TOKENS.tron.USDT.address);

  const raw = await contract.allowance(owner, spender).call();
  return Number(raw);
}
