# EMIT Backend

This project is the backend API for EMIT, built using [NestJS](https://nestjs.com/). It serves as the backend of EMIT-Judge.

## Overview

The EMIT Backend application is designed to provide a robust and scalable API platform. It leverages the powerful NestJS framework, which combines the flexibility of Express with a modular, service-oriented design. The application includes modules for user authentication, blockchain monitoring, and task execution, facilitating secure and efficient communication between the client interfaces and the underlying blockchain network.

## Key Features

- **Modular Architecture**: Organized into distinct modules such as authentication, blockchain monitoring, and task services to enhance maintainability and scalability.
- **Authentication**: Secure user authentication using JWT, with guard mechanisms and dedicated controllers to manage login and user sessions.
- **Blockchain Monitoring**: Monitors blockchain activity through a dedicated module, interfacing with smart contract resources provided in the project. This ensures that blockchain interactions are tracked and managed efficiently.
- **Task Management**: Includes services to handle background tasks and operations, contributing to the overall reliability of the system.
- **Docker Support**: Containerized setup for easier deployment and environment consistency.

## Prerequisites

Before setting up the project, ensure you have the following installed:

- Node.js (>=14.x)
- npm or yarn
- Docker (if you intend to use containerized deployment)

## Installation

1. **Clone the Repository**

After cloning the repository, navigate to the project directory:

```sh
cd Backend
```

2. **Install Dependencies**

   Use npm or yarn to install the project dependencies:

   ```sh
   npm install
   ```

   or

   ```sh
   yarn install
   ```

3. **Environment Configuration**

   Create a `.env` file in the root directory of the project. This file should contain all necessary environment variables such as database connection strings, JWT secrets, and other configuration settings required by the backend.

   Example .env:

  ```.env
  DATABASE_URL=
  WALLET_ADDRESS=
  PRIVATE_KEY=
  PORTS=<>
  SECRET_KEY=
  CONTRACTS=
  ```

## Running the Application

### Development Mode

To run the application in development mode with hot reload:

```sh
npm run start:dev
```

### Production Mode

Build the project and run in production mode:

```sh
npm run build
npm run start:prod
```

## Additional Details

- **Authentication Module**: The auth module handles user login, JWT token creation, and validation. Guards are implemented to protect API endpoints from unauthorized access.
- **Blockchain Monitor**: Monitors blockchain interactions using custom scripts and schemas. This feature ensures that events related to user activity on the blockchain are captured and processed.
- **Task Service**: Provides background job processing to handle asynchronous operations, which is critical for offloading intensive tasks and maintaining API responsiveness.

## Architecture and Modules

The application is built on the NestJS framework and employs a modular architecture. This structure ensures that each module encapsulates its own responsibilities, promoting easier scalability and maintainability:

### Auth Module

- **JWT-based Authentication**: Implements token generation, validation, and renewal mechanisms.
- **Guards and Interceptors**: Protects sensitive routes and ensures that incoming requests are properly authenticated and authorized.
- **DTOs and Validation**: Uses data transfer objects for robust input validation, minimizing the risk of invalid data processing.

### Blockchain Monitoring Module

- **Event-Driven Design**: Listens to blockchain events and handles them in near-real time, ensuring that the state of the blockchain is accurately reflected in the application.
- **Schema Enforcement**: Utilizes predefined schemas located in `src/blockchain-monitor/schema` to validate and process blockchain data consistently.
- **Data Persistence**: Integrates with a database system to store and manage blockchain events for historical analysis and audit purposes.

### Task Service Module

- **Asynchronous Processing**: Manages long-running tasks and background jobs without blocking the main thread, ensuring smooth operation of core API functions.
- **Robust Logging**: Implements detailed logging mechanisms to track task progress, errors, and performance metrics.
- **Scalable Job Queues**: Designed to integrate with external job queue systems if needed, allowing for easy scaling of task processing capabilities.

## Logging, Error Handling, and Security

- **Centralized Logging**: The application uses centralized logging to capture and analyze error reports and system metrics, which is crucial for debugging and monitoring performance.
- **Global Exception Filters**: NestJS global exception filters ensure that runtime errors are caught and handled uniformly.
- **Data Validation and Sanitization**: Input data is rigorously validated and sanitized, reducing the risk of injection attacks and ensuring data integrity.
- **Security Best Practices**: Implements secure JWT tokens, HTTPS, and other security mechanisms to protect user data and ensure safe operation.
