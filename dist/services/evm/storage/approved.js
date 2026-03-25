"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readApprovedRaw = readApprovedRaw;
exports.parseApproved = parseApproved;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
/**
 * approved.txt の絶対パスを解決
 */
function approvedPath(chain) {
    return path_1.default.resolve(process.cwd(), `storage/evm/${chain}/approved.txt`);
}
/**
 * 生テキストを読む
 */
function readApprovedRaw(chain) {
    return fs_1.default.readFileSync(approvedPath(chain), "utf-8");
}
/**
 * parse
 */
function parseApproved(chain) {
    return readApprovedRaw(chain)
        .split("\n")
        .map(l => l.trim())
        .filter(Boolean)
        .map((line, index) => {
        const [timestamp, owner, spender, token, txHash] = line.split(/\s+/);
        return {
            index, // ← ★TXTの行番号
            timestamp,
            owner,
            spender,
            token,
            txHash,
        };
    });
}
