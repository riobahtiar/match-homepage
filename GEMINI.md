# Gemini Documentation

This document provides an overview of the Jodoh homepage project, its structure, and how to get started with development.

## Project Overview

This project is the homepage for Jodoh, a web application. It is a static website built with Astro, a modern front-end framework for building fast, content-focused websites.

## Technologies

The following technologies are used in this project:

*   **[Astro](https://astro.build/):** The core framework for building the website.
*   **[Tailwind CSS](https://tailwindcss.com/):** A utility-first CSS framework for styling.
*   **[TypeScript](https://www.typescriptlang.org/):** For type-safe JavaScript.
*   **[Partytown](https://partytown.builder.io/):** For off-loading third-party scripts to a web worker.
*   **[Sitemap](https://www.sitemaps.org/):** For generating a sitemap to improve SEO.
*   **[Cloudflare](https://www.cloudflare.com/):** For deployment.

## Getting Started

To get started with the project, follow these steps:

1.  **Install dependencies:**

    ```bash
    npm install
    ```

2.  **Run the development server:**

    ```bash
    npm run dev
    ```

    This will start a development server at `http://localhost:4321`.

## Project Structure

The project has the following directory structure:

```
.
├── public/
│   └── favicon.svg
└── src/
    ├── assets/
    ├── components/
    ├── layouts/
    ├── pages/
    └── styles/
```

*   `public/`: Contains static assets that are not processed by the build pipeline.
*   `src/`: Contains the source code of the website.
*   `src/assets/`: Contains assets like images and fonts.
*   `src/components/`: Contains reusable Astro components.
*   `src/layouts/`: Contains layout components for pages.
*   `src/pages/`: Contains the pages of the website.
*   `src/styles/`: Contains global styles.

## Available Scripts

The following scripts are available in the `package.json` file:

*   `npm run dev`: Starts the development server.
*   `npm run build`: Builds the website for production.
*   `npm run preview`: Previews the production build locally.
*   `npm run astro`: Provides access to the Astro CLI.
