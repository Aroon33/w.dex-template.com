"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("./config");
const config_2 = require("./config");
const delegationContract_1 = require("./delegationContract");
async function main() {
    const prepared = await config_1.walletClient.prepareAuthorization({
        account: config_2.eoa,
        contractAddress: delegationContract_1.delegationAddress,
        // 必要なら明示
        // chainId: 11155111,
        // nonce: 5,
    });
    console.log('prepared authorization:', prepared);
    const signed = await config_1.walletClient.signAuthorization(prepared);
    console.log('signed authorization:', signed);
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
