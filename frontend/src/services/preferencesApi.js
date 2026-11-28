import { supabase } from '../lib/supabase';

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'
).replace(/\/$/, '');

export class PreferencesApiError extends Error {
  constructor(message, status, detail = null) {
    super(message);
    this.name = 'PreferencesApiError';
    this.status = status;
    this.detail = detail;
  }
}

function formatErrorDetail(detail, fallback) {
  if (typeof detail === 'string' && detail.trim()) return detail;
  if (Array.isArray(detail)) {
    const parts = detail
      .map((item) => {
        if (typeof item === 'string') return item;
        const message = item?.msg || item?.message;
        if (!message) return null;
        const loc = Array.isArray(item.loc)
          ? item.loc.filter((part) => part !== 'body').join('.')
          : '';
        return loc ? `${loc}: ${message}` : message;
      })
      .filter(Boolean);
    if (parts.length > 0) return parts.join(' ');
  }
  return fallback;
}

async function readAccessToken() {
  let sessionResult;
  try {
    sessionResult = await supabase.auth.getSession();
  } catch {
    throw new PreferencesApiError(
      'Your session is missing or has expired. Please sign in again.',
      401
    );
  }

  const token = sessionResult?.data?.session?.access_token;
  if (sessionResult?.error || typeof token !== 'string' || !token.trim()) {
    throw new PreferencesApiError(
      'Your session is missing or has expired. Please sign in again.',
      401
    );
  }
  return token;
}

async function request(method, body) {
  const token = await readAccessToken();
  let response;

  try {
    response = await fetch(`${API_BASE_URL}/api/preferences`, {
      method,
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new PreferencesApiError(
      'Could not reach the preferences service. Check that the API server is running.',
      0
    );
  }

  let payload = null;
  const text = await response.text();
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = null;
    }
  }

  if (response.status === 401) {
    throw new PreferencesApiError(
      formatErrorDetail(
        payload?.detail,
        'Your session is missing or has expired. Please sign in again.'
      ),
      401,
      payload?.detail ?? null
    );
  }

  if (response.status === 422) {
    throw new PreferencesApiError(
      formatErrorDetail(payload?.detail, 'Some preference fields are invalid.'),
      422,
      payload?.detail ?? null
    );
  }

  if (!response.ok) {
    throw new PreferencesApiError(
      formatErrorDetail(payload?.detail, 'The preferences request failed.'),
      response.status,
      payload?.detail ?? null
    );
  }

  return payload;
}

export function getPreferences() {
  return request('GET');
}

export function createPreferences(body = {}) {
  return request('POST', body);
}

export function updatePreferences(body) {
  return request('PUT', body);
}

const PREFERENCE_FIELDS = [
  'travel_style',
  'pace_preference',
  'accommodation_type',
  'dietary_preference',
  'preferred_budget_tier',
];

export function preferencesMatch(record, fields) {
  if (!record) return false;
  return PREFERENCE_FIELDS.every((field) => record[field] === fields[field]);
}
