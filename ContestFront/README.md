# EMIT Contest Frontend

This project is the client-side interface for the EMIT Contest platform. It is built using React and bundled with Vite, aimed at delivering a fast, modern, and responsive user experience. The application is designed to work seamlessly with the EMIT backend services, ensuring real-time contest updates, user profile management, and integrated backend communication.

## Overview

The EMIT Contest Frontend application provides a robust and interactive interface for users to participate in emit contest, view their profiles, and interact with various application features. Utilizing a component-based architecture, it ensures high reusability, maintainability, and scalability.

## Key Features

- **Modern UI/UX**: Implements responsive design principles with custom styling via CSS and modern layout techniques, ensuring a consistent and user-friendly experience across devices.
- **Component-Based Architecture**: Developed with React, the project leverages components to separate logic and presentation, which simplifies debugging and future enhancements.
- **Backend Integration**: Contains dedicated modules (e.g., backend-integration.js) to handle API calls and data synchronization with the EMIT backend service, improving data consistency and real-time updates.
- **Efficient Build Process**: Powered by Vite, the project benefits from quick hot module replacement and fast build times, facilitating rapid development cycles.
- **Accessibility and Performance**: Focused on accessibility standards and performance optimization, ensuring that the application is both user-friendly and efficient.

## Installation

1. **Clone the Repository and Navigate to the Directory**

   ```sh
   cd ContestFront
   ```

2. **Install Dependencies**

   Use npm or yarn to install all necessary packages:

   ```sh
   npm install
   ```

   or

   ```sh
   yarn install
   ```

## Running the Application

### Development Mode

For development, run the following command to start the Vite development server with hot module replacement:

```sh
npm run dev
```

This will launch the application and automatically open it in your default browser.

### Production Build

To build the project for production, use:

```sh
npm run build
```

After building, you can serve the static files using any static server. For example, using `serve`:

```sh
npx serve dist
```

## Technical Details

### Architecture and Components

- **React Components**: The UI is divided into reusable components stored under the `src/Components` directory. Each component is designed to handle a specific aspect of the user interface – such as login, profile display, challenge listings, and contest interactions.
- **State Management**: The application leverages React’s state management capabilities alongside context hooks, ensuring efficient and streamlined data flow between components.
- **Styles and Theming**: All styling is maintained under `src/Styles` with a focus on modular, maintainable CSS. The project adopts modern CSS practices to ensure consistency and adherence to design principles.
- **Backend Integration**: The integration with backend services is managed through dedicated scripts (e.g., `src/backend-integration.js`) which handle HTTP requests, authentication tokens, and data parsing.
- **Asset Management**: Images, fonts, and other static assets are organized within the `public` and `src/assets` directories, ensuring a clear separation between static files and dynamic code.
