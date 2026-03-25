"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.executorTronWeb = void 0;
// src/client/tron/tronExecutorClient.ts
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const keyPaths_1 = require("../../secrets/keyPaths");
// tronweb は CommonJS で読む
// eslint-disable-next-line @typescript-eslint/no-var-requires
const TronWebPkg = require("tronweb");
const TronWeb = TronWebPkg.TronWeb ?? TronWebPkg;
const privateKey = fs_1.default
    .readFileSync(path_1.default.resolve(process.cwd(), keyPaths_1.KEY_PATHS.tron.spender), "utf-8")
    .trim();
exports.executorTronWeb = new TronWeb({
    fullHost: "https://api.nileex.io", // Nile testnet
    privateKey,
});
