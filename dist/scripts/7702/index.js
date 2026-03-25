"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const viem_1 = require("viem");
const accounts_1 = require("viem/accounts");
const chains_1 = require("viem/chains");
const chain = chains_1.sepolia;
const rpcUrl = process.env.RPC_URL;
if (!rpcUrl)
    throw new Error("Missing RPC_URL");
if (!process.env.EOA_PRIVATE_KEY)
    throw new Error("Missing EOA_PRIVATE_KEY");
if (!process.env.RELAY_PRIVATE_KEY)
    throw new Error("Missing RELAY_PRIVATE_KEY");
if (!process.env.EIP7702_DELEGATED_ADDRESS)
    throw new Error("Missing EIP7702_DELEGATED_ADDRESS");
const eoa = (0, accounts_1.privateKeyToAccount)(process.env.EOA_PRIVATE_KEY);
const relay = (0, accounts_1.privateKeyToAccount)(process.env.RELAY_PRIVATE_KEY);
const publicClient = (0, viem_1.createPublicClient)({
    chain,
    transport: (0, viem_1.http)(rpcUrl),
});
const walletClient = (0, viem_1.createWalletClient)({
    account: relay,
    chain,
    transport: (0, viem_1.http)(rpcUrl),
});
const delegationAddress = process.env.EIP7702_DELEGATED_ADDRESS;
const delegationAbi = [
    {
        type: "function",
        name: "initialize",
        stateMutability: "payable",
        inputs: [],
        outputs: [],
    },
    {
        type: "function",
        name: "ping",
        stateMutability: "nonpayable",
        inputs: [],
        outputs: [],
    },
];
async function main() {
    // authorization は EOA の鍵で署名（relay送信）
    const authorization = await walletClient.signAuthorization({
        account: eoa,
        contractAddress: delegationAddress,
        // executor: "self", // EOA自身送信モデルにする場合は有効化
    });
    console.log("signed authorization");
    console.dir(authorization, { depth: null });
    const hash = await walletClient.sendTransaction({
        authorizationList: [authorization],
        // 重要: to は delegationAddress ではなく EOA
        to: eoa.address,
        data: (0, viem_1.encodeFunctionData)({
            abi: delegationAbi,
            functionName: "initialize",
        }),
        value: 0n,
    });
    console.log("tx hash:", hash);
    const receipt = await publicClient.waitForTransactionReceipt({ hash });
    console.log("receipt:", receipt.status);
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
