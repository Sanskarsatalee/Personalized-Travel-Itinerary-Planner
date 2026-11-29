"""
Prompt Structuring Service (Task 4)
Builds sanitized, consistent, PII-free structured prompts for itinerary generation
and Plan B fallback suggestions.
"""

import re
from typing import Dict, List
from app.schemas.trips import PlanBRequest, TripGenerateRequest

# Strip control characters and excessive whitespace to prevent prompt formatting issues
_CONTROL_CHARS_RE = re.compile(r"[\x00-\x1f\x7f]+")


def _safe_field(value: str | None, fallback: str = "Not specified", max_len: int = 200) -> str:
    if not value:
        return fallback
    cleaned = _CONTROL_CHARS_RE.sub(" ", value).strip()
    return cleaned[:max_len] if cleaned else fallback


def _safe_list(items: List[str], fallback: str = "General sightseeing", max_items: int = 12) -> str:
    cleaned = [_safe_field(item, "", 80) for item in items[:max_items]]
    cleaned = [item for item in cleaned if item]
    return ", ".join(cleaned) if cleaned else fallback


def build_itinerary_prompt(
    request: TripGenerateRequest,
    user_preferences: Dict[str, str] | None = None,
) -> Dict[str, str]:
    """
    Build a structured, PII-free itinerary generation prompt combining trip inputs
    with the user's saved travel preferences.

    NOTE: Never includes user_id, email, passwords, or JWT tokens.
    """
    prefs = user_preferences or {}

    travel_style = _safe_field(
        request.travel_style or prefs.get("travel_style"),
        "Cultural Heritage",
    )
    pace_preference = _safe_field(
        request.pace_preference or prefs.get("pace_preference"),
        "Moderate",
    )
    accommodation_type = _safe_field(
        request.accommodation_type or prefs.get("accommodation_type"),
        "Mid-range Boutique",
    )
    dietary_preference = _safe_field(
        request.dietary_preference or prefs.get("dietary_preference"),
        "No restrictions",
    )
    budget_tier = _safe_field(
        request.preferred_budget_tier or prefs.get("preferred_budget_tier"),
        "$$",
    )

    location_parts = [request.destination_name]
    if request.state:
        location_parts.append(request.state)
    if request.country and request.country.lower() != request.destination_name.lower():
        location_parts.append(request.country)
    destination_label = ", ".join(_safe_field(p) for p in location_parts)

    date_window = (
        f"{request.start_date.isoformat()} to {request.end_date.isoformat()}"
        if request.start_date and request.end_date
        else f"{request.days_count} days (flexible dates)"
    )

    interests_text = _safe_list(request.interests, "Local culture, scenic spots, regional food")
    highlights_text = _safe_list(request.highlights, "Top landmarks")
    weather_note = _safe_field(
        request.weather_considerations,
        "Account for seasonal comfort and keep indoor backups available.",
        300,
    )
    constraints_note = _safe_field(
        request.travel_constraints,
        "Standard accessible pacing with realistic transit buffers.",
        300,
    )

    system_instruction = (
        "You are an expert travel itinerary architect. Return strictly valid JSON matching the "
        "requested schema. Never fabricate live ticket availability or guaranteed opening hours. "
        "Respect the traveler's dietary preference, pace, and budget."
    )

    user_prompt = (
        f"Create a {request.days_count}-day structured itinerary for {destination_label}.\n"
        f"- Travel Dates: {date_window}\n"
        f"- Travelers: {request.travelers_count}\n"
        f"- Total Budget: {request.total_budget:.0f} {request.currency} (Tier: {budget_tier})\n"
        f"- Travel Style: {travel_style}\n"
        f"- Pace Preference: {pace_preference}\n"
        f"- Accommodation Preference: {accommodation_type}\n"
        f"- Dietary Preference: {dietary_preference}\n"
        f"- Interests: {interests_text}\n"
        f"- Key Highlights to Consider: {highlights_text}\n"
        f"- Weather Considerations: {weather_note}\n"
        f"- Constraints: {constraints_note}\n"
        "Requirements:\n"
        "1. Organize by day_number (1..N) with theme_title, summary, and activities.\n"
        "2. Each activity must use time_slot in ['Morning', 'Afternoon', 'Evening', 'Night'].\n"
        "3. Include meal/rest breaks respecting dietary_preference and realistic durations in notes.\n"
        "4. Order stops geographically per day to minimize unnecessary backtracking.\n"
    )

    preview = (
        f"Destination: {destination_label} | Duration: {request.days_count} days | "
        f"Style: {travel_style} | Pace: {pace_preference} | "
        f"Stay: {accommodation_type} | Diet: {dietary_preference} | "
        f"Budget: {request.total_budget:.0f} {request.currency}"
    )

    return {
        "system_instruction": system_instruction,
        "user_prompt": user_prompt,
        "preview": preview,
    }


def build_plan_b_prompt(request: PlanBRequest) -> Dict[str, str]:
    """Build a PII-free structured prompt for generating Plan B backup activities."""
    destination = _safe_field(request.destination_name)
    activity = _safe_field(request.activity_title)
    category = _safe_field(request.activity_category, "Sightseeing")
    style = _safe_field(request.travel_style, "Cultural Heritage")
    diet = _safe_field(request.dietary_preference, "No restrictions")

    reason_descriptions = {
        "weather": "adverse weather (rain, heatwave, or low visibility)",
        "closed": "the planned venue being unexpectedly closed or booked out",
        "crowded": "excessive crowds or long wait times",
        "energy": "traveler fatigue needing a lower-effort alternative",
    }
    reason_text = reason_descriptions.get(request.reason, "unexpected disruption")

    user_prompt = (
        f"Suggest 3 practical Plan B backup activities in {destination} to replace "
        f"'{activity}' ({category}) due to {reason_text}.\n"
        f"Traveler style: {style}. Dietary preference: {diet}.\n"
        "Favor indoor or weather-resilient options when the reason is weather. "
        "Do not claim live availability."
    )

    return {
        "system_instruction": (
            "Return strictly valid JSON with a list of 3 realistic Plan B alternatives."
        ),
        "user_prompt": user_prompt,
    }
