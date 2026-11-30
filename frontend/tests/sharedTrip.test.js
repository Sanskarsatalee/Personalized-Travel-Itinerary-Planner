import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createShareUrl,
  hasSharedTripHash,
  readSharedTrip,
} from '../src/services/sharedTrip.js';

const sampleTrip = {
  id: 'private-trip-id',
  user_id: 'private-user-id',
  title: 'Weekend in Sampleville',
  destination_name: 'Sampleville',
  start_date: '2026-12-01',
  end_date: '2026-12-02',
  days_count: 2,
  travelers_count: 2,
  travel_style: 'Culture',
  total_budget: 5000,
  spent_budget: 250,
  status: 'planning',
  days: [{
    day_number: 1,
    day_date: '2026-12-01',
    theme_title: 'Old Town',
    summary: 'Explore on foot.',
    activities: [{
      time_slot: 'Morning',
      activity_title: 'City Museum',
      activity_category: 'Museum',
      location_name: 'Old Town',
      estimated_cost: 250,
      notes: 'Book in advance.',
      sort_order: 0,
      travel_from_previous: {
        distance_km: 4.7,
        duration_minutes: 13,
        source: 'driving',
      },
    }],
  }],
};

test('creates a shareable URL that restores the trip without private owner identifiers', async () => {
  const url = await createShareUrl(sampleTrip, 'https://planner.example/trips');
  const parsed = new URL(url);
  const sharedTrip = await readSharedTrip(parsed.hash);

  assert.equal(hasSharedTripHash(parsed.hash), true);
  assert.equal(parsed.origin, 'https://planner.example');
  assert.equal(sharedTrip.title, sampleTrip.title);
  assert.equal(sharedTrip.days[0].activities[0].travel_from_previous.duration_minutes, 13);
  assert.equal('user_id' in sharedTrip, false);
  assert.equal('id' in sharedTrip, false);
});

test('rejects malformed or incomplete shared itinerary data', async () => {
  await assert.rejects(readSharedTrip('#shared-trip=broken'), /invalid|corrupted/i);
  await assert.rejects(readSharedTrip('#other=value'), /does not contain/i);
});
