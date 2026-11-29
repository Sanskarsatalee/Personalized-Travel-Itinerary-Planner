import React, { useEffect, useMemo, useState } from 'react';
import { 
  Sparkles, 
  Compass, 
  CalendarDays, 
  History, 
  TrendingUp,
  Search
} from 'lucide-react';
import HeroBanner from '../components/dashboard/HeroBanner';
import StatCard from '../components/dashboard/StatCard';
import TripCard from '../components/dashboard/TripCard';
import DestinationCard from '../components/dashboard/DestinationCard';
import DestinationModal from '../components/common/DestinationModal';
import SectionHeader from '../components/common/SectionHeader';

import { 
  popularDestinations, 
  recentTrips 
} from '../data/mockData';
import { destinations } from '../data/destinations';
import { getRecommendedDestinations } from '../data/travelCompanionData';
import { getPreferences } from '../services/preferencesApi';

import './Dashboard.css';

export default function Dashboard({
  setActiveTab,
  savedIds = [],
  toggleSaved,
  searchQuery = '',
  trips = [],
  onOpenTripBuilder,
  onOpenTrip,
}) {
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [userPrefs, setUserPrefs] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getPreferences()
      .then((record) => {
        if (!cancelled) setUserPrefs(record);
      })
      .catch(() => {
        // Safe fallback if preferences aren't initialized
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Rule-based personalized recommendations (Task 5)
  const recommendedDestinations = useMemo(
    () => getRecommendedDestinations(destinations, userPrefs, 3),
    [userPrefs]
  );

  // Live travel stats derived from real trips + saved destinations
  const totalDaysCurated = trips.reduce((acc, t) => acc + Number(t.days_count || 0), 0);
  const liveStats = [
    {
      id: 'stat-1',
      label: 'My Saved Trips',
      value: String(trips.length),
      change: trips.length > 0 ? 'Synced with Supabase' : 'Ready to plan your first',
      icon: 'Compass',
      accent: 'primary',
    },
    {
      id: 'stat-2',
      label: 'Catalogue Destinations',
      value: String(destinations.length),
      change: 'India & International',
      icon: 'MapPin',
      accent: 'sage',
    },
    {
      id: 'stat-3',
      label: 'Itinerary Days Planned',
      value: String(totalDaysCurated),
      change: userPrefs?.pace_preference ? `${userPrefs.pace_preference} pace` : 'Personalized pacing',
      icon: 'Calendar',
      accent: 'gold',
    },
    {
      id: 'stat-4',
      label: 'Saved Bucketlist Spots',
      value: String(savedIds.length),
      change: 'Per-user isolated',
      icon: 'Bookmark',
      accent: 'primary',
    },
  ];

  // Header search across the full master destination catalogue
  const isSearching = searchQuery.trim().length > 0;
  const q = searchQuery.trim().toLowerCase();

  const searchResults = isSearching
    ? destinations.filter((d) =>
        (d.name || d.title || '').toLowerCase().includes(q) ||
        (d.country || '').toLowerCase().includes(q) ||
        (d.state || '').toLowerCase().includes(q) ||
        (d.city || '').toLowerCase().includes(q) ||
        (d.description || '').toLowerCase().includes(q) ||
        (d.highlights || []).some((h) => h.toLowerCase().includes(q))
      )
    : [];

  // ── Search Results View ──────────────────────────────────────────────────
  if (isSearching) {
    return (
      <div className="dashboard-page">
        <div className="search-results-header">
          <div className="search-results-title-row">
            <Search size={22} className="search-results-icon" />
            <h2 className="search-results-heading">
              Search results for <span className="search-query-highlight">"{searchQuery}"</span>
            </h2>
          </div>
          <p className="search-results-meta">
            {searchResults.length > 0
              ? `Found ${searchResults.length} destination${searchResults.length !== 1 ? 's' : ''} across Indian & International destinations`
              : 'No destinations matched your search'}
          </p>
        </div>

        {searchResults.length > 0 ? (
          <div className="grid-cols-3">
            {searchResults.map((dest) => (
              <DestinationCard
                key={dest.id}
                destination={dest}
                isSaved={savedIds.includes(dest.id)}
                onToggleSaved={toggleSaved}
                onOpenDetails={(d) => setSelectedDestination(d)}
                onPlanTrip={(d) => onOpenTripBuilder && onOpenTripBuilder(d)}
              />
            ))}
          </div>
        ) : (
          <div className="no-results-panel">
            <div className="no-results-icon-box">🗺️</div>
            <h3 className="no-results-title">No destinations found</h3>
            <p className="no-results-body">
              Try searching for a city, Indian state, temple name, or travel style (e.g. "Kashi", "Gangtok", "Alpine").
            </p>
          </div>
        )}

        <DestinationModal
          destination={selectedDestination}
          isOpen={Boolean(selectedDestination)}
          onClose={() => setSelectedDestination(null)}
          isSaved={selectedDestination ? savedIds.includes(selectedDestination.id) : false}
          onToggleSaved={toggleSaved}
          onPlanTrip={(d) => onOpenTripBuilder && onOpenTripBuilder(d)}
        />
      </div>
    );
  }

  const upcomingPersistedTrips = trips.filter((t) => t.status !== 'completed' && t.status !== 'archived');

  // ── Normal Dashboard View ────────────────────────────────────────────────
  return (
    <div className="dashboard-page">
      {/* 1. Welcome & Headline Section */}
      <section className="dashboard-welcome-banner">
        <div className="welcome-text-group">
          <div className="welcome-tag">
            <span className="welcome-tag-pulse" />
            <span>Personalized Itinerary Intelligence</span>
          </div>
          <h1 className="welcome-heading">
            Personalized Travel Itinerary Planner
          </h1>
          <p className="welcome-subtext">
            Craft customized, day-wise travel journeys tailored to your budget, travel style, and pace.
          </p>
        </div>

        <div className="welcome-actions">
          <button 
            className="welcome-action-primary"
            onClick={() => onOpenTripBuilder && onOpenTripBuilder(null)}
          >
            <Sparkles size={16} />
            <span>Curate New Itinerary</span>
          </button>
          <button 
            className="welcome-action-secondary"
            onClick={() => setActiveTab('discover')}
          >
            <Compass size={16} />
            <span>Explore Destinations</span>
          </button>
        </div>
      </section>

      {/* 2. Featured Destination Hero Banner */}
      <section className="section-spacer">
        <HeroBanner
          onPlanTrip={(d) => onOpenTripBuilder && onOpenTripBuilder(d)}
          onExplore={() => setActiveTab('discover')}
        />
      </section>

      {/* 3. Compact Travel Statistics */}
      <section className="section-spacer">
        <SectionHeader 
          title="Travel Snapshot & Statistics" 
          subtitle="Your live trips, saved bucketlist spots, and destination catalogue at a glance"
          icon={TrendingUp}
        />
        <div className="stats-grid grid-cols-4">
          {liveStats.map((stat) => (
            <StatCard 
              key={stat.id}
              label={stat.label}
              value={stat.value}
              change={stat.change}
              icon={stat.icon}
              accent={stat.accent}
            />
          ))}
        </div>
      </section>

      {/* 4. Personalized Recommendations (Rule-Based Preference Matching — Task 5) */}
      <section className="section-spacer">
        <SectionHeader
          title="Recommended For Your Travel Style"
          subtitle={
            userPrefs
              ? `Matched to your profile: ${userPrefs.travel_style} • ${userPrefs.pace_preference} pace • ${userPrefs.preferred_budget_tier} budget`
              : 'Rule-based recommendations tailored to your travel preferences'
          }
          actionLabel="Customize Preferences"
          onAction={() => setActiveTab('settings')}
          icon={Sparkles}
        />
        <div className="destinations-grid grid-cols-3">
          {recommendedDestinations.map((destination) => (
            <div key={destination.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span className="badge badge-primary" style={{ alignSelf: 'flex-start' }}>
                {destination.matchReason}
              </span>
              <DestinationCard
                destination={destination}
                isSaved={savedIds.includes(destination.id)}
                onToggleSaved={toggleSaved}
                onOpenDetails={(d) => setSelectedDestination(d)}
                onPlanTrip={(d) => onOpenTripBuilder && onOpenTripBuilder(d)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* 5. Upcoming Trips Section (Real Supabase Trips) */}
      <section className="section-spacer">
        <SectionHeader 
          title="Your Planned Journeys" 
          subtitle="Saved itineraries persisted in your account"
          actionLabel="View All Trips"
          onAction={() => setActiveTab('trips')}
          icon={CalendarDays}
        />
        {upcomingPersistedTrips.length > 0 ? (
          <div className="upcoming-trips-grid grid-cols-2">
            {upcomingPersistedTrips.slice(0, 2).map((trip) => (
              <TripCard 
                key={trip.id} 
                trip={trip} 
                variant="upcoming"
                onViewItinerary={(t) => onOpenTrip && onOpenTrip(t)}
              />
            ))}
          </div>
        ) : (
          <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
            <p style={{ marginBottom: '0.85rem', fontSize: '0.92rem' }}>
              You haven't saved any trips yet. Generate your first personalized day-wise itinerary!
            </p>
            <button
              className="btn btn-primary"
              onClick={() => onOpenTripBuilder && onOpenTripBuilder(null)}
            >
              <Sparkles size={15} />
              <span>Build Your First Itinerary</span>
            </button>
          </div>
        )}
      </section>

      {/* 6. Popular Destinations Cards */}
      <section className="section-spacer">
        <SectionHeader 
          title="Popular & Trending Destinations" 
          subtitle="Handpicked global spots with rich culture, scenic panoramas, and top traveler ratings"
          actionLabel={`Explore All (${destinations.length})`}
          onAction={() => setActiveTab('discover')}
          icon={Compass}
        />
        <div className="destinations-grid grid-cols-3">
          {popularDestinations.slice(0, 3).map((destination) => (
            <DestinationCard 
              key={destination.id} 
              destination={destination}
              isSaved={savedIds.includes(destination.id)}
              onToggleSaved={toggleSaved}
              onOpenDetails={(d) => setSelectedDestination(d)}
              onPlanTrip={(d) => onOpenTripBuilder && onOpenTripBuilder(d)}
            />
          ))}
        </div>
      </section>

      {/* 7. Sample Archive Inspiration */}
      <section className="section-spacer">
        <SectionHeader 
          title="Sample Itinerary Inspirations" 
          subtitle="Reference trip formats showing multi-day pacing and structure"
          actionLabel="Open My Trips"
          onAction={() => setActiveTab('trips')}
          icon={History}
        />
        <div className="recent-trips-grid grid-cols-2">
          {recentTrips.map((trip) => (
            <TripCard 
              key={trip.id} 
              trip={trip} 
              variant="recent"
              onViewItinerary={() => onOpenTripBuilder && onOpenTripBuilder({ name: trip.destination })}
            />
          ))}
        </div>
      </section>

      <DestinationModal
        destination={selectedDestination}
        isOpen={Boolean(selectedDestination)}
        onClose={() => setSelectedDestination(null)}
        isSaved={selectedDestination ? savedIds.includes(selectedDestination.id) : false}
        onToggleSaved={toggleSaved}
        onPlanTrip={(d) => onOpenTripBuilder && onOpenTripBuilder(d)}
      />
    </div>
  );
}
