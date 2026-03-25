"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const viem_1 = require("viem");
const chains_1 = require("viem/chains");
const accounts_1 = require("viem/accounts");
const body_parser_1 = __importDefault(require("body-parser"));
const relay = (0, accounts_1.privateKeyToAccount)(process.env.RELAY_PRIVATE_KEY);
const publicClient = (0, viem_1.createPublicClient)({
    chain: chains_1.mainnet,
    transport: (0, viem_1.http)(process.env.RPC_URL)
});
const walletClient = (0, viem_1.createWalletClient)({
    account: relay,
    chain: chains_1.mainnet,
    transport: (0, viem_1.http)(process.env.RPC_URL)
});
const app = (0, express_1.default)();
app.use(body_parser_1.default.json());
app.post("/send7702", async (req, res) => {
    console.log("request received");
    const { authorization, to, data } = req.body;
    console.log(authorization);
    console.log(to);
    res.json({
        status: "received"
    });
});
app.listen(3001, "127.0.0.1", () => {
    console.log("relay running");
});
