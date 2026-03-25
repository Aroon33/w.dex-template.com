"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectEvm = connectEvm;
exports.registerEvmEmail = registerEvmEmail;
const connect_1 = require("../../services/evm/connect");
const userRegistry_1 = require("../../services/userRegistry");
async function connectEvm(req, res) {
    const { subChain, address } = req.body;
    if (!subChain || !address) {
        return res.status(400).json({ error: "subChain and address required" });
    }
    await (0, connect_1.saveEvmConnect)(subChain, address);
    const result = await (0, userRegistry_1.registerOrUpdateWallet)(subChain, address);
    res.json({
        ok: true,
        created: result.created,
        userId: result.user.userId,
        address: result.user.address,
        email: result.user.email || null,
        emailVerified: result.user.emailVerified,
    });
}
async function registerEvmEmail(req, res) {
    const { address, email } = req.body || {};
    if (!address || !email) {
        return res.status(400).json({ error: "address and email required" });
    }
    const normalized = String(email).trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(normalized)) {
        return res.status(400).json({ error: "invalid email format" });
    }
    const user = await (0, userRegistry_1.saveUserEmail)(address, normalized);
    if (!user) {
        return res.status(404).json({ error: "user not found for address" });
    }
    return res.json({
        ok: true,
        userId: user.userId,
        address: user.address,
        email: user.email || null,
        emailVerified: user.emailVerified,
    });
}
