"""
Itinerary & Plan B Generator Service (Tasks 4, 6, 11)
Uses Google Gemini API when GEMINI_API_KEY is configured in environment variables.
Transparently falls back to a deterministic, preference-aware rule-based engine
when no AI key is configured (never pretending an unconfigured AI is live).
"""

import json
import logging
from datetime import timedelta
from typing import Any, Dict, List, Optional, Tuple
from app.core.config import get_settings
from app.schemas.trips import (
    ActivityPayload,
    DayPayload,
    PlanBAlternative,
    PlanBRequest,
    TripGenerateRequest,
)
from app.services.prompt_builder import build_itinerary_prompt, build_plan_b_prompt

logger = logging.getLogger(__name__)


def _has_gemini_key() -> bool:
    settings = get_settings()
    key = (settings.GEMINI_API_KEY or "").strip()
    return bool(key and not key.startswith("your-"))


def _build_rule_based_days(
    request: TripGenerateRequest,
    prefs: Dict[str, Any],
) -> List[DayPayload]:
    """
    Deterministic, preference-aware itinerary builder.
    Adapts activity density to pace_preference, allocates budget across days,
    incorporates destination highlights, and schedules dietary-aware meal breaks.
    """
    travel_style = request.travel_style or prefs.get("travel_style") or "Cultural Heritage"
    pace = request.pace_preference or prefs.get("pace_preference") or "Moderate"
    accommodation = request.accommodation_type or prefs.get("accommodation_type") or "Mid-range Boutique"
    dietary = request.dietary_preference or prefs.get("dietary_preference") or "No restrictions"

    dest = request.destination_name
    highlights = list(request.highlights or [])
    interests = list(request.interests or [])
    if not highlights:
        highlights = [
            f"{dest} Old Town & Landmark Walk",
            f"{dest} Scenic Viewpoint",
            f"{dest} Cultural Museum & Market",
            f"{dest} Local Heritage Precinct",
        ]

    # Allocate daily activity budget (~65% of total budget goes to daily activities/food; ~35% lodging/transit)
    daily_activity_budget = round((request.total_budget * 0.65) / max(request.days_count, 1), 2)
    meal_cost = round(daily_activity_budget * 0.35, 2)
    spot_cost = round(daily_activity_budget * 0.40, 2)
    evening_cost = round(daily_activity_budget * 0.25, 2)

    diet_note = (
        f"Look for {dietary} friendly options."
        if dietary and dietary != "No restrictions"
        else "Sample authentic regional specialties."
    )

    themes = [
        f"Arrival, Orientation & {travel_style} Highlights",
        f"Deep Dive into {dest} Heritage & Local Life",
        f"Scenic Exploration & Hidden Corners of {dest}",
        f"Nature, Craft & Culinary Trail in {dest}",
        f"Relaxed Discovery & Farewell Panorama",
    ]

    days: List[DayPayload] = []
    highlight_idx = 0

    for day_num in range(1, request.days_count + 1):
        day_date = (
            request.start_date + timedelta(days=day_num - 1)
            if request.start_date
            else None
        )
        theme = themes[(day_num - 1) % len(themes)]
        if day_num == 1:
            theme = f"Arrival & First Impressions of {dest}"
        elif day_num == request.days_count and request.days_count > 1:
            theme = f"Morning Finale & Departure from {dest}"

        activities: List[ActivityPayload] = []
        sort_order = 0

        # Stop 1: Morning Sightseeing
        morning_spot = highlights[highlight_idx % len(highlights)]
        highlight_idx += 1
        activities.append(
            ActivityPayload(
                time_slot="Morning",
                activity_title=f"Explore {morning_spot}",
                activity_category=travel_style,
                location_name=f"{morning_spot}, {dest}",
                estimated_cost=spot_cost,
                notes=f"Est. duration: 2.5 hrs. Start early for calmer crowds. ({accommodation} check-in/base nearby)",
                sort_order=sort_order,
            )
        )
        sort_order += 1

        # Stop 2: Afternoon Lunch & Rest Break
        activities.append(
            ActivityPayload(
                time_slot="Afternoon",
                activity_title=f"Regional Lunch & Midday Rest Break",
                activity_category="Dining & Rest",
                location_name=f"Central {dest} Dining District",
                estimated_cost=meal_cost,
                notes=f"Est. duration: 1.5 hrs. {diet_note}",
                sort_order=sort_order,
            )
        )
        sort_order += 1

        # Stop 3: Afternoon Secondary Discovery (for Moderate or Fast-Paced)
        if pace in ("Moderate", "Fast-Paced"):
            afternoon_spot = highlights[highlight_idx % len(highlights)]
            highlight_idx += 1
            interest_tag = interests[(day_num - 1) % len(interests)] if interests else "Local Culture"
            activities.append(
                ActivityPayload(
                    time_slot="Afternoon",
                    activity_title=f"{afternoon_spot} ({interest_tag})",
                    activity_category=interest_tag,
                    location_name=f"{afternoon_spot}, {dest}",
                    estimated_cost=round(spot_cost * 0.5, 2),
                    notes="Est. duration: 2 hrs. Ordered geographically near midday dining area to minimize transit.",
                    sort_order=sort_order,
                )
            )
            sort_order += 1

        # Stop 4: Evening Walk / Cultural Experience
        evening_spot = (
            highlights[highlight_idx % len(highlights)]
            if pace == "Fast-Paced"
            else f"{dest} Sunset Promenade & Local Market"
        )
        if pace == "Fast-Paced":
            highlight_idx += 1

        activities.append(
            ActivityPayload(
                time_slot="Evening",
                activity_title=f"Evening Stroll: {evening_spot}",
                activity_category="Culture & Leisure",
                location_name=f"{dest} Market / Waterfront",
                estimated_cost=evening_cost,
                notes="Est. duration: 2 hrs. Ideal golden-hour photography and local artisan browsing.",
                sort_order=sort_order,
            )
        )
        sort_order += 1

        # Stop 5: Night Dinner (for Moderate & Fast-Paced)
        if pace != "Relaxed":
            activities.append(
                ActivityPayload(
                    time_slot="Night",
                    activity_title=f"Traditional Dinner & Return to {accommodation}",
                    activity_category="Dining",
                    location_name=f"{dest} Heritage Quarter",
                    estimated_cost=round(meal_cost * 0.8, 2),
                    notes=f"Est. duration: 1.5 hrs. {diet_note}",
                    sort_order=sort_order,
                )
            )

        summary = (
            f"Day {day_num} ({pace} pace) balances {travel_style.lower()} exploration in {dest} "
            f"with scheduled meal/rest breaks."
        )
        if request.weather_considerations:
            summary += f" Weather note: {request.weather_considerations}"

        days.append(
            DayPayload(
                day_number=day_num,
                day_date=day_date,
                theme_title=theme,
                summary=summary,
                activities=activities,
            )
        )

    return days


def generate_itinerary(
    request: TripGenerateRequest,
    user_preferences: Optional[Dict[str, Any]] = None,
) -> Tuple[List[DayPayload], str, str]:
    """
    Generate a structured day-by-day itinerary.
    Returns (days, generation_mode, prompt_preview).
    """
    prefs = user_preferences or {}
    prompt_bundle = build_itinerary_prompt(request, prefs)

    if _has_gemini_key():
        try:
            from google import genai
            from google.genai import types

            settings = get_settings()
            client = genai.Client(api_key=settings.GEMINI_API_KEY.strip())

            schema_hint = (
                "Return JSON object: {\"days\": [{\"day_number\": 1, \"theme_title\": \"...\", "
                "\"summary\": \"...\", \"activities\": [{\"time_slot\": \"Morning|Afternoon|Evening|Night\", "
                "\"activity_title\": \"...\", \"activity_category\": \"...\", \"location_name\": \"...\", "
                "\"estimated_cost\": 0, \"notes\": \"...\", \"sort_order\": 0}]}]}"
            )

            response = client.models.generate_content(
                model=settings.GEMINI_MODEL or "gemini-2.5-flash",
                contents=f"{prompt_bundle['user_prompt']}\n\n{schema_hint}",
                config=types.GenerateContentConfig(
                    system_instruction=prompt_bundle["system_instruction"],
                    response_mime_type="application/json",
                    temperature=0.5,
                ),
            )

            raw_json = json.loads(response.text or "{}")
            raw_days = raw_json.get("days", [])
            validated_days: List[DayPayload] = []
            for idx, day_obj in enumerate(raw_days[: request.days_count]):
                day_date = (
                    request.start_date + timedelta(days=idx)
                    if request.start_date
                    else None
                )
                day_obj["day_number"] = idx + 1
                day_obj["day_date"] = day_date
                validated_days.append(DayPayload(**day_obj))

            if len(validated_days) == request.days_count and all(
                day.activities for day in validated_days
            ):
                return (
                    validated_days,
                    f"ai-gemini ({settings.GEMINI_MODEL})",
                    prompt_bundle["preview"],
                )

            logger.warning(
                "Gemini returned an incomplete itinerary (%s of %s days); using the rule-based generator.",
                len(validated_days),
                request.days_count,
            )
            days = _build_rule_based_days(request, prefs)
            return (
                days,
                "rule-based-fallback (AI returned incomplete itinerary)",
                prompt_bundle["preview"],
            )
        except Exception as exc:
            logger.warning("Gemini generation failed; falling back to rule-based generator: %s", exc)
            days = _build_rule_based_days(request, prefs)
            return days, "rule-based-fallback (AI unavailable)", prompt_bundle["preview"]

    days = _build_rule_based_days(request, prefs)
    return days, "rule-based-personalized (GEMINI_API_KEY not configured)", prompt_bundle["preview"]


def generate_plan_b_alternatives(request: PlanBRequest) -> Tuple[List[PlanBAlternative], str]:
    """
    Generate 3 alternative Plan B activities when weather, crowds, or closures disrupt a stop.
    """
    if _has_gemini_key():
        try:
            from google import genai
            from google.genai import types

            settings = get_settings()
            client = genai.Client(api_key=settings.GEMINI_API_KEY.strip())
            prompt_bundle = build_plan_b_prompt(request)
            schema_hint = (
                "Return JSON: {\"alternatives\": [{\"title\": \"...\", \"category\": \"...\", "
                "\"location_name\": \"...\", \"estimated_cost\": 0, \"why_it_fits\": \"...\", \"is_indoor\": true}]}"
            )
            response = client.models.generate_content(
                model=settings.GEMINI_MODEL or "gemini-2.5-flash",
                contents=f"{prompt_bundle['user_prompt']}\n\n{schema_hint}",
                config=types.GenerateContentConfig(
                    system_instruction=prompt_bundle["system_instruction"],
                    response_mime_type="application/json",
                    temperature=0.5,
                ),
            )
            raw = json.loads(response.text or "{}")
            alts = [PlanBAlternative(**item) for item in raw.get("alternatives", [])[:3]]
            if alts:
                return alts, f"ai-gemini ({settings.GEMINI_MODEL})"
        except Exception as exc:
            logger.warning("Gemini Plan B failed; using rule-based alternatives: %s", exc)

    dest = request.destination_name
    diet_note = (
        f"with {request.dietary_preference}-friendly menu options"
        if request.dietary_preference and request.dietary_preference != "No restrictions"
        else "featuring regional dishes"
    )
    reason_label = {
        "weather": "sheltered indoor option ideal for rain or extreme heat",
        "closed": "reliable alternative nearby if the primary venue is closed",
        "crowded": "quieter off-peak spot away from heavy tourist queues",
        "energy": "low-effort, relaxing pace for recharging",
    }.get(request.reason, "flexible backup option")

    alternatives = [
        PlanBAlternative(
            title=f"{dest} Regional Heritage Museum & Craft Gallery",
            category="Indoor Culture",
            location_name=f"Central {dest}",
            estimated_cost=450.0,
            why_it_fits=f"A {reason_label} that preserves your {request.travel_style or 'cultural'} focus.",
            is_indoor=True,
        ),
        PlanBAlternative(
            title=f"Artisan Café & Local Culinary Tasting",
            category="Dining & Leisure",
            location_name=f"Old Quarter, {dest}",
            estimated_cost=650.0,
            why_it_fits=f"Comfortable indoor setting {diet_note}—great for waiting out disruptions.",
            is_indoor=True,
        ),
        PlanBAlternative(
            title=f"Covered Local Bazaar & Cultural Workshop",
            category="Local Experience",
            location_name=f"Market District, {dest}",
            estimated_cost=500.0,
            why_it_fits=f"Engaging hands-on cultural alternative replacing '{request.activity_title}'.",
            is_indoor=True,
        ),
    ]
    return alternatives, "rule-based-personalized"
