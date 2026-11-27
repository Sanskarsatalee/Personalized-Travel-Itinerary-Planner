import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Resolve project root directory in an ES Module compatible manner
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Instruct Vite to read the single root-level .env file
  envDir: rootDir,
  server: {
    port: 5173,
    open: false,
    host: true
  }
});
