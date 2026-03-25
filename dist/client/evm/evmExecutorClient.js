"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.evmSigner = exports.evmProvider = void 0;
// src/client/evm/evmExecutorClient.ts
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const ethers_1 = require("ethers");
const keyPaths_1 = require("../../secrets/keyPaths");
const privateKey = fs_1.default
    .readFileSync(path_1.default.resolve(process.cwd(), keyPaths_1.KEY_PATHS.evm.ethereum.spender), "utf-8")
    .trim();
// Sepolia RPC（※動作確認済みのものに）
exports.evmProvider = new ethers_1.ethers.JsonRpcProvider("https://eth-sepolia.g.alchemy.com/v2/Vv7E6IvPc75SCj5FaqCIr");
exports.evmSigner = new ethers_1.ethers.Wallet(privateKey, exports.evmProvider);
