#!/bin/bash

if [ -z "$1" ]; then
    echo "Usage: $0 <number_of_nodes>"
    exit 1
fi

NUM_NODES=$1
BASE_PORT=25001
MAX_PORTS=12
END_PORT=$((BASE_PORT + MAX_PORTS - 1))
mkdir -p node_logs

# Check if requested nodes exceed available ports
if [ "$NUM_NODES" -gt "$MAX_PORTS" ]; then
    echo "Error: Requested $NUM_NODES nodes, but only $MAX_PORTS ports available (25001-25012)"
    exit 1
fi

cleanup() {
    echo "Cleaning up..."
    kill 0
    rm -rf node_logs ports.txt
}
trap cleanup EXIT

# Assign ports sequentially from 25001 to 25012
for ((i = 0; i < NUM_NODES; i++)); do
    PORT=$((BASE_PORT + i))
    # Check if port is already in use by the system
    if netstat -tuln | grep -q ":$PORT "; then
        echo "Error: Port $PORT is already in use by another process"
        exit 1
    fi
    LOG_FILE="node_logs/$PORT.log"
    echo "Starting Hardhat node on port $PORT"
    echo "$PORT" >> ports.txt
    npx hardhat node --port "$PORT" > "$LOG_FILE" --hostname 0.0.0.0 2>&1 &
done

echo "All nodes started. Logs are stored in node_logs."
wait