import { supabase } from '../lib/supabase';

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'
).replace(/\/$/, '');

export class TripsApiError extends Error {
  constructor(message, status, detail = null) {
    super(message);
    this.name = 'TripsApiError';
    this.status = status;
    this.detail = detail;
  }
}

function formatErrorDetail(detail, fallback) {
  if (typeof detail === 'string' && detail.trim()) return detail;
  if (!Array.isArray(detail)) return fallback;

  const messages = detail
    .map((item) => {
      if (typeof item === 'string') return item;
      const message = (item?.msg || item?.message || '').replace(/^Value error,\s*/, '');
      if (!message) return null;

      const location = Array.isArray(item.loc)
        ? item.loc
            .filter((part) => part !== 'body')
            .map((part) => String(part).replace(/_/g, ' '))
            .join('.')
        : '';
      return location ? `${location}: ${message}` : message;
    })
    .filter(Boolean);

  return messages.length > 0 ? messages.join(' ') : fallback;
}

async function readAccessToken() {
  let sessionResult;
  try {
    sessionResult = await supabase.auth.getSession();
  } catch {
    throw new TripsApiError(
      'Your session is missing or has expired. Please sign in again.',
      401
    );
  }

  const token = sessionResult?.data?.session?.access_token;
  if (sessionResult?.error || typeof token !== 'string' || !token.trim()) {
    throw new TripsApiError(
      'Your session is missing or has expired. Please sign in again.',
      401
    );
  }
  return token;
}

async function apiRequest(path, method = 'GET', body) {
  const token = await readAccessToken();
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new TripsApiError(
      'Could not reach the trips API server. Verify the FastAPI backend is running.',
      0
    );
  }

  if (response.status === 204) {
    return null;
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

  if (!response.ok) {
    const detail = payload?.detail;
    const msg = formatErrorDetail(
      detail,
      `Request failed with status ${response.status}.`
    );
    throw new TripsApiError(msg, response.status, detail ?? null);
  }

  return payload;
}

export function listTrips() {
  return apiRequest('/api/trips', 'GET');
}

export function getTripDetail(tripId) {
  return apiRequest(`/api/trips/${encodeURIComponent(tripId)}`, 'GET');
}

export function generateTrip(payload) {
  return apiRequest('/api/trips/generate', 'POST', payload);
}

export function updateTrip(tripId, payload) {
  return apiRequest(`/api/trips/${encodeURIComponent(tripId)}`, 'PATCH', payload);
}

export function deleteTrip(tripId) {
  return apiRequest(`/api/trips/${encodeURIComponent(tripId)}`, 'DELETE');
}

export function generatePlanB(payload) {
  return apiRequest('/api/trips/plan-b', 'POST', payload);
}

export function getWeatherForecast(location, startDate, endDate) {
  const params = new URLSearchParams({ location });
  if (startDate) params.set('start_date', startDate);
  if (endDate) params.set('end_date', endDate);
  return apiRequest(`/api/weather?${params.toString()}`, 'GET');
}
