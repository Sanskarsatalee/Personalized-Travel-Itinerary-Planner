import React from 'react';
import { Calendar, MapPin, Users, DollarSign, ArrowRight, Clock } from 'lucide-react';
import './TripCard.css';

const DEFAULT_TRIP_IMAGE =
  "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80";

export default function TripCard({ trip, variant = 'upcoming', onViewItinerary }) {
  const isUpcoming = variant === 'upcoming';
  const coverImage = trip.cover_image_url || trip.coverImage || DEFAULT_TRIP_IMAGE;
  const destination = trip.destination_name || trip.destination || '';
  const daysCount = trip.days_count ?? trip.daysCount ?? 1;
  const travelers = trip.travelers_count ?? trip.travelers ?? 1;
  const budgetTotal =
    trip.budgetTotal !== undefined
      ? trip.budgetTotal
      : trip.total_budget !== undefined
      ? `${Number(trip.total_budget).toLocaleString()}`
      : null;
  const dates =
    trip.dates ||
    (trip.start_date
      ? `${trip.start_date}${trip.end_date ? ` – ${trip.end_date}` : ''}`
      : 'Flexible Dates');
  const rawStatus = (trip.status || 'planning').toLowerCase();
  const statusVariant = trip.statusVariant || (rawStatus === 'archived' ? 'completed' : rawStatus);
  const statusLabel =
    trip.status && ['In Planning', 'Confirmed', 'Completed'].includes(trip.status)
      ? trip.status
      : rawStatus.charAt(0).toUpperCase() + rawStatus.slice(1);

  return (
    <div className={`trip-card card trip-card-${variant}`}>
      <div className="trip-card-image-box">
        <img 
          src={coverImage} 
          alt={trip.title} 
          className="trip-card-img"
          loading="lazy"
        />
        {/* Status Badge */}
        <div className={`trip-status-pill status-${statusVariant}`}>
          <span className="status-dot" />
          <span>{statusLabel}</span>
        </div>

        {isUpcoming && trip.daysLeft && (
          <div className="trip-countdown-pill">
            <Clock size={12} />
            <span>In {trip.daysLeft} days</span>
          </div>
        )}
      </div>

      <div className="trip-card-body">
        <div className="trip-location-row">
          <MapPin size={14} className="trip-location-icon" />
          <span className="trip-location-text">{destination}</span>
        </div>

        <h3 className="trip-card-title">{trip.title}</h3>

        {trip.summary && (
          <p className="trip-card-summary">{trip.summary}</p>
        )}

        {/* Trip Meta Grid */}
        <div className="trip-meta-tags">
          <div className="trip-meta-item">
            <Calendar size={13} className="meta-icon" />
            <span>{dates}</span>
          </div>
          <div className="trip-meta-item">
            <Users size={13} className="meta-icon" />
            <span>{travelers} Travelers</span>
          </div>
          {budgetTotal && (
            <div className="trip-meta-item">
              <DollarSign size={13} className="meta-icon" />
              <span>{budgetTotal} Budget</span>
            </div>
          )}
        </div>

        {/* Footer Action */}
        <div className="trip-card-footer">
          <span className="trip-days-count">{daysCount} Days Plan</span>
          <button 
            className="trip-view-btn"
            onClick={() => onViewItinerary && onViewItinerary(trip)}
          >
            <span>{isUpcoming ? 'View Itinerary' : 'Review Trip'}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
