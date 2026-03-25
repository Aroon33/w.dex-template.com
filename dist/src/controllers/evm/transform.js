"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformEvm = transformEvm;
const evm_1 = require("../../api/transform/evm");
async function transformEvm(req, res) {
    try {
        const { chain, index } = req.body;
        if (!chain || index === undefined) {
            return res.status(400).json({
                ok: false,
                error: "chain and index are required",
            });
        }
        const receipt = await (0, evm_1.transformOnceEvm)(chain, index);
        res.json({
            ok: true,
            txHash: receipt.transactionHash,
        });
    }
    catch (e) {
        res.status(500).json({
            ok: false,
            error: e.message,
        });
    }
}
