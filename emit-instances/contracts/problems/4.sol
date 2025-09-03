// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.20;

contract WannaForceMe {
    uint256 public initialBalance;
    constructor() payable {
        initialBalance = msg.value;
    }

    function withdraw() external {
        require(
            address(this).balance > initialBalance,
            "Balance has not changed yet!"
        );
        (bool success, ) = msg.sender.call{value: address(this).balance}("");
        require(success, "Transfer failed");
    }
}
