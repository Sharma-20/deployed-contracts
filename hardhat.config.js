require("@nomiclabs/hardhat-ethers");
require("dotenv").config();

const privateKey = process.env.DEPLOYER_PRIVATE_KEY;
const sharedAccounts = privateKey ? [privateKey] : [];

module.exports = {
  solidity: {
    compilers: [
      { version: "0.8.17" },
      { version: "0.8.19" },
      { version: "0.8.20" },
      { version: "0.8.27" }
    ]
  },
  networks: {
    hardhat: {},
    bscTestnet: {
      url: "https://data-seed-prebsc-1-s1.binance.org:8545",
      chainId: 97,
      accounts: sharedAccounts
    },
    scrollSepolia: {
      url: "https://sepolia-rpc.scroll.io",
      chainId: 534351,
      accounts: sharedAccounts
    },
    zkSyncSepolia: {
      url: "https://sepolia.rpc.zksync.io",
      chainId: 300,
      accounts: sharedAccounts
    },
    mantleSepolia: {
      url: "https://rpc.testnet.mantle.xyz",
      chainId: 5003,
      accounts: sharedAccounts
    },
    blastSepolia: {
      url: "https://sepolia.blast.io",
      chainId: 168587773,
      accounts: sharedAccounts
    },
    celoAlfajores: {
      url: "https://alfajores-forno.celo-testnet.org",
      chainId: 44787,
      accounts: sharedAccounts
    },
    palmTestnet: {
      url: "https://palm-testnet.public.blastapi.io",
      chainId: 11297108099,
      accounts: sharedAccounts
    },
    lineaSepolia: {
      url: "https://rpc.sepolia.linea.build",
      chainId: 59141,
      accounts: sharedAccounts
    },
    optimismSepolia: {
      url: "https://optimism-sepolia-rpc.publicnode.com",
      chainId: 11155420,
      accounts: sharedAccounts
    },
    arbitrumSepolia: {
      url: "https://sepolia-rollup.arbitrum.io/rpc",
      chainId: 421614,
      accounts: sharedAccounts
    },
    avalancheFuji: {
      url: "https://avalanche-fuji-c-chain-rpc.publicnode.com",
      chainId: 43113,
      accounts: sharedAccounts
    },
    polygonAmoy: {
      url: "https://rpc-amoy.polygon.technology",
      chainId: 80002,
      accounts: sharedAccounts
    },
    ethereumSepolia: {
      url: "https://ethereum-sepolia-rpc.publicnode.com",
      chainId: 11155111,
      accounts: sharedAccounts
    },
    tron: {
      url: "https://tron-rpc.publicnode.com",
      chainId: 728126428,
      accounts: sharedAccounts,
      httpHeaders: {},
      timeout: 60000
    },
    tronNile: {
      url: "https://nile.trongrid.io/jsonrpc",
      chainId: 3448148188,
      accounts: sharedAccounts,
      httpHeaders: {},
      timeout: 60000
    }
  }
};

