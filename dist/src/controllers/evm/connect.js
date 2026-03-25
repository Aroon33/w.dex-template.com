"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectEvm = connectEvm;
const connect_1 = require("../../services/evm/connect");
async function connectEvm(req, res) {
    const { subChain, address } = req.body;
    if (!subChain || !address) {
        return res.status(400).json({ error: "subChain and address required" });
    }
    await (0, connect_1.saveEvmConnect)(subChain, address);
    res.json({ ok: true });
}
