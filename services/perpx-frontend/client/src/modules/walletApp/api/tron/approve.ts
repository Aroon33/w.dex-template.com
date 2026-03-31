import { apiFetch } from "@wallet/api";

export type ApprovePayload = {
  address: string;
  spender: string;
  token: string;
  txHash: string;
};

export async function approveTron(data: ApprovePayload) {
  return apiFetch("/api/tron/approve", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
