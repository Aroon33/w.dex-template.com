// /client/src/wallet/approveEvm.ts
import { apiFetch } from "@wallet/api";

export type ApprovePayload = {
  chain: string;      // "eth" | "bnb" | "arb" | "pol" など
  address: string;    // user address
  spender: string;    // approve 先
  token: string;      // token address
  txHash?: string;    // approve tx hash（任意）
};

export async function approveEvm(data: ApprovePayload) {
  return apiFetch("/api/evm/approve", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}
