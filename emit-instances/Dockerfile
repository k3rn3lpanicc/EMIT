# Use an official Node.js image as the base image
FROM node:18

RUN apt-get update && apt-get install -y net-tools

# Set the working directory in the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json first for dependency installation
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application files into the container
COPY . .

RUN chmod +x run.sh

# Make the entrypoint script executable
RUN chmod +x entrypoint.sh

# Expose all ports from 1025 to 65000
EXPOSE 1025-65000

# Run the entrypoint script with the number of nodes as an argument
ENTRYPOINT ["./entrypoint.sh"]
