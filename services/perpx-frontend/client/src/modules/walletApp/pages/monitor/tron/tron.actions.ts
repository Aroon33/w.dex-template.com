import { apiFetch } from "@wallet/api";
import { ViewItem } from "./tron.types";

/**
 * TRON Transform Action
 * - EVM と同じ UI / 同じ責務
 * - chain の違いは backend で処理
 */
export async function transformTron(item: ViewItem) {
  return apiFetch("/api/tron/transform", {
    method: "POST",
    body: JSON.stringify({
      chain: "tron",
      index: item.index,
    }),
  });
}
