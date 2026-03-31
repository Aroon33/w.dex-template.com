import { apiFetch } from "@wallet/api";

export type SaveSignaturePayload = {
  chain: "evm";
  from: string;
  signature: string;
  payload: any; // EIP-712 / personal_sign の中身
};

export async function saveEvmSignature(data: SaveSignaturePayload) {
  return apiFetch("/api/monitor/signatures", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}
