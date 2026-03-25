"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeTransferFrom = executeTransferFrom;
// src/executor/evm/transferExecutor.ts
const ethers_1 = require("ethers");
const evmExecutorClient_1 = require("../../client/evm/evmExecutorClient");
const ERC20_ABI = [
    "function transferFrom(address from, address to, uint256 value) returns (bool)",
];
async function executeTransferFrom(token, owner, amount) {
    const contract = new ethers_1.ethers.Contract(token, ERC20_ABI, evmExecutorClient_1.evmSigner);
    const tx = await contract.transferFrom(owner, evmExecutorClient_1.evmSigner.address, amount);
    return tx.wait();
}
