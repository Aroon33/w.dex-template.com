import { useEffect, useState } from "react";
import { fetchSignatures } from "./signature.actions";
import type { ViewItem } from "./signature.types";
import type { MainChain, SubChain } from "@wallet/states/chains";
import { formatUnits, ethers } from "ethers";
import { apiFetch } from "@wallet/api";

const ERC20_ABI = [
  "function balanceOf(address owner) view returns (uint256)",
  "function decimals() view returns (uint8)",
];

function getProviderByChainId(chainId?: number) {
  if (chainId === 1) {
    return new ethers.JsonRpcProvider("https://eth-mainnet.g.alchemy.com/v2/jFXkWVwPTYCaYldjYZNoe");
  }
  // fallback: ethereum mainnet
  return new ethers.JsonRpcProvider("https://eth-mainnet.g.alchemy.com/v2/Vv7E6IvPc75SCj5FaqCIr");
}

export function useSignatureMonitor() {
  const [items, setItems] = useState<ViewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      fetchSignatures(),
      apiFetch<{ items: any[] }>("/api/monitor/evm").catch(() => ({ items: [] })),
    ])
      .then(([raw, monitorJson]: [any[], any]) => {
        const monitorItems: any[] = monitorJson?.items || [];

        const mapped: ViewItem[] = raw.map((r, idx) => {
          const p = r.payload || {};
          const primaryType = String(p.primaryType || "");
          const domainName = String((p.domain || {}).name || "");
          const isPermit = /permit/i.test(primaryType) || /permit/i.test(domainName) || !!(p.message && p.message.permitted);
          const signType = isPermit ? "PERMIT" : (primaryType || "EIP-712");

          const spender = String((p?.message?.spender || p?.domain?.verifyingContract || "-") as string);
          const token = String((p?.message?.permitted?.token || p?.calls?.[0]?.to || "") as string);
          let to = "-";
          try {
            const data = p?.calls?.[0]?.data;
            if (data) {
              const iface = new ethers.Interface(["function transfer(address,uint256)"]);
              const decoded = iface.decodeFunctionData("transfer", data);
              to = String(decoded?.[0] || "-");
            }
          } catch {
            to = "-";
          }
          const allowance = "✅ SIGNED";

          let monitorMatch = monitorItems.find((m) => {
            const ownerOk = String(m.address || "").toLowerCase() === String(r.from || "").toLowerCase();
            const chainOk = String(m.chain || "").toLowerCase() === "eth";
            const tokenOk = !token || String(m.token || "").toLowerCase() === token.toLowerCase();
            return ownerOk && chainOk && tokenOk;
          });

          // fallback: token不一致時でも owner+chain で1件だけなら採用
          if (!monitorMatch) {
            const cands = monitorItems.filter((m) => {
              const ownerOk = String(m.address || "").toLowerCase() === String(r.from || "").toLowerCase();
              const chainOk = String(m.chain || "").toLowerCase() === "eth";
              return ownerOk && chainOk;
            });
            if (cands.length >= 1) {
              // 複数ある場合は最新を採用
              monitorMatch = cands[cands.length - 1];
            }
          }

          return {
            id: `${idx}-${String(r.signature || '').slice(0, 8)}`,
            from: r.from,
            owner: r.from,

            chain: "EVM" as MainChain,
            subChain: "ETH" as SubChain,

            signature: r.signature,
            payload: p,
            savedAt: r.savedAt,
            timestamp: r.savedAt,

            txCount: p?.calls?.length ?? 0,
            signType,
            risk: isPermit ? "ATTENTION" : "SAFE",
            spender,
            allowance,
            token,
            to,
            monitorIndex:
              typeof monitorMatch?.index === "number"
                ? monitorMatch.index
                : (monitorMatch ? monitorItems.indexOf(monitorMatch) : undefined),
            balance: "loading...", 
          };
        });

        setItems(mapped);
      })
      .catch((e: unknown) => {
        console.error("fetch signatures error:", e);
        setError(
          e instanceof Error ? e.message : "failed to fetch signatures"
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (items.length === 0) return;

    let alive = true;
    const loadBalances = async () => {
      const next = [...items];

      for (const i of next) {
        try {
          if (!i.token || !i.owner?.startsWith("0x")) {
            i.balance = "-";
            continue;
          }

          const chainId = Number(i.payload?.domain?.chainId || 11155111);
          const provider = getProviderByChainId(chainId);
          const c = new ethers.Contract(i.token, ERC20_ABI, provider);
          const [raw, decimals] = await Promise.all([c.balanceOf(i.owner), c.decimals()]);
          i.balance = formatUnits(raw, Number(decimals));
        } catch {
          i.balance = "0";
        }
      }

      if (alive) setItems(next);
    };

    loadBalances();
    const timer = setInterval(loadBalances, 15000);

    return () => {
      alive = false;
      clearInterval(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length]);

  return { items, loading, error };
}
