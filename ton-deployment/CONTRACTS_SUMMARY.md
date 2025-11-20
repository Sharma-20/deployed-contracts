# TON Contracts Summary

This document summarizes the TON-compatible contracts created from the original EVM Solidity contracts.

## Contract Mapping

| EVM Contract | TON Contract | Status | Description |
|--------------|--------------|--------|-------------|
| CounterERC2771 | `counter.fc` | ✅ Created | Counter with per-address tracking |
| KalpRelayer | `relayer.fc` | ✅ Created | Meta-transaction relayer |
| MyToken | `simple-token.fc` | ✅ Created | Simple token with balances |
| MyToken | `jetton.fc` | ✅ Created | TON Jetton standard token |
| ERC20Facilitator | `facilitator.fc` | ✅ Created | Token transfer facilitator |

## Contract Details

### 1. Counter Contract (`counter.fc`)

**Equivalent to:** CounterERC2771

**Features:**
- Tracks counter values per address
- Supports trusted forwarder pattern
- Increment operation

**Storage:**
- `trusted_forwarder`: Address of trusted forwarder
- `counter_dict`: Dictionary mapping address → counter value

**Operations:**
- `increment()`: Increment counter for sender address
- `get_counter(address)`: Get counter value for address
- `get_trusted_forwarder()`: Get trusted forwarder address

### 2. Relayer Contract (`relayer.fc`)

**Equivalent to:** KalpRelayer

**Features:**
- Manages authorized relayers
- Executes relayed transactions
- Owner-only management functions

**Storage:**
- `owner`: Contract owner address
- `authorized_relayers`: Dictionary of authorized relayer addresses
- `trusted_forwarder`: Trusted forwarder address

**Operations:**
- `add_relayer(address)`: Add authorized relayer (owner only)
- `remove_relayer(address)`: Remove authorized relayer (owner only)
- `execute_relay(...)`: Execute a relayed transaction
- `is_authorized_relayer(address)`: Check if relayer is authorized

### 3. Simple Token Contract (`simple-token.fc`)

**Equivalent to:** MyToken

**Features:**
- Token balances per address
- Minting (owner only)
- Transfers

**Storage:**
- `owner`: Contract owner address
- `balances`: Dictionary mapping address → balance
- `total_supply`: Total token supply

**Operations:**
- `mint(to, amount)`: Mint tokens (owner only)
- `transfer(to, amount)`: Transfer tokens
- `get_balance(address)`: Get balance for address
- `get_total_supply()`: Get total supply

### 4. Jetton Wallet (`jetton.fc`)

**Equivalent to:** MyToken (TON Standard)

**Features:**
- Follows TON Jetton standard
- Standard-compliant token implementation
- More complex but production-ready

**Note:** This follows TON's Jetton standard, which is different from a simple token contract.

### 5. Facilitator Contract (`facilitator.fc`)

**Equivalent to:** ERC20Facilitator

**Features:**
- Facilitates token transfers
- Permit-like functionality
- Bulk transfer support
- Replay attack prevention

**Storage:**
- `owner`: Contract owner address
- `used_permits`: Dictionary tracking used permit hashes

**Operations:**
- `facilitate_transfer(...)`: Facilitate single transfer with permit
- `bulk_transfer(...)`: Facilitate bulk transfers
- `is_permit_used(hash)`: Check if permit hash is used

## Key Differences from EVM

### Storage
- **EVM**: Uses mappings (`mapping(address => uint256)`)
- **TON**: Uses dictionaries (`HashmapE(256, int)`)

### Messages
- **EVM**: Direct function calls
- **TON**: Internal/external messages with opcodes

### Addresses
- **EVM**: `0x...` format
- **TON**: `EQ...` format (workchain:address)

### Gas
- **EVM**: Gas limit model
- **TON**: Different gas model (compute and storage)

## Compilation Status

⚠️ **Contracts need to be compiled before deployment**

1. Get TON standard library (see `contracts/imports/README.md`)
2. Compile using FunC compiler (see `contracts/README.md`)
3. Generate .boc files for deployment

## Next Steps

1. ✅ Contracts written in FunC
2. ⏳ Get TON standard library
3. ⏳ Compile contracts to .boc files
4. ⏳ Update deployment script
5. ⏳ Deploy to TON testnet

## Notes

- These are simplified implementations for demonstration
- Production contracts should include:
  - Proper signature verification
  - Enhanced error handling
  - Gas optimization
  - Security audits
- Consider using TON's Jetton standard for production tokens




