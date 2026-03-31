import { apiFetch } from "@wallet/api";

export async function connectSolana(): Promise<string> {
  const solana = (window as any).solana;
  if (!solana) {
    throw new Error("Solana wallet not installed");
  }

  await solana.connect();

  const address = solana.publicKey?.toString();
  if (!address) {
    throw new Error("Solana wallet not connected");
  }

  // backend 保存はベストエフォート（失敗しても接続自体は成功扱い）
  try {
    await apiFetch("/api/solana/connect", {
      method: "POST",
      body: JSON.stringify({ address }),
    });
  } catch (e) {
    console.warn("[connectSolana] backend notify failed", e);
  }

  return address;
}
