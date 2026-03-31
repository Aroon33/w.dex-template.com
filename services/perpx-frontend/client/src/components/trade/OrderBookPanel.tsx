import { OrderBookRow } from "@/types";

type Props = {
  bids: OrderBookRow[];
  asks: OrderBookRow[];
  onSelectPrice?: (price: string) => void;
};

function fmtPrice(v: string) {
  const n = Number(v);
  if (!Number.isFinite(n)) return v;
  if (Math.abs(n) >= 1000) return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
  if (Math.abs(n) >= 1) return n.toLocaleString(undefined, { maximumFractionDigits: 3 });
  return n.toLocaleString(undefined, { maximumFractionDigits: 5 });
}

function fmtSize(v: string) {
  const n = Number(v);
  if (!Number.isFinite(n)) return v;
  return n.toLocaleString(undefined, { maximumFractionDigits: 3 });
}

function Row({
  row,
  side,
  onSelectPrice,
}: {
  row: OrderBookRow;
  side: "bid" | "ask";
  onSelectPrice?: (price: string) => void;
}) {
  const color = side === "bid" ? "text-green-500" : "text-red-500";

  return (
    <button
      type="button"
      onClick={() => onSelectPrice?.(row.price)}
      className="w-full grid grid-cols-3 gap-2 px-2 py-1 text-[11px] hover:bg-white/5"
    >
      <span className={`text-left tabular-nums ${color}`}>{fmtPrice(row.price)}</span>
      <span className="text-right text-white/80 tabular-nums">{fmtSize(row.size)}</span>
      <span className="text-right text-white/50 tabular-nums">{fmtSize(row.sum)}</span>
    </button>
  );
}

export default function OrderBookPanel({ bids, asks, onSelectPrice }: Props) {
  const topAsks = [...asks].slice(0, 12).reverse();
  const topBids = [...bids].slice(0, 12);
  const spread = topAsks.length && topBids.length
    ? (Number(topAsks[topAsks.length - 1].price) - Number(topBids[0].price)).toFixed(2)
    : "--";

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-3 gap-2 px-2 py-2 text-[10px] text-white/50 border-b border-white/10">
        <span className="text-left">Price</span>
        <span className="text-right">Size</span>
        <span className="text-right">Total</span>
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto">
        {topAsks.map((row, idx) => (
          <Row key={`ask-${idx}-${row.price}`} row={row} side="ask" onSelectPrice={onSelectPrice} />
        ))}

        <div className="px-2 py-2 text-center text-xs text-white/70 border-y border-white/10 bg-black/20">
          Spread: <span className="font-semibold tabular-nums">{spread}</span>
        </div>

        {topBids.map((row, idx) => (
          <Row key={`bid-${idx}-${row.price}`} row={row} side="bid" onSelectPrice={onSelectPrice} />
        ))}
      </div>
    </div>
  );
}
