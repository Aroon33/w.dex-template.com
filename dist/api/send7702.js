"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = handler;
const viem_1 = require("viem");
const chains_1 = require("viem/chains");
const PRIVATE_KEY = process.env.SERVER_PRIVATE_KEY;
async function handler(req, res) {
    const { authorization } = req.body;
    const walletClient = (0, viem_1.createWalletClient)({
        chain: chains_1.mainnet,
        transport: (0, viem_1.http)()
    });
    const txHash = await walletClient.sendTransaction({
        type: "eip7702",
        authorizationList: [authorization],
        to: authorization.contractAddress,
        data: "0x"
    });
    res.json({ txHash });
}
