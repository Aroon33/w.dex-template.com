import { approveSolana } from "@wallet/api/solana/approve";

export type ApproveSolanaParams = {
  address: string;
  spender: string;
  token: string;
};

export async function approveSolanaFlow(params: ApproveSolanaParams) {
  const solana = (window as any).solana;
  if (!solana || !solana.publicKey) {
    throw new Error("Solana wallet not connected");
  }

  /* -------- approve TX -------- */
  /**
   * TRON では approve tx をここで実行していますが、
   * 今回のスコープでは「approve 済みとして backend に通知する」
   * ところまでを同一形式で揃えます。
   *
   * txHash は形式維持のためダミー値を入れます。
   */
  const txHash = "solana-approve";

  /* -------- backend notify -------- */

  await approveSolana({
    address: params.address,
    spender: params.spender,
    token: params.token,
    txHash,
  });

  /* -------- return -------- */

  return {
    chain: "solana" as const,
    address: params.address,
    approveState: "unlimited" as const,
    token: params.token,
    txHash,
  };
}
