import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Users,
  Wallet,
  MapPin,
  Printer,
  Download,
  CloudSun,
  ShieldAlert,
  Sparkles,
  Trash2,
  Route,
  Compass,
  BookOpen,
  Gem,
  ExternalLink,
  Loader2,
  Share2,
  Copy,
} from 'lucide-react';
import {
  deleteTrip,
  generatePlanB,
  getWeatherForecast,
  updateTrip,
} from '../../services/tripsApi';
import {
  getCultureGuide,
  getMatchingHiddenGems,
} from '../../data/travelCompanionData';
import { buildItineraryText } from '../../services/itineraryExport';
import { optimizeTripRoutes } from '../../services/routePlanner';
import { createShareUrl } from '../../services/sharedTrip';
import './ItineraryTimeline.css';

export default function ItineraryTimeline({
  trip,
  onBack,
  onTripUpdated,
  onTripDeleted,
  readOnly = false,
}) {
  const [activeSubTab, setActiveSubTab] = useState('itinerary'); // itinerary | route | culture | gems
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [routeState, setRouteState] = useState({
    tripId: null,
    status: 'idle',
    days: [],
    message: '',
    error: '',
  });
  const [shareUrl, setShareUrl] = useState('');
  const [shareMessage, setShareMessage] = useState('');

  const [statusUpdating, setStatusUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState('');

  // Plan B modal/drawer state
  const [planBState, setPlanBState] = useState({
    open: false,
    loading: false,
    activity: null,
    reason: 'weather',
    result: null,
    error: '',
  });

  useEffect(() => {
    if (readOnly || !trip?.destination_name) return;
    let cancelled = false;
    setWeatherLoading(true);
    getWeatherForecast(trip.destination_name, trip.start_date, trip.end_date)
      .then((data) => {
        if (!cancelled) setWeather(data);
      })
      .catch(() => {
        if (!cancelled) {
          setWeather({
            available: false,
            reason: 'Unable to reach weather service.',
            guidance: 'Keep indoor Plan B options ready.',
            days: [],
          });
        }
      })
      .finally(() => {
        if (!cancelled) setWeatherLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [readOnly, trip?.id, trip?.destination_name, trip?.start_date, trip?.end_date]);

  useEffect(() => {
    if (
      activeSubTab !== 'route' ||
      !trip ||
      (routeState.tripId === trip.id && routeState.status !== 'idle')
    ) {
      return undefined;
    }

    let cancelled = false;
    setRouteState({
      tripId: trip.id,
      status: 'loading',
      days: trip.days || [],
      message: '',
      error: '',
    });
    optimizeTripRoutes(trip)
      .then((result) => {
        if (!cancelled) {
          setRouteState({
            tripId: trip.id,
            status: 'ready',
            days: result.days,
            message: result.message,
            error: '',
          });
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setRouteState({
            tripId: trip.id,
            status: 'error',
            days: trip.days || [],
            message: '',
            error: err?.message || 'Could not optimize routes. The saved order is unchanged.',
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeSubTab, routeState.status, routeState.tripId, trip]);

  if (!trip) return null;

  const days = trip.days || [];
  const displayDays =
    routeState.tripId === trip.id && routeState.status === 'ready'
      ? routeState.days
      : days;
  const totalEstimatedSpend = days.reduce(
    (sum, d) =>
      sum +
      (d.activities || []).reduce((aSum, a) => aSum + Number(a.estimated_cost || 0), 0),
    0
  );
  const totalBudget = Number(trip.total_budget || 0);
  const budgetRatio = totalBudget > 0 ? Math.min((totalEstimatedSpend / totalBudget) * 100, 100) : 0;

  const cultureGuide = getCultureGuide('', trip.destination_name);
  const hiddenGems = getMatchingHiddenGems(trip.destination_name);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setStatusUpdating(true);
    setActionError('');
    try {
      const updated = await updateTrip(trip.id, { status: newStatus });
      if (onTripUpdated) onTripUpdated(updated);
    } catch (err) {
      setActionError(err?.message || 'Failed to update trip status.');
    } finally {
      setStatusUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${trip.title}" permanently?`)) return;
    setDeleting(true);
    setActionError('');
    try {
      await deleteTrip(trip.id);
      if (onTripDeleted) onTripDeleted(trip.id);
    } catch (err) {
      setActionError(err?.message || 'Failed to delete trip.');
      setDeleting(false);
    }
  };

  const handleOpenPlanB = async (activity, reason = 'weather') => {
    setPlanBState({
      open: true,
      loading: true,
      activity,
      reason,
      result: null,
      error: '',
    });

    try {
      const res = await generatePlanB({
        destination_name: trip.destination_name,
        activity_title: activity.activity_title,
        activity_category: activity.activity_category || 'Sightseeing',
        reason,
        travel_style: trip.travel_style || 'Cultural Heritage',
      });
      setPlanBState((prev) => ({ ...prev, loading: false, result: res }));
    } catch (err) {
      setPlanBState((prev) => ({
        ...prev,
        loading: false,
        error: err?.message || 'Could not generate Plan B alternatives.',
      }));
    }
  };

  const copyShareUrl = async (url = shareUrl) => {
    try {
      if (!url || !navigator.clipboard?.writeText) {
        throw new Error('Clipboard access is unavailable. Select and copy the share link.');
      }
      await navigator.clipboard.writeText(url);
      setShareMessage('Share link copied to clipboard.');
      setActionError('');
    } catch (err) {
      setShareMessage('');
      setActionError(err?.message || 'Could not copy the share link.');
    }
  };

  const handleShareTrip = async () => {
    setActionError('');
    setShareMessage('');
    try {
      const url = await createShareUrl({ ...trip, days: displayDays });
      setShareUrl(url);
      if (navigator.share) {
        try {
          await navigator.share({
            title: trip.title || 'Shared travel itinerary',
            text: `View the itinerary for ${trip.destination_name}.`,
            url,
          });
          setShareMessage('Share sheet opened.');
          return;
        } catch (err) {
          if (err?.name === 'AbortError') return;
        }
      }
      await copyShareUrl(url);
    } catch (err) {
      setActionError(err?.message || 'Could not create a share link for this trip.');
    }
  };

  const handlePrint = () => {
    setActionError('');
    try {
      window.print();
    } catch (err) {
      setActionError(err?.message || 'Could not open the print dialog.');
    }
  };

  const handleDownloadText = () => {
    setActionError('');
    try {
      const blob = new Blob([buildItineraryText({ ...trip, days: displayDays })], {
        type: 'text/plain;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `${(trip.destination_name || 'trip')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')}-itinerary.txt`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      setActionError(err?.message || 'Could not export the itinerary as a text file.');
    }
  };

  const buildGoogleMapsRouteUrl = (day) => {
    const stops = (day.activities || [])
      .map((a) => a.location_name || `${a.activity_title}, ${trip.destination_name}`)
      .filter(Boolean);
    if (stops.length === 0) {
      return `https://www.openstreetmap.org/search?query=${encodeURIComponent(trip.destination_name)}`;
    }
    if (stops.length === 1) {
      return `https://www.openstreetmap.org/search?query=${encodeURIComponent(stops[0])}`;
    }
    const origin = encodeURIComponent(stops[0]);
    const destination = encodeURIComponent(stops[stops.length - 1]);
    const waypoints = stops.slice(1, -1).map(encodeURIComponent).join('|');
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${waypoints ? `&waypoints=${waypoints}` : ''}`;
  };

  return (
    <div className="it-container">
      {/* Top Toolbar */}
      <div className="it-toolbar no-print">
        {onBack ? (
          <button className="btn btn-secondary" onClick={onBack}>
            <ArrowLeft size={16} />
            <span>Back to My Trips</span>
          </button>
        ) : <span />}

        <div className="it-toolbar-actions">
          {!readOnly && (
            <select
              aria-label="Trip status"
              value={trip.status || 'planning'}
              onChange={handleStatusChange}
              disabled={statusUpdating}
              className="it-status-select"
            >
              <option value="planning">Status: In Planning</option>
              <option value="confirmed">Status: Confirmed</option>
              <option value="completed">Status: Completed</option>
              <option value="archived">Status: Archived</option>
            </select>
          )}

          <button className="btn btn-outline" onClick={handlePrint}>
            <Printer size={15} />
            <span>Print / PDF</span>
          </button>

          <button className="btn btn-outline" onClick={handleDownloadText}>
            <Download size={15} />
            <span>Export .txt</span>
          </button>

          {!readOnly && (
            <button className="btn btn-outline" onClick={handleShareTrip}>
              <Share2 size={15} />
              <span>Share Trip</span>
            </button>
          )}

          {!readOnly && (
            <button
              className="btn it-delete-btn"
              onClick={handleDelete}
              disabled={deleting}
              title="Delete this trip"
            >
              <Trash2 size={15} />
              <span>{deleting ? 'Deleting…' : 'Delete'}</span>
            </button>
          )}
        </div>
      </div>

      {actionError && <div className="it-error no-print" role="alert">{actionError}</div>}
      {shareUrl && !readOnly && (
        <div className="it-share-panel no-print" role={shareMessage ? 'status' : 'group'}>
          <label htmlFor="it-share-link">Share link (anyone with this link can view this itinerary)</label>
          <div>
            <input id="it-share-link" type="url" readOnly value={shareUrl} onFocus={(event) => event.target.select()} />
            <button className="btn btn-outline" onClick={() => copyShareUrl()}>
              <Copy size={14} />
              <span>Copy link</span>
            </button>
          </div>
          {shareMessage && <span>{shareMessage}</span>}
        </div>
      )}

      {/* Trip Header Summary Card */}
      <div className="it-hero card">
        <div className="it-hero-main">
          <div className="it-hero-badges">
            <span className="badge badge-primary">{trip.travel_style || 'Personalized'}</span>
            <span className={`badge badge-status-${trip.status || 'planning'}`}>
              {(trip.status || 'planning').toUpperCase()}
            </span>
            {trip.generation_mode && (
              <span className="badge badge-sage">{trip.generation_mode}</span>
            )}
          </div>
          <h2 className="it-title">{trip.title}</h2>
          <div className="it-meta-row">
            <span><MapPin size={14} /> {trip.destination_name}</span>
            <span>
              <Calendar size={14} />{' '}
              {trip.start_date
                ? `${trip.start_date} – ${trip.end_date || trip.start_date}`
                : `${trip.days_count} Days (Flexible)`}
            </span>
            <span><Users size={14} /> {trip.travelers_count} Travelers</span>
          </div>
        </div>

        {/* Budget Intelligence Box */}
        <div className="it-budget-box">
          <div className="it-budget-header">
            <span><Wallet size={15} /> Budget Intelligence</span>
            <strong>{totalEstimatedSpend.toFixed(0)} / {totalBudget.toFixed(0)}</strong>
          </div>
          <div className="it-budget-bar-bg">
            <div className="it-budget-bar-fill" style={{ width: `${budgetRatio}%` }} />
          </div>
          <p className="it-budget-caption">
            Estimated daily activity & dining spend ({days.length} days). Accommodation & intercity transit reserved in remaining buffer.
          </p>
        </div>
      </div>

      {/* Weather-Aware Strip (Task 10) */}
      <div className="it-weather-card card">
        <div className="it-weather-header">
          <CloudSun size={18} color="var(--color-primary)" />
          <strong>Weather-Aware Advisory ({trip.destination_name})</strong>
          {weather?.provider && <span className="badge badge-sage">{weather.provider}</span>}
        </div>

        {weatherLoading ? (
          <p className="it-weather-msg">Checking weather forecast…</p>
        ) : weather?.available && weather.days?.length > 0 ? (
          <div className="it-weather-days">
            {weather.days.map((wd) => (
              <div key={wd.date} className={`it-weather-day ${wd.suggest_plan_b ? 'warn' : ''}`}>
                <span className="wd-date">{wd.date}</span>
                <span className="wd-cond">{wd.condition}</span>
                <span className="wd-temp">{wd.temp_min_c}° – {wd.temp_max_c}°C</span>
                <span className="wd-precip">Rain: {wd.precipitation_chance}%</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="it-weather-msg">
            {weather?.reason || 'Live forecast unavailable.'} {weather?.guidance || ''}
          </p>
        )}
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="it-subtabs no-print">
        <button
          className={`it-subtab ${activeSubTab === 'itinerary' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('itinerary')}
        >
          <Calendar size={15} /> Daily Timeline ({days.length} Days)
        </button>
        <button
          className={`it-subtab ${activeSubTab === 'route' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('route')}
        >
          <Route size={15} /> Route & Map Order
        </button>
        <button
          className={`it-subtab ${activeSubTab === 'culture' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('culture')}
        >
          <BookOpen size={15} /> Local Culture Companion
        </button>
        <button
          className={`it-subtab ${activeSubTab === 'gems' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('gems')}
        >
          <Gem size={15} /> Hidden Gems
        </button>
      </div>

      {/* TAB 1: DAILY TIMELINE */}
      {activeSubTab === 'itinerary' && (
        <div className="it-days-list">
          {displayDays.map((day) => (
            <div key={day.day_number} className="it-day-card card">
              <div className="it-day-header">
                <div>
                  <span className="it-day-pill">Day {day.day_number}</span>
                  {day.day_date && <span className="it-day-date">{day.day_date}</span>}
                  <h3 className="it-day-theme">{day.theme_title || `Day ${day.day_number} Exploration`}</h3>
                </div>
              </div>
              {day.summary && <p className="it-day-summary">{day.summary}</p>}

              <div className="it-activities-list">
                {(day.activities || []).map((act, idx) => (
                  <div key={act.id || idx} className="it-activity-row">
                    <div className="it-slot-col">
                      <span className={`it-slot-badge slot-${(act.time_slot || 'Morning').toLowerCase()}`}>
                        {act.time_slot}
                      </span>
                    </div>
                    <div className="it-act-body">
                      <div className="it-act-top">
                        <h4 className="it-act-title">{act.activity_title}</h4>
                        <span className="it-act-cost">Est. {Number(act.estimated_cost || 0).toFixed(0)}</span>
                      </div>
                      <div className="it-act-meta">
                        <span><MapPin size={12} /> {act.location_name || trip.destination_name}</span>
                        {act.activity_category && (
                          <span className="badge badge-sage">{act.activity_category}</span>
                        )}
                      </div>
                      {act.travel_from_previous && (
                        <p className="it-travel-leg">
                          Travel from previous stop: {act.travel_from_previous.source === 'straight-line'
                            ? `approx. ${Number(act.travel_from_previous.distance_km).toFixed(1)} km straight-line; driving time unavailable`
                            : `${Number(act.travel_from_previous.distance_km).toFixed(1)} km driving, approx. ${act.travel_from_previous.duration_minutes} min`}
                        </p>
                      )}
                      {act.notes && <p className="it-act-notes">{act.notes}</p>}
                    </div>
                    {!readOnly && (
                      <div className="it-act-actions no-print">
                        <button
                          className="it-planb-btn"
                          onClick={() => handleOpenPlanB(act, 'weather')}
                          title="Generate Plan B alternative"
                        >
                          <ShieldAlert size={14} />
                          <span>Plan B</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: ROUTE & MAP ORDER (Task 7) */}
      {activeSubTab === 'route' && (
        <div className="it-route-panel card">
          <div className="it-panel-intro">
            <h3><Compass size={18} /> Day-by-Day Route Sequence</h3>
            <p>
              When every stop in a day has a reliable mapped location, stops are ordered by scheduled time and then proximity. Otherwise the saved order is retained. Location names are looked up using public OpenStreetMap services.
            </p>
            <p className="it-route-attribution">
              Driving estimates use OSRM and OpenStreetMap data ©{' '}
              <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
                OpenStreetMap contributors
              </a>
              . Estimates are approximate, not turn-by-turn directions.
            </p>
            {routeState.status === 'loading' && (
              <p className="it-route-status" role="status">
                <Loader2 size={15} className="tb-spin" /> Finding mapped locations and estimating routes…
              </p>
            )}
            {routeState.message && <p className="it-route-status">{routeState.message}</p>}
            {routeState.error && <p className="it-error" role="alert">{routeState.error}</p>}
          </div>
          <div className="it-route-days">
            {displayDays.map((day) => (
              <div key={day.day_number} className="it-route-day-box">
                <div className="it-route-day-top">
                  <strong>Day {day.day_number}: {day.theme_title}</strong>
                  <a
                    href={buildGoogleMapsRouteUrl(day)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                  >
                    <span>Open Route in Maps</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
                <ol className="it-route-stops">
                  {(day.activities || []).map((act, idx) => (
                    <li key={idx}>
                      <span className="route-stop-num">{idx + 1}</span>
                      <div>
                        <strong>{act.activity_title}</strong>
                        <span className="route-stop-loc"> — {act.location_name || trip.destination_name}</span>
                        {act.travel_from_previous && (
                          <span className="route-stop-travel">
                            {act.travel_from_previous.source === 'straight-line'
                              ? `Approx. ${Number(act.travel_from_previous.distance_km).toFixed(1)} km straight-line; driving time unavailable`
                              : `${Number(act.travel_from_previous.distance_km).toFixed(1)} km driving • approx. ${act.travel_from_previous.duration_minutes} min`}
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: LOCAL CULTURE COMPANION (Task 13) */}
      {activeSubTab === 'culture' && (
        <div className="it-companion-panel card">
          <div className="it-panel-intro">
            <h3><BookOpen size={18} /> {cultureGuide.regionLabel}</h3>
            <p>Informational etiquette, customs, and regional food guidance for respectful travel.</p>
          </div>
          <div className="it-culture-grid">
            <div className="it-culture-block">
              <h4>Local Customs & Etiquette</h4>
              <ul>{cultureGuide.customs.map((c, i) => <li key={i}>{c}</li>)}</ul>
            </div>
            <div className="it-culture-block">
              <h4>Food Traditions</h4>
              <ul>{cultureGuide.foodTraditions.map((f, i) => <li key={i}>{f}</li>)}</ul>
            </div>
            <div className="it-culture-block">
              <h4>Visitor Guidance</h4>
              <ul>{cultureGuide.visitorGuidance.map((v, i) => <li key={i}>{v}</li>)}</ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: HIDDEN GEMS DISCOVERY (Task 12) */}
      {activeSubTab === 'gems' && (
        <div className="it-companion-panel card">
          <div className="it-panel-intro">
            <h3><Gem size={18} /> Hidden Gems Near & Inspired By Your Journey</h3>
            <p>Curated lesser-known places (informational recommendations—verify local access before visiting).</p>
          </div>
          <div className="it-gems-grid">
            {hiddenGems.length > 0 ? (
              hiddenGems.map((gem) => (
                <div key={gem.id} className="it-gem-card">
                  <span className="badge badge-gold">{gem.category}</span>
                  <h4>{gem.name}</h4>
                  <p className="it-gem-loc"><MapPin size={12} /> {gem.location}</p>
                  <p className="it-gem-desc">{gem.description}</p>
                  <p className="it-gem-why"><strong>Why visit:</strong> {gem.whyRecommended}</p>
                </div>
              ))
            ) : (
              <p>No curated hidden gems are available for this destination yet.</p>
            )}
          </div>
        </div>
      )}

      {/* PLAN B MODAL (Task 11) */}
      {planBState.open && (
        <div
          className="tb-backdrop no-print"
          onClick={() => setPlanBState((prev) => ({ ...prev, open: false }))}
        >
          <div className="it-planb-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tb-header">
              <div>
                <span className="tb-kicker"><ShieldAlert size={13} /> Plan B Generator</span>
                <h3 className="tb-title">Backup Options for {planBState.activity?.activity_title}</h3>
              </div>
              <button
                className="tb-close"
                onClick={() => setPlanBState((prev) => ({ ...prev, open: false }))}
              >
                ✕
              </button>
            </div>

            <div className="it-planb-reasons">
              <span>Disruption reason:</span>
              {['weather', 'closed', 'crowded', 'energy'].map((r) => (
                <button
                  key={r}
                  className={`tb-interest-chip ${planBState.reason === r ? 'active' : ''}`}
                  onClick={() => handleOpenPlanB(planBState.activity, r)}
                >
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>

            {planBState.loading ? (
              <div className="it-planb-loading">
                <Loader2 size={20} className="tb-spin" /> Finding backup alternatives…
              </div>
            ) : planBState.error ? (
              <div className="it-error">{planBState.error}</div>
            ) : planBState.result ? (
              <div>
                <p className="it-planb-disclaimer">{planBState.result.disclaimer}</p>
                <div className="it-planb-list">
                  {planBState.result.alternatives.map((alt, i) => (
                    <div key={i} className="it-planb-item">
                      <div className="it-planb-top">
                        <strong>{alt.title}</strong>
                        <span className="badge badge-sage">{alt.category}</span>
                      </div>
                      <p className="it-planb-loc"><MapPin size={12} /> {alt.location_name} • Est. {alt.estimated_cost}</p>
                      <p className="it-planb-why">{alt.why_it_fits}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}

      <section className="it-print-only">
        <h1>{trip.title}</h1>
        <p><strong>Destination:</strong> {trip.destination_name}</p>
        <p>
          <strong>Dates:</strong>{' '}
          {trip.start_date
            ? `${trip.start_date} to ${trip.end_date || trip.start_date}`
            : `${trip.days_count} days (flexible dates)`}
          {' | '}
          <strong>Travelers:</strong> {trip.travelers_count}
        </p>
        <p>
          <strong>Travel style:</strong> {trip.travel_style || 'Custom'}
          {' | '}
          <strong>Budget:</strong> {totalBudget.toFixed(0)}
          {' | '}
          <strong>Estimated activity spend:</strong> {totalEstimatedSpend.toFixed(0)}
        </p>
        {displayDays.map((day) => (
          <article className="it-print-day" key={day.day_number}>
            <h2>Day {day.day_number}: {day.theme_title || `Day ${day.day_number}`}</h2>
            {day.day_date && <p><strong>Date:</strong> {day.day_date}</p>}
            {day.summary && <p>{day.summary}</p>}
            <ol>
              {(day.activities || []).map((activity, index) => (
                <li key={activity.id || index}>
                  <strong>[{activity.time_slot}] {activity.activity_title}</strong>
                  {' — '}{activity.location_name || trip.destination_name}
                  {activity.travel_from_previous && (
                    <div>
                      Travel from previous stop: {activity.travel_from_previous.source === 'straight-line'
                        ? `approx. ${Number(activity.travel_from_previous.distance_km).toFixed(1)} km straight-line; driving time unavailable`
                        : `${Number(activity.travel_from_previous.distance_km).toFixed(1)} km driving, approx. ${activity.travel_from_previous.duration_minutes} min`}
                    </div>
                  )}
                  {activity.notes && <div>{activity.notes}</div>}
                </li>
              ))}
            </ol>
          </article>
        ))}
      </section>
    </div>
  );
}
