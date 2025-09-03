// SPDX-License-Identifier: UNLICENSED

pragma solidity ^0.8.20;

contract SimpleBankSystemV3 {
    mapping(address => uint256) public balances;

    constructor() payable {}

    function deposit() external payable {
        require(msg.value >= 1 ether, "You must deposit at least 1 ethereum");
        balances[msg.sender] += msg.value;
    }

    function withdraw() external {
        require(
            msg.sender.code.length == 0,
            "Only EOA accounts can call withdraw"
        );
        uint256 amount = balances[msg.sender];
        require(amount > 0, "No funds to withdraw");

        (bool success, ) = msg.sender.call{value: amount}("");
        require(success, "Transfer failed");

        balances[msg.sender] = 0;
    }
}
