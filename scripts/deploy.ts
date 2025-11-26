import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts...");
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy PollingSystem
  console.log("\nDeploying PollingSystem...");
  const PollingSystem = await ethers.getContractFactory("PollingSystem");
  const pollingSystem = await PollingSystem.deploy();
  await pollingSystem.waitForDeployment();
  const pollingSystemAddress = await pollingSystem.getAddress();
  console.log("PollingSystem deployed to:", pollingSystemAddress);

  // Deploy VoteCollector
  console.log("\nDeploying VoteCollector...");
  const VoteCollector = await ethers.getContractFactory("VoteCollector");
  const voteCollector = await VoteCollector.deploy();
  await voteCollector.waitForDeployment();
  const voteCollectorAddress = await voteCollector.getAddress();
  console.log("VoteCollector deployed to:", voteCollectorAddress);

  // Deploy ResultAggregator
  console.log("\nDeploying ResultAggregator...");
  const ResultAggregator = await ethers.getContractFactory("ResultAggregator");
  const resultAggregator = await ResultAggregator.deploy();
  await resultAggregator.waitForDeployment();
  const resultAggregatorAddress = await resultAggregator.getAddress();
  console.log("ResultAggregator deployed to:", resultAggregatorAddress);

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("Deployment Summary");
  console.log("=".repeat(60));
  console.log("POLLING_SYSTEM:", pollingSystemAddress);
  console.log("VOTE_COLLECTOR:", voteCollectorAddress);
  console.log("RESULT_AGGREGATOR:", resultAggregatorAddress);
  console.log("=".repeat(60));

  // Save addresses to .env format
  console.log("\nAdd these to your .env file:");
  console.log(`POLLING_SYSTEM_ADDRESS=${pollingSystemAddress}`);
  console.log(`VOTE_COLLECTOR_ADDRESS=${voteCollectorAddress}`);
  console.log(`RESULT_AGGREGATOR_ADDRESS=${resultAggregatorAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });