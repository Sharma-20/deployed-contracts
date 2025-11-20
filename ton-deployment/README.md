# TON Testnet Deployment

This directory contains the setup for deploying contracts to TON (The Open Network) testnet.

## Important Notes

⚠️ **TON is NOT an EVM-compatible chain!**

- TON uses **TVM** (TON Virtual Machine), not EVM
- Contracts must be written in **FunC** or **TON Solidity** (different from EVM Solidity)
- Your existing Solidity contracts **cannot be directly deployed** to TON
- Contracts need to be rewritten for TON/TVM compatibility

## Prerequisites

1. **TON Mnemonic**: TON uses mnemonic phrases (24 words), not raw private keys
2. **Testnet TON**: You need testnet TON to pay for deployment gas

## Setup

### 1. Generate a TON Mnemonic

```bash
npm run generate-mnemonic
```

This will generate a 24-word mnemonic phrase. **Save it securely!**

### 2. Configure Environment Variables

Create a `.env` file in the `ton-deployment` directory:

```env
TON_MNEMONIC="your 24 word mnemonic phrase here"
TON_API_KEY=""  # Optional: for higher rate limits on TON Center
```

### 3. Get Testnet TON

Get testnet TON from the official faucet:
- Telegram bot: https://t.me/testgiver_ton_bot
- Or use: https://t.me/tonfaucetbot

Send your wallet address to the bot to receive testnet TON.

## Contracts

✅ **TON-compatible contracts are now available!**

See `contracts/` directory for FunC implementations:
- `counter.fc` - Counter contract (equivalent to CounterERC2771)
- `relayer.fc` - Relayer contract (equivalent to KalpRelayer)
- `simple-token.fc` - Simple token (equivalent to MyToken)
- `facilitator.fc` - Facilitator contract (equivalent to ERC20Facilitator)
- `jetton.fc` - Jetton wallet (TON standard token)

See `contracts/README.md` for compilation instructions.

## Deployment

### Current Status

The deployment infrastructure is set up. To deploy:

1. **Compile contracts** to .boc files (see `contracts/README.md`)
2. **Update deployment script** to load your .boc files
3. **Run deployment**:

```bash
npm run deploy
```

## Contract Development for TON

### Option 1: FunC (Recommended)

Write contracts in FunC, TON's native language:

```func
() recv_internal(int my_balance, int msg_value, cell in_msg_full, slice in_msg_body) impure {
  // Your contract logic
}
```

### Option 2: TON Solidity

Use TON Solidity (different from EVM Solidity):

```solidity
pragma ton-solidity >= 0.35.0;

contract MyContract {
    // Your contract logic
}
```

### Compilation

You'll need TON-specific compilers:
- **FunC**: Use `func` compiler
- **TON Solidity**: Use `solc` with TON target

## Resources

- [TON Documentation](https://docs.ton.org/)
- [FunC Documentation](https://docs.ton.org/develop/func/overview)
- [TON Solidity](https://docs.ton.org/develop/smart-contracts/solidity)
- [TON Testnet Explorer](https://testnet.tonscan.org/)
- [TON Center API](https://toncenter.com/api/v2/)

## Differences from EVM

| Feature | EVM | TON |
|---------|-----|-----|
| Virtual Machine | EVM | TVM |
| Language | Solidity | FunC / TON Solidity |
| Address Format | 0x... | EQ... |
| Gas | Gas | Gas (but different model) |
| Wallet | Private Key | Mnemonic (24 words) |
| Contract Format | Bytecode | .boc files |

## Next Steps

1. ✅ Contracts are written in FunC (see `contracts/` directory)
2. Get TON standard library (see `contracts/imports/README.md`)
3. Compile contracts to .boc files (see `contracts/README.md`)
4. Update the deployment script to load and deploy your .boc files
5. Generate mnemonic: `npm run generate-mnemonic`
6. Get testnet TON from faucet
7. Run `npm run deploy`

## Example Contract Structure

For reference, here's what a simple TON contract looks like in FunC:

```func
#include "imports/stdlib.fc";

() recv_internal(int my_balance, int msg_value, cell in_msg_full, slice in_msg_body) impure {
    // Contract logic here
}
```

And in TON Solidity:

```solidity
pragma ton-solidity >= 0.35.0;

contract SimpleContract {
    uint256 public value;
    
    constructor() public {
        value = 0;
    }
}
```

