import assert from 'node:assert/strict';
import test from 'node:test';
import { buildItineraryText } from '../src/services/itineraryExport.js';

test('exports trip dates, daily activities, and route estimates in text format', () => {
  const text = buildItineraryText({
    title: 'Weekend in Sampleville',
    destination_name: 'Sampleville',
    start_date: '2026-12-01',
    end_date: '2026-12-02',
    days_count: 2,
    travelers_count: 2,
    total_budget: 5000,
    travel_style: 'Culture',
    days: [{
      day_number: 1,
      day_date: '2026-12-01',
      theme_title: 'Old Town',
      summary: 'Explore on foot.',
      activities: [
        {
          time_slot: 'Morning',
          activity_title: 'City Museum',
          location_name: 'Old Town',
          estimated_cost: 250,
        },
        {
          time_slot: 'Afternoon',
          activity_title: 'Riverside Park',
          location_name: 'River Quarter',
          estimated_cost: 0,
          travel_from_previous: {
            distance_km: 4.7,
            duration_minutes: 13,
            source: 'driving',
          },
        },
      ],
    }],
  });

  assert.match(text, /Dates: 2026-12-01 to 2026-12-02/);
  assert.match(text, /DAY 1: Old Town/);
  assert.match(text, /City Museum/);
  assert.match(text, /Riverside Park/);
  assert.match(text, /4\.7 km driving, approx\. 13 min/);
});

test('clearly marks straight-line distance when driving time is unavailable', () => {
  const text = buildItineraryText({
    destination_name: 'Sampleville',
    days: [{
      day_number: 1,
      activities: [{
        activity_title: 'Walk',
        time_slot: 'Morning',
        travel_from_previous: {
          distance_km: 2.2,
          duration_minutes: null,
          source: 'straight-line',
        },
      }],
    }],
  });

  assert.match(text, /2\.2 km straight-line; driving time unavailable/);
});
