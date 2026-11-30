function formatTravelEstimate(estimate) {
  if (!estimate || !Number.isFinite(Number(estimate.distance_km))) return '';
  const distance = `${Number(estimate.distance_km).toFixed(1)} km`;
  if (estimate.source === 'straight-line' || !Number.isFinite(Number(estimate.duration_minutes))) {
    return `Approx. ${distance} straight-line; driving time unavailable.`;
  }
  return `${distance} driving, approx. ${Math.round(Number(estimate.duration_minutes))} min.`;
}

export function buildItineraryText(trip) {
  const days = Array.isArray(trip.days) ? trip.days : [];
  const totalEstimatedSpend = days.reduce(
    (sum, day) =>
      sum +
      (day.activities || []).reduce(
        (daySum, activity) => daySum + Number(activity.estimated_cost || 0),
        0
      ),
    0
  );
  const lines = [
    'PERSONALIZED TRAVEL ITINERARY PLANNER',
    '====================================',
    `Trip: ${trip.title || 'Untitled trip'}`,
    `Destination: ${trip.destination_name || 'Not specified'}`,
    `Duration: ${trip.days_count || days.length} Days | Travelers: ${trip.travelers_count || 1}`,
    trip.start_date
      ? `Dates: ${trip.start_date} to ${trip.end_date || trip.start_date}`
      : 'Dates: Flexible',
    `Status: ${trip.status || 'planning'}`,
    `Travel Style: ${trip.travel_style || 'Custom'}`,
    `Allocated Budget: ${Number(trip.total_budget || 0).toFixed(0)} | Est. Activity Spend: ${totalEstimatedSpend.toFixed(0)}`,
    '',
  ];

  days.forEach((day) => {
    lines.push(`DAY ${day.day_number}: ${day.theme_title || ''}`.trimEnd());
    if (day.day_date) lines.push(`  Date: ${day.day_date}`);
    if (day.summary) lines.push(`  ${day.summary}`);
    (day.activities || []).forEach((activity, index) => {
      lines.push(
        `  ${index + 1}. [${activity.time_slot || 'Activity'}] ${activity.activity_title} — ${activity.location_name || trip.destination_name} (Est. Cost: ${Number(activity.estimated_cost || 0).toFixed(0)})`
      );
      const travel = formatTravelEstimate(activity.travel_from_previous);
      if (travel) lines.push(`     Travel from previous stop: ${travel}`);
      if (activity.notes) lines.push(`     Note: ${activity.notes}`);
    });
    lines.push('');
  });

  return lines.join('\n');
}
