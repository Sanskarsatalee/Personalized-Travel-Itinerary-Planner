import React, { useState } from 'react';
import { BookmarkCheck, Compass, ArrowRight } from 'lucide-react';
import DestinationCard from '../components/dashboard/DestinationCard';
import DestinationModal from '../components/common/DestinationModal';
import { destinations } from '../data/destinations';
import { popularDestinations } from '../data/mockData';
import './SavedPage.css';

/**
 * SavedPage Component
 * 
 * Displays the user's saved travel bucketlist places.
 * - savedIds: Array of destination IDs persisted in localStorage (via App.jsx)
 * - toggleSaved: Function to add/remove a destination ID
 * - setActiveTab: Function to switch active view (used by "Explore Destinations" CTA)
 */
export default function SavedPage({
  savedIds = [],
  toggleSaved,
  setActiveTab,
  onOpenTripBuilder
}) {
  const [selectedDestination, setSelectedDestination] = useState(null);

    // Resolve saved destination objects by matching IDs against master catalogue first,
    // falling back to legacy mock items to ensure 100% data preservation.
    const savedDestinations = savedIds.map((id) => {
      return destinations.find((d) => d.id === id) ||
        popularDestinations.find((d) => d.id === id);
    }).filter(Boolean);

    return (
      <div className="saved-page-view">
        {/* Page Header */}
        <div>
          <div className="saved-header-row">
            <h2 className="saved-page-title">
              Saved Bucketlist Places
            </h2>
            <span className="saved-count-pill">
              <BookmarkCheck size={14} />
              <span>{savedDestinations.length} saved</span>
            </span>
          </div>
          <p className="saved-page-subtitle">
            Your personal handpicked travel collection. Click the heart icon on any card to remove, or click to view full details and begin planning.
          </p>
        </div>

        {/* Grid or Empty State */}
        {savedDestinations.length > 0 ? (
          <div className="grid-cols-3">
              {
                savedDestinations.map((dest) => (
                  <DestinationCard
                    key={dest.id}
                    destination={dest}
                    isSaved={true}
                    onToggleSaved={toggleSaved}
                    onOpenDetails={(d) => setSelectedDestination(d)}
                    onPlanTrip={(d) => onOpenTripBuilder && onOpenTripBuilder(d)}
                  />
                ))
              }
        </div>
        ) : (
          <div className="saved-empty-container">
            <div className="saved-empty-icon-box">
              <Compass size={38} />
            </div>
            <h3 className="saved-empty-title">
              Your bucketlist is empty
            </h3>
            <p className="saved-empty-description">
              Explore 80+ curated Indian and international destinations across hill stations, spiritual sanctuaries, beaches, and heritage monuments. Click the heart icon to save your favorites here.
            </p>
            <button
              className="saved-explore-cta-btn"
              onClick={() => setActiveTab && setActiveTab('discover')}
            >
              <Compass size={17} />
              <span>Explore Destinations</span>
              <ArrowRight size={15} />
            </button>
          </div>
        )}

        {/* Destination Details Modal */}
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
