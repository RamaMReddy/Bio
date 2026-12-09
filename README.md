# VivahBio Studio

A web application packaged for deployment, with a companion Capacitor configuration for mobile builds.

> **Repository status:** The application is currently supplied as `vivahbio-studio-deploy-ready.zip`. The source files have not yet been extracted into the repository, so the commands and structure below describe the contents of that archive rather than an already-installed project.

## Project at a glance

- **Web app:** React with Vite
- **Styling:** Tailwind CSS and PostCSS
- **Deployment:** Vercel configuration included
- **Mobile packaging:** Capacitor configuration included

## Get started

1. Download and extract `vivahbio-studio-deploy-ready.zip`.
2. Open a terminal in the extracted project directory.
3. Install dependencies and start the development server:

   ```bash
   npm install
   npm run dev
   ```

4. Follow the Vite output to open the app in your browser.

To create a production build, run:

```bash
npm run build
```

The archive also includes `vercel.json` for Vercel deployment. Review the project scripts and deployment settings before publishing.

## Source layout in the archive

```text
.
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
├── capacitor.config.json
└── src/
    ├── App.jsx
    ├── main.jsx
    └── index.css
```

## Mobile builds

The included Capacitor configuration is a starting point for packaging the web app as a mobile application. After installing dependencies, consult the Capacitor documentation and the project scripts to add or sync the native iOS and Android platforms.

## Deployment checklist

- Run the production build and resolve any errors.
- Check that the app works on mobile and desktop screen sizes.
- Confirm the Vercel build command and output directory match the Vite configuration.
- Review environment variables and avoid committing secrets.
- Test the deployed site before sharing it.

## Repository contents

At present, this repository contains the deployment-ready ZIP and this README. Extracting the source into tracked folders will make the app easier to review, maintain, and contribute to.
