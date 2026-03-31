/**
 * ============================================================
 * TradePair (SSOT: pairsStore + Oracle)
 * ============================================================
 *
 * - Trading pair selector
 * - Price display:
 *   - chainlink → Binance WebSocket
 *   - manual    → Oracle price (Admin controlled)
 *
 * ============================================================
 */

import { useState, useEffect, useRef } from "react";
import { ChevronDown, Star } from "lucide-react";
import { usePairs } from "@/hooks/usePairs";

import { BrowserProvider, Contract, ethers } from "ethers";
import { CONTRACTS } from "@/lib/eth/addresses";
import { ORACLE_ABI } from "@/lib/eth/abi/Oracle";

/* =========================
 * Types
 * ========================= */

type Props = {
  symbol: string;
  onChange: (symbol: string) => void;
};

function toMarketSymbol(symbol: string) {
  const raw = symbol.toUpperCase().replace(/\//g, "");
  if (raw.endsWith("USDT")) return raw;
  if (raw.endsWith("USD")) return `${raw.slice(0, -3)}USDT`;
  return `${raw}USDT`;
}

/* =========================
 * Component
 * ========================= */

export default function TradePair({ symbol, onChange }: Props) {
  const { pairs, loading } = usePairs();
  const [showPairSelector, setShowPairSelector] = useState(false);

  const [currentPrice, setCurrentPrice] = useState<number | null>(null);
  const [priceChange, setPriceChange] = useState<number>(0);

  const wsRef = useRef<WebSocket | null>(null);

  const currentPair = pairs.find((p) => p.symbol === symbol);

  /* ============================================================
   * Price: Binance WebSocket (chainlink)
   * ============================================================ */
  useEffect(() => {
    if (!symbol || !currentPair) return;
    if (currentPair.priceSource !== "chainlink") return;

    const wsSymbol = toMarketSymbol(symbol).toLowerCase();
    const wsUrl = `wss://stream.binance.com:9443/ws/${wsSymbol}@ticker`;

    if (wsRef.current) {
      wsRef.current.close();
    }

    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        setCurrentPrice(parseFloat(data.c));
        setPriceChange(parseFloat(data.P));
      } catch {
        // ignore
      }
    };

    return () => {
      ws.close();
    };
  }, [symbol, currentPair]);

  /* ============================================================
   * Price: Oracle (manual)
   * ============================================================ */
  useEffect(() => {
    if (!symbol || !currentPair) return;
    if (currentPair.priceSource !== "manual") return;

    let cancelled = false;

    (async () => {
      try {
        if (!window.ethereum) return;

        const provider = new BrowserProvider(window.ethereum);
        const oracle = new Contract(
          CONTRACTS.PRICE_ORACLE,
          ORACLE_ABI,
          provider
        );

        const raw = await oracle.getPrice(
          ethers.encodeBytes32String(symbol)
        );

        if (!cancelled) {
          setCurrentPrice(Number(raw) / 1e18);
          setPriceChange(0); // manual は変動率なし
        }
      } catch (e) {
        console.error("[TradePair] load oracle price failed:", e);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [symbol, currentPair]);

  /* ============================================================
   * Auto-select first enabled pair
   * ============================================================ */
  useEffect(() => {
    if (!loading && pairs.length > 0) {
      const exists = pairs.find((p) => p.symbol === symbol);
      if (!exists) {
        const preferred = pairs.find((p) => p.symbol === "BTC") ?? pairs[0];
        onChange(preferred.symbol);
      }
    }
  }, [loading, pairs, symbol, onChange]);

  /* ============================================================
   * Render
   * ============================================================ */

  return (
    <div className="relative bg-[#0B1320] border-b border-white/15 p-3 z-20">
      {/* ===== Pair Selector Header ===== */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setShowPairSelector(!showPairSelector)}
          className="flex items-center gap-2 hover:bg-white/5 rounded-lg px-2 py-1.5 transition-colors"
        >
          <Star className="h-4 w-4 text-yellow-500" />
          <span className="text-white font-semibold text-sm">
            {currentPair?.display ?? symbol}
          </span>
          <ChevronDown className="h-4 w-4 text-white/60" />
        </button>

        <div className="text-right">
          <div className="text-2xl font-bold text-white leading-none">
            {currentPrice !== null
              ? currentPrice.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })
              : "--"}
          </div>

          {currentPair?.priceSource === "chainlink" && (
            <div
              className={`text-xs ${
                priceChange >= 0
                  ? "text-green-500"
                  : "text-red-500"
              }`}
            >
              {priceChange >= 0 ? "+" : ""}
              {priceChange.toFixed(2)}%
            </div>
          )}

          {currentPair?.priceSource === "manual" && (
            <div className="text-[11px] text-white/50">
              Manual Price
            </div>
          )}
        </div>
      </div>

      {/* ===== Pair Selector Dropdown (overlay) ===== */}
      {showPairSelector && (
        <div className="absolute left-3 top-[calc(100%-4px)] w-[320px] max-w-[calc(100vw-24px)] rounded-lg border border-white/10 bg-card shadow-2xl max-h-72 overflow-y-auto">
          {pairs.map((pair) => (
            <button
              key={pair.symbol}
              onClick={() => {
                onChange(pair.symbol);
                setShowPairSelector(false);
              }}
              className="w-full flex items-center justify-between px-3 py-2 hover:bg-white/5 transition-colors border-b border-white/5 last:border-b-0"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Star
                  className={`h-4 w-4 shrink-0 ${
                    pair.symbol === symbol
                      ? "text-yellow-500"
                      : "text-white/20"
                  }`}
                />
                <div className="text-left text-sm text-white truncate">
                  {pair.display}
                </div>
              </div>

              <div className="text-[10px] text-white/50 shrink-0 pl-2">
                {pair.priceSource === "manual" ? "Internal" : "Binance"}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
