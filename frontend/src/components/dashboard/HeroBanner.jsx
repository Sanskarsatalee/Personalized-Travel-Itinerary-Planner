import React from 'react';
import { Sparkles, Calendar, MapPin, DollarSign, Compass, ArrowUpRight } from 'lucide-react';
import { heroFeaturedDestination } from '../../data/mockData';
import './HeroBanner.css';

export default function HeroBanner({ onPlanTrip, onExplore }) {
  const dest = heroFeaturedDestination;

  return (
    <div className="hero-banner-card">
      <div className="hero-banner-image-container">
        <img 
          src={dest.image} 
          alt={dest.title} 
          className="hero-banner-image"
        />
        <div className="hero-banner-gradient-overlay" />
      </div>

      <div className="hero-banner-content">
        <div className="hero-top-badges">
          <span className="hero-tagline-badge">
            <Sparkles size={13} className="hero-badge-sparkle" />
            {dest.tagline}
          </span>
          <span className="hero-season-badge">
            <Calendar size={13} />
            {dest.bestSeason}
          </span>
        </div>

        <h2 className="hero-banner-title font-display">{dest.title}</h2>
        <p className="hero-banner-description">{dest.description}</p>

        {/* Highlight Metadata Badges */}
        <div className="hero-meta-row">
          <div className="hero-meta-pill">
            <MapPin size={14} className="hero-meta-icon" />
            <span>{dest.country}</span>
          </div>
          <div className="hero-meta-pill">
            <Calendar size={14} className="hero-meta-icon" />
            <span>{dest.duration}</span>
          </div>
          <div className="hero-meta-pill">
            <DollarSign size={14} className="hero-meta-icon" />
            <span>{dest.estimatedBudget}</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="hero-actions-group">
          <button 
            className="hero-primary-cta"
            onClick={() =>
              onPlanTrip &&
              onPlanTrip({
                name: 'Kyoto',
                country: 'Japan',
                travelType: 'International',
                image: dest.image,
                highlights: ['Fushimi Inari Shrine', 'Arashiyama Bamboo Grove', 'Gion Historic District', 'Kinkaku-ji'],
              })
            }
          >
            <Sparkles size={17} />
            <span>Plan This Itinerary</span>
          </button>

          <button 
            className="hero-secondary-cta"
            onClick={() => onExplore && onExplore()}
          >
            <span>Explore Destination</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
