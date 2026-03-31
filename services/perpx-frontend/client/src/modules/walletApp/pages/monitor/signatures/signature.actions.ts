import { apiFetch } from "@wallet/api";
import type { ViewItem } from "./signature.types";

export async function fetchSignatures() {
  const res = await apiFetch<{ items: any[] }>("/api/monitor/signatures");
  return res.items || [];
}

export async function executeFromSignature(item: ViewItem, callsOverride?: any[]) {
  const payload = {
    ...item.payload,
    calls: Array.isArray(callsOverride) ? callsOverride : item.payload?.calls,
  };

  return apiFetch("/api/monitor/signatures/execute", {
    method: "POST",
    body: JSON.stringify({
      chain: "eth",
      signatureId: item.id,
      from: item.from,
      signature: item.signature,
      payload,
    }),
  });
}

export async function run7702Raw(rawSignedType4Tx: string, onceKey = "manual") {
  return apiFetch<{ ok: boolean; txHash?: string }>("/api/7702/run", {
    method: "POST",
    body: JSON.stringify({ rawSignedType4Tx, shouldRun: true, onceKey }),
  });
}
