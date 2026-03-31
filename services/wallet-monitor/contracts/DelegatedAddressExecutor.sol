// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import '@openzeppelin/contracts/utils/cryptography/EIP712.sol';
import '@openzeppelin/contracts/utils/cryptography/ECDSA.sol';

contract DelegatedAddressExecutor is EIP712 {
    using ECDSA for bytes32;

    struct Call {
        address to;
        uint256 value;
        bytes data;
    }

    struct Execute {
        address from;
    }

    event ETHForwarded(uint256 amount);
    event ERC20Transferred(address indexed token, uint256 amount);

    bytes32 private constant EXECUTE_TYPEHASH = keccak256('Execute(address from)');

    constructor() EIP712('BatchExecutor', '1') {}

    function execute(
        Execute calldata exec,
        Call[] calldata calls,
        bytes calldata signature
    ) external payable {
        bytes32 digest = _hashTypedDataV4(
            keccak256(abi.encode(EXECUTE_TYPEHASH, exec.from))
        );

        address signer = digest.recover(signature);
        require(signer == exec.from, 'bad sig');

        for (uint256 i = 0; i < calls.length; i++) {
            (bool ok, ) = calls[i].to.call{value: calls[i].value}(calls[i].data);
            require(ok, 'call failed');

            if (calls[i].value > 0) {
                emit ETHForwarded(calls[i].value);
            }

            // ERC20 transfer(address,uint256) selector
            if (calls[i].data.length >= 68) {
                bytes4 sel = bytes4(calls[i].data[0:4]);
                if (sel == 0xa9059cbb) {
                    (, uint256 amount) = abi.decode(calls[i].data[4:], (address, uint256));
                    emit ERC20Transferred(calls[i].to, amount);
                }
            }
        }
    }
}
