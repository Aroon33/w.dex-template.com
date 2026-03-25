"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractAddress = exports.readLines = void 0;
const fs_1 = __importDefault(require("fs"));
/**
 * 1行ログを配列で読む
 */
const readLines = (file) => {
    if (!fs_1.default.existsSync(file))
        return [];
    return fs_1.default
        .readFileSync(file, "utf-8")
        .split("\n")
        .map(l => l.trim())
        .filter(Boolean);
};
exports.readLines = readLines;
/**
 * "timestamp ADDRESS" 形式から ADDRESS を抽出
 * 例: "2026-01-30T08:04:40.906Z TXYZ123..."
 */
const extractAddress = (line) => {
    const parts = line.split(" ");
    return parts.length > 1 ? parts[1] : line;
};
exports.extractAddress = extractAddress;
