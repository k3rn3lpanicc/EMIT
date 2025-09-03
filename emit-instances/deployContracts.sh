#!/bin/bash

PORTS_FILE="ports.txt"

# Ensure the ports file exists
if [ ! -f "$PORTS_FILE" ]; then
  echo "Error: $PORTS_FILE not found."
  exit 1
fi

# Read each port from the file
while IFS= read -r port || [ -n "$port" ]; do
  # Skip empty lines
  if [ -z "$port" ]; then
    continue
  fi

  RPC_URL="http://127.0.0.1:${port}"
  echo "Deploying contract using RPC URL: ${RPC_URL}"

  # Run the Hardhat deployment command with the custom RPC URL
  CUSTOM_RPC_URL="${RPC_URL}" npx hardhat run deploy/deploy.ts --network custom

  # Optional: add a small delay between deployments if needed
  sleep 1
done < "$PORTS_FILE"

echo "Deployment commands executed for all ports."
