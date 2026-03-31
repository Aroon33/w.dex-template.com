"use client";

import { useState } from "react";
import { getPositionClosedEvents } from "../../../lib/eth/read/positionClosed";

export default function ClosedPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError(null);
      setEvents(await getPositionClosedEvents());
    } catch (e: any) {
      setError(e.message || "fetch failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Position Closed Events</h1>

      <button onClick={fetchEvents} disabled={loading}>
        {loading ? "Loading..." : "Fetch"}
      </button>

      {error && <div style={{ color: "red" }}>{error}</div>}

      <pre>{JSON.stringify(events, null, 2)}</pre>
    </div>
  );
}
