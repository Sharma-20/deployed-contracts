# TRON Deployment Guide

This guide explains how to deploy contracts to TRON network using TronBox.

## Prerequisites

1. **TRON Wallet**: You need a TRON wallet with testnet TRX (for Nile) or mainnet TRX
2. **Private Key**: Set `DEPLOYER_PRIVATE_KEY` in your `.env` file
3. **TronBox**: Already installed as a dev dependency

## Networks

### TRON Nile Testnet
- **Network Name**: `nile`
- **RPC**: `https://nile.trongrid.io`
- **Explorer**: https://nile.tronscan.org
- **Faucet**: http://nileex.io/join/getJoinPage

### TRON Mainnet
- **Network Name**: `mainnet`
- **RPC**: `https://api.trongrid.io`
- **Explorer**: https://tronscan.org

## Configuration

The `tronbox.js` file is already configured with:
- Nile testnet
- Mainnet
- Solidity compiler version 0.8.27
- Optimizer enabled

## Deployment Steps

### 1. Get Testnet TRX (for Nile)

Visit the Nile faucet to get test TRX:
- http://nileex.io/join/getJoinPage

### 2. Compile Contracts

```bash
npm run tronbox:compile
```

Or directly:
```bash
npx tronbox compile
```

### 3. Deploy to Nile Testnet

```bash
npm run tronbox:migrate:nile
```

Or directly:
```bash
npx tronbox migrate --network nile
```

### 4. Deploy to Mainnet

```bash
npm run tronbox:migrate:mainnet
```

Or directly:
```bash
npx tronbox migrate --network mainnet
```

## Contract Deployment Order

The migration script deploys contracts in this order:

1. **KalpRelayer** - Relayer contract (uses wallet address as trusted forwarder)
2. **CounterERC2771** - Counter contract (uses relayer address)
3. **ERC20Facilitator** - Facilitator contract (no constructor params)
4. **MyToken** - Token contract (uses wallet address as initial owner)

## Deployment Output

Deployment addresses are saved to:
- `deployments/tron-nile.json` (for Nile testnet)
- `deployments/tron-mainnet.json` (for mainnet)

## Important Notes

- **Address Format**: TRON uses Base58 addresses, but contracts use hex addresses internally
- **Gas/Fees**: TRON uses Energy and Bandwidth instead of gas
- **Fee Limit**: Set to 1000 TRX in the configuration
- **User Fee Percentage**: Set to 100% (you pay all fees)

## Troubleshooting

### Insufficient Balance
If you get an error about insufficient balance:
- Make sure you have enough TRX in your wallet
- For testnet, get TRX from the faucet

### Compilation Errors
If contracts fail to compile:
- Check Solidity version compatibility
- Ensure OpenZeppelin contracts are installed
- Check import paths

### Deployment Errors
If deployment fails:
- Verify your private key is correct
- Check network connectivity
- Ensure you have sufficient TRX for fees

## Resources

- [TronBox Documentation](https://www.tronbox.org/)
- [TRON Developer Docs](https://developers.tron.network/)
- [Nile Testnet Explorer](https://nile.tronscan.org)
- [TRON Mainnet Explorer](https://tronscan.org)




