import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig(({ mode }) => {
  // Use base path only for production builds (GitHub Pages)
  // In development, use root path
  const base ='/react-holo/';

  return {
    plugins: [react()],
    base,
    server: {
      fs: {
        // Allow serving files from the project root to access assets
        allow: [resolve(__dirname, '..')]
      }
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
    },
    resolve: {
      alias: {
        'react-holo': resolve(__dirname, '../src'),
        'react-holo': resolve(__dirname, '../src'),
        'react-holo/HoloCard.css': resolve(__dirname, '../src/HoloCard.css'),
        'react-holo/effects.css': resolve(__dirname, '../src/effects.css'),
      },
    },
  };
})

