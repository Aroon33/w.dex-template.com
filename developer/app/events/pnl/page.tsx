"use client";

import { useState } from "react";
import { getPnLClaimedEvents } from "../../../lib/eth/read/pnlClaimed";
import { claimPnL } from "../../../lib/eth/write/claimPnL";

export default function PnLPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [executing, setExecuting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError(null);
      setEvents(await getPnLClaimedEvents());
    } catch (e: any) {
      setError(e.message || "fetch failed");
    } finally {
      setLoading(false);
    }
  };

  const executeClaim = async () => {
    try {
      setExecuting(true);
      setError(null);
      await claimPnL();
      await fetchEvents();
    } catch (e: any) {
      setError(e.message || "claim failed");
    } finally {
      setExecuting(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>PnL Claim</h1>

      <div style={{ marginTop: 12 }}>
        <button onClick={executeClaim} disabled={executing}>
          {executing ? "Executing..." : "Execute Claim"}
        </button>
        <button onClick={fetchEvents} disabled={loading} style={{ marginLeft: 8 }}>
          {loading ? "Loading..." : "Fetch History"}
        </button>
      </div>

      {error && <div style={{ color: "red", marginTop: 12 }}>{error}</div>}

      <pre style={{ marginTop: 16 }}>
        {JSON.stringify(events, null, 2)}
      </pre>
    </div>
  );
}
