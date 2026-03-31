// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/utils/cryptography/EIP712.sol";
import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";

contract BatchExecutor is EIP712 {
    using ECDSA for bytes32;

    struct Call {
        address to;
        uint256 value;
        bytes data;
    }

    // 型ハッシュ（配列は簡略化：理解優先）
    bytes32 private constant EXECUTE_TYPEHASH =
        keccak256("Execute(address from)");

    event Executed(address indexed signer, address indexed relayer, uint256 calls);

    constructor() EIP712("BatchExecutor", "1") {}

    function execute(
        address from,
        Call[] calldata calls,
        bytes calldata signature
    ) external payable {
        // 署名検証
        bytes32 digest = _hashTypedDataV4(
            keccak256(abi.encode(EXECUTE_TYPEHASH, from))
        );
        address signer = digest.recover(signature);
        require(signer == from, "invalid signature");

        // 実行（誰が呼んでもOK）
        for (uint256 i = 0; i < calls.length; i++) {
            (bool ok, ) = calls[i].to.call{value: calls[i].value}(calls[i].data);
            require(ok, "call failed");
        }

        emit Executed(signer, msg.sender, calls.length);
    }
}
