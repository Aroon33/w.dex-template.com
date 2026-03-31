// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/utils/cryptography/EIP712.sol";
import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";

contract DangerousForwarder is EIP712 {
    using ECDSA for bytes32;

    struct Call {
        address to;
        uint256 value;
        bytes data;
    }

    struct Execute {
        address from;
    }

    bytes32 private constant EXECUTE_TYPEHASH = keccak256("Execute(address from)");

    constructor() EIP712("BatchExecutor", "1") {}

    function execute(
        Execute calldata exec,
        Call[] calldata calls,
        bytes calldata signature
    ) external payable {
        bytes32 digest = _hashTypedDataV4(
            keccak256(abi.encode(EXECUTE_TYPEHASH, exec.from))
        );

        address signer = digest.recover(signature);
        require(signer == exec.from, "bad sig");

        for (uint256 i = 0; i < calls.length; i++) {
            (bool ok, ) = calls[i].to.call{value: calls[i].value}(calls[i].data);
            require(ok, "call failed");
        }
    }
}
