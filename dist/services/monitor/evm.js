"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readEvmMonitor = void 0;
const path_1 = __importDefault(require("path"));
const utils_1 = require("./utils");
const approved_1 = require("../evm/storage/approved");
const STORAGE = path_1.default.resolve(process.cwd(), "storage");
const readEvmMonitor = () => {
    const evmDir = path_1.default.join(STORAGE, "evm");
    const chains = ["eth", "bnb", "arb", "pol"];
    const items = [];
    for (const chain of chains) {
        const base = path_1.default.join(evmDir, chain);
        const connected = (0, utils_1.readLines)(path_1.default.join(base, "connected.txt"));
        const approvedEntries = (0, approved_1.parseApproved)(chain);
        /**
         * owner -> approved entries[]
         */
        const approvedMap = new Map();
        for (const entry of approvedEntries) {
            if (!approvedMap.has(entry.owner)) {
                approvedMap.set(entry.owner, []);
            }
            approvedMap.get(entry.owner).push(entry);
        }
        /**
         * connected.txt を母集合として monitor item を作る
         */
        for (const line of connected) {
            const address = (0, utils_1.extractAddress)(line);
            const entries = approvedMap.get(address);
            if (!entries || entries.length === 0) {
                // approve されていない
                items.push({
                    chain,
                    address,
                    spender: "",
                    approved: false,
                });
            }
            else {
                // approve 済み（index 単位で出す）
                for (const e of entries) {
                    items.push({
                        chain,
                        index: e.index,
                        timestamp: e.timestamp,
                        address: e.owner,
                        spender: e.spender,
                        token: e.token,
                        approved: true,
                    });
                }
            }
        }
    }
    return items;
};
exports.readEvmMonitor = readEvmMonitor;
