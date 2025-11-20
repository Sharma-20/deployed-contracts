require("dotenv").config();

const privateKey = process.env.DEPLOYER_PRIVATE_KEY || "0000000000000000000000000000000000000000000000000000000000000000";

module.exports = {
  networks: {
    development: {
      privateKey: privateKey,
      userFeePercentage: 100,
      feeLimit: 1000 * 1e6, // 1000 TRX
      fullHost: "https://api.shasta.trongrid.io",
      network_id: "*",
    },
    nile: {
      privateKey: privateKey,
      userFeePercentage: 100,
      feeLimit: 1000 * 1e6, // 1000 TRX
      fullHost: "https://nile.trongrid.io",
      network_id: "*",
    },
    mainnet: {
      privateKey: privateKey,
      userFeePercentage: 100,
      feeLimit: 1000 * 1e6, // 1000 TRX
      fullHost: "https://api.trongrid.io",
      network_id: "*",
    },
  },
  compilers: {
    solc: {
      version: "0.8.25",
      settings: {
        optimizer: {
          enabled: true,
          runs: 200,
        },
      },
    },
  },
};

