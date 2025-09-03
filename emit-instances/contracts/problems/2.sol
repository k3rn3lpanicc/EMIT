// SPDX-License-Identifier: UNLICENSED

pragma solidity ^0.8.20;

contract SimpleBankSystem {
    mapping(address => uint256) public balances;

    constructor() payable {}

    function deposit() external payable {
        if (msg.value < 1 ether) {
            revert("You must send at least 1 ethereum to deposit");
        }
        balances[msg.sender] += msg.value;
    }

    function withdraw() external {
        uint256 amount = balances[msg.sender];
        require(amount > 0, "No funds to withdraw");

        (bool success, ) = msg.sender.call{value: amount}("");
        require(success, "Transfer failed");

        balances[msg.sender] = 0;
    }
}
