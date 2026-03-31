import React from "react";
import { ViewItem } from "./tron.types";
import { formatHumanAmount } from "@wallet/utils/formatHumanAmount";
import { shortenAddress } from "@wallet/utils/shortenAddress";
import { openAddressExplorer } from "@wallet/utils/openExplorer";

type Props = {
  items: ViewItem[];
  onTransform: (item: ViewItem) => void;
};

export function TronMonitorTable({ items, onTransform }: Props) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
      <thead>
        <tr style={{ background: "#111" }}>
          <th style={th}>Chain</th>
          <th style={th}>Timestamp</th>
          <th style={th}>Owner</th>
          <th style={th}>Spender</th>
          <th style={th}>Approved</th>
          <th style={th}>Allowance</th>
          <th style={th}>Balance</th>
          <th style={th}>Risk</th>
          <th style={th}>Action</th>
        </tr>
      </thead>

      <tbody>
        {items.map((i, idx) => (
          <tr key={idx}>
            <td style={td}>{i.chain.toUpperCase()}</td>

            <td style={td}>
              {new Date(i.timestamp).toLocaleString()}
            </td>

            {/* Owner */}
            <td
              style={{ ...td, ...link }}
              onClick={() =>
                openAddressExplorer(i.chain, i.address)
              }
              title={i.address}
            >
              {shortenAddress(i.address)}
            </td>

            {/* Spender */}
            <td
              style={{ ...td, ...link }}
              onClick={() =>
                i.spender &&
                openAddressExplorer(i.chain, i.spender)
              }
              title={i.spender}
            >
              {shortenAddress(i.spender)}
            </td>

            <td style={td}>
              {i.approved ? "✅ YES" : "❌ NO"}
            </td>

            <td style={{ ...td, color: "#aaa" }}>
  {i.isUnlimited ? "∞" : formatHumanAmount(i.allowance)}
</td>


            <td style={{ ...td, color: "#aaa" }}>
              {formatHumanAmount(i.balance)}
            </td>

            <td
              style={{
                ...td,
                color:
                  i.risk === "ATTENTION"
                    ? "#facc15"
                    : "#4ade80",
              }}
            >
              {i.risk}
            </td>

            <td style={td}>
              {i.approved && (
                <button
                  style={btn}
                  onClick={() => onTransform(i)}
                >
                  Transform
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* styles */

const th: React.CSSProperties = {
  padding: 8,
  borderBottom: "1px solid #333",
  textAlign: "left",
};

const td: React.CSSProperties = {
  padding: 8,
  borderBottom: "1px solid #222",
};

const btn: React.CSSProperties = {
  padding: "4px 10px",
  fontSize: 12,
  cursor: "pointer",
};

const link: React.CSSProperties = {
  fontFamily: "monospace",
  cursor: "pointer",
  color: "#60a5fa",
};
