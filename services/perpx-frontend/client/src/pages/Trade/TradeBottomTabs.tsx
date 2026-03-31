"use client";

/**
 * ============================================================
 * TradeBottomTabs
 * ============================================================
 *
 * - props は一切使わない
 * - AccountContext を SINGLE SOURCE とする
 * - 各 Tab は専用コンポーネントに委譲
 *
 * IMPORTANT:
 * - タブ切替では refreshAll() を呼ばない
 * - on-chain / off-chain の SSOT を分離する
 *
 * ============================================================
 */

import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";

import PositionsTab from "./tabs/PositionsTab";
import TradeHistoryTab from "./tabs/TradeHistoryTab";
import OpenOrdersTab from "./tabs/OpenOrdersTab";
import OrderBookTab from "./tabs/OrderBookTab";

type Props = {
  selectedPair: string;
  source?: "binance" | "internal";
  onSelectPrice?: (price: string) => void;
};

export default function TradeBottomTabs({ selectedPair, source = "binance", onSelectPrice }: Props) {
  return (
    <Tabs
      defaultValue="positions"
      className="w-full"
    >
      <TabsList className="w-full justify-start bg-transparent border-b border-white/10 rounded-none h-auto p-0">
        <TabsTrigger value="positions" className="flex-none px-3 py-1.5 text-xs leading-none">Positions</TabsTrigger>
        <TabsTrigger value="trade-history" className="flex-none px-3 py-1.5 text-xs leading-none">Trade History</TabsTrigger>
        <TabsTrigger value="open-orders" className="flex-none px-3 py-1.5 text-xs leading-none">Open Orders</TabsTrigger>
        <TabsTrigger value="order-book" className="flex-none px-3 py-1.5 text-xs leading-none">Order Book</TabsTrigger>
      </TabsList>

      <TabsContent value="positions" className="p-2">
        <PositionsTab />
      </TabsContent>

      <TabsContent value="trade-history" className="p-2">
        <TradeHistoryTab />
      </TabsContent>

      <TabsContent value="open-orders" className="p-2">
        <OpenOrdersTab />
      </TabsContent>

      <TabsContent value="order-book" className="p-2">
        <OrderBookTab symbol={selectedPair} source={source} onSelectPrice={onSelectPrice} />
      </TabsContent>
    </Tabs>
  );
}
