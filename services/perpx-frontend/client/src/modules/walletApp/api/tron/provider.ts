// client/src/api/tron/provider.ts

export type TronWebLike = any;

const NILE_RPC = "https://nile.trongrid.io";

/**
 * =========================
 * TRON Provider (Read Only)
 * =========================
 * Priority:
 * 1. TronLink (connected)
 * 2. Nile RPC (read-only, dummy address)
 */
export function getTronWeb(): TronWebLike {
  const injected = (window as any).tronWeb;

  // ① TronLink が接続されている場合
  if (injected && injected.ready) {
    return injected;
  }

  // ② Nile fallback
  const TronWebCtor = (window as any).TronWeb;
  if (!TronWebCtor) {
    throw new Error("TronWeb constructor not found");
  }

  // ★ ダミーでも defaultAddress を必ず指定する
  return new TronWebCtor({
    fullHost: NILE_RPC,
    privateKey: "01".repeat(32), // read-only用ダミー
  });
}
