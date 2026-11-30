const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search';
const OSRM_URL = 'https://router.project-osrm.org/route/v1/driving';
const LOCATION_CACHE = new Map();
const TIME_SLOT_ORDER = ['Morning', 'Afternoon', 'Evening', 'Night'];

const wait = (milliseconds) =>
  new Promise((resolve) => window.setTimeout(resolve, milliseconds));

function haversineDistanceKm(first, second) {
  const radians = (degrees) => (degrees * Math.PI) / 180;
  const latitudeDelta = radians(second.latitude - first.latitude);
  const longitudeDelta = radians(second.longitude - first.longitude);
  const latitude1 = radians(first.latitude);
  const latitude2 = radians(second.latitude);
  const arc =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(latitude1) *
      Math.cos(latitude2) *
      Math.sin(longitudeDelta / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(arc), Math.sqrt(1 - arc));
}

export function optimizeActivityOrder(activities, coordinatesByIndex) {
  const entries = activities.map((activity, index) => ({
    activity,
    index,
    coordinates: coordinatesByIndex.get(index) || null,
  }));
  if (entries.some((entry) => !entry.coordinates)) return entries;

  entries.sort((first, second) => {
    const firstSlot = TIME_SLOT_ORDER.indexOf(first.activity.time_slot);
    const secondSlot = TIME_SLOT_ORDER.indexOf(second.activity.time_slot);
    const firstRank = firstSlot < 0 ? TIME_SLOT_ORDER.length : firstSlot;
    const secondRank = secondSlot < 0 ? TIME_SLOT_ORDER.length : secondSlot;
    return firstRank - secondRank || first.index - second.index;
  });

  const ordered = [];
  let previousCoordinates = null;
  for (let cursor = 0; cursor < entries.length;) {
    let end = cursor + 1;
    while (
      end < entries.length &&
      entries[end].activity.time_slot === entries[cursor].activity.time_slot
    ) {
      end += 1;
    }

    const group = entries.slice(cursor, end);
    if (group.length > 1 && group.every((entry) => entry.coordinates)) {
      const remaining = group.slice();
      const sequence = [];
      let currentCoordinates = previousCoordinates;

      while (remaining.length > 0) {
        let closestIndex = 0;
        if (currentCoordinates) {
          for (let index = 1; index < remaining.length; index += 1) {
            if (
              haversineDistanceKm(currentCoordinates, remaining[index].coordinates) <
              haversineDistanceKm(currentCoordinates, remaining[closestIndex].coordinates)
            ) {
              closestIndex = index;
            }
          }
        }
        const [next] = remaining.splice(closestIndex, 1);
        sequence.push(next);
        currentCoordinates = next.coordinates;
      }

      ordered.push(...sequence);
      previousCoordinates = sequence[sequence.length - 1].coordinates;
    } else {
      ordered.push(...group);
      previousCoordinates = group[group.length - 1].coordinates;
    }
    cursor = end;
  }

  return ordered;
}

async function requestJson(url, fetchImpl) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetchImpl(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`Location service returned HTTP ${response.status}.`);
    }
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

function activityLocation(activity, destination) {
  const location = (activity.location_name || activity.activity_title || '').trim();
  if (!location) return '';
  return location.toLowerCase().includes(destination.toLowerCase())
    ? location
    : `${location}, ${destination}`;
}

function getCoordinates(value) {
  const latitude = Number(value?.latitude ?? value?.lat);
  const longitude = Number(value?.longitude ?? value?.lon ?? value?.lng);
  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    return null;
  }
  return { latitude, longitude };
}

async function geocodeLocation(query, destination, fetchImpl) {
  const url = new URL(NOMINATIM_URL);
  url.searchParams.set('format', 'jsonv2');
  url.searchParams.set('limit', '1');
  url.searchParams.set('q', query);
  const results = await requestJson(url, fetchImpl);
  const first = Array.isArray(results) ? results[0] : null;
  const coordinates = getCoordinates(first);
  const displayName = first?.display_name || '';
  if (
    !coordinates ||
    !displayName.toLowerCase().includes(destination.toLowerCase())
  ) {
    return null;
  }
  return coordinates;
}

async function getRoadLegs(entries, fetchImpl) {
  const coordinates = entries
    .map((entry) => `${entry.coordinates.longitude},${entry.coordinates.latitude}`)
    .join(';');
  const url = `${OSRM_URL}/${coordinates}?overview=false&steps=false`;
  const result = await requestJson(url, fetchImpl);
  if (result.code !== 'Ok' || !Array.isArray(result.routes?.[0]?.legs)) {
    throw new Error('No driving route was returned.');
  }
  return result.routes[0].legs;
}

function makeTravelEstimate(distanceMeters, durationSeconds, source) {
  return {
    distance_km: Math.round((distanceMeters / 1000) * 10) / 10,
    duration_minutes:
      durationSeconds === null ? null : Math.max(1, Math.round(durationSeconds / 60)),
    source,
  };
}

export async function optimizeTripRoutes(
  trip,
  { fetchImpl = fetch, delay = wait } = {}
) {
  const destination = (trip?.destination_name || '').trim();
  const sourceDays = Array.isArray(trip?.days) ? trip.days : [];
  const locations = new Map();
  sourceDays.forEach((day) => {
    (day.activities || []).forEach((activity) => {
      const query = activityLocation(activity, destination);
      if (query && !locations.has(query)) locations.set(query, null);
    });
  });

  let geocodingFailures = 0;
  let requestCount = 0;
  for (const [query] of locations) {
    const cached = LOCATION_CACHE.get(query);
    if (cached) {
      locations.set(query, cached);
      continue;
    }
    if (requestCount > 0) await delay(1100);
    requestCount += 1;
    try {
      const coordinates = await geocodeLocation(query, destination, fetchImpl);
      locations.set(query, coordinates);
      if (coordinates) LOCATION_CACHE.set(query, coordinates);
    } catch {
      geocodingFailures += 1;
    }
  }

  let resolvedStops = 0;
  let unresolvedStops = 0;
  let routeFailures = 0;
  let estimatedLegs = 0;

  const days = [];
  for (const day of sourceDays) {
    const activities = day.activities || [];
    const coordinatesByIndex = new Map();
    activities.forEach((activity, index) => {
      const coordinates =
        getCoordinates(activity.coordinates) ||
        getCoordinates({
          latitude: activity.latitude,
          longitude: activity.longitude,
        }) ||
        locations.get(activityLocation(activity, destination));
      if (coordinates) {
        coordinatesByIndex.set(index, coordinates);
        resolvedStops += 1;
      } else {
        unresolvedStops += 1;
      }
    });

    const ordered = optimizeActivityOrder(activities, coordinatesByIndex);
    const travelByEntry = new Map();
    let cursor = 0;
    while (cursor < ordered.length) {
      if (!ordered[cursor].coordinates) {
        cursor += 1;
        continue;
      }
      let end = cursor + 1;
      while (end < ordered.length && ordered[end].coordinates) end += 1;
      const run = ordered.slice(cursor, end);

      if (run.length > 1) {
        try {
          const legs = await getRoadLegs(run, fetchImpl);
          if (legs.length !== run.length - 1) {
            throw new Error('The driving route returned an incomplete set of legs.');
          }
          legs.forEach((leg, index) => {
            travelByEntry.set(
              run[index + 1],
              makeTravelEstimate(leg.distance, leg.duration, 'driving')
            );
            estimatedLegs += 1;
          });
        } catch {
          routeFailures += 1;
          for (let index = 0; index < run.length - 1; index += 1) {
            travelByEntry.set(
              run[index + 1],
              makeTravelEstimate(
                haversineDistanceKm(
                  run[index].coordinates,
                  run[index + 1].coordinates
                ) * 1000,
                null,
                'straight-line'
              )
            );
            estimatedLegs += 1;
          }
        }
      }
      cursor = end;
    }

    days.push({
      ...day,
      activities: ordered.map((entry) => ({
        ...entry.activity,
        travel_from_previous: travelByEntry.get(entry),
      })),
    });
  }

  let message = '';
  if (resolvedStops === 0) {
    message =
      geocodingFailures > 0
        ? 'Location lookup is unavailable. The saved activity order is unchanged and no travel estimates are shown.'
        : 'No reliable activity locations were found. The saved activity order is unchanged and no travel estimates are shown.';
  } else {
    const notices = [];
    if (unresolvedStops > 0) {
      notices.push(
        `${unresolvedStops} stop(s) could not be located; their order is retained and estimates are omitted.`
      );
    }
    if (routeFailures > 0) {
      notices.push(
        'Driving routes were unavailable for some legs; straight-line distances are shown without travel times.'
      );
    }
    if (estimatedLegs === 0) {
      notices.push('No consecutive mapped stops were available to estimate travel.');
    }
    message = notices.join(' ');
  }

  return {
    days,
    message,
    resolvedStops,
    unresolvedStops,
    estimatedLegs,
  };
}
