"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveTronApprove = saveTronApprove;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
async function saveTronApprove(address, spender, token, txHash) {
    const file = path_1.default.resolve(process.cwd(), `storage/tron/approved.txt`);
    fs_1.default.appendFileSync(file, `${new Date().toISOString()} ${address} ${spender} ${token} ${txHash ?? ""}\n`);
}
