"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const router = (0, express_1.Router)();
const STORE_PATH = path_1.default.resolve(process.cwd(), "storage/airdrop.json");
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
        const init = { campaigns: [], allocations: [] };
        fs_1.default.writeFileSync(STORE_PATH, JSON.stringify(init, null, 2), "utf8");
        return init;
    }
    const raw = fs_1.default.readFileSync(STORE_PATH, "utf8");
    return JSON.parse(raw);
}
function saveStore(store) {
    fs_1.default.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), "utf8");
}
router.get("/campaigns", (_req, res) => {
    const store = ensureStore();
    res.json(ok({ campaigns: store.campaigns }));
});
router.post("/campaigns", (req, res) => {
    const { name, token, chain, totalAmount, startAt, endAt } = req.body || {};
    if (!name || !token || !chain || !Number(totalAmount)) {
        return res.status(400).json(err("INVALID_INPUT", "name/token/chain/totalAmount are required"));
    }
    const store = ensureStore();
    const campaign = {
        id: `CMP-${Date.now()}`,
        name: String(name),
        token: String(token),
        chain: String(chain),
        totalAmount: Number(totalAmount),
        startAt: startAt ? String(startAt) : undefined,
        endAt: endAt ? String(endAt) : undefined,
        status: "draft",
        createdAt: new Date().toISOString(),
    };
    store.campaigns.unshift(campaign);
    saveStore(store);
    res.json(ok({ campaign }));
});
router.get("/allocations", (req, res) => {
    const store = ensureStore();
    const campaignId = String(req.query.campaignId || "");
    const rows = campaignId ? store.allocations.filter((a) => a.campaignId === campaignId) : store.allocations;
    res.json(ok({ allocations: rows }));
});
router.post("/allocations/import", (req, res) => {
    const { campaignId, allocations } = req.body || {};
    if (!campaignId || !Array.isArray(allocations)) {
        return res.status(400).json(err("INVALID_INPUT", "campaignId and allocations[] are required"));
    }
    const store = ensureStore();
    const campaign = store.campaigns.find((c) => c.id === campaignId);
    if (!campaign) {
        return res.status(404).json(err("NOT_FOUND", "campaign not found"));
    }
    const normalized = allocations
        .map((x) => ({ wallet: String(x.wallet || "").toLowerCase(), amount: Number(x.amount || 0) }))
        .filter((x) => x.wallet && Number.isFinite(x.amount) && x.amount > 0)
        .map((x) => ({
        id: `ALC-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        campaignId: String(campaignId),
        wallet: x.wallet,
        amount: x.amount,
        claimed: false,
    }));
    store.allocations.push(...normalized);
    saveStore(store);
    res.json(ok({ imported: normalized.length }));
});
router.post("/claim", (req, res) => {
    const { campaignId, wallet } = req.body || {};
    const w = String(wallet || "").toLowerCase();
    if (!campaignId || !w) {
        return res.status(400).json(err("INVALID_INPUT", "campaignId and wallet are required"));
    }
    const store = ensureStore();
    const row = store.allocations.find((a) => a.campaignId === campaignId && a.wallet === w && !a.claimed);
    if (!row) {
        return res.status(404).json(err("NOT_FOUND", "claimable allocation not found"));
    }
    row.claimed = true;
    row.claimedAt = new Date().toISOString();
    row.txHash = `mock-${Date.now().toString(16)}`;
    saveStore(store);
    res.json(ok({ allocation: row }));
});
router.get("/summary", (req, res) => {
    const wallet = String(req.query.wallet || "").toLowerCase();
    const store = ensureStore();
    const rows = wallet ? store.allocations.filter((a) => a.wallet === wallet) : store.allocations;
    const total = rows.reduce((s, x) => s + x.amount, 0);
    const claimed = rows.filter((x) => x.claimed).reduce((s, x) => s + x.amount, 0);
    res.json(ok({ total, claimed, pending: total - claimed, count: rows.length }));
});
exports.default = router;
