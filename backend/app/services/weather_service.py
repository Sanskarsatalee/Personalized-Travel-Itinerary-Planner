"""
Weather-Aware Service (Task 10)
Uses Open-Meteo (free, open-source, no API key required) for geocoding and
short-range weather forecasts (up to 16 days ahead).
Never invents live weather data when the provider is unreachable or dates are out of range.
"""

from datetime import date, timedelta
from typing import Any, Dict, List, Optional
import httpx

GEOCODE_URL = "https://geocoding-api.open-meteo.com/v1/search"
FORECAST_URL = "https://api.open-meteo.com/v1/forecast"

WMO_CODES = {
    0: ("Clear sky", "sunny", False),
    1: ("Mainly clear", "sunny", False),
    2: ("Partly cloudy", "cloudy", False),
    3: ("Overcast", "cloudy", False),
    45: ("Foggy", "fog", False),
    48: ("Depositing rime fog", "fog", False),
    51: ("Light drizzle", "rain", True),
    53: ("Moderate drizzle", "rain", True),
    55: ("Dense drizzle", "rain", True),
    61: ("Slight rain", "rain", True),
    63: ("Moderate rain", "rain", True),
    65: ("Heavy rain", "rain", True),
    71: ("Slight snowfall", "snow", True),
    73: ("Moderate snowfall", "snow", True),
    75: ("Heavy snowfall", "snow", True),
    80: ("Slight rain showers", "rain", True),
    81: ("Moderate rain showers", "rain", True),
    82: ("Violent rain showers", "rain", True),
    95: ("Thunderstorm", "storm", True),
}


def get_weather_for_destination(
    location: str,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
) -> Dict[str, Any]:
    """
    Fetch real forecast data from Open-Meteo if within the 16-day forecast window.
    Returns a transparent status if dates are too far in the future or network fails.
    """
    today = date.today()
    max_forecast_date = today + timedelta(days=15)

    req_start = start_date or today
    req_end = end_date or (req_start + timedelta(days=4))

    if req_end < req_start or req_end < today:
        return {
            "location": location,
            "provider": "Open-Meteo",
            "available": False,
            "reason": "The requested forecast range ends before it starts or has already passed.",
            "guidance": "Choose a future date range to check the live forecast.",
            "days": [],
        }

    if req_start > max_forecast_date:
        return {
            "location": location,
            "provider": "Open-Meteo",
            "available": False,
            "reason": (
                f"Live daily forecasts are only available up to 16 days ahead (through {max_forecast_date.isoformat()}). "
                "Your trip starts beyond the live forecast horizon."
            ),
            "guidance": (
                "Check seasonal packing guidelines and keep indoor Plan B options ready for outdoor sightseeing slots."
            ),
            "days": [],
        }

    try:
        with httpx.Client(timeout=6.0) as client:
            geo_resp = client.get(
                GEOCODE_URL,
                params={"name": location, "count": 1, "language": "en", "format": "json"},
            )
            geo_resp.raise_for_status()
            geo_data = geo_resp.json()
            results = geo_data.get("results") or []
            if not results:
                return {
                    "location": location,
                    "provider": "Open-Meteo",
                    "available": False,
                    "reason": f"Could not geocode '{location}' for live weather lookup.",
                    "guidance": "Try a nearby major city name or prepare indoor backup activities.",
                    "days": [],
                }

            place = results[0]
            lat = place["latitude"]
            lon = place["longitude"]
            resolved_name = ", ".join(
                p for p in [place.get("name"), place.get("admin1"), place.get("country")] if p
            )

            clipped_start = max(req_start, today)
            clipped_end = min(req_end, max_forecast_date)

            fc_resp = client.get(
                FORECAST_URL,
                params={
                    "latitude": lat,
                    "longitude": lon,
                    "daily": "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
                    "timezone": "auto",
                    "start_date": clipped_start.isoformat(),
                    "end_date": clipped_end.isoformat(),
                },
            )
            fc_resp.raise_for_status()
            fc_data = fc_resp.json()
            daily = fc_data.get("daily") or {}

            dates = daily.get("time") or []
            codes = daily.get("weather_code") or []
            tmax = daily.get("temperature_2m_max") or []
            tmin = daily.get("temperature_2m_min") or []
            precip = daily.get("precipitation_probability_max") or []

            days_out: List[Dict[str, Any]] = []
            for i, d_str in enumerate(dates):
                code = codes[i] if i < len(codes) else 0
                label, icon, needs_plan_b = WMO_CODES.get(code, ("Variable conditions", "cloudy", False))
                prob = precip[i] if i < len(precip) and precip[i] is not None else 0
                if prob >= 50:
                    needs_plan_b = True
                days_out.append(
                    {
                        "date": d_str,
                        "condition": label,
                        "icon": icon,
                        "temp_max_c": tmax[i] if i < len(tmax) else None,
                        "temp_min_c": tmin[i] if i < len(tmin) else None,
                        "precipitation_chance": prob,
                        "suggest_plan_b": needs_plan_b,
                        "advisory": (
                            "High rain/storm chance — consider indoor Plan B alternatives."
                            if needs_plan_b
                            else "Favorable conditions for outdoor sightseeing."
                        ),
                    }
                )

            return {
                "location": resolved_name or location,
                "latitude": lat,
                "longitude": lon,
                "provider": "Open-Meteo",
                "available": True,
                "reason": None,
                "guidance": "Live forecast retrieved from Open-Meteo.",
                "days": days_out,
            }
    except Exception as exc:
        return {
            "location": location,
            "provider": "Open-Meteo",
            "available": False,
            "reason": f"Weather service is currently unreachable ({type(exc).__name__}).",
            "guidance": "Live forecast unavailable. Keep flexible indoor alternatives ready in your itinerary.",
            "days": [],
        }
