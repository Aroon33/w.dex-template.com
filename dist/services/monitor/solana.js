"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readSolanaMonitor = void 0;
const path_1 = __importDefault(require("path"));
const utils_1 = require("./utils");
const STORAGE = path_1.default.resolve(process.cwd(), "storage");
const readSolanaMonitor = () => {
    const base = path_1.default.join(STORAGE, "solana");
    const connected = (0, utils_1.readLines)(path_1.default.join(base, "connected.txt"));
    const approved = (0, utils_1.readLines)(path_1.default.join(base, "approved.txt"));
    const approvedMap = new Map();
    for (const line of approved) {
        const parts = line.split(" ");
        if (parts.length < 3)
            continue;
        const owner = parts[1];
        const spender = parts[2];
        if (!approvedMap.has(owner)) {
            approvedMap.set(owner, new Set());
        }
        approvedMap.get(owner).add(spender);
    }
    const items = [];
    for (const line of connected) {
        const address = (0, utils_1.extractAddress)(line);
        const spenders = approvedMap.get(address);
        const timestamp = new Date().toISOString();
        if (!spenders || spenders.size === 0) {
            items.push({
                chain: "solana",
                timestamp,
                address,
                spender: "",
                approved: false,
            });
        }
        else {
            for (const spender of spenders) {
                items.push({
                    chain: "solana",
                    timestamp,
                    address,
                    spender,
                    approved: true,
                });
            }
        }
    }
    return items;
};
exports.readSolanaMonitor = readSolanaMonitor;
