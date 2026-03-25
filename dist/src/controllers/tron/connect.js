"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectTron = connectTron;
const connect_1 = require("../../services/tron/connect");
async function connectTron(req, res) {
    const { address } = req.body;
    if (!address) {
        return res.status(400).json({ error: "address required" });
    }
    await (0, connect_1.saveTronConnect)(address);
    res.json({ ok: true });
}
