require("dotenv").config();
const { TronWeb } = require("tronweb");

async function main() {
  if (!process.env.DEPLOYER_PRIVATE_KEY) {
    console.error("Error: DEPLOYER_PRIVATE_KEY is not set in .env file");
    process.exit(1);
  }

  const privateKey = process.env.DEPLOYER_PRIVATE_KEY;

  // Initialize TronWeb for Nile testnet
  const tronWeb = new TronWeb({
    fullHost: "https://nile.trongrid.io",
  });

  try {
    // Convert private key to TRON address
    const address = tronWeb.address.fromPrivateKey(privateKey);

    console.log("\n=== TRON Address Information ===\n");
    console.log("Network: Nile Testnet");
    console.log(`TRON Address: ${address}`);
    console.log("\nUse this address to request testnet TRX from faucets:");
    console.log("- http://nileex.io/join/getJoinPage");
    console.log("- https://nile.tronscan.org/#/request");
    console.log("\nCheck your balance at:");
    console.log(`https://nile.tronscan.org/#/address/${address}\n`);

    // Check current balance
    try {
      const balance = await tronWeb.trx.getBalance(address);
      const balanceInTRX = tronWeb.fromSun(balance);
      console.log(`Current Balance: ${balanceInTRX} TRX`);
      
      if (balanceInTRX === "0") {
        console.log("\n⚠️  Your wallet has 0 TRX. Please request testnet TRX from a faucet.\n");
      } else {
        console.log("✅ You have testnet TRX! Ready to deploy.\n");
      }
    } catch (error) {
      console.log("Could not check balance. Make sure you're connected to Nile testnet.\n");
    }
  } catch (error) {
    console.error("Error converting private key to TRON address:", error.message);
    console.log("\nMake sure you have tronweb installed:");
    console.log("npm install tronweb\n");
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

