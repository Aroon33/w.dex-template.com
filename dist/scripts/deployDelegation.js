"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const viem_1 = require("viem");
const chains_1 = require("viem/chains");
const accounts_1 = require("viem/accounts");
const fs_1 = __importDefault(require("fs"));
const account = (0, accounts_1.privateKeyToAccount)(process.env.PRIVATE_KEY);
const client = (0, viem_1.createWalletClient)({
    account,
    chain: chains_1.mainnet,
    transport: (0, viem_1.http)(process.env.MAINNET_RPC_URL)
});
async function deploy() {
    const artifact = JSON.parse(fs_1.default.readFileSync("./artifacts/contracts/Delegation.sol/Delegation.json", "utf8"));
    const hash = await client.deployContract({
        abi: artifact.abi,
        bytecode: artifact.bytecode,
        gas: 3000000n
    });
    console.log("deploy tx:", hash);
}
deploy();
