import React, { useEffect, useState } from 'react';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import TripsPage from './pages/TripsPage';
import DiscoverPage from './pages/DiscoverPage';
import SavedPage from './pages/SavedPage';
import SettingsPage from './pages/SettingsPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import { useAuth } from './context/AuthContext';
import TripBuilderModal from './components/trips/TripBuilderModal';
import ItineraryTimeline from './components/trips/ItineraryTimeline';
import { getTripDetail, listTrips } from './services/tripsApi';
import {
  browserStorage,
  loadSavedIdsForUser,
  persistSavedIdsForUser,
} from './lib/savedDestinations';
import { hasSharedTripHash, readSharedTrip } from './services/sharedTrip';
import './pages/AuthPages.css';

export default function App() {
  const { user, loading } = useAuth();
  const [authView, setAuthView] = useState('login');

  const [activeTab, setActiveTab] = useState('dashboard');
  const [savedIds, setSavedIds] = useState([]);
  const [savedReadyUserId, setSavedReadyUserId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [trips, setTrips] = useState([]);
  const [tripsLoading, setTripsLoading] = useState(true);
  const [tripsError, setTripsError] = useState('');
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [tripBuilderOpen, setTripBuilderOpen] = useState(false);
  const [builderDestination, setBuilderDestination] = useState(null);
  const [sharedState, setSharedState] = useState(() =>
    hasSharedTripHash()
      ? { present: true, loading: true, trip: null, error: '' }
      : { present: false, loading: false, trip: null, error: '' }
  );

  useEffect(() => {
    if (!sharedState.present) return undefined;
    let cancelled = false;
    readSharedTrip()
      .then((trip) => {
        if (!cancelled) setSharedState({ present: true, loading: false, trip, error: '' });
      })
      .catch((err) => {
        if (!cancelled) {
          setSharedState({
            present: true,
            loading: false,
            trip: null,
            error: err?.message || 'Could not open this shared itinerary.',
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!user?.id) {
      setSavedIds([]);
      setSavedReadyUserId(null);
      return;
    }

    const storage = browserStorage();
    setSavedIds(loadSavedIdsForUser(user.id, storage));
    setSavedReadyUserId(user.id);
  }, [user?.id]);

  useEffect(() => {
    let cancelled = false;

    if (!user?.id) {
      setTrips([]);
      setSelectedTrip(null);
      setTripsLoading(false);
      setTripsError('');
      return () => {
        cancelled = true;
      };
    }

    setTrips([]);
    setSelectedTrip(null);
    setTripsLoading(true);
    setTripsError('');
    listTrips()
      .then((rows) => {
        if (!cancelled) setTrips(Array.isArray(rows) ? rows : []);
      })
      .catch((err) => {
        if (!cancelled) setTripsError(err?.message || 'Failed to load your trips.');
      })
      .finally(() => {
        if (!cancelled) setTripsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  const openTripBuilder = (destination = null) => {
    setBuilderDestination(destination);
    setTripBuilderOpen(true);
  };

  const refreshTrips = async () => {
    setTripsLoading(true);
    setTripsError('');
    try {
      const rows = await listTrips();
      setTrips(Array.isArray(rows) ? rows : []);
    } catch (err) {
      setTripsError(err?.message || 'Failed to load your trips.');
    } finally {
      setTripsLoading(false);
    }
  };

  const handleTripCreated = (trip) => {
    setTrips((currentTrips) => [trip, ...currentTrips.filter((item) => item.id !== trip.id)]);
    setTripsError('');
    setSelectedTrip(trip);
    setActiveTab('trips');
  };

  const handleOpenTrip = async (trip) => {
    setTripsError('');
    setActiveTab('trips');
    try {
      const fullTrip = await getTripDetail(trip.id);
      setSelectedTrip(fullTrip);
    } catch (err) {
      setSelectedTrip(null);
      setTripsError(err?.message || 'Failed to load trip itinerary.');
    }
  };

  const handleTripUpdated = (updatedTrip) => {
    setSelectedTrip(updatedTrip);
    setTrips((currentTrips) =>
      currentTrips.map((trip) => (trip.id === updatedTrip.id ? updatedTrip : trip))
    );
  };

  const handleTripDeleted = (tripId) => {
    setTrips((currentTrips) => currentTrips.filter((trip) => trip.id !== tripId));
    setSelectedTrip(null);
  };

  const toggleSaved = (destinationId) => {
    if (!user?.id || savedReadyUserId !== user.id) return;

    setSavedIds((prev) => {
      const updated = prev.includes(destinationId)
        ? prev.filter((id) => id !== destinationId)
        : [...prev, destinationId];
      persistSavedIdsForUser(user.id, updated, browserStorage());
      return updated;
    });
  };

  if (sharedState.present) {
    return (
      <main className="shared-trip-shell">
        <p className="shared-trip-notice">
          Shared read-only itinerary. Anyone with this link can view its trip details.
        </p>
        {sharedState.loading && (
          <div className="auth-loading" role="status">Opening shared itinerary…</div>
        )}
        {sharedState.error && <div className="it-error" role="alert">{sharedState.error}</div>}
        {sharedState.trip && (
          <ItineraryTimeline trip={sharedState.trip} readOnly />
        )}
      </main>
    );
  }

  if (loading) {
    return (
      <div className="auth-loading" role="status">
        Restoring your session…
      </div>
    );
  }

  if (!user) {
    if (authView === 'signup') {
      return <SignupPage onSwitchToLogin={() => setAuthView('login')} />;
    }
    return <LoginPage onSwitchToSignup={() => setAuthView('signup')} />;
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'trips':
        return (
          <TripsPage
            trips={trips}
            loading={tripsLoading}
            error={tripsError}
            selectedTrip={selectedTrip}
            onSelectTrip={setSelectedTrip}
            onOpenTripBuilder={openTripBuilder}
            onTripUpdated={handleTripUpdated}
            onTripDeleted={handleTripDeleted}
            onRefreshTrips={refreshTrips}
          />
        );
      case 'discover':
        return (
          <DiscoverPage
            savedIds={savedIds}
            toggleSaved={toggleSaved}
            searchQuery={searchQuery}
            onOpenTripBuilder={openTripBuilder}
          />
        );
      case 'saved':
        return (
          <SavedPage
            savedIds={savedIds}
            toggleSaved={toggleSaved}
            setActiveTab={setActiveTab}
            onOpenTripBuilder={openTripBuilder}
          />
        );
      case 'settings':
        return <SettingsPage />;
      case 'dashboard':
      default:
        return (
          <Dashboard
            setActiveTab={setActiveTab}
            savedIds={savedIds}
            toggleSaved={toggleSaved}
            searchQuery={searchQuery}
            trips={trips}
            onOpenTripBuilder={openTripBuilder}
            onOpenTrip={handleOpenTrip}
          />
        );
    }
  };

  return (
    <MainLayout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      savedCount={savedIds.length}
      tripsCount={trips.length}
      onOpenTripBuilder={openTripBuilder}
    >
      <>
        {renderActiveView()}
        <TripBuilderModal
          isOpen={tripBuilderOpen}
          initialDestination={builderDestination}
          onClose={() => setTripBuilderOpen(false)}
          onTripCreated={handleTripCreated}
        />
      </>
    </MainLayout>
  );
}
