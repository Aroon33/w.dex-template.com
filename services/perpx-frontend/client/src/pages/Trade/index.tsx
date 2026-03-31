"use client";

import { useState, useEffect } from "react";
import { useAccount } from "@/contexts/AccountContext";
import { useLimitExecutor } from "@/hooks/limit/useLimitExecutor";

import TradeHeader from "./TradeHeader";
import TradePair from "./TradePair";
import TradeChart from "./TradeChart";
import TradeOrder from "./TradeOrder";
import TradeBottomTabs from "./TradeBottomTabs";
import OrderBookTab from "./tabs/OrderBookTab";

export default function Trade() {
  const [tradeMode, setTradeMode] = useState<"perpetual" | "spot">("perpetual");
  const [selectedPair, setSelectedPair] = useState("BTC");
  const onchainPair = selectedPair.replace("USDT", "");
  const [selectedPrice, setSelectedPrice] = useState<string>("");
  const [orderBookSource, setOrderBookSource] = useState<"binance" | "internal">("binance");

  const [mobileMainTab, setMobileMainTab] = useState<"chart" | "orderbook" | "trade">("chart");

  const { execute } = useLimitExecutor(onchainPair);
  useEffect(() => {
    execute();
  }, [execute]);

  const { marginBalance, availableBalance } = useAccount();

  return (
    <div className="h-screen overflow-hidden bg-background flex flex-col">
      {/* ================= Desktop Layout (lg+) ================= */}
      <div className="hidden lg:flex flex-col flex-1 min-h-0">
        <TradeHeader tradeMode={tradeMode} onTradeModeChange={setTradeMode} />
        <TradePair symbol={selectedPair} onChange={setSelectedPair} />

        <div className="flex gap-2 p-2 flex-1 min-h-0">
          {/* Left: OrderBook */}
          <aside className="w-[280px] shrink-0 min-h-0 overflow-hidden rounded-lg border border-white/10 bg-card/20 flex flex-col">
            <div className="px-2 py-2 border-b border-white/10 shrink-0 flex items-center justify-between gap-2">
              <span className="text-xs text-white/60">Order Book</span>
              <div className="flex rounded bg-black/20 p-0.5 text-[10px]">
                <button
                  onClick={() => setOrderBookSource("binance")}
                  className={`px-2 py-1 rounded ${orderBookSource === "binance" ? "bg-white/15 text-white" : "text-white/60"}`}
                >
                  Binance
                </button>
                <button
                  onClick={() => setOrderBookSource("internal")}
                  className={`px-2 py-1 rounded ${orderBookSource === "internal" ? "bg-white/15 text-white" : "text-white/60"}`}
                >
                  Internal
                </button>
              </div>
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto">
              <OrderBookTab symbol={selectedPair} source={orderBookSource} onSelectPrice={setSelectedPrice} />
            </div>
          </aside>

          {/* Center: Chart */}
          <section className="flex-1 min-w-0 min-h-0 overflow-hidden rounded-lg border border-white/10 bg-card/20">
            <TradeChart symbol={selectedPair} mode={tradeMode} />
          </section>

          {/* Right: Order */}
          <aside className="w-[340px] shrink-0 min-h-0 overflow-y-auto rounded-lg border border-white/10 bg-card/20">
            <TradeOrder
              tradeMode={tradeMode}
              marginBalance={marginBalance}
              availableBalance={availableBalance}
              symbol={onchainPair}
              selectedPrice={selectedPrice}
            />
          </aside>
        </div>

        {/* Bottom Tabs */}
        <div className="h-[34vh] border-t border-white/10 overflow-y-auto bg-background/80">
          <TradeBottomTabs selectedPair={selectedPair} source={orderBookSource} onSelectPrice={setSelectedPrice} />
        </div>
      </div>

      {/* ================= Tablet Layout (sm - lg) ================= */}
      <div className="hidden sm:flex lg:hidden flex-col flex-1 min-h-0">
        <TradeHeader tradeMode={tradeMode} onTradeModeChange={setTradeMode} />
        <TradePair symbol={selectedPair} onChange={setSelectedPair} />

        <div className="grid grid-cols-[240px_minmax(0,1fr)] gap-2 p-2 flex-1 min-h-0">
          <aside className="min-h-0 min-w-0 overflow-hidden rounded-lg border border-white/10 bg-card/20 flex flex-col">
            <div className="px-2 py-2 border-b border-white/10 shrink-0 flex items-center justify-between gap-2">
              <span className="text-xs text-white/60">Order Book</span>
              <div className="flex rounded bg-black/20 p-0.5 text-[10px]">
                <button
                  onClick={() => setOrderBookSource("binance")}
                  className={`px-2 py-1 rounded ${orderBookSource === "binance" ? "bg-white/15 text-white" : "text-white/60"}`}
                >
                  Binance
                </button>
                <button
                  onClick={() => setOrderBookSource("internal")}
                  className={`px-2 py-1 rounded ${orderBookSource === "internal" ? "bg-white/15 text-white" : "text-white/60"}`}
                >
                  Internal
                </button>
              </div>
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto">
              <OrderBookTab symbol={selectedPair} source={orderBookSource} onSelectPrice={setSelectedPrice} />
            </div>
          </aside>

          <div className="grid grid-rows-[minmax(0,1fr)_260px] gap-2 min-h-0 min-w-0">
            <section className="min-h-0 min-w-0 overflow-hidden rounded-lg border border-white/10 bg-card/20">
              <TradeChart symbol={selectedPair} mode={tradeMode} />
            </section>

            <aside className="min-h-0 min-w-0 overflow-y-auto rounded-lg border border-white/10 bg-card/20">
              <TradeOrder
                tradeMode={tradeMode}
                marginBalance={marginBalance}
                availableBalance={availableBalance}
                symbol={onchainPair}
                selectedPrice={selectedPrice}
              />
            </aside>
          </div>
        </div>

        <div className="h-[30vh] border-t border-white/10 overflow-y-auto bg-background/80">
          <TradeBottomTabs selectedPair={selectedPair} source={orderBookSource} onSelectPrice={setSelectedPrice} />
        </div>
      </div>

      {/* ================= Mobile Layout (< sm) ================= */}
      <div className="sm:hidden h-[100dvh] flex flex-col">
        <div className="shrink-0">
          <TradeHeader tradeMode={tradeMode} onTradeModeChange={setTradeMode} />
          <TradePair symbol={selectedPair} onChange={setSelectedPair} />

          <div className="grid grid-cols-3 bg-card/40 border-b border-white/10">
            {[
              ["chart", "Chart"],
              ["orderbook", "OrderBook"],
              ["trade", "Trade"],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setMobileMainTab(key as "chart" | "orderbook" | "trade")}
                className={`py-2 text-xs font-medium border-b-2 ${
                  mobileMainTab === key ? "border-primary text-white" : "border-transparent text-white/60"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto">
          {mobileMainTab === "chart" && <TradeChart symbol={selectedPair} mode={tradeMode} />}
          {mobileMainTab === "orderbook" && <OrderBookTab symbol={selectedPair} source={orderBookSource} onSelectPrice={setSelectedPrice} />}
          {mobileMainTab === "trade" && (
            <TradeOrder
              tradeMode={tradeMode}
              marginBalance={marginBalance}
              availableBalance={availableBalance}
              symbol={onchainPair}
              selectedPrice={selectedPrice}
            />
          )}
        </div>

        <div className="shrink-0 h-[36vh] border-t border-white/10 overflow-y-auto bg-background/80">
          <TradeBottomTabs selectedPair={selectedPair} source={orderBookSource} onSelectPrice={setSelectedPrice} />
        </div>
      </div>
    </div>
  );
}
