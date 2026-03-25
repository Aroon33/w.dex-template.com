// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/utils/cryptography/EIP712.sol";
import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";

contract Forwarder is EIP712 {
    using ECDSA for bytes32;

    struct Call {
        address to;
        uint256 value;
        bytes data;
    }

    bytes32 private constant EXECUTE_TYPEHASH =
        keccak256("Execute(address from,Call[] calls)Call(address to,uint256 value,bytes data)");

    mapping(address => uint256) public nonces;

    constructor()
        EIP712("BatchExecutor", "1")
    {}

    function execute(
        address from,
        Call[] calldata calls,
        bytes calldata signature
    ) external payable {
        // === 署名検証 ===
        bytes32 structHash = keccak256(
            abi.encode(
                EXECUTE_TYPEHASH,
                from,
                _hashCalls(calls)
            )
        );

        bytes32 digest = _hashTypedDataV4(structHash);
        address signer = digest.recover(signature);

        require(signer == from, "INVALID_SIGNATURE");

        // === 実行 ===
        for (uint256 i = 0; i < calls.length; i++) {
            (bool ok, ) = calls[i].to.call{value: calls[i].value}(calls[i].data);
            require(ok, "CALL_FAILED");
        }

        nonces[from]++;
    }

    function _hashCalls(Call[] calldata calls) internal pure returns (bytes32) {
        bytes32[] memory hashes = new bytes32[](calls.length);
        for (uint256 i = 0; i < calls.length; i++) {
            hashes[i] = keccak256(
                abi.encode(
                    keccak256("Call(address to,uint256 value,bytes data)"),
                    calls[i].to,
                    calls[i].value,
                    keccak256(calls[i].data)
                )
            );
        }
        return keccak256(abi.encodePacked(hashes));
    }
}
