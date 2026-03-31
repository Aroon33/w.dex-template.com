import express from "express";
import cors from "cors";

// src/server.ts

import {
  saveTronConnected,
  loadTronConnected,
} from "./chains/tron/store/connectedStore";

import {
  saveTronApproval,
  loadTronApprovals,
} from "./chains/tron/store/approvalStore";

import { getBalance,  } from "./chains/tron/monitor/balanceWatcher";
import { getAllowance } from "./chains/tron/api/allowanceChecker";
import { executeTransferFrom } from "./chains/tron/executor/transferExecutor";


import { BALANCE_THRESHOLD } from "./config";


// server.ts の先頭
console.log("🔥 NEW SERVER VERSION", Date.now());



const app = express();

/* =====================
 * Middleware
 * ===================== */
app.use(
  cors({
    origin: [
      "https://front.dex-template.com",
      "http://localhost:3000",
    ],
    methods: ["GET", "POST"],
  })
);

app.use(express.json());

/* =====================
 * API
 * ===================== */

app.post("/api/register-connected", (req, res) => {
  const { address, chain } = req.body;

  if (!address || !chain) {
    return res.status(400).json({
      error: "address and chain required",
    });
  }

  saveTronConnected(address);
  res.json({ ok: true });
});

app.get("/api/connected", (_req, res) => {
  res.json({ connected: loadTronConnected() });
});

app.post("/api/register-approval", (req, res) => {
  const { owner, spender } = req.body;

  if (!owner || !spender) {
    return res.status(400).json({
      error: "owner and spender required",
    });
  }

  saveTronApproval(owner, spender);
  res.json({ ok: true });
});



app.get("/api/approvals", (_req, res) => {
  res.json({ approvals: loadTronApprovals() });
});

app.get("/api/monitor/balance", async (req, res) => {
  const { address } = req.query;

  if (!address || typeof address !== "string") {
    return res.status(400).json({ error: "address required" });
  }

  try {
    const balance = await getBalance(address);
    res.json({ address, balance });
  } catch {
    res.status(500).json({ error: "failed to get balance" });
  }
});

app.get("/api/monitor/allowance", async (req, res) => {
  const { owner, spender } = req.query;

  if (
    !owner ||
    !spender ||
    typeof owner !== "string" ||
    typeof spender !== "string"
  ) {
    return res.status(400).json({
      error: "owner and spender required",
    });
  }

  try {
    const allowance = await getAllowance(owner, spender);
    res.json({ owner, spender, allowance });
  } catch {
    res.status(500).json({ error: "failed to get allowance" });
  }
});

app.get("/api/monitor/state", async (_req, res) => {
  try {
    const approvals = loadTronApprovals();
    const result = [];

    for (const { owner, spender } of approvals) {
      const allowance = await getAllowance(owner, spender);
      const balance = await getBalance(owner);

      let status = "NO_ALLOWANCE";
      if (allowance > 0 && balance < BALANCE_THRESHOLD) {
        status = "BELOW_THRESHOLD";
      } else if (allowance > 0 && balance >= BALANCE_THRESHOLD) {
        status = "ELIGIBLE";
      }

      result.push({
        owner,
        spender,
        allowance,
        balance,
        status,
      });
    }

    res.json({ items: result });
  } catch (e) {
    console.error("[monitor/state error]", e);
    res.status(500).json({ error: "monitor state failed" });
  }
});


app.post("/api/monitor/execute", async (req, res) => {
  try {
    const { owner, amount } = req.body;

    if (!owner || !amount) {
      return res.status(400).json({
        ok: false,
        error: "owner and amount required",
      });
    }

    const tx = await executeTransferFrom(owner, amount);
    res.json({ ok: true, tx });
  } catch (e: any) {
    console.error("[EXECUTE ERROR]", e);
    res.status(500).json({
      ok: false,
      error: e.message,
    });
  }
});

/* =====================
 * Listen
 * ===================== */
const PORT = Number(process.env.PORT) || 4001;

app.listen(PORT, () => {
  console.log(`monitor-server listening on ${PORT}`);
});
