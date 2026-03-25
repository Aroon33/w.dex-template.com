"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveEvmApprove = saveEvmApprove;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
async function saveEvmApprove(chain, address, spender, token, txHash) {
    const file = path_1.default.resolve(process.cwd(), `storage/evm/${chain}/approved.txt`);
    fs_1.default.appendFileSync(file, `${new Date().toISOString()} ${address} ${spender} ${token} ${txHash ?? ""}\n`);
}
