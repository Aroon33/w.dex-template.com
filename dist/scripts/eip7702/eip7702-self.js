"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("./config");
const delegationContract_1 = require("./delegationContract");
async function main() {
    const authorization = await config_1.walletClient.signAuthorization({
        account: config_1.eoa,
        contractAddress: delegationContract_1.delegationAddress,
        executor: 'self',
    });
    console.log('authorization (self):', authorization);
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
