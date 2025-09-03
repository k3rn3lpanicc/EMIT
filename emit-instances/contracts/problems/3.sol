// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.20;

contract SimpleBankSystemV2 {
    mapping(address => uint256) public balances;

    constructor() payable {}

    function deposit() external payable {
        balances[msg.sender] += msg.value;
    }

    function withdraw(uint256 amount) external {
        for (uint256 i = 0; i < amount; i++) {
            unchecked {
                balances[msg.sender] -= 1;
            }
        }
        (bool success, ) = msg.sender.call{value: balances[msg.sender]}("");
        require(success, "Transfer failed");
    }
}
