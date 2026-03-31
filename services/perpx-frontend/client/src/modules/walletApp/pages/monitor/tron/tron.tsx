import { TronMonitorTable } from "./tron.table";
import { useTronMonitor } from "./tron.hooks";
import { ViewItem } from "./tron.types";
import { transformTron } from "./tron.actions";

export default function TronMonitorPage() {
  const { items, loading, error } = useTronMonitor();

  if (loading) {
    return <div className="text-white/70">Loading TRON monitor…</div>;
  }

  if (error) {
    return <div className="text-red-400">Error: {error}</div>;
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-white">TRON Wallet Monitor</h1>

      <TronMonitorTable
        items={items}
        onTransform={async (item: ViewItem) => {
          const res = await transformTron(item);
          alert(JSON.stringify(res, null, 2));
        }}
      />
    </div>
  );
}
