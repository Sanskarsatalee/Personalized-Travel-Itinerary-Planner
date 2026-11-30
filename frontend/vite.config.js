import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Resolve project root directory in an ES Module compatible manner
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function validateProductionEnvironment(env) {
  const errors = [];
  const apiUrl = readHttpsOrigin(env.VITE_API_BASE_URL);
  const supabaseUrl = readHttpsOrigin(env.VITE_SUPABASE_URL);
  const publishableKey = env.VITE_SUPABASE_PUBLISHABLE_KEY || '';

  if (!apiUrl || isLoopbackHost(apiUrl.hostname)) {
    errors.push('VITE_API_BASE_URL must be a deployed HTTPS API URL');
  }
  if (!supabaseUrl || isLoopbackHost(supabaseUrl.hostname) || supabaseUrl.hostname.includes('your-project-ref')) {
    errors.push('VITE_SUPABASE_URL must be a configured HTTPS Supabase URL');
  }
  if (!publishableKey || publishableKey.toLowerCase().includes('your_key_here')) {
    errors.push('VITE_SUPABASE_PUBLISHABLE_KEY must be configured');
  }

  if (errors.length > 0) {
    throw new Error(`Invalid production frontend configuration: ${errors.join('; ')}`);
  }
}

function readHttpsOrigin(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return (
      url.protocol === 'https:' &&
      url.hostname &&
      !url.username &&
      !url.password &&
      !url.search &&
      !url.hash
    )
      ? url
      : null;
  } catch {
    return null;
  }
}

function isLoopbackHost(hostname) {
  const host = hostname.toLowerCase();
  return (
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    /^127(?:\.\d{1,3}){3}$/.test(host) ||
    host === '[::1]' ||
    host === '::1' ||
    host === '[::]'
  );
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, rootDir, '');
  if (mode === 'production') {
    validateProductionEnvironment(env);
  }

  return {
    plugins: [react()],
    // Instruct Vite to read the single root-level .env file
    envDir: rootDir,
    server: {
      port: 5173,
      open: false,
      host: true
    }
  };
});
