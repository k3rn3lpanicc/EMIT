// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract BetYouCantGuessThis {
    uint256 public creationTime;
    string private secret;
    address public creator;
    bool public isActive;
    uint8 public version;

    constructor(string memory _secret) payable {
        require(
            msg.value >= 5 ether,
            "Contract must be funded with at least 5 ETH"
        );
        creationTime = block.timestamp;
        secret = _secret;
        creator = msg.sender;
        isActive = true;
        version = 1;
    }

    function guessSecret(string memory _guess) public {
        require(address(this).balance >= 5 ether, "Contract is out of funds");
        require(
            keccak256(abi.encodePacked(_guess)) ==
                keccak256(abi.encodePacked(secret)),
            "Incorrect secret"
        );

        (bool success, ) = msg.sender.call{value: 5 ether}("");
        require(success, "Transfer failed");
    }

    function fundContract() public payable {
        require(msg.value > 0, "Must send some ether");
    }
}
