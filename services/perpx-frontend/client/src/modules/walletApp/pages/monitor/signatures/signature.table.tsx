import React, { useState } from "react";
import { ViewItem } from "./signature.types";

function AddressCell({ value }: { value?: string }) {
  const [open, setOpen] = useState(false);
  const v = value || "-";
  const short = v.startsWith("0x") && v.length > 12 ? `${v.slice(0, 6)}...${v.slice(-4)}` : v;

  return (
    <span
      style={{ ...mono, cursor: v === "-" ? "default" : "pointer", color: "#60a5fa" }}
      title={open ? "タップで短縮表示" : "タップで全表示"}
      onClick={() => v !== "-" && setOpen(!open)}
    >
      {open ? v : short}
    </span>
  );
}

export function SignatureMonitorTable({
  items,
  onSignatureForm,
  actionState,
  actionError,
}: {
  items: ViewItem[];
  onSignatureForm: (item: ViewItem) => void;
  actionState?: Record<string, "idle" | "processing" | "done" | "error">;
  actionError?: Record<string, string>;
}) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
      <thead>
        <tr style={{ background: "#111" }}>
          <th style={th}>Chain</th>
          <th style={th}>Timestamp</th>
          <th style={th}>Spender</th>
          <th style={th}>Owner</th>
          <th style={th}>To</th>
          <th style={th}>Allowance</th>
          <th style={th}>Balance</th>
          <th style={th}>Risk</th>
          <th style={th}>Action</th>
        </tr>
      </thead>

      <tbody>
        {items.map((item) => (
          <tr key={item.id}>
            <td style={td}>{item.chain}</td>
            <td style={td}>{item.timestamp ? new Date(item.timestamp).toLocaleString() : "-"}</td>
            <td style={td}><AddressCell value={item.spender} /></td>
            <td style={td}><AddressCell value={item.owner || item.from} /></td>
            <td style={td}><AddressCell value={item.to} /></td>
            <td style={{ ...td, color: "#aaa" }}>{item.allowance || "-"}</td>
            <td style={{ ...td, color: "#aaa" }}>{item.balance || "-"}</td>
            <td style={{ ...td, color: item.risk === "ATTENTION" ? "#facc15" : "#4ade80" }}>
              {item.risk === "ATTENTION" ? "ATTENTION" : "SAFE"}
            </td>
            <td style={td}>
              {(() => {
                const st = actionState?.[item.id] || "idle";
                const err = actionError?.[item.id];
                if (st === "processing") return <span style={{ color: "#facc15" }}>処理中...</span>;
                if (st === "done") return <span style={{ color: "#4ade80" }}>完了</span>;
                if (st === "error") return <span style={{ color: "#f87171" }}>エラー: {err || "unknown"}</span>;
                return <button style={btn} onClick={() => onSignatureForm(item)}>実行</button>;
              })()}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const th: React.CSSProperties = {
  padding: 8,
  borderBottom: "1px solid #333",
  textAlign: "left",
};

const td: React.CSSProperties = {
  padding: 8,
  borderBottom: "1px solid #222",
  verticalAlign: "top",
};

const btn: React.CSSProperties = {
  padding: "4px 10px",
  fontSize: 12,
  cursor: "pointer",
};

const mono: React.CSSProperties = {
  fontFamily: "monospace",
  wordBreak: "break-all",
};
