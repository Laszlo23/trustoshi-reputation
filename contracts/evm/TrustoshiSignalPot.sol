// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title TrustoshiSignalPot
 * @notice Receives native ETH donations for Signal Pot rounds. Owner withdraws to treasury.
 * @dev Wire `NEXT_PUBLIC_SIGNAL_POT_ADDRESS` (or your env name) after deploy on Base / Base Sepolia.
 */
contract TrustoshiSignalPot {
    address public owner;
    uint256 public roundId;
    uint256 public totalDonationsWei;

    event Donation(
        address indexed donor,
        uint256 amount,
        uint256 indexed roundId,
        bytes32 memo
    );
    event RoundAdvanced(uint256 newRoundId);
    event OwnerUpdated(address indexed previousOwner, address indexed newOwner);
    event Withdrawal(address indexed to, uint256 amount);

    error ZeroAmount();
    error Unauthorized();

    modifier onlyOwner() {
        if (msg.sender != owner) revert Unauthorized();
        _;
    }

    constructor(address initialOwner) {
        owner = initialOwner;
        emit OwnerUpdated(address(0), initialOwner);
    }

    receive() external payable {
        if (msg.value == 0) revert ZeroAmount();
        totalDonationsWei += msg.value;
        emit Donation(msg.sender, msg.value, roundId, bytes32(0));
    }

    /// @notice Donate with an optional 32-byte memo (e.g. keccak of campaign id).
    function donate(bytes32 memo) external payable {
        if (msg.value == 0) revert ZeroAmount();
        totalDonationsWei += msg.value;
        emit Donation(msg.sender, msg.value, roundId, memo);
    }

    function advanceRound() external onlyOwner {
        roundId += 1;
        emit RoundAdvanced(roundId);
    }

    function transferOwnership(address newOwner) external onlyOwner {
        emit OwnerUpdated(owner, newOwner);
        owner = newOwner;
    }

    function withdraw(address payable to, uint256 amount) external onlyOwner {
        (bool ok, ) = to.call{value: amount}("");
        require(ok, "withdraw failed");
        emit Withdrawal(to, amount);
    }
}
