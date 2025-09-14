# Project Documentation

## Introduction

This document provides an overview of the project, its structure, and how to get started with development.

This project is a modern web application built with Next.js, TypeScript, and Firebase. It appears to be a platform for a community or organization, with features for managing members, applications, and content. The platform also includes functionality related to a podcast, such as guest onboarding and questionnaires.

## Features

*   **User Management:** Handles user applications and different member categories.
*   **Content-Rich Pages:** A variety of pages for different purposes, including "About", "Methodology", "Network", "Institute", and more.
*   **Podcast Integration:** Features for managing podcast guests, including onboarding and questionnaires.
*   **Component-Based Architecture:** Built with a rich set of reusable UI components.
*   **Firebase Integration:** Utilizes Firebase for backend services.
*   **Genkit AI:** Includes AI-powered features using Genkit.

## Getting Started

To get started with the development of this project, you'''ll need to have Node.js and npm (or yarn) installed on your machine.

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    ```
2.  **Install dependencies:**
    ```bash
    cd <project-directory>
    npm install
    ```
3.  **Set up environment variables:**
    Create a `.env.local` file in the root of the project and add the necessary Firebase configuration and other environment variables. You can refer to `src/lib/firebaseConfig.json` for the required Firebase config keys.
4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Folder Structure

The project follows a standard Next.js project structure. Here'''s a brief overview of the key directories:

*   `src/app`: Contains the pages of the application. Each folder in this directory corresponds to a route.
*   `src/components`: Contains reusable React components used throughout the application.
*   `src/lib`: Contains utility functions and library initializations, including Firebase and Google Sheets integration.
*   `src/hooks`: Contains custom React hooks.
*   `src/ai`: Contains code related to AI features, including Genkit flows.
*   `docs`: Contains project documentation.
*   `public`: Contains static assets like images and fonts.

## Contributing

Contributions are welcome! Please follow the existing code style and submit a pull request for any changes.

## License

This project is licensed under the MIT License. See the `LICENSE` file for more details.
