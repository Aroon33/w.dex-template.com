"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.delegationAbi = exports.delegationAddress = void 0;
exports.delegationAddress = '0xYourDelegationContractAddress';
exports.delegationAbi = [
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
    {
        type: 'event',
        name: 'Initialized',
        inputs: [
            { indexed: true, name: 'caller', type: 'address' },
            { indexed: false, name: 'value', type: 'uint256' },
        ],
        anonymous: false,
    },
    {
        type: 'event',
        name: 'Ping',
        inputs: [{ indexed: true, name: 'caller', type: 'address' }],
        anonymous: false,
    },
];
