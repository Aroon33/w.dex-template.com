import { Router } from "express";
import { randomUUID } from "crypto";
import {
  SymbolPair,
  Side,
  getMarketPrice,
  getMarketPrices,
  updateMarketPrice,
  insertPosition,
  listPositionsByAddress,
  getOpenPosition,
  closePosition,
} from "../services/perpxStore";

type Trade = {
  id: string;
  address: string;
  symbol: SymbolPair;
  side: Side;
  leverage: number;
  notional: number;
  price: number;
  type: "market-open" | "market-close";
  createdAt: string;
};

const router = Router();
const trades: Trade[] = [];

const pool = {
  usdc: 0,
  usdt: 0,
  tvl: 0,
  apy: 0,
};

function assertSymbol(symbol: string): symbol is SymbolPair {
  return symbol === "BTC/USDT" || symbol === "ETH/USDT";
}

function calcLiqPrice(entryPrice: number, leverage: number, side: Side, mmr = 0.05) {
  const imr = 1 / leverage;
  const delta = imr - mmr;
  if (side === "long") return entryPrice * (1 - delta);
  return entryPrice * (1 + delta);
}

router.get("/markets", async (_req, res) => {
  const items = await getMarketPrices();
  return res.json({ ok: true, items });
});

router.get("/markets/:symbol/ticker", async (req, res) => {
  const symbol = decodeURIComponent(req.params.symbol || "");
  if (!assertSymbol(symbol)) return res.status(400).json({ ok: false, error: "unsupported symbol" });
  const market = await getMarketPrice(symbol);
  return res.json({ ok: true, ...market });
});

router.post("/markets/:symbol/mark-price", async (req, res) => {
  const symbol = decodeURIComponent(req.params.symbol || "");
  const markPrice = Number(req.body?.markPrice || 0);
  if (!assertSymbol(symbol)) return res.status(400).json({ ok: false, error: "unsupported symbol" });
  if (markPrice <= 0) return res.status(400).json({ ok: false, error: "markPrice must be > 0" });

  const row = await updateMarketPrice(symbol, markPrice);
  return res.json({ ok: true, item: row });
});

router.post("/orders/market", async (req, res) => {
  const { address, symbol, side, leverage, margin } = req.body || {};

  if (!address || !assertSymbol(symbol) || (side !== "long" && side !== "short")) {
    return res.status(400).json({ ok: false, error: "invalid payload" });
  }

  const lev = Number(leverage || 1);
  const mar = Number(margin || 0);
  if (lev < 1 || lev > 100) return res.status(400).json({ ok: false, error: "leverage out of range (1-100)" });
  if (mar <= 0) return res.status(400).json({ ok: false, error: "margin must be > 0" });

  const market = await getMarketPrice(symbol);
  if (!market?.markPrice) return res.status(400).json({ ok: false, error: "markPrice unavailable" });

  const px = Number(market.markPrice);
  const notional = mar * lev;
  const mmr = 0.05;
  const liqPrice = calcLiqPrice(px, lev, side, mmr);

  const position = {
    id: randomUUID(),
    address,
    symbol,
    side,
    leverage: lev,
    margin: mar,
    size: notional,
    entryPrice: px,
    liqPrice,
    mmr,
    status: "open" as const,
    createdAt: new Date().toISOString(),
  };

  await insertPosition(position);

  trades.push({
    id: randomUUID(),
    address,
    symbol,
    side,
    leverage: lev,
    notional,
    price: px,
    type: "market-open",
    createdAt: new Date().toISOString(),
  });

  return res.json({ ok: true, position });
});

router.get("/positions/:address", async (req, res) => {
  const address = req.params.address;
  const items = await listPositionsByAddress(address);
  return res.json({ ok: true, items });
});

router.post("/positions/:id/close", async (req, res) => {
  const id = req.params.id;
  const pos = await getOpenPosition(id);
  if (!pos) return res.status(404).json({ ok: false, error: "open position not found" });

  const closed = await closePosition(id);
  trades.push({
    id: randomUUID(),
    address: pos.address,
    symbol: pos.symbol,
    side: pos.side,
    leverage: Number(pos.leverage),
    notional: Number(pos.size),
    price: Number((await getMarketPrice(pos.symbol))?.markPrice || pos.entryPrice),
    type: "market-close",
    createdAt: new Date().toISOString(),
  });

  return res.json({ ok: true, position: closed });
});

router.get("/trades/:address", (req, res) => {
  const address = req.params.address;
  return res.json({ ok: true, items: trades.filter((t) => t.address === address) });
});

router.get("/pools", (_req, res) => {
  return res.json({ ok: true, pool });
});

router.post("/pools/deposit", (req, res) => {
  const { token, amount } = req.body || {};
  const amt = Number(amount || 0);
  if (!["USDC", "USDT"].includes(token) || amt < 100) {
    return res.status(400).json({ ok: false, error: "token must be USDC/USDT and amount >= 100" });
  }

  if (token === "USDC") pool.usdc += amt;
  if (token === "USDT") pool.usdt += amt;
  pool.tvl = pool.usdc + pool.usdt;

  return res.json({ ok: true, pool });
});

router.post("/pools/withdraw", (req, res) => {
  const { token, amount } = req.body || {};
  const amt = Number(amount || 0);
  if (!["USDC", "USDT"].includes(token) || amt <= 0) {
    return res.status(400).json({ ok: false, error: "token must be USDC/USDT and amount > 0" });
  }

  if (token === "USDC" && pool.usdc < amt) return res.status(400).json({ ok: false, error: "insufficient USDC" });
  if (token === "USDT" && pool.usdt < amt) return res.status(400).json({ ok: false, error: "insufficient USDT" });

  if (token === "USDC") pool.usdc -= amt;
  if (token === "USDT") pool.usdt -= amt;
  pool.tvl = pool.usdc + pool.usdt;

  return res.json({ ok: true, pool, feeRate: 0.001 });
});

router.get("/health", async (_req, res) => {
  const markets = await getMarketPrices();
  return res.json({ ok: true, markets, ts: new Date().toISOString() });
});

export default router;
