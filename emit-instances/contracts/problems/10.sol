// SPDX-License-Identifier: MIT
pragma solidity 0.8.20;

contract LastProblem {
    address public owner;
    uint256 public balance;

    constructor() payable {
        owner = msg.sender;
        balance = msg.value;
    }

    function executeDelegateCall(
        address _target,
        bytes calldata _data
    ) external {
        (bool success, ) = _target.delegatecall(_data);
        require(success, "Delegatecall failed");
    }

    function withdraw() external {
        require(msg.sender == owner, "Not owner");
        payable(owner).transfer(address(this).balance);
    }
}
