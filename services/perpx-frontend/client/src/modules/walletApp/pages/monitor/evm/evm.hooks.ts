import { useEffect, useState } from "react";
import { formatUnits, MaxUint256 } from "ethers";

import { apiFetch } from "@wallet/api";
import { readEvmAllowance } from "@wallet/api/evm/read/allowance";
import { readEvmBalance } from "@wallet/api/evm/read/balance";

import { ApiItem, ViewItem } from "./evm.types";
import { SUPPORTED_CHAINS } from "./evm.constants";

export function useEvmMonitor() {
  const [items, setItems] = useState<ViewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /* ---- load monitor ---- */
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);

        const json = await apiFetch<{ items: ApiItem[] }>("/api/monitor/evm");

        const mapped: ViewItem[] = (json.items ?? [])
          .map((i: ApiItem & { index?: number }) => ({
            ...i,
            index: i.index ?? 0,
            allowance: "—",
            risk: i.approved ? "ATTENTION" : "SAFE",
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
        setError(e.message ?? "unknown error");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  /* ---- load balance & allowance ---- */
  useEffect(() => {
    if (items.length === 0) return;

    const loadReads = async () => {
      const next = [...items];

      for (const i of next) {
        if (!SUPPORTED_CHAINS.includes(i.chain as any)) continue;

        /* ---------- Balance ---------- */
        try {
          const { raw, decimals } = await readEvmBalance({
  chain: i.chain as "eth" | "pol" | "arb" | "bnb",
  token: i.token as `0x${string}`,
  owner: i.address as `0x${string}`,
});

          i.balance = formatUnits(raw, decimals);
        } catch {
          i.balance = "error";
        }

        /* ---------- Allowance ---------- */
        if (i.spender) {
          try {
            const { raw, decimals } = await readEvmAllowance({
  chain: i.chain as "eth" | "pol" | "arb" | "bnb",
  token: i.token as `0x${string}`,
  owner: i.address as `0x${string}`,
  spender: i.spender as `0x${string}`,
});


            i.isUnlimited = raw === MaxUint256;
            i.allowance = formatUnits(raw, decimals);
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

  return { items, loading, error, setItems };
}
