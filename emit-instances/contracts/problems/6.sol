// SPDX-License-Identifier: UNLICENSED

pragma solidity ^0.8.20;

contract GuessTheNumberGame {
    constructor() payable {}
    function guess(uint256 num) external payable {
        require(msg.value == 1, "You should send 1 eth to get to vote!");
        require(msg.sender.code.length == 0, "No contracts allowed!");
        uint256 randomNumber = uint256(
            keccak256(
                abi.encodePacked(block.timestamp, msg.sender, block.number)
            )
        );
        require(num == randomNumber, "Wrong guess bro");
        (bool success, ) = msg.sender.call{value: address(this).balance}("");
        require(success, "Transfer failed");
    }
}
