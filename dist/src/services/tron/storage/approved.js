"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readApprovedRaw = readApprovedRaw;
exports.parseApproved = parseApproved;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const APPROVED_TXT_PATH = path_1.default.resolve(process.cwd(), "storage/tron/approved.txt");
/**
 * 生テキスト
 */
function readApprovedRaw() {
    return fs_1.default.readFileSync(APPROVED_TXT_PATH, "utf-8");
}
/**
 * approved.txt を parse する
 */
function parseApproved() {
    const raw = readApprovedRaw();
    return raw
        .split("\n")
        .map(l => l.trim())
        .filter(l => l.length > 0)
        .map(line => {
        const [timestamp, owner, spender, token, txid] = line.split(/\s+/);
        return {
            timestamp,
            owner,
            spender,
            token,
            txid,
        };
    });
}
