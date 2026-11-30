import assert from 'node:assert/strict';
import test from 'node:test';
import { validateTripDates } from '../src/services/tripDates.js';

test('accepts a matching 14-day inclusive date range', () => {
  assert.deepEqual(validateTripDates('2026-11-30', '2026-12-13'), {
    duration: 14,
    error: '',
  });
});

test('accepts exactly 30 inclusive days', () => {
  assert.deepEqual(validateTripDates('2026-11-30', '2026-12-29'), {
    duration: 30,
    error: '',
  });
});

test('reports the actual duration when the selected range exceeds 30 days', () => {
  assert.deepEqual(validateTripDates('2026-11-30', '2026-12-30'), {
    duration: 31,
    error: 'Selected dates span 31 days; the maximum supported duration is 30 days. Choose an earlier end date.',
  });
});

test('rejects an end date earlier than the start date', () => {
  assert.deepEqual(validateTripDates('2026-11-30', '2026-11-29'), {
    duration: null,
    error: 'End date cannot be earlier than start date.',
  });
});

test('leaves duration manual when either date is unset', () => {
  assert.deepEqual(validateTripDates('2026-11-30', ''), {
    duration: null,
    error: '',
  });
});
