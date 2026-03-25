"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.walletClient = exports.publicClient = exports.relay = exports.eoa = exports.chain = void 0;
require("dotenv/config");
const viem_1 = require("viem");
const accounts_1 = require("viem/accounts");
const chains_1 = require("viem/chains");
const rpc = process.env.EIP7702_RPC_URL;
exports.chain = chains_1.mainnet;
exports.eoa = (0, accounts_1.privateKeyToAccount)(process.env.EOA_PRIVATE_KEY);
exports.relay = (0, accounts_1.privateKeyToAccount)(process.env.RELAY_PRIVATE_KEY);
exports.publicClient = (0, viem_1.createPublicClient)({
    chain: exports.chain,
    transport: (0, viem_1.http)(rpc)
});
exports.walletClient = (0, viem_1.createWalletClient)({
    account: exports.relay,
    chain: exports.chain,
    transport: (0, viem_1.http)(rpc)
});
