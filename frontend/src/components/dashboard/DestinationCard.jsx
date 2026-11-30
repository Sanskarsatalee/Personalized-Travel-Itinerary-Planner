import React from 'react';
import { 
  Star, 
  MapPin, 
  Heart, 
  ArrowRight, 
  Clock, 
  Wallet,
  Info 
} from 'lucide-react';
import './DestinationCard.css';

// destination   – rich destination object from destinations.js or mockData.js
// isSaved       – boolean derived from the global savedIds array in App.jsx
// onToggleSaved – callback to App.jsx's toggleSaved(id)
// onOpenDetails – callback to launch the DestinationModal dialog
export default function DestinationCard({ 
  destination, 
  isSaved = false, 
  onToggleSaved,
  onOpenDetails,
  onPlanTrip
}) {
  const destName = destination.name || destination.title;
  const isDomestic = destination.travelType === 'Domestic';

  // Format concise location string: City / State, Country
  const locationText = [
    destination.city || destination.state,
    destination.country
  ].filter(Boolean).join(', ') || destination.country;

  // Primary badge tag: show primary category or travel type
  const primaryBadge = destination.style || 
    (destination.categories && destination.categories[0]) || 
    (isDomestic ? 'Incredible India' : 'International');

  const handleCardClick = () => {
    if (onOpenDetails) onOpenDetails(destination);
  };

  return (
    <div 
      className="destination-card card"
      onClick={handleCardClick}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${destName}`}
    >
      <div className="dest-image-box">
        <img 
          src={destination.image} 
          alt={destName} 
          className="dest-image"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.hidden = true;
            event.currentTarget.parentElement?.classList.add('image-fallback');
          }}
        />
        <div className="dest-image-overlay" />

        {/* Travel Scope / Category Pill */}
        <div className="dest-travel-type-pill">
          {primaryBadge}
        </div>

        {/* Rating Badge (if present) */}
        {destination.rating && (
          <div className="dest-rating-pill">
            <Star size={13} className="star-icon" fill="#D4AF37" color="#D4AF37" />
            <span className="dest-rating-val">{destination.rating}</span>
            {destination.reviewsCount && (
              <span className="dest-reviews-count">({destination.reviewsCount})</span>
            )}
          </div>
        )}

        {/* Save Toggle — calls global toggleSaved handler */}
        <button 
          className={`dest-save-btn ${isSaved ? 'saved' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            if (onToggleSaved) onToggleSaved(destination.id);
          }}
          aria-label={isSaved ? "Remove from saved places" : "Save destination to bucketlist"}
          aria-pressed={isSaved}
          title={isSaved ? "Remove from saved places" : "Save to bucketlist"}
        >
          <Heart 
            size={16} 
            fill={isSaved ? "#E11D48" : "none"} 
            color={isSaved ? "#E11D48" : "#FFFFFF"} 
          />
        </button>

        {/* Price Tier Badge if available */}
        {destination.priceTier && (
          <div className="dest-price-tier-pill">
            {destination.priceTier}
          </div>
        )}

        {destination.imageCredit && destination.imageSource && (
          <a
            className="dest-image-credit"
            href={destination.imageSource}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Image attribution: ${destination.imageCredit}`}
            onClick={(event) => event.stopPropagation()}
          >
            {destination.imageCredit}
          </a>
        )}
      </div>

      <div className="dest-content">
        {/* Location Row */}
        <div className="dest-location-row">
          <MapPin size={13} className="dest-pin-icon" />
          <span className="dest-country-text">{locationText}</span>
          {isDomestic && (
            <span className="dest-domestic-tag">India</span>
          )}
        </div>

        {/* Destination Name */}
        <h3 className="dest-title" title={destName}>
          {destName}
        </h3>

        {/* Short Description */}
        {destination.description && (
          <p className="dest-description-snippet">
            {destination.description}
          </p>
        )}

        {/* Highlights List */}
        {destination.highlights && destination.highlights.length > 0 && (
          <div className="dest-highlights-wrap">
            {destination.highlights.slice(0, 3).map((item, idx) => (
              <span key={idx} className="dest-highlight-pill">
                {item}
              </span>
            ))}
          </div>
        )}

        {/* Travel Meta Info: Estimated Budget & Ideal Duration */}
        <div className="dest-meta-info-row">
          {destination.estimatedBudget && (
            <div className="dest-meta-item" title="Approximate Estimated Budget">
              <Wallet size={13} className="dest-meta-icon" />
              <span>{destination.estimatedBudget}</span>
            </div>
          )}
          {destination.idealDuration && (
            <div className="dest-meta-item" title="Recommended Ideal Duration">
              <Clock size={13} className="dest-meta-icon" />
              <span>{destination.idealDuration}</span>
            </div>
          )}
        </div>

        {/* Card Footer Actions */}
        <div className="dest-footer">
          <button 
            className="dest-details-btn"
            onClick={(e) => {
              e.stopPropagation();
              if (onOpenDetails) onOpenDetails(destination);
            }}
            title="View destination overview and highlights"
          >
            <Info size={14} />
            <span>Details</span>
          </button>

          <button 
            className="dest-plan-btn"
            onClick={(e) => {
              e.stopPropagation();
              if (onPlanTrip) {
                onPlanTrip(destination);
              } else if (onOpenDetails) {
                onOpenDetails(destination);
              }
            }}
            title="Plan trip for this destination"
          >
            <span>Plan Trip</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
