import React, { useEffect, useState } from 'react';
import { CalendarDays, Plus, Loader2 } from 'lucide-react';
import TripCard from '../components/dashboard/TripCard';
import ItineraryTimeline from '../components/trips/ItineraryTimeline';
import { getTripDetail } from '../services/tripsApi';

export default function TripsPage({
  trips = [],
  loading = false,
  error = '',
  selectedTrip = null,
  onSelectTrip,
  onOpenTripBuilder,
  onTripUpdated,
  onTripDeleted,
  onRefreshTrips,
}) {
  const [filter, setFilter] = useState('all');
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState('');

  useEffect(() => {
    if (onRefreshTrips && trips.length === 0 && !loading) {
      onRefreshTrips();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOpenTrip = async (trip) => {
    setDetailError('');
    if (Array.isArray(trip.days) && trip.days.length > 0) {
      onSelectTrip(trip);
      return;
    }
    setDetailLoading(true);
    try {
      const fullTrip = await getTripDetail(trip.id);
      onSelectTrip(fullTrip);
    } catch (err) {
      setDetailError(err?.message || 'Failed to load trip itinerary.');
    } finally {
      setDetailLoading(false);
    }
  };

  if (selectedTrip) {
    return (
      <ItineraryTimeline
        trip={selectedTrip}
        onBack={() => onSelectTrip(null)}
        onTripUpdated={onTripUpdated}
        onTripDeleted={onTripDeleted}
      />
    );
  }

  const planningCount = trips.filter((t) => (t.status || 'planning') === 'planning').length;
  const confirmedCount = trips.filter((t) => t.status === 'confirmed').length;
  const completedCount = trips.filter((t) => t.status === 'completed').length;

  const filterTabs = [
    { id: 'all', label: `All Trips (${trips.length})` },
    { id: 'planning', label: `In Planning (${planningCount})` },
    { id: 'confirmed', label: `Confirmed (${confirmedCount})` },
    { id: 'completed', label: `Completed (${completedCount})` },
  ];

  const displayedTrips =
    filter === 'all'
      ? trips
      : trips.filter((t) => (t.status || 'planning') === filter);

  return (
    <div className="trips-page-view">
      <div
        className="page-header-row"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.75rem',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-primary)' }}>
            My Travel Journeys
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
            Manage, customize, export, and revisit your saved Supabase itineraries.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => onOpenTripBuilder && onOpenTripBuilder(null)}
        >
          <Plus size={16} />
          <span>Create New Itinerary</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.84rem',
              fontWeight: 600,
              backgroundColor: filter === tab.id ? 'var(--color-primary)' : 'var(--color-surface)',
              color: filter === tab.id ? '#FFFFFF' : 'var(--color-text-secondary)',
              border: '1px solid ' + (filter === tab.id ? 'var(--color-primary)' : 'var(--color-border)'),
              transition: 'all 0.15s ease',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {(error || detailError) && (
        <div
          role="alert"
          style={{
            padding: '0.85rem 1rem',
            borderRadius: 'var(--radius-sm)',
            background: '#fdecec',
            color: '#8d2a2a',
            marginBottom: '1.25rem',
            fontSize: '0.88rem',
          }}
        >
          {detailError || error}
        </div>
      )}

      {loading || detailLoading ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '3rem', justifyContent: 'center', color: 'var(--color-primary)' }}>
          <Loader2 size={20} className="tb-spin" />
          <span>{detailLoading ? 'Loading itinerary timeline…' : 'Loading your saved trips…'}</span>
        </div>
      ) : displayedTrips.length > 0 ? (
        <div className="grid-cols-2">
          {displayedTrips.map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              variant={trip.status === 'completed' ? 'recent' : 'upcoming'}
              onViewItinerary={handleOpenTrip}
            />
          ))}
        </div>
      ) : (
        <div
          className="card"
          style={{
            padding: '4rem 2rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <CalendarDays size={36} color="var(--color-sage)" />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>No saved trips in this view yet</h3>
          <p style={{ fontSize: '0.9rem', maxWidth: '420px' }}>
            Generate a personalized day-wise itinerary using your saved profile preferences and save it to your account.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => onOpenTripBuilder && onOpenTripBuilder(null)}
          >
            <Plus size={16} />
            <span>Create Your First Itinerary</span>
          </button>
        </div>
      )}
    </div>
  );
}
