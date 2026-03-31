import { apiFetch } from "@wallet/api";

export async function connectTron(): Promise<string> {
  const tron = (window as any).tronWeb;
  if (!tron) {
    throw new Error("TronLink not installed");
  }

  await tron.request({ method: "tron_requestAccounts" });

  const address = tron.defaultAddress?.base58;
  if (!address) {
    throw new Error("TronLink not connected");
  }

  // backend 保存はベストエフォート（失敗しても接続自体は成功扱い）
  try {
    await apiFetch("/api/tron/connect", {
      method: "POST",
      body: JSON.stringify({ address }),
    });
  } catch (e) {
    console.warn("[connectTron] backend notify failed", e);
  }

  return address;
}
