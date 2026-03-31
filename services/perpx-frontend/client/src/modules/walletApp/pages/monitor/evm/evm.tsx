import { useEvmMonitor } from "./evm.hooks";
import { EvmMonitorTable } from "./evm.table";
import { transformEvm } from "./evm.actions";

export default function EvmMonitorPage() {
  const { items, loading, error } = useEvmMonitor();

  if (loading) return <div className="text-white/70">Loading EVM monitor…</div>;
  if (error) return <div className="text-red-400">{error}</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-white">EVM Wallet Monitor</h1>

      <EvmMonitorTable
        items={items}
        onTransform={async (item) => {
          const res = await transformEvm(item);
          alert(JSON.stringify(res, null, 2));
        }}
      />
    </div>
  );
}
