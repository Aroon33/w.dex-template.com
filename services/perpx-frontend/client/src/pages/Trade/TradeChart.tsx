import TradingViewChart from "@/components/TradingViewChart";

type Props = {
  symbol: string;
  mode: "perpetual" | "spot";
};

export default function TradeChart({ symbol, mode }: Props) {
  return (
    <div className="w-full h-full min-h-[400px] bg-black/40">
      <TradingViewChart symbol={symbol} mode={mode} />
    </div>
  );
}
