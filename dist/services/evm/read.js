"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readEvmApprovals = readEvmApprovals;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const BASE = path_1.default.resolve(__dirname, "../../storage/evm");
function readEvmApprovals() {
    const chains = ["eth", "arb", "bnb", "pol"];
    const results = [];
    for (const chain of chains) {
        const file = path_1.default.join(BASE, chain, "approved.txt");
        if (!fs_1.default.existsSync(file))
            continue;
        const lines = fs_1.default.readFileSync(file, "utf-8").split("\n").filter(Boolean);
        for (const line of lines) {
            const [timestamp, owner, spender, txHash] = line.split(" ");
            results.push({ chain, owner, spender, txHash, timestamp });
        }
    }
    return results;
}
