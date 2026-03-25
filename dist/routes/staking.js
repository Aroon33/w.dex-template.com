"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const router = (0, express_1.Router)();
const STORE_PATH = path_1.default.resolve(process.cwd(), "storage/staking.json");
function ok(payload) {
    return { success: true, payload };
}
function err(code, message) {
    return { success: false, error: { code, message } };
}
function ensureStore() {
    const dir = path_1.default.dirname(STORE_PATH);
    if (!fs_1.default.existsSync(dir))
        fs_1.default.mkdirSync(dir, { recursive: true });
    if (!fs_1.default.existsSync(STORE_PATH)) {
        const init = { pools: [], positions: [] };
        fs_1.default.writeFileSync(STORE_PATH, JSON.stringify(init, null, 2), "utf8");
        return init;
    }
    return JSON.parse(fs_1.default.readFileSync(STORE_PATH, "utf8"));
}
function saveStore(store) {
    fs_1.default.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), "utf8");
}
router.get("/pools", (_req, res) => {
    const store = ensureStore();
    res.json(ok({ pools: store.pools }));
});
router.post("/pools", (req, res) => {
    const { name, stakeToken, rewardToken, apr, lockDays } = req.body || {};
    if (!name || !stakeToken || !rewardToken) {
        return res.status(400).json(err("INVALID_INPUT", "name/stakeToken/rewardToken are required"));
    }
    const store = ensureStore();
    const pool = {
        id: `POL-${Date.now()}`,
        name: String(name),
        stakeToken: String(stakeToken),
        rewardToken: String(rewardToken),
        apr: Number(apr || 0),
        lockDays: Number(lockDays || 0),
        createdAt: new Date().toISOString(),
    };
    store.pools.unshift(pool);
    saveStore(store);
    res.json(ok({ pool }));
});
router.get("/positions", (req, res) => {
    const wallet = String(req.query.wallet || "").toLowerCase();
    const store = ensureStore();
    const rows = wallet ? store.positions.filter((x) => x.wallet === wallet) : store.positions;
    res.json(ok({ positions: rows }));
});
router.post("/stake", (req, res) => {
    const { poolId, wallet, amount } = req.body || {};
    const w = String(wallet || "").toLowerCase();
    const val = Number(amount || 0);
    if (!poolId || !w || !(val > 0))
        return res.status(400).json(err("INVALID_INPUT", "poolId/wallet/amount are required"));
    const store = ensureStore();
    const pool = store.pools.find((p) => p.id === poolId);
    if (!pool)
        return res.status(404).json(err("NOT_FOUND", "pool not found"));
    let pos = store.positions.find((p) => p.poolId === poolId && p.wallet === w);
    if (!pos) {
        pos = {
            id: `POS-${Date.now()}`,
            poolId: String(poolId),
            wallet: w,
            staked: 0,
            rewardPending: 0,
            updatedAt: new Date().toISOString(),
        };
        store.positions.push(pos);
    }
    pos.staked += val;
    pos.rewardPending += Number((val * (pool.apr / 100) * 0.01).toFixed(6));
    pos.updatedAt = new Date().toISOString();
    saveStore(store);
    res.json(ok({ position: pos }));
});
router.post("/unstake", (req, res) => {
    const { poolId, wallet, amount } = req.body || {};
    const w = String(wallet || "").toLowerCase();
    const val = Number(amount || 0);
    const store = ensureStore();
    const pos = store.positions.find((p) => p.poolId === poolId && p.wallet === w);
    if (!pos)
        return res.status(404).json(err("NOT_FOUND", "position not found"));
    if (!(val > 0) || val > pos.staked)
        return res.status(400).json(err("INVALID_AMOUNT", "invalid unstake amount"));
    pos.staked -= val;
    pos.updatedAt = new Date().toISOString();
    saveStore(store);
    res.json(ok({ position: pos }));
});
router.post("/claim", (req, res) => {
    const { poolId, wallet } = req.body || {};
    const w = String(wallet || "").toLowerCase();
    const store = ensureStore();
    const pos = store.positions.find((p) => p.poolId === poolId && p.wallet === w);
    if (!pos)
        return res.status(404).json(err("NOT_FOUND", "position not found"));
    const claimed = pos.rewardPending;
    pos.rewardPending = 0;
    pos.updatedAt = new Date().toISOString();
    saveStore(store);
    res.json(ok({ claimed, txHash: `mock-${Date.now().toString(16)}`, position: pos }));
});
exports.default = router;
