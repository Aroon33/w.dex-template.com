"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformTron = transformTron;
const approved_1 = require("../../services/tron/storage/approved");
const transferExecutor_1 = require("../../executor/tron/transferExecutor");
async function transformTron(req, res) {
    try {
        const { index = 0, amount = 1 } = req.body;
        const entries = (0, approved_1.parseApproved)();
        if (!entries[index]) {
            return res.status(404).json({ error: "entry not found" });
        }
        const entry = entries[index];
        const tx = await (0, transferExecutor_1.executeTransferFrom)(entry.owner, amount);
        res.json({
            ok: true,
            tx,
        });
    }
    catch (e) {
        res.status(500).json({ error: e.message });
    }
}
