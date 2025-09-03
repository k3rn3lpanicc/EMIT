#!/bin/bash

if [ -z "$1" ]; then
    echo "Usage: $0 <number_of_nodes>"
    exit 1
fi

NUM_NODES=$1

node server.js &
bash run.sh $NUM_NODES
