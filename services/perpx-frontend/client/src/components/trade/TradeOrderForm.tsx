"use client";

import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

type Props = {
  tradeMode: "perpetual" | "spot";
  marginBalance: number;
  availableBalance: number;
  symbol: string;
  selectedPrice?: string;
  onSubmit: (params: {
    side: "buy" | "sell";
    orderType: "market" | "limit";
    price?: number;
    sizeUsd: number;
    leverage: number;
  }) => void;
};

type Side = "buy" | "sell";
type OrderType = "market" | "limit" | "stop";

export default function TradeOrderForm({
  tradeMode,
  availableBalance,
  symbol,
  selectedPrice,
  onSubmit,
}: Props) {
  const [side, setSide] = useState<Side>("buy");
  const [orderType, setOrderType] = useState<OrderType>("market");

  const [sizeUsd, setSizeUsd] = useState("");
  const [price, setPrice] = useState("");
  const [leverage, setLeverage] = useState(10);

  const [showTPSL, setShowTPSL] = useState(false);
  const [takeProfit, setTakeProfit] = useState("");
  const [stopLoss, setStopLoss] = useState("");

  const size = Number(sizeUsd) || 0;

  const requiredMargin = useMemo(() => {
    if (!size || !leverage) return 0;
    return size / leverage;
  }, [size, leverage]);

  const maxOpen = useMemo(() => {
    if (!availableBalance || !leverage) return 0;
    return availableBalance * leverage;
  }, [availableBalance, leverage]);

  const liqPrice = useMemo(() => {
    if (!price || !leverage) return "--";
    const p = Number(price);
    if (!p) return "--";
    return side === "buy"
      ? (p * (1 - 1 / leverage)).toFixed(2)
      : (p * (1 + 1 / leverage)).toFixed(2);
  }, [price, leverage, side]);

  useEffect(() => {
    if (selectedPrice && orderType === "limit") {
      setPrice(selectedPrice);
    }
  }, [selectedPrice, orderType]);

  const handlePercent = (p: number) => {
    const v = (maxOpen * p) / 100;
    setSizeUsd(v.toFixed(2));
  };

  const handleSubmit = () => {
    if (!size) {
      toast.error("数量を入力してください");
      return;
    }

    if (orderType !== "market" && (!price || Number(price) <= 0)) {
      toast.error("価格を入力してください");
      return;
    }

    onSubmit({
      side,
      orderType: orderType === "stop" ? "limit" : orderType,
      price: orderType === "market" ? undefined : Number(price),
      sizeUsd: size,
      leverage,
    });
  };

  return (
    <div className="bg-background px-3 py-2 space-y-3 text-sm md:p-4 md:space-y-4">
      <div className="rounded-xl border border-white/10 bg-card/40 p-3 space-y-3">
        <div className="flex items-center justify-between text-xs text-white/60">
          <span className="font-semibold text-white">{symbol}/USDT</span>
          <span>利用可能: {availableBalance.toFixed(2)} USDT</span>
        </div>

        <div className="grid grid-cols-2 gap-2 rounded-lg bg-black/20 p-1">
          {(["buy", "sell"] as Side[]).map((s) => (
            <button
              key={s}
              onClick={() => setSide(s)}
              className={`py-2.5 rounded-md font-bold text-sm transition ${
                side === s
                  ? s === "buy"
                    ? "bg-green-500 text-white"
                    : "bg-red-500 text-white"
                  : "text-white/60"
              }`}
            >
              {s === "buy" ? "購入" : "売却"}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 rounded-lg bg-black/20 p-1 text-xs">
          {(["market", "limit", "stop"] as OrderType[]).map((t) => (
            <button
              key={t}
              onClick={() => setOrderType(t)}
              className={`py-2 rounded-md font-medium transition ${
                orderType === t ? "bg-primary text-white" : "text-white/60"
              }`}
            >
              {t === "market" ? "成行" : t === "limit" ? "指値" : "ストップ"}
            </button>
          ))}
        </div>

        {orderType !== "market" && (
          <div className="space-y-1">
            <div className="text-[11px] text-white/60">価格 (USDT)</div>
            <Input
              type="number"
              placeholder="0.00"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="h-10"
            />
          </div>
        )}

        <div className="space-y-1">
          <div className="text-[11px] text-white/60">数量 (USD)</div>
          <Input
            type="number"
            placeholder="0.00"
            value={sizeUsd}
            onChange={(e) => setSizeUsd(e.target.value)}
            className="h-10"
          />
        </div>

        <div className="space-y-2">
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={availableBalance ? Math.min(100, (Number(sizeUsd) / maxOpen) * 100 || 0) : 0}
            onChange={(e) => {
              const p = Number(e.target.value);
              const v = (maxOpen * p) / 100;
              setSizeUsd(v.toFixed(2));
            }}
            className="w-full h-1.5 appearance-none bg-white/20 rounded cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
          />

          <div className="grid grid-cols-4 gap-2">
            {[25, 50, 75, 100].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handlePercent(p)}
                className="py-1.5 rounded bg-white/5 text-[11px] text-white/70 hover:bg-white/10"
              >
                {p}%
              </button>
            ))}
          </div>
        </div>

        {tradeMode === "perpetual" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-white/60">レバレッジ</span>
              <span className="font-semibold">{leverage}x</span>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" onClick={() => setLeverage((v) => Math.max(1, v - 1))}>−</Button>
              <input
                type="range"
                min={1}
                max={50}
                value={leverage}
                onChange={(e) => setLeverage(Number(e.target.value))}
                className="flex-1 h-1.5 appearance-none bg-white/20 rounded cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
              />
              <Button size="sm" variant="outline" onClick={() => setLeverage((v) => Math.min(50, v + 1))}>＋</Button>
            </div>
          </div>
        )}

        <button onClick={() => setShowTPSL(!showTPSL)} className="text-xs text-white/60">
          利確 / 損切 {showTPSL ? "▲" : "▼"}
        </button>

        {showTPSL && (
          <div className="grid grid-cols-2 gap-2">
            <Input type="number" placeholder="利確価格" value={takeProfit} onChange={(e) => setTakeProfit(e.target.value)} className="h-9" />
            <Input type="number" placeholder="損切価格" value={stopLoss} onChange={(e) => setStopLoss(e.target.value)} className="h-9" />
          </div>
        )}

        <div className="rounded-lg bg-black/30 p-2 space-y-1 text-[11px] text-white/70">
          <div className="flex justify-between"><span>必要証拠金</span><span>{requiredMargin.toFixed(2)} USDT</span></div>
          <div className="flex justify-between"><span>概算ロスカット</span><span>{liqPrice}</span></div>
        </div>

        <Button
          onClick={handleSubmit}
          className={`w-full h-11 text-base font-bold ${side === "buy" ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"}`}
        >
          {side === "buy" ? "購入" : "売却"} {symbol}
        </Button>
      </div>
    </div>
  );
}
