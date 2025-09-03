// SPDX-License-Identifier: MIT
pragma solidity 0.8.20;

contract LibraryContract {
    uint256 public value;

    function setValue(uint256 _value) public {
        value = _value;
    }
}

contract LibraryStorage {
    address public owner;
    LibraryContract public libraryContract;

    constructor() payable {
        owner = msg.sender;
        libraryContract = new LibraryContract();
    }

    modifier onlyOwner() {
        if (msg.sender != owner) {
            revert("Unauthorized");
        }
        _;
    }

    function updateValue(uint256 _value) public {
        (bool success, ) = address(libraryContract).delegatecall(
            abi.encodeWithSignature("setValue(uint256)", _value)
        );
        require(success, "Delegatecall failed");
    }

    function withdrawOwner() public onlyOwner {
        (bool success, ) = msg.sender.call{value: address(this).balance}("");
        require(success, "Failed to transfer");
    }
}
