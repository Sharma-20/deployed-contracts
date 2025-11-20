const { TonClient, WalletContractV4, fromNano } = require("@ton/ton");
const { mnemonicToWalletKey } = require("@ton/crypto");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const config = require("../ton.config");

// TON uses mnemonic/seed phrase, not private keys directly
// We'll need to convert the private key or use a mnemonic
async function getWalletFromPrivateKey(privateKey) {
  // Note: TON typically uses mnemonic phrases, not raw private keys
  // If you have a private key, you'll need to convert it to a mnemonic
  // For now, we'll use the mnemonic from env or generate from seed
  
  if (config.wallet.mnemonic) {
    const key = await mnemonicToWalletKey(config.wallet.mnemonic.split(" "));
    return key;
  }
  
  throw new Error("TON_MNEMONIC or TON_SEED must be set in .env file");
}

// Function to deploy a contract (to be implemented when you have TON-compatible contracts)
// async function deployContract(client, walletContract, contractCode, initData, initialBalance) {
//   // This will be implemented once you have compiled .boc files
//   // Example structure:
//   // 1. Load contract code from .boc file
//   // 2. Create init message with code and data
//   // 3. Send deployment transaction
//   // 4. Wait for confirmation
//   // 5. Return contract address
// }

async function main() {
  console.log("\n=== TON Testnet Deployment ===\n");
  
  // Check for required environment variables
  if (!process.env.DEPLOYER_PRIVATE_KEY && !config.wallet.mnemonic) {
    throw new Error(
      "Either DEPLOYER_PRIVATE_KEY (will be converted) or TON_MNEMONIC must be set in .env file"
    );
  }
  
  // Initialize TON client for testnet
  const client = new TonClient({
    endpoint: config.testnet.endpoint,
    apiKey: config.testnet.apiKey,
  });
  
  console.log("Connected to TON Testnet");
  
  // Get wallet key
  let walletKey;
  try {
    walletKey = await getWalletFromPrivateKey(process.env.DEPLOYER_PRIVATE_KEY);
  } catch (error) {
    console.error("Error getting wallet key:", error.message);
    console.log("\nNote: TON uses mnemonic phrases, not raw private keys.");
    console.log("Please set TON_MNEMONIC in your .env file with a 24-word mnemonic phrase.");
    console.log("You can generate one using: npm run generate-mnemonic");
    process.exit(1);
  }
  
  // Create wallet contract
  const wallet = WalletContractV4.create({ publicKey: walletKey.publicKey, workchain: 0 });
  const walletContract = client.open(wallet);
  
  console.log(`Wallet address: ${walletContract.address.toString()}`);
  
  // Check wallet balance
  const balance = await walletContract.getBalance();
  console.log(`Wallet balance: ${fromNano(balance)} TON`);
  
  if (balance === 0n) {
    console.error("\nError: Wallet has 0 TON. Please fund your wallet first.");
    console.log(`Send testnet TON to: ${walletContract.address.toString()}`);
    console.log("Get testnet TON from: https://t.me/testgiver_ton_bot");
    process.exit(1);
  }
  
  const deploymentsDir = path.join(__dirname, "..", "deployments");
  fs.mkdirSync(deploymentsDir, { recursive: true });
  
  const deploymentResult = {
    timestamp: new Date().toISOString(),
    network: "tonTestnet",
    wallet: walletContract.address.toString(),
    contracts: {},
    note: "TON contracts need to be compiled to .boc files before deployment. " +
          "Existing Solidity contracts need to be rewritten in FunC or TON Solidity."
  };
  
  console.log("\n⚠️  Important Note:");
  console.log("TON uses FunC or TON Solidity, not EVM Solidity.");
  console.log("Your existing contracts need to be rewritten for TON/TVM.");
  console.log("This script structure is ready, but you need TON-compatible contract files.\n");
  
  // Save deployment info
  const outputPath = path.join(deploymentsDir, "tonTestnet.json");
  fs.writeFileSync(outputPath, JSON.stringify(deploymentResult, null, 2));
  console.log(`Deployment info saved to: ${outputPath}\n`);
  
  console.log("To deploy TON contracts:");
  console.log("1. Write contracts in FunC or TON Solidity");
  console.log("2. Compile them to .boc files");
  console.log("3. Use this script structure to deploy");
  console.log("\nFor more info: https://docs.ton.org/develop/smart-contracts/");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

