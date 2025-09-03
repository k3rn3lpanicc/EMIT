#!/bin/bash

PORTS_FILE="ports.txt"

# Ensure the ports file exists
if [ ! -f "$PORTS_FILE" ]; then
  echo "Error: Ports file ($PORTS_FILE) not found."
  exit 1
fi

# Read the ports into an array (one port per line)
mapfile -t PORTS < "$PORTS_FILE"

if [ ${#PORTS[@]} -eq 0 ]; then
  echo "Error: Ports file is empty. No nodes to start."
  exit 1
fi

mkdir -p node_logs

cleanup() {
    echo "Cleaning up..."
    kill 0
    rm -rf ./node_logs
}
trap cleanup EXIT

for PORT in "${PORTS[@]}"; do
    # Trim whitespace and carriage returns from PORT
    PORT=$(echo "$PORT" | tr -d '[:space:]\r')
    LOG_FILE="node_logs/$PORT.log"
    echo "Starting Hardhat node on port $PORT"
    npx hardhat node --port "$PORT" > "$LOG_FILE" 2>&1 &
done

echo "All nodes started. Logs are stored in node_logs."
wait