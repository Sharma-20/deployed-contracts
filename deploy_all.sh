#!/bin/bash

# Load environment variables
source .env

# Array of networks to deploy to
networks=(
  "ethereumSepolia"
  "polygonAmoy"
  "optimismSepolia"
  "arbitrumSepolia"
  "avalancheFuji"
  "scrollSepolia"
  "zkSyncSepolia"
  "mantleSepolia"
  "blastSepolia"
  "celoSepolia"
)

echo "Starting deployment to all networks..."

for network in "${networks[@]}"
do
  echo "--------------------------------------------------"
  echo "Deploying to $network..."
  echo "--------------------------------------------------"
  
  # Run deployment script
  npx hardhat run scripts/deploy.js --network $network
  
  if [ $? -eq 0 ]; then
    echo "✅ Deployment to $network successful!"
  else
    echo "❌ Deployment to $network failed."
  fi
  
  echo ""
  sleep 2 # Wait a bit between deployments
done

echo "--------------------------------------------------"
echo "Deploying to TRON Nile (using TronBox)..."
echo "--------------------------------------------------"
npx tronbox migrate --network nile

if [ $? -eq 0 ]; then
  echo "✅ Deployment to TRON Nile successful!"
else
  echo "❌ Deployment to TRON Nile failed."
fi

echo "--------------------------------------------------"
echo "All deployments completed."

