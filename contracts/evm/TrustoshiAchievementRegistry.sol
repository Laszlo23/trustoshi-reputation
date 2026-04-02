// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title TrustoshiAchievementRegistry
 * @notice Anchors commitments for Bitcoin ordinals / achievements: inscription id hash + metadata hash.
 *         Ordinals themselves live on Bitcoin L1; this contract is an optional cross-chain anchor for Base users.
 */
contract TrustoshiAchievementRegistry {
    address public owner;

    struct Record {
        address submitter;
        uint64 submittedAt;
        bool revoked;
    }

    /// @dev commitment = keccak256(ordinalInscriptionIdUtf8) or similar
    mapping(bytes32 => Record) public records;

    event AchievementCommitted(
        address indexed submitter,
        bytes32 indexed commitment,
        bytes32 metadataHash
    );
    event AchievementRevoked(bytes32 indexed commitment, address indexed by);
    event OwnerUpdated(address indexed previousOwner, address indexed newOwner);

    error Unauthorized();
    error AlreadyCommitted();
    error UnknownCommitment();

    modifier onlyOwner() {
        if (msg.sender != owner) revert Unauthorized();
        _;
    }

    constructor(address initialOwner) {
        owner = initialOwner;
        emit OwnerUpdated(address(0), initialOwner);
    }

    function commitAchievement(bytes32 commitment, bytes32 metadataHash) external {
        if (records[commitment].submitter != address(0)) revert AlreadyCommitted();
        records[commitment] = Record({
            submitter: msg.sender,
            submittedAt: uint64(block.timestamp),
            revoked: false
        });
        emit AchievementCommitted(msg.sender, commitment, metadataHash);
    }

    function revoke(bytes32 commitment) external onlyOwner {
        Record storage r = records[commitment];
        if (r.submitter == address(0)) revert UnknownCommitment();
        r.revoked = true;
        emit AchievementRevoked(commitment, msg.sender);
    }

    function transferOwnership(address newOwner) external onlyOwner {
        emit OwnerUpdated(owner, newOwner);
        owner = newOwner;
    }
}
