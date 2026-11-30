import React, { useEffect } from 'react';
import { 
  X, 
  MapPin, 
  Heart, 
  Calendar, 
  Wallet, 
  Clock, 
  Globe, 
  Sparkles, 
  ArrowRight,
  Compass
} from 'lucide-react';
import { getCultureGuide } from '../../data/travelCompanionData';
import './DestinationModal.css';

export default function DestinationModal({ 
  destination, 
  isOpen, 
  onClose, 
  isSaved = false, 
  onToggleSaved,
  onPlanTrip
}) {
  // Close modal when Escape key is pressed
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !destination) return null;

  const destName = destination.name || destination.title;
  const isDomestic = destination.travelType === 'Domestic';

  // Construct readable location string
  const locationParts = [
    destination.city,
    destination.state,
    destination.country
  ].filter(Boolean);
  const locationString = locationParts.join(', ');

  return (
    <div 
      className="modal-backdrop" 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-dest-title"
    >
      <div 
        className="modal-container" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero Image Section */}
        <div className="modal-hero-box">
          <img 
            src={destination.image} 
            alt={destName} 
            className="modal-hero-img" 
            onError={(event) => {
              event.currentTarget.hidden = true;
              event.currentTarget.parentElement?.classList.add('image-fallback');
            }}
          />
          <div className="modal-hero-overlay" />

          {/* Close button */}
          <button 
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close details"
            title="Close"
          >
            <X size={18} />
          </button>

          {/* Save / Bookmark Button */}
          <button 
            className={`modal-hero-save-btn ${isSaved ? 'saved' : ''}`}
            onClick={() => onToggleSaved && onToggleSaved(destination.id)}
            aria-label={isSaved ? "Remove from saved places" : "Save destination"}
            title={isSaved ? "Remove from saved" : "Save to bucketlist"}
          >
            <Heart 
              size={17} 
              fill={isSaved ? "#E11D48" : "none"} 
              color={isSaved ? "#E11D48" : "#FFFFFF"} 
            />
          </button>

          {/* Badges on Hero */}
          <div className="modal-hero-badges">
            <span className="modal-travel-badge">
              <Compass size={12} />
              {isDomestic ? 'Incredible India' : 'International'}
            </span>
            {destination.region && (
              <span className="modal-region-badge">
                {destination.region}
              </span>
            )}
            {destination.priceTier && (
              <span className="modal-region-badge" style={{ color: 'var(--color-gold)' }}>
                {destination.priceTier} Tier
              </span>
            )}
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="modal-body">
          <div className="modal-title-row">
            <div className="modal-location-text">
              <MapPin size={15} />
              <span>{locationString}</span>
            </div>
            <h2 id="modal-dest-title" className="modal-dest-title">
              {destName}
            </h2>
          </div>

          {destination.imageCredit && destination.imageSource && (
            <p className="modal-image-credit">
              <a href={destination.imageSource} target="_blank" rel="noopener noreferrer">
                {destination.imageCredit}
              </a>
            </p>
          )}

          {/* Quick Info Grid */}
          <div className="modal-metrics-grid">
            <div className="modal-metric-card">
              <div className="modal-metric-icon-box">
                <Calendar size={18} />
              </div>
              <div>
                <div className="modal-metric-label">Best Season</div>
                <div className="modal-metric-val">{destination.bestTravelSeason || 'All Season'}</div>
              </div>
            </div>

            <div className="modal-metric-card">
              <div className="modal-metric-icon-box">
                <Wallet size={18} />
              </div>
              <div>
                <div className="modal-metric-label">Estimated Budget</div>
                <div className="modal-metric-val">{destination.estimatedBudget || 'Varies by season'}</div>
              </div>
            </div>

            <div className="modal-metric-card">
              <div className="modal-metric-icon-box">
                <Clock size={18} />
              </div>
              <div>
                <div className="modal-metric-label">Ideal Duration</div>
                <div className="modal-metric-val">{destination.idealDuration || '3–5 Days'}</div>
              </div>
            </div>
          </div>

          {/* Destination Overview */}
          <div className="modal-section-title">
            <Globe size={16} color="var(--color-primary)" />
            <span>Overview & Essence</span>
          </div>
          <p className="modal-description-text">
            {destination.description}
          </p>

          {/* Key Highlights */}
          {destination.highlights && destination.highlights.length > 0 && (
            <>
              <div className="modal-section-title">
                <Sparkles size={16} color="var(--color-gold)" />
                <span>Popular Sightseeing Highlights</span>
              </div>
              <div className="modal-highlights-grid">
                {destination.highlights.map((item, idx) => (
                  <div key={idx} className="modal-highlight-item">
                    <span className="modal-highlight-bullet">✦</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Category Tags */}
          {destination.categories && destination.categories.length > 0 && (
            <>
              <div className="modal-section-title">
                <span>Travel Categories</span>
              </div>
              <div className="modal-categories-wrap">
                {destination.categories.map((cat, idx) => (
                  <span key={idx} className="modal-category-pill">
                    {cat}
                  </span>
                ))}
              </div>
            </>
          )}

          {/* Local Culture Companion Snippet (Task 13) */}
          {(() => {
            const guide = getCultureGuide(destination.country, destName);
            return (
              <div style={{ marginTop: '1.15rem', padding: '0.9rem 1rem', background: 'var(--color-bg)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border-subtle)' }}>
                <div className="modal-section-title" style={{ marginTop: 0 }}>
                  <span>Local Culture & Etiquette ({guide.regionLabel})</span>
                </div>
                <ul style={{ paddingLeft: '1.15rem', fontSize: '0.84rem', color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <li>{guide.customs[0]}</li>
                  <li>{guide.foodTraditions[0]}</li>
                  <li>{guide.visitorGuidance[0]}</li>
                </ul>
              </div>
            );
          })()}
        </div>

        {/* Modal Action Footer */}
        <div className="modal-footer">
          <button 
            className={`modal-save-toggle-btn ${isSaved ? 'saved' : ''}`}
            onClick={() => onToggleSaved && onToggleSaved(destination.id)}
          >
            <Heart 
              size={16} 
              fill={isSaved ? "#E11D48" : "none"} 
              color={isSaved ? "#E11D48" : "currentColor"} 
            />
            <span>{isSaved ? 'Saved in Bucketlist' : 'Add to Bucketlist'}</span>
          </button>

          <button 
            className="modal-plan-action-btn"
            onClick={() => {
              onClose();
              if (onPlanTrip) onPlanTrip(destination);
            }}
          >
            <span>Plan Custom Trip</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
