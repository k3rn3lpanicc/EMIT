// SPDX-License-Identifier: UNLICENSED

pragma solidity ^0.8.20;

contract SimpleCall {
    constructor() payable {}

    function callMe() public {
        payable(msg.sender).transfer(address(this).balance);
    }
}
