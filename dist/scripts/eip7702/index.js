"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const viem_1 = require("viem");
const accounts_1 = require("viem/accounts");
const chains_1 = require("viem/chains");
const chain = chains_1.sepolia;
const rpcUrl = process.env.RPC_URL;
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
const delegationAddress = '0xYourDelegationContractAddress';
const delegationAbi = [
    {
        type: 'function',
        name: 'initialize',
        stateMutability: 'payable',
        inputs: [],
        outputs: [],
    },
    {
        type: 'function',
        name: 'ping',
        stateMutability: 'nonpayable',
        inputs: [],
        outputs: [],
    },
];
async function main() {
    const authorization = await walletClient.signAuthorization({
        account: eoa,
        contractAddress: delegationAddress,
    });
    console.log('signed authorization');
    console.dir(authorization, { depth: null });
    const hash = await walletClient.sendTransaction({
        authorizationList: [authorization],
        to: eoa.address,
        data: (0, viem_1.encodeFunctionData)({
            abi: delegationAbi,
            functionName: 'initialize',
        }),
        value: 0n,
    });
    console.log('tx hash:', hash);
    const receipt = await publicClient.waitForTransactionReceipt({ hash });
    console.log('receipt:', receipt.status);
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
