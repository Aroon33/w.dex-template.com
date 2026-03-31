import { apiFetch } from "@wallet/api";
import { ViewItem } from "./evm.types";

export async function transformEvm(item: ViewItem) {
  return apiFetch("/api/evm/transform", {
    method: "POST",
    body: JSON.stringify({
      chain: item.chain,
      index: item.index,
    }),
  });
}
