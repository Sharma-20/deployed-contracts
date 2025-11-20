# TON Standard Library Imports

This directory should contain the TON standard library files.

## Getting the Standard Library

The standard library files are part of the TON repository. To get them:

```bash
# Clone TON repository
git clone --recursive https://github.com/ton-blockchain/ton.git

# Copy stdlib.fc
cp ton/crypto/smartcont/stdlib.fc contracts/imports/

# Copy other needed files if required
cp ton/crypto/smartcont/op-codes.fc contracts/imports/
cp ton/crypto/smartcont/jetton-utils.fc contracts/imports/
```

## Required Files

- **stdlib.fc** - Standard library with common functions
- **op-codes.fc** - Operation codes (for jetton.fc)
- **jetton-utils.fc** - Jetton utilities (for jetton.fc)

## Alternative: Use TON CLI

If you're using `toncli`, it will automatically handle the standard library:

```bash
pip install toncli
toncli build
```

The standard library will be automatically included during compilation.




