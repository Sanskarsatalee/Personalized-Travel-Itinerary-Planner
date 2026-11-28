import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  createPreferences,
  getPreferences,
  preferencesMatch,
  updatePreferences,
} from '../services/preferencesApi';

const PREFERENCE_DEFAULTS = {
  travel_style: 'Cultural Heritage',
  pace_preference: 'Moderate',
  accommodation_type: 'Mid-range Boutique',
  dietary_preference: 'No restrictions',
  preferred_budget_tier: '$$',
};

const FIELD_OPTIONS = {
  travel_style: [
    'Cultural Heritage',
    'Scenic Nature',
    'Culinary & Wine',
    'Leisure & Relaxation',
    'Adventure',
  ],
  pace_preference: ['Relaxed', 'Moderate', 'Fast-Paced'],
  accommodation_type: [
    'Budget',
    'Mid-range Boutique',
    'Homestay',
    'Luxury',
  ],
  dietary_preference: [
    'No restrictions',
    'Vegetarian',
    'Vegan',
    'Halal',
    'Gluten-free',
  ],
  preferred_budget_tier: ['$', '$$', '$$$', '$$$$'],
};

const selectStyle = {
  width: '100%',
  padding: '0.65rem 0.85rem',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid var(--color-border)',
  backgroundColor: 'var(--color-bg)',
  fontWeight: 500,
};

function accountLabel(user) {
  const meta = user?.user_metadata || {};
  const named = [meta.full_name, meta.name, meta.display_name].find(
    (value) => typeof value === 'string' && value.trim()
  );
  return named ? named.trim() : user?.email || 'Signed-in traveler';
}

function accountInitials(label) {
  const parts = label.split(/\s+/).filter(Boolean);
  const letters = (parts.length > 1 ? parts[0][0] + parts[1][0] : label.slice(0, 2)).toUpperCase();
  return letters || 'T';
}

function withCurrentOption(options, current) {
  if (!current || options.includes(current)) return options;
  return [current, ...options];
}

function readPreferenceForm(record) {
  return {
    travel_style: record?.travel_style || PREFERENCE_DEFAULTS.travel_style,
    pace_preference: record?.pace_preference || PREFERENCE_DEFAULTS.pace_preference,
    accommodation_type: record?.accommodation_type || PREFERENCE_DEFAULTS.accommodation_type,
    dietary_preference: record?.dietary_preference || PREFERENCE_DEFAULTS.dietary_preference,
    preferred_budget_tier: record?.preferred_budget_tier || PREFERENCE_DEFAULTS.preferred_budget_tier,
  };
}

export default function SettingsPage() {
  const { user, signOut } = useAuth();
  const [form, setForm] = useState(PREFERENCE_DEFAULTS);
  const [recordExists, setRecordExists] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError('');
      setSuccess('');
      try {
        const record = await getPreferences();
        if (cancelled) return;
        setForm(readPreferenceForm(record));
        setRecordExists(true);
      } catch (err) {
        if (cancelled) return;
        if (err?.status === 404) {
          setForm(PREFERENCE_DEFAULTS);
          setRecordExists(false);
        } else {
          setError(err?.message || 'Preferences could not be loaded.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  const updateField = (field) => (event) => {
    setSuccess('');
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      let record;
      if (!recordExists) {
        record = await createPreferences(form);
        if (!preferencesMatch(record, form)) {
          record = await updatePreferences(form);
        }
      } else {
        record = await updatePreferences(form);
      }
      setForm(readPreferenceForm(record));
      setRecordExists(true);
      setSuccess('Preferences saved.');
    } catch (err) {
      if (err?.status === 404 && recordExists) {
        try {
          const created = await createPreferences(form);
          const record = preferencesMatch(created, form)
            ? created
            : await updatePreferences(form);
          setForm(readPreferenceForm(record));
          setRecordExists(true);
          setSuccess('Preferences saved.');
          return;
        } catch (retryError) {
          setError(retryError?.message || 'Preferences could not be saved.');
          return;
        }
      }
      setError(err?.message || 'Preferences could not be saved.');
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    setError('');
    try {
      await signOut();
    } catch (err) {
      setError(err?.message || 'Sign out failed.');
      setSigningOut(false);
    }
  };

  const label = accountLabel(user);
  const emailConfirmed = Boolean(user?.email_confirmed_at || user?.confirmed_at);

  return (
    <div className="settings-page-view" style={{ maxWidth: '800px' }}>
      <div style={{ marginBottom: '1.75rem' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-primary)' }}>
          Preferences & Settings
        </h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
          Configure your travel planning persona, defaults, and account settings.
        </p>
      </div>

      <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--color-primary)' }}>
          Traveler Profile
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
          <div
            aria-hidden="true"
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'var(--color-primary)',
              color: 'var(--color-text-inverted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {accountInitials(label)}
          </div>
          <div style={{ flex: '1 1 180px' }}>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{label}</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              {user?.email || 'No email on this session'}
            </p>
            <span className="badge badge-sage" style={{ marginTop: '0.4rem' }}>
              {emailConfirmed ? 'Email confirmed' : 'Email confirmation pending'}
            </span>
          </div>
          <button
            type="button"
            className="btn btn-outline"
            onClick={handleSignOut}
            disabled={signingOut}
          >
            {signingOut ? 'Signing out…' : 'Sign out'}
          </button>
        </div>
      </div>

      <form className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }} onSubmit={handleSave}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--color-primary)' }}>
          Itinerary Generator Defaults
        </h3>

        {loading && (
          <p role="status" style={{ fontSize: '0.88rem', marginBottom: '1rem' }}>
            Loading preferences…
          </p>
        )}
        {error && (
          <p role="alert" style={{ fontSize: '0.88rem', color: '#8d2a2a', marginBottom: '1rem' }}>
            {error}
          </p>
        )}
        {success && (
          <p role="status" style={{ fontSize: '0.88rem', color: 'var(--color-status-success)', marginBottom: '1rem' }}>
            {success}
          </p>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label htmlFor="travel-style" style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              Default Travel Style
            </label>
            <select
              id="travel-style"
              value={form.travel_style}
              onChange={updateField('travel_style')}
              disabled={loading || saving}
              style={selectStyle}
            >
              {withCurrentOption(FIELD_OPTIONS.travel_style, form.travel_style).map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pace" style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              Daily Itinerary Pace
            </label>
            <select
              id="pace"
              value={form.pace_preference}
              onChange={updateField('pace_preference')}
              disabled={loading || saving}
              style={selectStyle}
            >
              {withCurrentOption(FIELD_OPTIONS.pace_preference, form.pace_preference).map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="accommodation" style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              Accommodation
            </label>
            <select
              id="accommodation"
              value={form.accommodation_type}
              onChange={updateField('accommodation_type')}
              disabled={loading || saving}
              style={selectStyle}
            >
              {withCurrentOption(FIELD_OPTIONS.accommodation_type, form.accommodation_type).map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="dietary" style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              Dietary Preference
            </label>
            <select
              id="dietary"
              value={form.dietary_preference}
              onChange={updateField('dietary_preference')}
              disabled={loading || saving}
              style={selectStyle}
            >
              {withCurrentOption(FIELD_OPTIONS.dietary_preference, form.dietary_preference).map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="budget" style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              Budget Tier
            </label>
            <select
              id="budget"
              value={form.preferred_budget_tier}
              onChange={updateField('preferred_budget_tier')}
              disabled={loading || saving}
              style={selectStyle}
            >
              {withCurrentOption(FIELD_OPTIONS.preferred_budget_tier, form.preferred_budget_tier).map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading || saving}
          style={{ marginTop: '1.35rem' }}
        >
          {saving ? 'Saving…' : 'Save preferences'}
        </button>
      </form>

      <div className="card" style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-primary)' }}>
          Application Info
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '0.75rem' }}>
          Personalized Travel Itinerary Planner • Computer Engineering Capstone
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <span className="badge badge-sage">React + Vite</span>
          <span className="badge badge-primary">FastAPI</span>
          <span className="badge badge-gold">Supabase Auth</span>
          <span className="badge badge-primary">Gemini AI Scheduled</span>
        </div>
      </div>
    </div>
  );
}
