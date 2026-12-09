# VivahBio Studio

A structured React and Vite web application with Tailwind CSS, Capacitor configuration, and deployment settings.

## Features

- Responsive React interface
- Vite development and build tooling
- Tailwind CSS and PostCSS styling
- Vercel deployment configuration
- Capacitor configuration for mobile packaging

## Project structure

```text
.
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── capacitor.config.json
├── vercel.json
├── .gitignore
└── README.md
```

## Getting started

### Requirements

- Node.js 18 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Open the local URL displayed by Vite.

### Production build

```bash
npm run build
npm run preview
```

## Deployment

The repository includes a `vercel.json` file for Vercel deployment. Connect the repository to Vercel and configure the production build before deployment.

## Mobile packaging

Capacitor configuration is included in `capacitor.config.json`. Use it as a starting point for generating native mobile projects after installing the required dependencies.

## Cleanup and organization

The original source archive should not be kept in the repository after extraction. Generated folders such as `node_modules`, build output, local environment files, and platform-specific build artifacts should be ignored.
