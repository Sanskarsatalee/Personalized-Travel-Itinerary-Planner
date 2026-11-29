import React, { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import './MainLayout.css';

export default function MainLayout({
  children,
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  savedCount,
  tripsCount,
  onOpenTripBuilder,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="app-layout">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        savedCount={savedCount}
        tripsCount={tripsCount}
        onOpenTripBuilder={onOpenTripBuilder}
      />

      {/* Main Content Area */}
      <div className="layout-main-wrapper">
        <Header 
          activeTab={activeTab}
          onMenuClick={() => setMobileOpen(true)}
          onProfileClick={() => setActiveTab('settings')}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpenTripBuilder={onOpenTripBuilder}
        />

        <main className="layout-content-body">
          <div className="content-container">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
