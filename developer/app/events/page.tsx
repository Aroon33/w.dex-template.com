"use client";

import Link from "next/link";

export default function EventsHomePage() {
  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ fontSize: 28, fontWeight: "bold" }}>
        📊 Event Dashboard (Developer)
      </h1>

      <p style={{ marginTop: 8, color: "#666" }}>
        Developer-only pages for executing transactions and inspecting on-chain
        event logs.
      </p>

      <hr style={{ margin: "16px 0" }} />

      <ul style={{ lineHeight: 2 }}>
        <li>
          <Link href="/events/margin">
            💰 <strong>Margin</strong> – Deposit / Withdraw + history
          </Link>
        </li>

        <li>
          <Link href="/events/pnl">
            🧾 <strong>PnL Claim</strong> – Execute claimPnL + history
          </Link>
        </li>

        <li>
          <Link href="/events/opened">
            📈 <strong>Position Opened</strong> – PositionOpened events
          </Link>
        </li>

        <li>
          <Link href="/events/closed">
            📉 <strong>Position Closed</strong> – PositionClosed events
          </Link>
        </li>

        <li>
          <Link href="/events/all">
            🧪 <strong>All Events</strong> – Full event stream (debug)
          </Link>
        </li>
      </ul>

      <hr style={{ margin: "16px 0" }} />

      <p style={{ fontSize: 12, color: "#999" }}>
        ⚠️ These pages are for development and debugging only.
        <br />
        Wallet connection, permissions, and safety checks are intentionally
        simplified.
      </p>
    </div>
  );
}
