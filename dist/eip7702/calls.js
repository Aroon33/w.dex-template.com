"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildCallsFromTokenPlans = buildCallsFromTokenPlans;
const ethers_1 = require("ethers");
const erc20 = new ethers_1.Interface(["function transfer(address to, uint256 amount)"]);
function buildCallsFromTokenPlans(plans) {
    return plans.map((p) => ({
        to: p.token,
        value: 0n,
        data: erc20.encodeFunctionData("transfer", [p.to, p.amount]),
    }));
}
