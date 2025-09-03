#!/bin/bash

sudo apt update

sudo apt install curl

curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash

nvm install 18.17.0

nvm use 18

npm install
