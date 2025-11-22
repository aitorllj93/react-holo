# react-holo Documentation

This directory contains the documentation site for react-holo, built with Vite and React.

## Development

To run the documentation site locally:

```bash
# Install dependencies
npm install

# Build the library first (from project root)
cd ..
npm run build
cd docs

# Start development server
npm run dev
```

The site will be available at `http://localhost:5173`

## Building for Production

```bash
# Build the library first (from project root)
cd ..
npm run build
cd docs

# Build the documentation
npm run build
```

The built files will be in the `dist` directory.

## Deployment

The documentation is automatically deployed to GitHub Pages via GitHub Actions when changes are pushed to the `main` branch.

The workflow is configured in `.github/workflows/deploy-docs.yml`.

## Structure

- `src/` - React components and styles
- `src/components/` - Documentation components
- `src/utils/` - Utility functions
- `public/` - Static assets
- `index.html` - HTML entry point
- `vite.config.js` - Vite configuration

