# EMIT Frontend

## Overview

EMIT Frontend is the web application interface for the EMIT ecosystem. Built with modern web development technologies, it provides a smooth user experience and a responsive design, ensuring compatibility across a range of devices. The application is developed using React and TypeScript, and leverages Vite for an efficient development workflow and build process. Tailwind CSS is used for styling, which guarantees consistency and ease of customization in appearance.

## Features

- **Modern UI and UX:** A clean and intuitive design that enhances user engagement.
- **Fast and Efficient:** Utilizes Vite for rapid development builds and fast hot module replacement.
- **Responsive Design:** Built to work seamlessly on desktop and mobile devices.
- **Component-Based Architecture:** Modular React components for scalability, reusability, and ease of maintenance.
- **Robust Styling:** Tailwind CSS provides a highly customizable styling solution with utility-first classes.
- **Optimized Asset Management:** Static assets, images, and other resources are managed efficiently for performance.

## Technologies Used

- **React & TypeScript:** For building dynamic and type-safe user interfaces.
- **Vite:** A modern build tool for fast development and optimized production builds.
- **Tailwind CSS:** For streamlined, utility-based styling.
- **ESLint:** Code analysis and linting to maintain code quality and consistency.
- **Docker:** Containerization support for deployment in various environments.

## Installation

### Prerequisites

- Node.js (version 14 or later)
- pnpm (recommended) or npm

### Steps

1. **Clone the Repository and navigate to the project**

   Clone the repository to your local machine:

   ```sh
   cd Emit-Website
   ```

2. **Install Dependencies**

   Navigate to the project directory and install the required packages using pnpm (or npm if preferred):

   ```sh
   pnpm install
   ```

## Development

To start the development server with hot-reloading, run:

```sh
pnpm run dev
```

This command will launch the application in development mode. Changes to the code will be reflected immediately in the browser.

## Production Build

To create a production-optimized build of the application, run:

```sh
pnpm run build
```

After the build is complete, you can serve the static files using your preferred static server. For example, you can use the `serve` package:

```sh
pnpm install -g serve
npx serve dist
```
