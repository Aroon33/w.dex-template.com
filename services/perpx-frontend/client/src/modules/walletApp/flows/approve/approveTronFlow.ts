import { approveTron } from "@wallet/api/tron/approve";

export type ApproveTronParams = {
  address: string;
  spender: string;
  token: string;
};

export async function approveTronFlow(params: ApproveTronParams) {
  const tronWeb = (window as any).tronWeb;
  if (!tronWeb || !tronWeb.ready) {
    throw new Error("TronLink not connected");
  }

  const UNLIMITED_APPROVE =
    "0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff";

  /* -------- approve TX -------- */

  const contract = await tronWeb.contract().at(params.token);

  const txHash: string = await contract
    .approve(params.spender, UNLIMITED_APPROVE)
    .send();

  /* -------- backend notify -------- */

  await approveTron({
    address: params.address,
    spender: params.spender,
    token:   params.token,
    txHash,
  });

  /* -------- return -------- */

  return {
    chain: "tron" as const,
    address: params.address,
    approveState: "unlimited" as const,
    token: params.token,
    txHash,
  };
}
