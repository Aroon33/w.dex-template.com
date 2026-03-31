"use client";

import { toast } from "sonner";
import { useOpenPosition } from "@/hooks/trade/write/useOpenPosition";
import { useLimitOrders } from "@/contexts/LimitOrderContext";
import { useMarkPrice } from "@/hooks/trade/read/useMarkPrice";
import TradeOrderForm from "@/components/trade/TradeOrderForm";

type Props = {
  tradeMode: "perpetual" | "spot";
  marginBalance: number;
  availableBalance: number;
  symbol: string;
  selectedPrice?: string;
};

export default function TradeOrder({
  tradeMode,
  marginBalance,
  availableBalance,
  symbol,
  selectedPrice,
}: Props) {
  const { openPosition, loading } = useOpenPosition();
  const { addOrder } = useLimitOrders();
  const { price: markPrice } = useMarkPrice(symbol);

  return (
    <div className="bg-background">
      <TradeOrderForm
        tradeMode={tradeMode}
        marginBalance={marginBalance}
        availableBalance={availableBalance}
        symbol={symbol}
        selectedPrice={selectedPrice}
        onSubmit={async ({ side, orderType, price, sizeUsd, leverage }) => {
          if (orderType === "limit") {
            if (!price || price <= 0) {
              toast.error("Please enter limit price");
              return;
            }

            const mark = Number(markPrice || 0);
            if (mark > 0) {
              const instantlyExecutable =
                side === "buy" ? price >= mark : price <= mark;

              if (instantlyExecutable) {
                toast.error(
                  `この価格だと即約定します（現在価格: ${mark.toFixed(2)}）。` +
                  " 指値として置くなら、buyは現在価格より下 / sellは現在価格より上にしてください。"
                );
                return;
              }
            }

            addOrder({
              id: crypto.randomUUID(),
              symbol,
              side,
              price,
              sizeUsd,
              leverage,
              status: "open",
              createdAt: Date.now(),
            });

            toast.success("Limit order placed");
            return;
          }

          try {
            const res = await openPosition({
              side,
              sizeUsd,
              symbol,
            });

            if (!res?.success) {
              toast.error("Transaction failed");
              return;
            }

            toast.success("Position opened");
          } catch (e: any) {
            console.error(e);
            toast.error(e?.message ?? "Trade failed");
          }
        }}
      />

      {loading && (
        <div className="px-3 pb-3 text-xs text-white/50">Submitting transaction...</div>
      )}
    </div>
  );
}
