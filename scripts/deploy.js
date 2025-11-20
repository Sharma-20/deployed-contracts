const { ethers, network } = require("hardhat");
const fs = require("fs");
const path = require("path");

const WALLET_ADDRESS = "0xd22fb5ce742c5b293e34070d9f93a50590e7cc41";
const DEPLOYMENTS_DIR = path.join(__dirname, "..", "deployments");

async function main() {
  if (!process.env.DEPLOYER_PRIVATE_KEY) {
    throw new Error("DEPLOYER_PRIVATE_KEY is not set in the environment");
  }

  console.log(`\nDeploying contracts to network: ${network.name}`);

  const RelayerFactory = await ethers.getContractFactory("KalpRelayer");
  const relayer = await RelayerFactory.deploy(WALLET_ADDRESS);
  await relayer.deployed();
  const relayerAddress = relayer.address;
  console.log(`KalpRelayer deployed at: ${relayerAddress}`);

  const CounterFactory = await ethers.getContractFactory("CounterERC2771");
  const counter = await CounterFactory.deploy(relayerAddress);
  await counter.deployed();
  const counterAddress = counter.address;
  console.log(`CounterERC2771 deployed at: ${counterAddress}`);

  const FacilitatorFactory = await ethers.getContractFactory("ERC20Facilitator");
  const facilitator = await FacilitatorFactory.deploy();
  await facilitator.deployed();
  const facilitatorAddress = facilitator.address;
  console.log(`ERC20Facilitator deployed at: ${facilitatorAddress}`);

  const TokenFactory = await ethers.getContractFactory("MyToken");
  const token = await TokenFactory.deploy(WALLET_ADDRESS);
  await token.deployed();
  const tokenAddress = token.address;
  console.log(`MyToken deployed at: ${tokenAddress}`);

  const deploymentResult = {
    timestamp: new Date().toISOString(),
    network: network.name,
    contracts: {
      KalpRelayer: relayerAddress,
      CounterERC2771: counterAddress,
      ERC20Facilitator: facilitatorAddress,
      MyToken: tokenAddress
    }
  };

  fs.mkdirSync(DEPLOYMENTS_DIR, { recursive: true });
  const outputPath = path.join(DEPLOYMENTS_DIR, `${network.name}.json`);
  fs.writeFileSync(outputPath, JSON.stringify(deploymentResult, null, 2));
  console.log(`Deployment details written to ${outputPath}\n`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

