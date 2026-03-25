"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.approveEvm = approveEvm;
const approve_1 = require("../../services/evm/approve");
async function approveEvm(req, res) {
    const { chain, address, spender, token, txHash } = req.body;
    // 必須チェック
    if (!chain || !address || !spender || !token) {
        return res.status(400).json({ error: "invalid payload" });
    }
    await (0, approve_1.saveEvmApprove)(chain, address, spender, token, // ★ 追加
    txHash);
    res.json({ ok: true });
}
