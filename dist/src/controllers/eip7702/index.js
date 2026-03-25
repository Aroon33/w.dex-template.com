"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.get7702Result = exports.postRun7702 = void 0;
const eip7702_1 = require("../../eip7702");
const postRun7702 = async (req, res) => {
    try {
        const { shouldRun = true, rawSignedType4Tx, onceKey = "default" } = req.body || {};
        if (!rawSignedType4Tx || typeof rawSignedType4Tx !== "string") {
            return res.status(400).json({ ok: false, error: "rawSignedType4Tx is required" });
        }
        const out = await (0, eip7702_1.runOnce7702)({
            shouldRun: Boolean(shouldRun),
            rawSignedType4Tx,
            onceKey: String(onceKey),
        });
        return res.json({ ok: true, ...out });
    }
    catch (e) {
        return res.status(500).json({ ok: false, error: e?.message || "run failed" });
    }
};
exports.postRun7702 = postRun7702;
const get7702Result = async (req, res) => {
    try {
        const txHash = String(req.query.txHash || "");
        if (!txHash)
            return res.status(400).json({ ok: false, error: "txHash is required" });
        const result = await (0, eip7702_1.fetchExecutionResult)(txHash);
        return res.json({ ok: true, result });
    }
    catch (e) {
        return res.status(500).json({ ok: false, error: e?.message || "result failed" });
    }
};
exports.get7702Result = get7702Result;
