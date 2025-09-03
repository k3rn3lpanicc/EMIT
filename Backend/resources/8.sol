// SPDX-License-Identifier: UNLICENSED

pragma solidity ^0.8.20;

contract ArraySimple {
    uint256[] numbers;
    uint256 public target;

    constructor() payable {
        target = 0;
    }

    function modifyUnbounded(uint256 index, uint256 value) public {
        assembly {
            // Compute the storage slot for numbers[position]:
            // The dynamic array pointer is stored at slot 0, so its elements start at keccak256(0)
            let slot := add(keccak256(0, 0x20), index)
            sstore(slot, value)
        }
    }

    function withdrawRewards() public {
        if (target == 3817) {
            (bool success, ) = msg.sender.call{value: address(this).balance}(
                ""
            );
            require(success, "Transfer failed");
        }
    }
}
