"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const router = (0, express_1.Router)();
function ok(payload) {
    return { success: true, payload };
}
function readJson(p, fallback) {
    try {
        if (!fs_1.default.existsSync(p))
            return fallback;
        return JSON.parse(fs_1.default.readFileSync(p, "utf8"));
    }
    catch {
        return fallback;
    }
}
router.get("/summary", (req, res) => {
    const wallet = String(req.query.wallet || "").toLowerCase();
    if (!wallet) {
        return res.status(400).json({ success: false, error: { code: "INVALID_INPUT", message: "wallet is required" } });
    }
    const storageDir = path_1.default.resolve(process.cwd(), "storage");
    const airdrop = readJson(path_1.default.join(storageDir, "airdrop.json"), { campaigns: [], allocations: [] });
    const staking = readJson(path_1.default.join(storageDir, "staking.json"), { pools: [], positions: [] });
    const allocations = (airdrop.allocations || []).filter((x) => String(x.wallet || "").toLowerCase() === wallet);
    const positions = (staking.positions || []).filter((x) => String(x.wallet || "").toLowerCase() === wallet);
    const airdropTotal = allocations.reduce((s, x) => s + Number(x.amount || 0), 0);
    const airdropClaimed = allocations.filter((x) => x.claimed).reduce((s, x) => s + Number(x.amount || 0), 0);
    const stakedTotal = positions.reduce((s, x) => s + Number(x.staked || 0), 0);
    const rewardPending = positions.reduce((s, x) => s + Number(x.rewardPending || 0), 0);
    res.json(ok({
        wallet,
        airdrop: {
            count: allocations.length,
            total: airdropTotal,
            claimed: airdropClaimed,
            pending: airdropTotal - airdropClaimed,
        },
        staking: {
            positions: positions.length,
            stakedTotal,
            rewardPending,
        },
        allocations,
        positions,
    }));
});
exports.default = router;
