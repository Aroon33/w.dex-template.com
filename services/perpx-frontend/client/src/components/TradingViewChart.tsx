import { memo } from "react";

interface TradingViewChartProps {
  symbol?: string;
  mode?: "perpetual" | "spot";
  onPriceUpdate?: (price: number) => void;
}

function toMarketSymbol(symbol: string) {
  const raw = symbol.toUpperCase().replace(/\//g, "");
  if (raw.endsWith("USDT")) return raw;
  if (raw.endsWith("USD")) return `${raw.slice(0, -3)}USDT`;
  return `${raw}USDT`;
}

function TradingViewChart({ symbol = "BTCUSDT" }: TradingViewChartProps) {
  const market = toMarketSymbol(symbol);
  const src = `https://s.tradingview.com/widgetembed/?frameElementId=tradingview_widget&symbol=BINANCE%3A${encodeURIComponent(
    market
  )}&interval=15&hidesidetoolbar=0&symboledit=0&saveimage=0&toolbarbg=0a0e1a&studies=[]&theme=dark&style=1&timezone=Asia%2FTokyo&withdateranges=1&hideideas=1&studies_overrides={}`;

  return (
    <div className="relative w-full h-full md:min-h-[400px] bg-black/30">
      <iframe
        key={market}
        title={`TradingView ${market}`}
        src={src}
        className="w-full h-full border-0"
        allow="clipboard-write"
      />
    </div>
  );
}

export default memo(TradingViewChart);
