"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveEvmConnect = saveEvmConnect;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
async function saveEvmConnect(subChain, address) {
    const file = path_1.default.resolve(process.cwd(), `storage/evm/${subChain}/connected.txt`);
    fs_1.default.appendFileSync(file, `${new Date().toISOString()} ${address}\n`);
}
