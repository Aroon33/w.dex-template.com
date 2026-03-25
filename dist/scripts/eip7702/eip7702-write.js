"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("./config");
const delegationContract_1 = require("./delegationContract");
async function main() {
    const authorization = await config_1.walletClient.signAuthorization({
        account: config_1.eoa,
        contractAddress: delegationContract_1.delegationAddress,
    });
    const hash = await config_1.walletClient.writeContract({
        abi: delegationContract_1.delegationAbi,
        address: config_1.eoa.address,
        authorizationList: [authorization],
        functionName: 'initialize',
        args: [],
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
