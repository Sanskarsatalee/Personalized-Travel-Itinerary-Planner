import assert from 'node:assert/strict';
import test from 'node:test';
import { validateProductionEnvironment } from '../vite.config.js';

const productionEnvironment = {
  VITE_API_BASE_URL: 'https://api.planner.example',
  VITE_SUPABASE_URL: 'https://planner-project.supabase.co',
  VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_configured_key',
};

test('accepts complete production frontend configuration', () => {
  assert.doesNotThrow(() => validateProductionEnvironment(productionEnvironment));
});

test('rejects localhost API URLs and placeholder Supabase configuration', () => {
  assert.throws(
    () => validateProductionEnvironment({
      ...productionEnvironment,
      VITE_API_BASE_URL: 'http://localhost:8000',
      VITE_SUPABASE_URL: 'https://your-project-ref.supabase.co',
      VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_your_key_here',
    }),
    /VITE_API_BASE_URL.*VITE_SUPABASE_URL.*VITE_SUPABASE_PUBLISHABLE_KEY/
  );
});
