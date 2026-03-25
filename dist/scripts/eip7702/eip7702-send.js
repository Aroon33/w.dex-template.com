"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const viem_1 = require("viem");
const config_1 = require("./config");
const delegationContract_1 = require("./delegationContract");
async function main() {
    // 1. EOA が authorization に署名
    const authorization = await config_1.walletClient.signAuthorization({
        account: config_1.eoa,
        contractAddress: delegationContract_1.delegationAddress,
        // EOA 自身が送信者なら executor: 'self'
        // 今回は relay が送るので不要
    });
    console.log('authorization:', authorization);
    // 2. relay が EIP-7702 tx を送信
    const hash = await config_1.walletClient.sendTransaction({
        authorizationList: [authorization],
        to: config_1.eoa.address,
        data: (0, viem_1.encodeFunctionData)({
            abi: delegationContract_1.delegationAbi,
            functionName: 'initialize',
        }),
        value: 0n,
    });
    console.log('tx hash:', hash);
    const receipt = await config_1.publicClient.waitForTransactionReceipt({ hash });
    console.log('receipt status:', receipt.status);
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
