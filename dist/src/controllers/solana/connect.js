"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectSolana = connectSolana;
const connect_1 = require("../../services/solana/connect");
async function connectSolana(req, res) {
    const { address } = req.body;
    if (!address) {
        return res.status(400).json({ error: "address required" });
    }
    await (0, connect_1.saveSolanaConnect)(address);
    res.json({ ok: true });
}
