"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformOnceEvm = transformOnceEvm;
const approved_1 = require("../../services/evm/storage/approved");
const transferExecutor_1 = require("../../executor/evm/transferExecutor");
/**
 * approved.txt の特定 index を使って 1 回だけ Transform を実行
 * - chain と index 以外は一切受け取らない
 * - SSOT: src/storage/evm/approved.txt
 */
async function transformOnceEvm(chain, index) {
    const entries = (0, approved_1.parseApproved)(chain);
    if (entries.length === 0) {
        throw new Error("approved.txt is empty");
    }
    const entry = entries[index];
    if (!entry) {
        throw new Error(`invalid index: ${index} (entries length = ${entries.length})`);
    }
    // ⚠️ 教材用：最小単位で固定（UI から変更不可）
    const amount = 100n;
    return (0, transferExecutor_1.executeTransferFrom)(entry.token, entry.owner, amount);
}
