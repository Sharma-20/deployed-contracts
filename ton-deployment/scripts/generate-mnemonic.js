const bip39 = require("bip39");

function main() {
  console.log("\n=== Generating TON Mnemonic ===\n");
  
  // Generate a 24-word mnemonic (256 bits of entropy, standard for TON)
  const mnemonic = bip39.generateMnemonic(256);
  
  console.log("Generated 24-word mnemonic:");
  console.log(mnemonic);
  console.log("\n⚠️  IMPORTANT: Save this mnemonic securely!");
  console.log("Add it to your .env file as:");
  console.log(`TON_MNEMONIC="${mnemonic}"`);
  console.log("\nThis mnemonic will be used to create your TON wallet.");
}

try {
  main();
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}

