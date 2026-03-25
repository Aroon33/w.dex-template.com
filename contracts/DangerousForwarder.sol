// SaferForwarder.sol
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/utils/cryptography/EIP712.sol";
import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";

contract SaferForwarder is EIP712 {
    using ECDSA for bytes32;

    struct Execute {
        address from;
        uint256 nonce;
        uint256 deadline;
        bytes32 callsHash; // ★追加：実行内容の拘束
    }

    mapping(address => uint256) public usedNonce;

    bytes32 private constant EXECUTE_TYPEHASH =
        keccak256(
            "Execute(address from,uint256 nonce,uint256 deadline,bytes32 callsHash)"
        );

    constructor() EIP712("BatchExecutor", "1") {}

    function execute(
        Execute calldata exec,
        address[] calldata targets,
        bytes[] calldata data,
        bytes calldata signature
    ) external {
        require(block.timestamp <= exec.deadline, "expired");
        require(usedNonce[exec.from] < exec.nonce, "nonce used");
        require(targets.length == data.length, "len mismatch");

        // ★ callsHash を再計算
        bytes32 computedHash = keccak256(
            abi.encode(targets, data)
        );

        require(computedHash == exec.callsHash, "calls mismatch");

        bytes32 digest = _hashTypedDataV4(
            keccak256(
                abi.encode(
                    EXECUTE_TYPEHASH,
                    exec.from,
                    exec.nonce,
                    exec.deadline,
                    exec.callsHash
                )
            )
        );

        address signer = digest.recover(signature);
        require(signer == exec.from, "bad sig");

        usedNonce[exec.from] = exec.nonce;

        // ===== 実行 =====
        for (uint256 i = 0; i < targets.length; i++) {
            (bool ok, ) = targets[i].call(data[i]);
            require(ok, "call failed");
        }
    }
}
