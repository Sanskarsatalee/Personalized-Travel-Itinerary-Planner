import React, { useState, useMemo } from 'react';
import { 
  Search, 
  X, 
  MapPin, 
  RotateCcw, 
  ChevronDown, 
  Compass, 
  Globe
} from 'lucide-react';
import DestinationCard from '../components/dashboard/DestinationCard';
import DestinationModal from '../components/common/DestinationModal';
import { destinations, DESTINATION_CATEGORIES } from '../data/destinations';
import './DiscoverPage.css';

export default function DiscoverPage({ 
  savedIds = [], 
  toggleSaved, 
  searchQuery = '',
  onOpenTripBuilder
}) {
  // ── Filters State ────────────────────────────────────────────────────────
  // A. Travel Type: 'All' | 'Domestic' (India) | 'International'
  const [selectedTravelType, setSelectedTravelType] = useState('All');

  // B. Category: 'All' | string from DESTINATION_CATEGORIES
  const [selectedCategory, setSelectedCategory] = useState('All');

  // C. Location: 'All' | State name (for India) | Country name (for International)
  const [selectedLocation, setSelectedLocation] = useState('All');

  // D. Local search query (if global header search isn't being actively used)
  const [localSearch, setLocalSearch] = useState('');

  // ── Modal State ──────────────────────────────────────────────────────────
  const [selectedDestination, setSelectedDestination] = useState(null);

  // Active query priority: header search takes precedence if typed
  const activeQuery = searchQuery.trim() !== '' ? searchQuery.trim() : localSearch.trim();
  const q = activeQuery.toLowerCase();

  // ── Compute Location Options Dynamically ─────────────────────────────────
  // Based on the selected travel type, populate the dropdown with states or countries
  const locationOptions = useMemo(() => {
    if (selectedTravelType === 'Domestic') {
      const states = Array.from(new Set(
        destinations
          .filter(d => d.travelType === 'Domestic' && d.state)
          .map(d => d.state)
      )).sort();
      return { type: 'State', list: states };
    }

    if (selectedTravelType === 'International') {
      const countries = Array.from(new Set(
        destinations
          .filter(d => d.travelType === 'International' && d.country)
          .map(d => d.country)
      )).sort();
      return { type: 'Country', list: countries };
    }

    // 'All' mode: provide all unique countries
    const allCountries = Array.from(new Set(
      destinations.map(d => d.country)
    )).sort();
    return { type: 'Country', list: allCountries };
  }, [selectedTravelType]);

  // When switching travel type, reset location filter if current location is invalid
  const handleTravelTypeChange = (type) => {
    setSelectedTravelType(type);
    setSelectedLocation('All');
  };

  // ── Multi-Filter Logic ───────────────────────────────────────────────────
  const filteredDestinations = useMemo(() => {
    return destinations.filter(dest => {
      // 1. Travel Type Filter
      if (selectedTravelType !== 'All' && dest.travelType !== selectedTravelType) {
        return false;
      }

      // 2. Category Filter
      if (selectedCategory !== 'All') {
        const hasCategory = dest.categories && dest.categories.includes(selectedCategory);
        if (!hasCategory) return false;
      }

      // 3. Location Filter (State or Country)
      if (selectedLocation !== 'All') {
        const matchesState = dest.state && dest.state.toLowerCase() === selectedLocation.toLowerCase();
        const matchesCountry = dest.country && dest.country.toLowerCase() === selectedLocation.toLowerCase();
        if (!matchesState && !matchesCountry) return false;
      }

      // 4. Search Filter (matches name, country, state, city, description, highlights)
      if (q !== '') {
        const matchName = (dest.name || dest.title || '').toLowerCase().includes(q);
        const matchCountry = (dest.country || '').toLowerCase().includes(q);
        const matchState = (dest.state || '').toLowerCase().includes(q);
        const matchCity = (dest.city || '').toLowerCase().includes(q);
        const matchDesc = (dest.description || '').toLowerCase().includes(q);
        const matchHighlights = dest.highlights && dest.highlights.some(h => h.toLowerCase().includes(q));

        if (!matchName && !matchCountry && !matchState && !matchCity && !matchDesc && !matchHighlights) {
          return false;
        }
      }

      return true;
    });
  }, [selectedTravelType, selectedCategory, selectedLocation, q]);

  // Count active filters to display reset action
  const hasActiveFilters = 
    selectedTravelType !== 'All' || 
    selectedCategory !== 'All' || 
    selectedLocation !== 'All' || 
    localSearch.trim() !== '';

  const handleResetFilters = () => {
    setSelectedTravelType('All');
    setSelectedCategory('All');
    setSelectedLocation('All');
    setLocalSearch('');
  };

  // Counts for the Scope Tabs
  const totalCount = destinations.length;
  const domesticCount = destinations.filter(d => d.travelType === 'Domestic').length;
  const internationalCount = destinations.filter(d => d.travelType === 'International').length;

  return (
    <div className="discover-page-view">
      {/* Page Header */}
      <div className="discover-header-section">
        <div>
          <h2 className="discover-page-title">
            Discover Travel Destinations
          </h2>
          <p className="discover-page-subtitle">
            Explore {totalCount}+ curated Indian and international destinations with rich cultural, spiritual, scenic, and adventure experiences.
          </p>
        </div>

        {/* Travel Scope Switcher */}
        <div className="travel-scope-tabs" role="tablist" aria-label="Filter by destination scope">
          <button
            className={`scope-tab-btn ${selectedTravelType === 'All' ? 'active' : ''}`}
            onClick={() => handleTravelTypeChange('All')}
          >
            <Globe size={14} />
            <span>All</span>
            <span className="scope-tab-count">{totalCount}</span>
          </button>
          <button
            className={`scope-tab-btn ${selectedTravelType === 'Domestic' ? 'active' : ''}`}
            onClick={() => handleTravelTypeChange('Domestic')}
          >
            <Compass size={14} />
            <span>Explore India</span>
            <span className="scope-tab-count">{domesticCount}</span>
          </button>
          <button
            className={`scope-tab-btn ${selectedTravelType === 'International' ? 'active' : ''}`}
            onClick={() => handleTravelTypeChange('International')}
          >
            <Globe size={14} />
            <span>International</span>
            <span className="scope-tab-count">{internationalCount}</span>
          </button>
        </div>
      </div>

      {/* Category Pills Bar */}
      <div className="category-filter-bar">
        <button
          className={`category-filter-btn ${selectedCategory === 'All' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('All')}
        >
          All Categories
        </button>
        {DESTINATION_CATEGORIES.map(category => (
          <button
            key={category}
            className={`category-filter-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Search Bar + Dynamic Location Filter Row */}
      <div className="filter-controls-row">
        {/* Search Input */}
        <div className="discover-search-box">
          <Search size={17} color="var(--color-text-muted)" />
          <input
            type="text"
            placeholder="Search by city, state, landmark, or description..."
            value={searchQuery.trim() !== '' ? searchQuery : localSearch}
            onChange={(e) => {
              if (searchQuery.trim() === '') setLocalSearch(e.target.value);
            }}
            className="discover-search-input"
            readOnly={searchQuery.trim() !== ''}
            aria-label="Search destinations"
          />
          {(localSearch || searchQuery) && (
            <button
              onClick={() => setLocalSearch('')}
              className="discover-search-clear"
              aria-label="Clear search input"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Dynamic Location Filter (State or Country) */}
        <div className="location-select-wrap">
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="location-dropdown"
            aria-label={`Filter by ${locationOptions.type}`}
          >
            <option value="All">All {locationOptions.type}s</option>
            {locationOptions.list.map(loc => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          <ChevronDown size={14} className="location-select-icon" />
        </div>

        {/* Reset Button */}
        {hasActiveFilters && (
          <button
            onClick={handleResetFilters}
            className="reset-filters-btn"
            title="Reset all active filters"
          >
            <RotateCcw size={13} />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      {/* Results Summary Bar */}
      <div className="results-summary-bar">
        <div className="results-count-text">
          Showing <strong>{filteredDestinations.length}</strong> of {destinations.length} destinations
          {activeQuery && <span> matching <em>"{activeQuery}"</em></span>}
        </div>

        {/* Active Filter Chips */}
        <div className="active-chips-wrap">
          {selectedTravelType !== 'All' && (
            <span className="active-filter-chip">
              {selectedTravelType === 'Domestic' ? 'India' : 'International'}
              <button onClick={() => setSelectedTravelType('All')}>
                <X size={12} />
              </button>
            </span>
          )}
          {selectedCategory !== 'All' && (
            <span className="active-filter-chip">
              {selectedCategory}
              <button onClick={() => setSelectedCategory('All')}>
                <X size={12} />
              </button>
            </span>
          )}
          {selectedLocation !== 'All' && (
            <span className="active-filter-chip">
              <MapPin size={11} />
              {selectedLocation}
              <button onClick={() => setSelectedLocation('All')}>
                <X size={12} />
              </button>
            </span>
          )}
        </div>
      </div>

      {/* Destinations Grid or Empty State */}
      {filteredDestinations.length > 0 ? (
        <div className="grid-cols-3">
          {filteredDestinations.map(dest => (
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
        <div className="discover-empty-state">
          <div className="discover-empty-icon">🗺️</div>
          <h3 className="discover-empty-title">No destinations found</h3>
          <p className="discover-empty-desc">
            We couldn't find any destinations matching your current combination of filters. Try clearing some filters or searching with different keywords.
          </p>
          <button
            onClick={handleResetFilters}
            className="btn btn-primary"
          >
            <RotateCcw size={15} />
            <span>Reset All Filters</span>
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
