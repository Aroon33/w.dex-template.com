"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("./config");
async function main() {
    const delegationAddress = process.env.EIP7702_DELEGATED_ADDRESS;
    if (!delegationAddress)
        throw new Error("Missing EIP7702_DELEGATED_ADDRESS");
    const authorization = await config_1.walletClient.signAuthorization({
        account: config_1.eoa,
        contractAddress: delegationAddress,
        executor: "self",
    });
    console.log("signAuthorization:", authorization);
    const prepared = await config_1.publicClient.prepareAuthorization({
        account: config_1.eoa,
        contractAddress: delegationAddress,
        executor: "self",
    });
    console.log("prepareAuthorization:", prepared);
}
main().catch(console.error);
