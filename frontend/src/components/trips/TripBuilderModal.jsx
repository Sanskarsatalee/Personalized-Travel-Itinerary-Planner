import React, { useEffect, useState } from 'react';
import { X, Sparkles, Calendar, Users, Wallet, Compass, Loader2 } from 'lucide-react';
import { destinations } from '../../data/destinations';
import { getPreferences } from '../../services/preferencesApi';
import { generateTrip } from '../../services/tripsApi';
import { MAX_TRIP_DAYS, validateTripDates } from '../../services/tripDates';
import './TripBuilderModal.css';

const INTEREST_OPTIONS = [
  'Heritage & Temples',
  'Scenic Viewpoints',
  'Local Cuisine',
  'Nature & Wildlife',
  'Adventure & Trekking',
  'Markets & Crafts',
  'Beaches & Relaxation',
  'Photography',
];

export default function TripBuilderModal({
  isOpen,
  onClose,
  initialDestination = null,
  onTripCreated,
}) {
  const [destinationName, setDestinationName] = useState('');
  const [title, setTitle] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [daysCount, setDaysCount] = useState(4);
  const [travelersCount, setTravelersCount] = useState(2);
  const [totalBudget, setTotalBudget] = useState(25000);
  const [currency, setCurrency] = useState('INR');
  const [interests, setInterests] = useState(['Heritage & Temples', 'Local Cuisine']);
  const [weatherNotes, setWeatherNotes] = useState('');
  const [constraints, setConstraints] = useState('');

  // Loaded from user's Supabase preferences
  const [prefs, setPrefs] = useState({
    travel_style: 'Cultural Heritage',
    pace_preference: 'Moderate',
    accommodation_type: 'Mid-range Boutique',
    dietary_preference: 'No restrictions',
    preferred_budget_tier: '$$',
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setError('');

    if (initialDestination) {
      const name = initialDestination.name || initialDestination.title || '';
      setDestinationName(name);
      setTitle(`${name} Personalized Journey`);
      setCurrency(initialDestination.travelType === 'International' ? 'USD' : 'INR');
      setTotalBudget(initialDestination.travelType === 'International' ? 2200 : 25000);
    } else {
      setDestinationName('');
      setTitle('');
    }

    let cancelled = false;
    getPreferences()
      .then((record) => {
        if (!cancelled && record) {
          setPrefs({
            travel_style: record.travel_style || 'Cultural Heritage',
            pace_preference: record.pace_preference || 'Moderate',
            accommodation_type: record.accommodation_type || 'Mid-range Boutique',
            dietary_preference: record.dietary_preference || 'No restrictions',
            preferred_budget_tier: record.preferred_budget_tier || '$$',
          });
        }
      })
      .catch(() => {
        // Keep defaults if preferences aren't loaded yet
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, initialDestination]);

  // Keep the displayed duration aligned with the selected inclusive date range.
  useEffect(() => {
    const { duration } = validateTripDates(startDate, endDate);
    if (duration !== null) setDaysCount(duration);
  }, [startDate, endDate]);

  if (!isOpen) return null;

  const toggleInterest = (item) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!destinationName.trim()) {
      setError('Please enter or select a destination.');
      return;
    }

    const dateValidation = validateTripDates(startDate, endDate);
    if (dateValidation.error) {
      setError(dateValidation.error);
      return;
    }

    if (
      dateValidation.duration === null &&
      (!Number.isInteger(Number(daysCount)) ||
        Number(daysCount) < 1 ||
        Number(daysCount) > MAX_TRIP_DAYS)
    ) {
      setError(`Trip duration must be between 1 and ${MAX_TRIP_DAYS} days.`);
      return;
    }

    // Match against catalogue for country/state/highlights/cover image if available
    const matched = destinations.find(
      (d) => (d.name || d.title).toLowerCase() === destinationName.trim().toLowerCase()
    );

    const payload = {
      title: title.trim() || `${destinationName.trim()} (${daysCount}-Day Plan)`,
      destination_name: destinationName.trim(),
      destination_id: matched?.id || initialDestination?.id || null,
      country: matched?.country || initialDestination?.country || null,
      state: matched?.state || initialDestination?.state || null,
      start_date: startDate || null,
      end_date: endDate || null,
      days_count: dateValidation.duration ?? (Number(daysCount) || 3),
      travelers_count: Number(travelersCount) || 1,
      total_budget: Number(totalBudget) || 0,
      currency,
      travel_style: prefs.travel_style,
      pace_preference: prefs.pace_preference,
      accommodation_type: prefs.accommodation_type,
      dietary_preference: prefs.dietary_preference,
      preferred_budget_tier: prefs.preferred_budget_tier,
      interests,
      highlights: matched?.highlights || initialDestination?.highlights || [],
      weather_considerations: weatherNotes.trim() || null,
      travel_constraints: constraints.trim() || null,
      cover_image_url: matched?.image || initialDestination?.image || null,
      save_to_db: true,
    };

    setSubmitting(true);
    try {
      const createdTrip = await generateTrip(payload);
      if (onTripCreated) onTripCreated(createdTrip);
      onClose();
    } catch (err) {
      setError(err?.message || 'Could not generate and save itinerary.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="tb-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="tb-title">
      <div className="tb-modal" onClick={(e) => e.stopPropagation()}>
        <div className="tb-header">
          <div>
            <span className="tb-kicker">
              <Sparkles size={13} /> Smart Trip Builder
            </span>
            <h2 id="tb-title" className="tb-title">Create Personalized Itinerary</h2>
          </div>
          <button className="tb-close" onClick={onClose} aria-label="Close trip builder">
            <X size={18} />
          </button>
        </div>

        <form className="tb-form" onSubmit={handleSubmit}>
          {error && <div className="tb-error" role="alert">{error}</div>}

          <div className="tb-grid-2">
            <div className="tb-field">
              <label htmlFor="tb-dest">Destination *</label>
              <input
                id="tb-dest"
                type="text"
                list="tb-destinations-list"
                placeholder="e.g., Jaipur, Kedarnath, Kyoto, Swiss Alps..."
                value={destinationName}
                onChange={(e) => setDestinationName(e.target.value)}
                required
              />
              <datalist id="tb-destinations-list">
                {destinations.map((d) => (
                  <option key={d.id} value={d.name || d.title} />
                ))}
              </datalist>
            </div>

            <div className="tb-field">
              <label htmlFor="tb-trip-title">Trip Title</label>
              <input
                id="tb-trip-title"
                type="text"
                placeholder="e.g., Autumn Heritage Escape"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
          </div>

          <div className="tb-grid-3">
            <div className="tb-field">
              <label htmlFor="tb-start"><Calendar size={13} /> Start Date</label>
              <input
                id="tb-start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div className="tb-field">
              <label htmlFor="tb-end"><Calendar size={13} /> End Date</label>
              <input
                id="tb-end"
                type="date"
                value={endDate}
                min={startDate || undefined}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>

            <div className="tb-field">
              <label htmlFor="tb-days">Duration (Days)</label>
              <input
                id="tb-days"
                type="number"
                min={1}
                max={MAX_TRIP_DAYS}
                value={daysCount}
                onChange={(e) => setDaysCount(Number(e.target.value))}
                disabled={Boolean(startDate && endDate)}
              />
            </div>
          </div>

          <div className="tb-grid-3">
            <div className="tb-field">
              <label htmlFor="tb-travelers"><Users size={13} /> Travelers</label>
              <input
                id="tb-travelers"
                type="number"
                min={1}
                max={20}
                value={travelersCount}
                onChange={(e) => setTravelersCount(Number(e.target.value))}
              />
            </div>

            <div className="tb-field">
              <label htmlFor="tb-budget"><Wallet size={13} /> Total Budget</label>
              <input
                id="tb-budget"
                type="number"
                min={0}
                step="100"
                value={totalBudget}
                onChange={(e) => setTotalBudget(Number(e.target.value))}
              />
            </div>

            <div className="tb-field">
              <label htmlFor="tb-currency">Currency</label>
              <select
                id="tb-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
          </div>

          {/* Saved Preferences Summary */}
          <div className="tb-prefs-box">
            <div className="tb-prefs-title">
              <Compass size={14} /> Applied Profile Preferences (editable in Settings)
            </div>
            <div className="tb-prefs-pills">
              <span>Style: <strong>{prefs.travel_style}</strong></span>
              <span>Pace: <strong>{prefs.pace_preference}</strong></span>
              <span>Stay: <strong>{prefs.accommodation_type}</strong></span>
              <span>Diet: <strong>{prefs.dietary_preference}</strong></span>
              <span>Tier: <strong>{prefs.preferred_budget_tier}</strong></span>
            </div>
          </div>

          <div className="tb-field">
            <label>Travel Interests</label>
            <div className="tb-interests-wrap">
              {INTEREST_OPTIONS.map((item) => {
                const active = interests.includes(item);
                return (
                  <button
                    type="button"
                    key={item}
                    className={`tb-interest-chip ${active ? 'active' : ''}`}
                    onClick={() => toggleInterest(item)}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="tb-grid-2">
            <div className="tb-field">
              <label htmlFor="tb-weather">Weather Considerations (optional)</label>
              <input
                id="tb-weather"
                type="text"
                placeholder="e.g., Prefer indoor afternoons if hot"
                value={weatherNotes}
                onChange={(e) => setWeatherNotes(e.target.value)}
              />
            </div>
            <div className="tb-field">
              <label htmlFor="tb-constraints">Constraints / Accessibility (optional)</label>
              <input
                id="tb-constraints"
                type="text"
                placeholder="e.g., Traveling with seniors, avoid steep treks"
                value={constraints}
                onChange={(e) => setConstraints(e.target.value)}
              />
            </div>
          </div>

          <div className="tb-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={submitting}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 size={16} className="tb-spin" />
                  <span>Generating & Saving…</span>
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  <span>Generate & Save Itinerary</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
