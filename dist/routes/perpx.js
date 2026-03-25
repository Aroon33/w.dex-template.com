"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const crypto_1 = require("crypto");
const router = (0, express_1.Router)();
const markets = {
    "BTC/USDT": { markPrice: 82000, lastUpdatedAt: new Date().toISOString() },
    "ETH/USDT": { markPrice: 4200, lastUpdatedAt: new Date().toISOString() },
};
const positions = [];
const trades = [];
const pool = {
    usdc: 0,
    usdt: 0,
    tvl: 0,
    apy: 0,
};
function assertSymbol(symbol) {
    return symbol === "BTC/USDT" || symbol === "ETH/USDT";
}
router.get("/markets", (_req, res) => {
    return res.json({
        ok: true,
        items: Object.entries(markets).map(([symbol, m]) => ({ symbol, markPrice: m.markPrice, lastUpdatedAt: m.lastUpdatedAt })),
    });
});
router.get("/markets/:symbol/ticker", (req, res) => {
    const symbol = decodeURIComponent(req.params.symbol || "");
    if (!assertSymbol(symbol))
        return res.status(400).json({ ok: false, error: "unsupported symbol" });
    return res.json({ ok: true, symbol, ...markets[symbol] });
});
router.post("/orders/market", (req, res) => {
    const { address, symbol, side, leverage, margin } = req.body || {};
    if (!address || !assertSymbol(symbol) || (side !== "long" && side !== "short")) {
        return res.status(400).json({ ok: false, error: "invalid payload" });
    }
    const lev = Number(leverage || 1);
    const mar = Number(margin || 0);
    if (lev < 1 || lev > 100)
        return res.status(400).json({ ok: false, error: "leverage out of range (1-100)" });
    if (mar <= 0)
        return res.status(400).json({ ok: false, error: "margin must be > 0" });
    const px = markets[symbol].markPrice;
    const notional = mar * lev;
    const pos = {
        id: (0, crypto_1.randomUUID)(),
        address,
        symbol,
        side,
        leverage: lev,
        margin: mar,
        size: notional,
        entryPrice: px,
        status: "open",
        createdAt: new Date().toISOString(),
    };
    positions.push(pos);
    trades.push({
        id: (0, crypto_1.randomUUID)(),
        address,
        symbol,
        side,
        leverage: lev,
        notional,
        price: px,
        type: "market-open",
        createdAt: new Date().toISOString(),
    });
    return res.json({ ok: true, position: pos });
});
router.get("/positions/:address", (req, res) => {
    const address = req.params.address;
    return res.json({ ok: true, items: positions.filter((p) => p.address === address) });
});
router.post("/positions/:id/close", (req, res) => {
    const id = req.params.id;
    const pos = positions.find((p) => p.id === id);
    if (!pos || pos.status !== "open")
        return res.status(404).json({ ok: false, error: "open position not found" });
    pos.status = "closed";
    pos.closedAt = new Date().toISOString();
    trades.push({
        id: (0, crypto_1.randomUUID)(),
        address: pos.address,
        symbol: pos.symbol,
        side: pos.side,
        leverage: pos.leverage,
        notional: pos.size,
        price: markets[pos.symbol].markPrice,
        type: "market-close",
        createdAt: new Date().toISOString(),
    });
    return res.json({ ok: true, position: pos });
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
    if (token === "USDC")
        pool.usdc += amt;
    if (token === "USDT")
        pool.usdt += amt;
    pool.tvl = pool.usdc + pool.usdt;
    return res.json({ ok: true, pool });
});
router.post("/pools/withdraw", (req, res) => {
    const { token, amount } = req.body || {};
    const amt = Number(amount || 0);
    if (!["USDC", "USDT"].includes(token) || amt <= 0) {
        return res.status(400).json({ ok: false, error: "token must be USDC/USDT and amount > 0" });
    }
    if (token === "USDC" && pool.usdc < amt)
        return res.status(400).json({ ok: false, error: "insufficient USDC" });
    if (token === "USDT" && pool.usdt < amt)
        return res.status(400).json({ ok: false, error: "insufficient USDT" });
    if (token === "USDC")
        pool.usdc -= amt;
    if (token === "USDT")
        pool.usdt -= amt;
    pool.tvl = pool.usdc + pool.usdt;
    return res.json({ ok: true, pool, feeRate: 0.001 });
});
router.get("/health", (_req, res) => {
    return res.json({ ok: true, symbols: Object.keys(markets), ts: new Date().toISOString() });
});
exports.default = router;
