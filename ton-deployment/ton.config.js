require("dotenv").config();

module.exports = {
  // TON Testnet configuration
  testnet: {
    endpoint: "https://testnet.toncenter.com/api/v2/jsonRPC",
    apiKey: process.env.TON_API_KEY || "", // Optional: for higher rate limits
  },
  // TON Mainnet configuration
  mainnet: {
    endpoint: "https://toncenter.com/api/v2/jsonRPC",
    apiKey: process.env.TON_API_KEY || "",
  },
  // Wallet configuration
  wallet: {
    // TON uses mnemonic/seed phrase, not private keys
    // The private key will be converted to mnemonic if needed
    mnemonic: process.env.TON_MNEMONIC || "",
    // Or use a seed phrase directly
    seed: process.env.TON_SEED || "",
  },
  // Deployment settings
  deployment: {
    // Initial balance to send to contracts (in nanoTON)
    initialBalance: "0.1", // 0.1 TON
    // Workchain (0 for masterchain, -1 for basechain)
    workchain: 0,
  },
};




