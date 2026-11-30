import assert from 'node:assert/strict';
import test from 'node:test';
import {
  optimizeActivityOrder,
  optimizeTripRoutes,
} from '../src/services/routePlanner.js';

test('orders mapped activities by proximity without crossing time slots', () => {
  const activities = [
    { activity_title: 'Morning stop', time_slot: 'Morning' },
    { activity_title: 'Far afternoon stop', time_slot: 'Afternoon' },
    { activity_title: 'Near afternoon stop', time_slot: 'Afternoon' },
    { activity_title: 'Evening stop', time_slot: 'Evening' },
  ];
  const coordinates = new Map([
    [0, { latitude: 0, longitude: 0 }],
    [1, { latitude: 0, longitude: 2 }],
    [2, { latitude: 0, longitude: 0.2 }],
    [3, { latitude: 0, longitude: 0.1 }],
  ]);

  assert.deepEqual(
    optimizeActivityOrder(activities, coordinates).map(({ activity }) => activity.activity_title),
    ['Morning stop', 'Near afternoon stop', 'Far afternoon stop', 'Evening stop']
  );
});

test('geocodes and optimizes stops, then attaches driving distances and durations', async () => {
  const trip = {
    destination_name: 'Sampleville Route Test',
    days: [{
      day_number: 1,
      activities: [
        { activity_title: 'Central Cafe', location_name: 'Central Cafe, Sampleville Route Test', time_slot: 'Morning' },
        { activity_title: 'Far Temple', location_name: 'Far Temple, Sampleville Route Test', time_slot: 'Afternoon' },
        { activity_title: 'Near Park', location_name: 'Near Park, Sampleville Route Test', time_slot: 'Afternoon' },
      ],
    }],
  };
  const coordinates = {
    'Central Cafe': { lat: '0', lon: '0' },
    'Far Temple': { lat: '0', lon: '2' },
    'Near Park': { lat: '0', lon: '0.2' },
  };
  const fetchImpl = async (input) => {
    const url = new URL(input);
    if (url.hostname === 'nominatim.openstreetmap.org') {
      const location = url.searchParams.get('q').split(',')[0];
      return {
        ok: true,
        json: async () => [{
          ...coordinates[location],
          display_name: `${location}, Sampleville Route Test`,
        }],
      };
    }
    assert.equal(url.hostname, 'router.project-osrm.org');
    return {
      ok: true,
      json: async () => ({
        code: 'Ok',
        routes: [{
          legs: [
            { distance: 5200, duration: 360 },
            { distance: 18000, duration: 1200 },
          ],
        }],
      }),
    };
  };

  const result = await optimizeTripRoutes(trip, { fetchImpl, delay: async () => {} });
  const activities = result.days[0].activities;

  assert.deepEqual(
    activities.map((activity) => activity.activity_title),
    ['Central Cafe', 'Near Park', 'Far Temple']
  );
  assert.equal(activities[1].travel_from_previous.distance_km, 5.2);
  assert.equal(activities[1].travel_from_previous.duration_minutes, 6);
  assert.equal(activities[1].travel_from_previous.source, 'driving');
  assert.equal(activities[2].travel_from_previous.duration_minutes, 20);
  assert.equal(result.estimatedLegs, 2);
});

test('keeps saved order and reports when location lookup is unavailable', async () => {
  const trip = {
    destination_name: 'No Match Test',
    days: [{
      day_number: 1,
      activities: [
        { activity_title: 'Second', location_name: 'Second place, No Match Test', time_slot: 'Afternoon' },
        { activity_title: 'First', location_name: 'First place, No Match Test', time_slot: 'Morning' },
      ],
    }],
  };
  const result = await optimizeTripRoutes(trip, {
    fetchImpl: async () => ({ ok: true, json: async () => [] }),
    delay: async () => {},
  });

  assert.deepEqual(
    result.days[0].activities.map((activity) => activity.activity_title),
    ['Second', 'First']
  );
  assert.match(result.message, /No reliable activity locations/);
  assert.equal(result.estimatedLegs, 0);
});

test('falls back to straight-line distance without inventing a driving duration', async () => {
  const trip = {
    destination_name: 'Road Failure Test',
    days: [{
      day_number: 1,
      activities: [
        { activity_title: 'One', location_name: 'One, Road Failure Test', time_slot: 'Morning' },
        { activity_title: 'Two', location_name: 'Two, Road Failure Test', time_slot: 'Afternoon' },
      ],
    }],
  };
  const fetchImpl = async (input) => {
    const url = new URL(input);
    if (url.hostname === 'nominatim.openstreetmap.org') {
      const name = url.searchParams.get('q').split(',')[0];
      return {
        ok: true,
        json: async () => [{
          lat: '0',
          lon: name === 'One' ? '0' : '1',
          display_name: `${name}, Road Failure Test`,
        }],
      };
    }
    return { ok: false, status: 503, json: async () => ({}) };
  };

  const result = await optimizeTripRoutes(trip, { fetchImpl, delay: async () => {} });
  const leg = result.days[0].activities[1].travel_from_previous;

  assert.equal(leg.source, 'straight-line');
  assert.equal(leg.duration_minutes, null);
  assert.match(result.message, /straight-line distances/);
});
