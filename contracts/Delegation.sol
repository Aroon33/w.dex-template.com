// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IERC20 {
    function transfer(address to, uint256 value) external returns (bool);
}

contract Delegation {

    event Executed(address sender);

    function ping() external {
        emit Executed(msg.sender);
    }

}