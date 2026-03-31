"use client";

import { useState } from "react";

/*
 * READ
 * - MarginDeposited / MarginWithdrawn の Event 取得
 */
import { getMarginEvents } from "../../../lib/eth/read/margin";

/*
 * WRITE
 * - 実行系（存在前提）
 */
import { deposit } from "../../../lib/eth/write/deposit";
import { withdraw } from "../../../lib/eth/write/withdraw";

export default function MarginEventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [executing, setExecuting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* ============================
   * Event 取得
   * ============================ */
  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError(null);
      setEvents(await getMarginEvents());
    } catch (e: any) {
      console.error(e);
      setError(e?.message || "fetch failed");
    } finally {
      setLoading(false);
    }
  };

  /* ============================
   * Deposit 実行
   * ============================ */
  const executeDeposit = async () => {
    try {
      setExecuting(true);
      setError(null);

      if (!amount) throw new Error("amount required");

      await deposit(amount);
      await fetchEvents();
    } catch (e: any) {
      console.error(e);
      setError(e?.message || "deposit failed");
    } finally {
      setExecuting(false);
    }
  };

  /* ============================
   * Withdraw 実行
   * ============================ */
  const executeWithdraw = async () => {
    try {
      setExecuting(true);
      setError(null);

      if (!amount) throw new Error("amount required");

      await withdraw(amount);
      await fetchEvents();
    } catch (e: any) {
      console.error(e);
      setError(e?.message || "withdraw failed");
    } finally {
      setExecuting(false);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Margin (Deposit / Withdraw)</h1>

      {/* ============================
          Amount Input
         ============================ */}
      <div style={{ marginTop: 12 }}>
        <input
          placeholder="amount (tUSD)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ padding: 6, width: 200 }}
        />
      </div>

      {/* ============================
          Actions
         ============================ */}
      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <button onClick={executeDeposit} disabled={executing}>
          {executing ? "Executing..." : "Deposit"}
        </button>

        <button onClick={executeWithdraw} disabled={executing}>
          {executing ? "Executing..." : "Withdraw"}
        </button>

        <button onClick={fetchEvents} disabled={loading}>
          {loading ? "Loading..." : "Fetch History"}
        </button>
      </div>

      {/* ============================
          Error
         ============================ */}
      {error && (
        <div style={{ marginTop: 12, color: "red" }}>
          Error: {error}
        </div>
      )}

      {/* ============================
          Events
         ============================ */}
      <pre style={{ marginTop: 16 }}>
        {JSON.stringify(events, null, 2)}
      </pre>
    </div>
  );
}
