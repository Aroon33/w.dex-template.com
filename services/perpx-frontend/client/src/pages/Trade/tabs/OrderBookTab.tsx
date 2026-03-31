"use client";

/**
 * ============================================================
 * OrderBookTab
 * ============================================================
 *
 * Role:
 * - OrderBook tab wrapper
 * - Uses OrderBookPanel (CEX-style UI)
 *
 * ============================================================
 */

import { useOrderBook } from "@/hooks/trade/read/useOrderBook";
import OrderBookPanel from "@/components/trade/OrderBookPanel";

type Props = {
  symbol: string;
  source?: "binance" | "internal";
  onSelectPrice?: (price: string) => void;
};

export default function OrderBookTab({ symbol, source = "binance", onSelectPrice }: Props) {
  const { orderBookAsks, orderBookBids } = useOrderBook(symbol, source);

  return (
    <div className="h-full min-h-0 p-2">
      <OrderBookPanel
        asks={orderBookAsks}
        bids={orderBookBids}
        onSelectPrice={(price) => onSelectPrice?.(String(price))}
      />
    </div>
  );
}
