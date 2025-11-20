# TON-Compatible Contracts

This directory contains TON-compatible versions of the EVM contracts, written in FunC.

## Contracts

1. **counter.fc** - Counter contract (equivalent to CounterERC2771)
   - Tracks counters per address
   - Supports trusted forwarder pattern

2. **relayer.fc** - Relayer contract (equivalent to KalpRelayer)
   - Handles meta-transactions
   - Manages authorized relayers
   - Executes relayed transactions

3. **simple-token.fc** - Simple token contract (equivalent to MyToken)
   - Tracks balances per address
   - Supports minting (owner only)
   - Supports transfers

4. **facilitator.fc** - Facilitator contract (equivalent to ERC20Facilitator)
   - Facilitates token transfers
   - Supports permit-like functionality
   - Supports bulk transfers

5. **jetton.fc** - Jetton wallet contract (TON standard token)
   - Follows TON Jetton standard
   - More complex but standard-compliant

## Compilation

To compile these contracts, you need:

1. **FunC compiler** - Install from TON repository
2. **Fift compiler** - For generating .boc files
3. **Standard library** - From TON repository

### Installation

```bash
# Clone TON repository
git clone --recursive https://github.com/ton-blockchain/ton.git
cd ton

# Build FunC compiler
mkdir build
cd build
cmake .. -DCMAKE_BUILD_TYPE=Release
cmake --build . --target func fift

# Add to PATH
export PATH=$PATH:$(pwd)/crypto/func
export PATH=$PATH:$(pwd)/crypto/fift
```

### Compile a Contract

```bash
# Compile counter.fc
func -SPA contracts/imports/stdlib.fc contracts/counter.fc -o counter.fif

# Generate .boc file
fift -s counter.fif
```

### Using TON CLI (Alternative)

```bash
# Install toncli
pip install toncli

# Compile
toncli build
```

## Standard Library

The contracts require the TON standard library. You can get it from:

```bash
# Clone TON repository
git clone --recursive https://github.com/ton-blockchain/ton.git

# Copy stdlib.fc to contracts/imports/
cp ton/crypto/smartcont/stdlib.fc contracts/imports/
```

## Differences from EVM

| Feature | EVM | TON |
|---------|-----|-----|
| Language | Solidity | FunC |
| Storage | Mappings | Dictionaries (HashmapE) |
| Messages | Direct calls | Internal/External messages |
| Addresses | 0x... | EQ... (workchain:address) |
| Gas | Gas limit | Gas (different model) |
| Events | Logs | Messages/Notifications |

## Deployment

After compilation, use the deployment script:

```bash
npm run deploy
```

Make sure you have:
1. Compiled .boc files
2. TON_MNEMONIC set in .env
3. Testnet TON in your wallet

## Notes

- These contracts are simplified versions for demonstration
- Production contracts should include proper error handling
- Signature verification needs to be implemented for relayer/facilitator
- Consider using TON's Jetton standard for tokens in production

## Resources

- [FunC Documentation](https://docs.ton.org/develop/func/overview)
- [TON Smart Contracts](https://docs.ton.org/develop/smart-contracts/)
- [TON Examples](https://github.com/ton-blockchain/ton/tree/master/crypto/smartcont)




