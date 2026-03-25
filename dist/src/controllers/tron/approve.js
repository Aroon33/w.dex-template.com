"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.approveTron = approveTron;
const approve_1 = require("../../services/tron/approve");
async function approveTron(req, res) {
    const { address, spender, token, txHash } = req.body;
    if (!address || !spender) {
        return res.status(400).json({ error: "invalid payload" });
    }
    await (0, approve_1.saveTronApprove)(address, spender, token, txHash);
    res.json({ ok: true });
}
