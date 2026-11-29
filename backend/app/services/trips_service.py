"""
Trips & Itinerary Persistence Service (Tasks 6 & 17)
Performs user-scoped CRUD on public.trips, public.itinerary_days, and public.itinerary_activities
using the authenticated user's JWT-scoped Supabase client (enforcing RLS).
"""

from datetime import datetime, timezone
import logging
from typing import Any, Dict, List, Optional
from fastapi import HTTPException, status
from postgrest.exceptions import APIError
from app.core.supabase import get_supabase_client
from app.schemas.trips import DayPayload, TripGenerateRequest, TripUpdateRequest


logger = logging.getLogger(__name__)


def _handle_db_error(exc: APIError, message: str) -> None:
    code = getattr(exc, "code", None)
    if code in {"42501", "PGRST301"}:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied by database security policy.",
        )
    raise HTTPException(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        detail=message,
    )


def _cleanup_parent_trip(
    client: Any,
    user_id: str,
    trip_id: Optional[str],
) -> None:
    """Best-effort rollback of a partially inserted trip."""
    if not trip_id:
        return
    try:
        client.table("trips").delete().eq("id", trip_id).eq("user_id", user_id).execute()
    except Exception:
        logger.exception(
            "Failed to clean up trip %s for user %s after itinerary insertion failure.",
            trip_id,
            user_id,
        )


def list_user_trips(user_id: str, access_token: str) -> List[Dict[str, Any]]:
    """List all trips owned by the authenticated user, newest first."""
    client = get_supabase_client(access_token)
    try:
        res = (
            client.table("trips")
            .select("*")
            .eq("user_id", user_id)
            .order("created_at", desc=True)
            .execute()
        )
        return res.data or []
    except APIError as exc:
        _handle_db_error(exc, "Failed to load trips.")
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unexpected error while loading trips.",
        )
    return []


def get_trip_detail(user_id: str, access_token: str, trip_id: str) -> Dict[str, Any]:
    """Retrieve a single trip with all its ordered days and activities."""
    client = get_supabase_client(access_token)
    try:
        trip_res = (
            client.table("trips")
            .select("*")
            .eq("id", trip_id)
            .eq("user_id", user_id)
            .limit(1)
            .execute()
        )
        trips = trip_res.data or []
        if not trips:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Trip not found.",
            )
        trip = trips[0]

        days_res = (
            client.table("itinerary_days")
            .select("*")
            .eq("trip_id", trip_id)
            .order("day_number")
            .execute()
        )
        days = days_res.data or []

        day_ids = [d["id"] for d in days]
        activities_by_day: Dict[str, List[Dict[str, Any]]] = {did: [] for did in day_ids}

        if day_ids:
            act_res = (
                client.table("itinerary_activities")
                .select("*")
                .in_("day_id", day_ids)
                .order("sort_order")
                .execute()
            )
            for act in act_res.data or []:
                did = act.get("day_id")
                if did in activities_by_day:
                    activities_by_day[did].append(act)

        for d in days:
            d["activities"] = activities_by_day.get(d["id"], [])

        trip["days"] = days
        return trip
    except HTTPException:
        raise
    except APIError as exc:
        _handle_db_error(exc, "Failed to retrieve trip details.")
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unexpected error while retrieving trip details.",
        )


def create_trip_with_itinerary(
    user_id: str,
    access_token: str,
    request: TripGenerateRequest,
    days: List[DayPayload],
    resolved_travel_style: str,
) -> Dict[str, Any]:
    """Persist a generated trip, its days, and its activities into Supabase."""
    client = get_supabase_client(access_token)
    trip_id: Optional[str] = None

    computed_spent = round(
        sum(act.estimated_cost for day in days for act in day.activities),
        2,
    )

    trip_title = request.title or f"{request.destination_name} ({request.days_count}-Day Plan)"

    trip_insert = {
        "user_id": user_id,
        "title": trip_title,
        "destination_name": request.destination_name,
        "start_date": request.start_date.isoformat() if request.start_date else None,
        "end_date": request.end_date.isoformat() if request.end_date else None,
        "days_count": request.days_count,
        "travelers_count": request.travelers_count,
        "travel_style": resolved_travel_style,
        "total_budget": request.total_budget,
        "spent_budget": computed_spent,
        "status": "planning",
        "cover_image_url": request.cover_image_url,
    }

    try:
        trip_res = client.table("trips").insert(trip_insert).execute()
        created_trips = trip_res.data or []
        if not created_trips:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to create trip record.",
            )
        trip = created_trips[0]
        trip_id = trip["id"]

        created_days: List[Dict[str, Any]] = []
        for day in days:
            day_insert = {
                "trip_id": trip_id,
                "day_number": day.day_number,
                "day_date": day.day_date.isoformat() if day.day_date else None,
                "theme_title": day.theme_title,
                "summary": day.summary,
            }
            day_res = client.table("itinerary_days").insert(day_insert).execute()
            day_rows = day_res.data or []
            if not day_rows or not isinstance(day_rows[0], dict) or not day_rows[0].get("id"):
                raise HTTPException(
                    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    detail="Failed to create itinerary day record.",
                )
            day_row = day_rows[0]

            day_id = day_row["id"]
            if day.activities:
                act_inserts = [
                    {
                        "day_id": day_id,
                        "time_slot": act.time_slot,
                        "activity_title": act.activity_title,
                        "activity_category": act.activity_category,
                        "location_name": act.location_name,
                        "estimated_cost": act.estimated_cost,
                        "notes": act.notes,
                        "sort_order": act.sort_order,
                    }
                    for act in day.activities
                ]
                act_res = client.table("itinerary_activities").insert(act_inserts).execute()
                activity_rows = act_res.data or []
                if not isinstance(activity_rows, list) or len(activity_rows) != len(act_inserts):
                    raise HTTPException(
                        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                        detail="Failed to create itinerary activity records.",
                    )
                day_row["activities"] = activity_rows
            else:
                day_row["activities"] = []

            created_days.append(day_row)

        trip["days"] = created_days
        return trip
    except HTTPException:
        _cleanup_parent_trip(client, user_id, trip_id)
        raise
    except APIError as exc:
        _cleanup_parent_trip(client, user_id, trip_id)
        _handle_db_error(exc, "Failed to save generated itinerary.")
    except Exception as exc:
        _cleanup_parent_trip(client, user_id, trip_id)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unexpected error while saving trip.",
        ) from exc


def update_trip(
    user_id: str,
    access_token: str,
    trip_id: str,
    payload: TripUpdateRequest,
) -> Dict[str, Any]:
    """Update trip metadata (title, status, spent_budget) for the owning user."""
    existing = get_trip_detail(user_id, access_token, trip_id)
    update_data = payload.model_dump(exclude_none=True)
    if not update_data:
        return existing

    update_data["updated_at"] = datetime.now(timezone.utc).isoformat()
    client = get_supabase_client(access_token)
    try:
        client.table("trips").update(update_data).eq("id", trip_id).eq("user_id", user_id).execute()
        return get_trip_detail(user_id, access_token, trip_id)
    except APIError as exc:
        _handle_db_error(exc, "Failed to update trip.")
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unexpected error while updating trip.",
        )


def delete_trip(user_id: str, access_token: str, trip_id: str) -> None:
    """Delete a trip (cascades to days & activities) if owned by the authenticated user."""
    # Verify ownership first
    get_trip_detail(user_id, access_token, trip_id)
    client = get_supabase_client(access_token)
    try:
        client.table("trips").delete().eq("id", trip_id).eq("user_id", user_id).execute()
    except APIError as exc:
        _handle_db_error(exc, "Failed to delete trip.")
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unexpected error while deleting trip.",
        )
