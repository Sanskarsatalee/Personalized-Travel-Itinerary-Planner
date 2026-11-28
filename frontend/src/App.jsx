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
import {
  browserStorage,
  loadSavedIdsForUser,
  persistSavedIdsForUser,
} from './lib/savedDestinations';
import './pages/AuthPages.css';

export default function App() {
  const { user, loading } = useAuth();
  const [authView, setAuthView] = useState('login');

  const [activeTab, setActiveTab] = useState('dashboard');
  const [savedIds, setSavedIds] = useState([]);
  const [savedReadyUserId, setSavedReadyUserId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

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
        return <TripsPage />;
      case 'discover':
        return (
          <DiscoverPage
            savedIds={savedIds}
            toggleSaved={toggleSaved}
            searchQuery={searchQuery}
          />
        );
      case 'saved':
        return (
          <SavedPage
            savedIds={savedIds}
            toggleSaved={toggleSaved}
            setActiveTab={setActiveTab}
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
    >
      {renderActiveView()}
    </MainLayout>
  );
}
