/**
 * ============================================================
 * useOrderBook (WebSocket) [FIXED / BINANCE]
* ============================================================
 */


import { useEffect, useState } from "react";
import { BrowserProvider, Contract, ethers } from "ethers";
import { CONTRACTS } from "@/lib/eth/addresses";
import { ORACLE_ABI } from "@/lib/eth/abi/Oracle";
import { OrderBookRow } from "@/types";

function toRows(levels: [string, string][]) {
  let sum = 0;
  return levels.map(([price, size]) => {
    sum += Number(size);
    return {
      price,
      size,
      sum: sum.toFixed(4),
    };
  });
}

function toMarketSymbol(symbol: string) {
  const raw = symbol.toUpperCase().replace(/\//g, "");
  if (raw.endsWith("USDT")) return raw;
  if (raw.endsWith("USD")) return `${raw.slice(0, -3)}USDT`;
  return `${raw}USDT`;
}

function toCoinbaseProduct(symbol: string) {
  const raw = symbol.toUpperCase().replace(/\//g, "");
  if (raw.endsWith("USDT")) return `${raw.slice(0, -4)}-USD`;
  if (raw.endsWith("USD")) return `${raw.slice(0, -3)}-USD`;
  return `${raw}-USD`;
}

export function useOrderBook(symbol: string, source: "binance" | "internal" = "binance") {
  const [bids, setBids] = useState<OrderBookRow[]>([]);
  const [asks, setAsks] = useState<OrderBookRow[]>([]);

  useEffect(() => {
    if (!symbol) {
      setBids([]);
      setAsks([]);
      return;
    }

    let cancelled = false;
    let ws: WebSocket | null = null;
    let pollTimer: number | null = null;

    const marketSymbol = toMarketSymbol(symbol);
    const marketSymbolLower = marketSymbol.toLowerCase();

    const loadInternalRefPrice = async () => {
      try {
        if (source !== "internal" || !window.ethereum) return null;
        const provider = new BrowserProvider(window.ethereum);
        const oracle = new Contract(CONTRACTS.PRICE_ORACLE, ORACLE_ABI, provider);
        const raw = await oracle.getPrice(ethers.encodeBytes32String(symbol));
        const price = Number(raw) / 1e18;
        return Number.isFinite(price) && price > 0 ? price : null;
      } catch {
        return null;
      }
    };

    const rebaseDepth = (
      b: [string, string][],
      a: [string, string][],
      targetMid: number | null
    ) => {
      if (!targetMid) return { b, a };
      if (!b.length || !a.length) return { b, a };

      const bestBid = Number(b[0][0]);
      const bestAsk = Number(a[0][0]);
      const srcMid = (bestBid + bestAsk) / 2;
      if (!Number.isFinite(srcMid) || srcMid <= 0) return { b, a };

      const ratio = targetMid / srcMid;
      const convert = (levels: [string, string][]) =>
        levels.map(([p, s]) => [String(Number(p) * ratio), s] as [string, string]);

      return { b: convert(b), a: convert(a) };
    };

    const applyDepth = async (b: [string, string][], a: [string, string][]) => {
      const targetMid = await loadInternalRefPrice();
      const rebased = rebaseDepth(b, a, targetMid);
      setBids(toRows(rebased.b));
      setAsks(toRows(rebased.a));
    };

    const fetchSnapshot = async () => {
      // 1) Binance spot depth
      try {
        const res = await fetch(
          `https://api.binance.com/api/v3/depth?symbol=${marketSymbol}&limit=20`
        );
        if (res.ok) {
          const data = await res.json();
          if (!cancelled && Array.isArray(data?.bids) && Array.isArray(data?.asks)) {
            void applyDepth(data.bids, data.asks);
            return;
          }
        }
      } catch (e) {
        console.error("[useOrderBook] binance snapshot failed:", e);
      }

      // 2) Bybit fallback (linear)
      try {
        const res = await fetch(
          `https://api.bybit.com/v5/market/orderbook?category=linear&symbol=${marketSymbol}&limit=20`
        );
        if (res.ok) {
          const data = await res.json();
          if (!cancelled) {
            const bids = data?.result?.b as [string, string][] | undefined;
            const asks = data?.result?.a as [string, string][] | undefined;
            if (Array.isArray(bids) && Array.isArray(asks)) {
              void applyDepth(bids, asks);
              return;
            }
          }
        }
      } catch (e) {
        console.error("[useOrderBook] bybit snapshot failed:", e);
      }

      // 3) Coinbase fallback
      try {
        const product = toCoinbaseProduct(marketSymbol);
        const res = await fetch(
          `https://api.exchange.coinbase.com/products/${product}/book?level=2`
        );
        if (res.ok) {
          const data = await res.json();
          if (!cancelled) {
            const bids = (data?.bids ?? []).slice(0, 20) as [string, string][];
            const asks = (data?.asks ?? []).slice(0, 20) as [string, string][];
            if (Array.isArray(bids) && Array.isArray(asks)) {
              void applyDepth(bids, asks);
              return;
            }
          }
        }
      } catch (e) {
        console.error("[useOrderBook] coinbase snapshot failed:", e);
      }

    };

    // Initial snapshot (works even if WS is blocked)
    fetchSnapshot();

    ws = new WebSocket(
      `wss://stream.binance.com:9443/ws/${marketSymbolLower}@depth20@100ms`
    );

    ws.onmessage = (event) => {
      if (cancelled) return;

      try {
        const data = JSON.parse(event.data);
        if (!Array.isArray(data?.b) || !Array.isArray(data?.a)) return;
        void applyDepth(data.b, data.a);
      } catch (e) {
        console.error("[useOrderBook] parse failed:", e);
      }
    };

    ws.onerror = (e) => {
      console.error("[useOrderBook] websocket error:", e);
    };

    // Fallback polling to keep data visible on environments where WS is unstable
    pollTimer = window.setInterval(fetchSnapshot, 5000);

    return () => {
      cancelled = true;
      if (pollTimer) window.clearInterval(pollTimer);
      ws?.close();
    };
  }, [symbol, source]);

  return {
    orderBookBids: bids,
    orderBookAsks: asks,
  };
}
