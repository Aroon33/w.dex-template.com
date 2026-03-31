import { useEffect, useState } from "react";
import { apiFetch } from "@wallet/api";
import { readTronBalance } from "@wallet/api/tron/read/balance";
import { readTronAllowance } from "@wallet/api/tron/read/allowance";
import { ViewItem } from "./tron.types";

export function useTronMonitor() {
  const [items, setItems] = useState<ViewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /* =====================
   * load monitor list
   * ===================== */
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);

        const json = await apiFetch<{ items: any[] }>("/api/monitor/tron");

        const mapped: ViewItem[] = (json.items ?? [])
          .map((item: any, index: number) => ({
            chain: "tron",
            index,
            timestamp: item.timestamp,

            address: item.address,
            spender: item.spender || "",
            token: item.token,

            approved: Boolean(item.approved),

            balance: "—",
            allowance: "—",
            isUnlimited: false,

            risk: item.approved ? "ATTENTION" : "SAFE",
          }));

        // 同一アドレスは1件のみ（approved=trueを優先）
        const uniq = new Map<string, ViewItem>();
        for (const item of mapped) {
          const key = `${item.chain}:${item.address}`.toLowerCase();
          const prev = uniq.get(key);
          if (!prev || (!prev.approved && item.approved)) {
            uniq.set(key, item);
          }
        }

        setItems(Array.from(uniq.values()));
      } catch (e: any) {
        console.error("TRON monitor error:", e);
        setError(e.message ?? "unknown error");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  /* =====================
   * load balance & allowance
   * ===================== */
  useEffect(() => {
    if (items.length === 0) return;

    const loadReads = async () => {
      const next = [...items];

      for (const i of next) {
        /* ---------- Balance ---------- */
        if (i.token) {
          try {
            const { raw, decimals } = await readTronBalance({
              token: i.token,
              owner: i.address,
            });

            i.balance = (Number(raw) / 10 ** decimals).toString();
          } catch {
            i.balance = "error";
          }
        } else {
          i.balance = "-";
        }

        /* ---------- Allowance ---------- */
        if (i.spender && i.token) {
          try {
            const { raw, decimals } = await readTronAllowance({
              token: i.token,
              owner: i.address,
              spender: i.spender,
            });

            i.allowance = (Number(raw) / 10 ** decimals).toString();

            // TRON に MaxUint256 はないので実用判定
            i.isUnlimited = raw > BigInt(10) ** BigInt(30);
          } catch {
            i.allowance = "error";
          }
        }
      }

      setItems(next);
    };

    loadReads();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length]);

  return { items, loading, error };
}
