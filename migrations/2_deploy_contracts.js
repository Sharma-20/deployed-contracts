const KalpRelayer = artifacts.require("KalpRelayer");
const CounterERC2771 = artifacts.require("CounterERC2771");
const ERC20Facilitator = artifacts.require("ERC20Facilitator");
const MyToken = artifacts.require("MyToken");

const WALLET_ADDRESS = "0xd22fb5ce742c5b293e34070d9f93a50590e7cc41";

module.exports = async function (deployer, network, accounts) {
  console.log(`\nDeploying contracts to network: ${network}`);
  console.log(`Deployer address: ${accounts[0]}`);

  // Deploy KalpRelayer first (needs trusted forwarder address)
  // For TRON, we'll use the wallet address as trusted forwarder
  console.log("\n1. Deploying KalpRelayer...");
  await deployer.deploy(KalpRelayer, WALLET_ADDRESS);
  const relayer = await KalpRelayer.deployed();
  console.log(`   KalpRelayer deployed at: ${relayer.address}`);

  // Deploy CounterERC2771 (needs relayer address as trusted forwarder)
  console.log("\n2. Deploying CounterERC2771...");
  await deployer.deploy(CounterERC2771, relayer.address);
  const counter = await CounterERC2771.deployed();
  console.log(`   CounterERC2771 deployed at: ${counter.address}`);

  // Deploy ERC20Facilitator (no constructor params)
  console.log("\n3. Deploying ERC20Facilitator...");
  await deployer.deploy(ERC20Facilitator);
  const facilitator = await ERC20Facilitator.deployed();
  console.log(`   ERC20Facilitator deployed at: ${facilitator.address}`);

  // Deploy MyToken (needs initial owner)
  console.log("\n4. Deploying MyToken...");
  await deployer.deploy(MyToken, WALLET_ADDRESS);
  const token = await MyToken.deployed();
  console.log(`   MyToken deployed at: ${token.address}`);

  // Save deployment info
  const fs = require("fs");
  const path = require("path");
  const deploymentsDir = path.join(__dirname, "..", "deployments");
  
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir, { recursive: true });
  }

  const deploymentResult = {
    timestamp: new Date().toISOString(),
    network: network,
    contracts: {
      KalpRelayer: relayer.address,
      CounterERC2771: counter.address,
      ERC20Facilitator: facilitator.address,
      MyToken: token.address,
    },
  };

  const outputPath = path.join(deploymentsDir, `tron-${network}.json`);
  fs.writeFileSync(outputPath, JSON.stringify(deploymentResult, null, 2));
  console.log(`\n✅ Deployment details saved to: ${outputPath}\n`);
};




