const MAX_SHARED_TOKEN_LENGTH = 1500000;
const MAX_SHARED_PAYLOAD_BYTES = 1000000;

function toBase64Url(bytes) {
  let binary = '';
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(value) {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
  const binary = atob(padded);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function boundedString(value, maximum = 2000) {
  return typeof value === 'string' ? value.slice(0, maximum) : '';
}

function sharedSnapshot(trip) {
  return {
    title: boundedString(trip.title, 200),
    destination_name: boundedString(trip.destination_name, 150),
    start_date: boundedString(trip.start_date, 20) || null,
    end_date: boundedString(trip.end_date, 20) || null,
    days_count: Number(trip.days_count) || trip.days?.length || 0,
    travelers_count: Number(trip.travelers_count) || 1,
    travel_style: boundedString(trip.travel_style, 100),
    total_budget: Number(trip.total_budget) || 0,
    spent_budget: Number(trip.spent_budget) || 0,
    status: boundedString(trip.status, 30) || 'planning',
    days: (Array.isArray(trip.days) ? trip.days : []).slice(0, 30).map((day) => ({
      day_number: Number(day.day_number) || 1,
      day_date: boundedString(day.day_date, 20) || null,
      theme_title: boundedString(day.theme_title, 200),
      summary: boundedString(day.summary),
      activities: (Array.isArray(day.activities) ? day.activities : [])
        .slice(0, 100)
        .map((activity) => ({
          time_slot: boundedString(activity.time_slot, 30) || 'Activity',
          activity_title: boundedString(activity.activity_title, 200),
          activity_category: boundedString(activity.activity_category, 80),
          location_name: boundedString(activity.location_name, 200),
          estimated_cost: Number(activity.estimated_cost) || 0,
          notes: boundedString(activity.notes, 1000),
          sort_order: Number(activity.sort_order) || 0,
          travel_from_previous: activity.travel_from_previous
            ? {
                distance_km: Number(activity.travel_from_previous.distance_km) || 0,
                duration_minutes:
                  activity.travel_from_previous.duration_minutes !== null &&
                  activity.travel_from_previous.duration_minutes !== undefined &&
                  Number.isFinite(Number(activity.travel_from_previous.duration_minutes))
                  ? Number(activity.travel_from_previous.duration_minutes)
                  : null,
                source: boundedString(activity.travel_from_previous.source, 30),
              }
            : null,
        })),
    })),
  };
}

function validateSharedTrip(value) {
  if (
    !value ||
    typeof value !== 'object' ||
    typeof value.title !== 'string' ||
    typeof value.destination_name !== 'string' ||
    !Array.isArray(value.days) ||
    value.days.length > 30
  ) {
    throw new Error('This shared itinerary link is invalid or incomplete.');
  }
  return sharedSnapshot(value);
}

async function encodeToken(value) {
  const json = JSON.stringify(value);
  const bytes = new TextEncoder().encode(json);
  if (bytes.length > MAX_SHARED_PAYLOAD_BYTES) {
    throw new Error('This itinerary is too large to share as a link.');
  }
  if (typeof CompressionStream === 'function') {
    const stream = new Blob([bytes])
      .stream()
      .pipeThrough(new CompressionStream('gzip'));
    const compressed = new Uint8Array(await new Response(stream).arrayBuffer());
    const token = `gz.${toBase64Url(compressed)}`;
    if (token.length > MAX_SHARED_TOKEN_LENGTH) {
      throw new Error('This itinerary is too large to share as a link.');
    }
    return token;
  }
  const token = `json.${toBase64Url(bytes)}`;
  if (token.length > MAX_SHARED_TOKEN_LENGTH) {
    throw new Error('This itinerary is too large to share as a link.');
  }
  return token;
}

async function readBoundedStream(stream) {
  const reader = stream.getReader();
  const chunks = [];
  let totalLength = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalLength += value.length;
      if (totalLength > MAX_SHARED_PAYLOAD_BYTES) {
        await reader.cancel();
        throw new Error('This shared itinerary exceeds the supported size.');
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const output = new Uint8Array(totalLength);
  let offset = 0;
  chunks.forEach((chunk) => {
    output.set(chunk, offset);
    offset += chunk.length;
  });
  return output;
}

async function decodeToken(token) {
  if (!token || token.length > MAX_SHARED_TOKEN_LENGTH) {
    throw new Error('This shared itinerary link is too large or invalid.');
  }
  const separator = token.indexOf('.');
  if (separator < 0) throw new Error('This shared itinerary link is invalid.');
  const encoding = token.slice(0, separator);
  const bytes = fromBase64Url(token.slice(separator + 1));
  let decodedBytes = bytes;
  if (encoding === 'gz') {
    if (typeof DecompressionStream !== 'function') {
      throw new Error('This browser cannot open compressed itinerary links.');
    }
    const stream = new Blob([bytes])
      .stream()
      .pipeThrough(new DecompressionStream('gzip'));
    decodedBytes = await readBoundedStream(stream);
  } else if (encoding !== 'json') {
    throw new Error('This shared itinerary link uses an unsupported format.');
  } else if (bytes.length > MAX_SHARED_PAYLOAD_BYTES) {
    throw new Error('This shared itinerary exceeds the supported size.');
  }
  return validateSharedTrip(JSON.parse(new TextDecoder().decode(decodedBytes)));
}

export function hasSharedTripHash(hash = window.location.hash) {
  return new URLSearchParams(hash.replace(/^#/, '')).has('shared-trip');
}

export async function createShareUrl(trip, currentUrl = window.location.href) {
  const token = await encodeToken(sharedSnapshot(trip));
  const url = new URL(currentUrl);
  url.hash = `shared-trip=${token}`;
  return url.toString();
}

export async function readSharedTrip(hash = window.location.hash) {
  const token = new URLSearchParams(hash.replace(/^#/, '')).get('shared-trip');
  if (!token) throw new Error('This link does not contain a shared itinerary.');
  try {
    return await decodeToken(token);
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error('This shared itinerary link is corrupted.');
    }
    throw error;
  }
}
