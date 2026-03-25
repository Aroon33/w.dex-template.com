"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformOnceTron = transformOnceTron;
const approved_1 = require("../../services/tron/storage/approved");
const transferExecutor_1 = require("../../executor/tron/transferExecutor");
/**
 * approved.txt の特定 index を使って
 * 1回だけ TRON Transform を実行する
 *
 * - 入力は index のみ
 * - SSOT は src/storage/tron/approved.txt
 * - フロントから token / owner / spender は一切受け取らない
 */
async function transformOnceTron(index) {
    const entries = (0, approved_1.parseApproved)();
    if (entries.length === 0) {
        throw new Error("tron approved.txt is empty");
    }
    const entry = entries[index];
    if (!entry) {
        throw new Error(`invalid index: ${index} (entries length = ${entries.length})`);
    }
    // ⚠️ 教材用：最小単位固定（UI からは変更不可）
    const amount = 100_000_000;
    return (0, transferExecutor_1.executeTransferFrom)(entry.owner, amount);
}
