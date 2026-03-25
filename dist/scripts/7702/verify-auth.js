"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const viem_1 = require("viem");
const config_1 = require("./config");
async function main() {
    const authorization = {
        chainId: 11155111,
        contractAddress: "0xYourDelegationContractAddress",
        nonce: 0n,
        yParity: 0,
        r: "0x...",
        s: "0x...",
    };
    const recovered = await (0, viem_1.recoverAuthorizationAddress)(authorization);
    console.log("recovered:", recovered);
    const ok = await (0, viem_1.verifyAuthorization)({
        address: config_1.eoa.address,
        authorization,
    });
    console.log("valid:", ok);
}
main().catch(console.error);
