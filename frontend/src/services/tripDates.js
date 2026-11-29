export const MAX_TRIP_DAYS = 14;

export function validateTripDates(startDate, endDate) {
  if (!startDate || !endDate) {
    return { duration: null, error: '' };
  }

  const startTime = Date.parse(`${startDate}T00:00:00Z`);
  const endTime = Date.parse(`${endDate}T00:00:00Z`);
  if (!Number.isFinite(startTime) || !Number.isFinite(endTime)) {
    return { duration: null, error: 'Enter valid start and end dates.' };
  }

  if (endTime < startTime) {
    return { duration: null, error: 'End date cannot be earlier than start date.' };
  }

  const duration = Math.floor((endTime - startTime) / 86_400_000) + 1;
  if (duration > MAX_TRIP_DAYS) {
    return {
      duration,
      error: `Selected dates span ${duration} days; the maximum supported duration is ${MAX_TRIP_DAYS} days. Choose an earlier end date.`,
    };
  }

  return { duration, error: '' };
}
