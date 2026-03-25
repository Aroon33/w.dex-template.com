"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readTronMonitor = void 0;
const path_1 = __importDefault(require("path"));
const utils_1 = require("./utils");
const STORAGE = path_1.default.resolve(process.cwd(), "storage");
/**
 * =========================
 * Read TRON Monitor
 * =========================
 *
 * approved.txt format:
 * [timestamp] [owner] [spender] [token] [txHash]
 */
const readTronMonitor = () => {
    const base = path_1.default.join(STORAGE, "tron");
    const connected = (0, utils_1.readLines)(path_1.default.join(base, "connected.txt"));
    const approved = (0, utils_1.readLines)(path_1.default.join(base, "approved.txt"));
    /**
     * owner -> (spender -> token)
     */
    const approvedMap = new Map();
    // -----------------------
    // Parse approved.txt
    // -----------------------
    for (const line of approved) {
        const parts = line.trim().split(/\s+/);
        // 必須: timestamp owner spender token
        if (parts.length < 4)
            continue;
        const owner = parts[1];
        const spender = parts[2];
        const token = parts[3];
        // const txHash = parts[4]; // 今回は使わない（将来用）
        if (!approvedMap.has(owner)) {
            approvedMap.set(owner, new Map());
        }
        approvedMap.get(owner).set(spender, token);
    }
    const items = [];
    const timestamp = new Date().toISOString();
    // -----------------------
    // Build monitor items
    // -----------------------
    for (const line of connected) {
        const address = (0, utils_1.extractAddress)(line);
        const spenderMap = approvedMap.get(address);
        if (!spenderMap || spenderMap.size === 0) {
            items.push({
                chain: "tron",
                timestamp,
                address,
                spender: "",
                token: "",
                approved: false,
            });
        }
        else {
            for (const [spender, token] of spenderMap.entries()) {
                items.push({
                    chain: "tron",
                    timestamp,
                    address,
                    spender,
                    token,
                    approved: true,
                });
            }
        }
    }
    return items;
};
exports.readTronMonitor = readTronMonitor;
