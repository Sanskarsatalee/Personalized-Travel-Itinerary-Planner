"""
Trips & Itinerary API Routes (Tasks 4, 6, 11)
Protected endpoints for generating, saving, viewing, updating, and deleting user trips,
plus generating Plan B fallback activities.
"""

from typing import List
from fastapi import APIRouter, Depends, status
from app.api.deps import AuthenticatedUser, get_current_user
from app.schemas.trips import (
    PlanBRequest,
    PlanBResponse,
    TripGenerateRequest,
    TripResponse,
    TripUpdateRequest,
)
from app.services.itinerary_generator import (
    generate_itinerary,
    generate_plan_b_alternatives,
)
from app.services.preferences_service import get_user_preferences
from app.services.trips_service import (
    create_trip_with_itinerary,
    delete_trip,
    get_trip_detail,
    list_user_trips,
    update_trip,
)

router = APIRouter()


@router.get(
    "",
    response_model=List[TripResponse],
    status_code=status.HTTP_200_OK,
    summary="List authenticated user's saved trips",
)
def read_trips(
    current_user: AuthenticatedUser = Depends(get_current_user),
) -> List[TripResponse]:
    rows = list_user_trips(current_user.user_id, current_user.access_token)
    return [TripResponse(**row) for row in rows]


@router.post(
    "/generate",
    response_model=TripResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Generate and optionally save a personalized day-wise itinerary",
)
def generate_trip_itinerary(
    payload: TripGenerateRequest,
    current_user: AuthenticatedUser = Depends(get_current_user),
) -> TripResponse:
    # Load user's saved preferences from Supabase (RLS-enforced) if available
    user_prefs = get_user_preferences(current_user.user_id, current_user.access_token) or {}

    days, generation_mode, prompt_preview = generate_itinerary(payload, user_prefs)
    resolved_style = payload.travel_style or user_prefs.get("travel_style") or "Cultural Heritage"

    if payload.save_to_db:
        saved = create_trip_with_itinerary(
            user_id=current_user.user_id,
            access_token=current_user.access_token,
            request=payload,
            days=days,
            resolved_travel_style=resolved_style,
        )
        saved["generation_mode"] = generation_mode
        saved["prompt_preview"] = prompt_preview
        return TripResponse(**saved)

    # Preview-only response (not persisted)
    computed_spent = round(
        sum(act.estimated_cost for day in days for act in day.activities),
        2,
    )
    return TripResponse(
        id="preview",
        user_id=current_user.user_id,
        title=payload.title or f"{payload.destination_name} ({payload.days_count}-Day Plan)",
        destination_name=payload.destination_name,
        start_date=payload.start_date,
        end_date=payload.end_date,
        days_count=payload.days_count,
        travelers_count=payload.travelers_count,
        travel_style=resolved_style,
        total_budget=payload.total_budget,
        spent_budget=computed_spent,
        status="planning",
        cover_image_url=payload.cover_image_url,
        days=[day.model_dump() for day in days],
        generation_mode=generation_mode,
        prompt_preview=prompt_preview,
    )


@router.post(
    "/plan-b",
    response_model=PlanBResponse,
    status_code=status.HTTP_200_OK,
    summary="Generate Plan B alternative activities for a disrupted stop",
)
def create_plan_b(
    payload: PlanBRequest,
    current_user: AuthenticatedUser = Depends(get_current_user),
) -> PlanBResponse:
    alternatives, mode = generate_plan_b_alternatives(payload)
    return PlanBResponse(
        destination_name=payload.destination_name,
        original_activity=payload.activity_title,
        reason=payload.reason,
        generation_mode=mode,
        disclaimer="Generated alternative — please verify local opening hours and availability before visiting.",
        alternatives=alternatives,
    )


@router.get(
    "/{trip_id}",
    response_model=TripResponse,
    status_code=status.HTTP_200_OK,
    summary="Get a single trip with full day-by-day itinerary",
)
def read_trip_detail(
    trip_id: str,
    current_user: AuthenticatedUser = Depends(get_current_user),
) -> TripResponse:
    row = get_trip_detail(current_user.user_id, current_user.access_token, trip_id)
    return TripResponse(**row)


@router.patch(
    "/{trip_id}",
    response_model=TripResponse,
    status_code=status.HTTP_200_OK,
    summary="Update trip title, status, or spent budget",
)
def patch_trip(
    trip_id: str,
    payload: TripUpdateRequest,
    current_user: AuthenticatedUser = Depends(get_current_user),
) -> TripResponse:
    row = update_trip(current_user.user_id, current_user.access_token, trip_id, payload)
    return TripResponse(**row)


@router.delete(
    "/{trip_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete a trip owned by the authenticated user",
)
def remove_trip(
    trip_id: str,
    current_user: AuthenticatedUser = Depends(get_current_user),
) -> None:
    delete_trip(current_user.user_id, current_user.access_token, trip_id)
