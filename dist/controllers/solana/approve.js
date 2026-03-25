"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.approveSolana = approveSolana;
const approve_1 = require("../../services/solana/approve");
async function approveSolana(req, res) {
    const { address, spender, token, txHash } = req.body;
    if (!address || !spender) {
        return res.status(400).json({ error: "invalid payload" });
    }
    await (0, approve_1.saveSolanaApprove)(address, spender, token, txHash);
    res.json({ ok: true });
}
