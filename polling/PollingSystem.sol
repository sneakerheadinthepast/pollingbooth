// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";
import {FHE} from "@fhevm/solidity/lib/FHE.sol";
import {euint32} from "@fhevm/solidity/lib/FHE.sol";

contract PollingSystem is ZamaEthereumConfig {
    using FHE for euint32;
    struct Poll {
        address creator;
        string question;
        uint256 endTime;
        bool closed;
    }

    struct Response {
        address respondent;
        euint32 answer;
        uint256 timestamp;
    }

    mapping(uint256 => Poll) public polls;
    mapping(uint256 => Response[]) public responses;
    uint256 public pollCounter;

    event PollCreated(uint256 indexed pollId, address indexed creator);
    event ResponseSubmitted(uint256 indexed pollId, address indexed respondent);
    event PollClosed(uint256 indexed pollId);

    function createPoll(
        string memory question,
        uint256 duration
    ) external returns (uint256 pollId) {
        pollId = pollCounter++;
        polls[pollId] = Poll({
            creator: msg.sender,
            question: question,
            endTime: block.timestamp + duration,
            closed: false
        });
        emit PollCreated(pollId, msg.sender);
    }

    function submitResponse(
        uint256 pollId,
        euint32 encryptedAnswer
    ) external {
        Poll storage poll = polls[pollId];
        require(!poll.closed, "Poll closed");
        require(block.timestamp < poll.endTime, "Poll ended");

        responses[pollId].push(Response({
            respondent: msg.sender,
            answer: encryptedAnswer,
            timestamp: block.timestamp
        }));

        emit ResponseSubmitted(pollId, msg.sender);
    }

    function closePoll(uint256 pollId) external {
        Poll storage poll = polls[pollId];
        require(poll.creator == msg.sender, "Not creator");
        require(block.timestamp >= poll.endTime, "Not ended");
        poll.closed = true;
        emit PollClosed(pollId);
    }
}


