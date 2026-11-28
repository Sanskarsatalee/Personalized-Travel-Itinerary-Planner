"""
User Preferences Service
Performs user-scoped CRUD operations on public.user_preferences with RLS enforced.
"""

from datetime import datetime, timezone
from typing import Any, Dict, Optional, Tuple
from fastapi import HTTPException, status
from postgrest.exceptions import APIError
from app.core.supabase import get_supabase_client
from app.schemas.preferences import PreferenceInitRequest, PreferencePutRequest

TABLE_NAME = "user_preferences"
SELECT_COLUMNS = (
    "user_id, travel_style, pace_preference, accommodation_type, "
    "dietary_preference, preferred_budget_tier, created_at, updated_at"
)


def _handle_postgrest_error(exc: APIError, fallback_message: str) -> None:
    code = getattr(exc, "code", None)
    if code in {"42501", "PGRST301"}:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied by database security policy.",
        )
    raise HTTPException(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        detail=fallback_message,
    )


def get_user_preferences(user_id: str, access_token: str) -> Optional[Dict[str, Any]]:
    """Retrieve the authenticated user's preference record using their JWT-scoped client."""
    client = get_supabase_client(access_token)
    try:
        response = (
            client.table(TABLE_NAME)
            .select(SELECT_COLUMNS)
            .eq("user_id", user_id)
            .limit(1)
            .execute()
        )
    except APIError as exc:
        _handle_postgrest_error(exc, "Failed to retrieve user preferences.")
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unexpected error while retrieving user preferences.",
        )

    rows = response.data or []
    return rows[0] if rows else None


def create_preferences_if_missing(
    user_id: str,
    access_token: str,
    payload: Optional[PreferenceInitRequest] = None,
) -> Tuple[Dict[str, Any], bool]:
    """
    Safely initialize preferences for the authenticated user.
    - If a row already exists (e.g., created by handle_new_user() trigger), return it unchanged.
    - Otherwise, insert a new row scoped to the verified user_id.
    Returns (record, was_created).
    """
    existing = get_user_preferences(user_id, access_token)
    if existing is not None:
        return existing, False

    client = get_supabase_client(access_token)
    insert_data: Dict[str, Any] = {"user_id": user_id}

    if payload is not None:
        provided_fields = payload.model_dump(exclude_none=True)
        insert_data.update(provided_fields)

    try:
        response = client.table(TABLE_NAME).insert(insert_data).execute()
    except APIError as exc:
        # Handle concurrent insert on UNIQUE(user_id) safely without overwriting
        if getattr(exc, "code", None) == "23505":
            concurrent_existing = get_user_preferences(user_id, access_token)
            if concurrent_existing is not None:
                return concurrent_existing, False
        _handle_postgrest_error(exc, "Failed to initialize user preferences.")
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unexpected error while initializing user preferences.",
        )

    rows = response.data or []
    if rows:
        return rows[0], True

    created_row = get_user_preferences(user_id, access_token)
    if created_row is None:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Preferences record could not be confirmed after creation.",
        )
    return created_row, True


def replace_user_preferences(
    user_id: str,
    access_token: str,
    payload: PreferencePutRequest,
) -> Dict[str, Any]:
    """
    Replace all five preference fields for the authenticated user's existing record.
    Requires an existing row; never trusts a client-supplied user_id.
    """
    existing = get_user_preferences(user_id, access_token)
    if existing is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User preferences record not found. Initialize preferences first via POST /api/preferences.",
        )

    client = get_supabase_client(access_token)
    update_data: Dict[str, Any] = {
        **payload.model_dump(),
        "updated_at": datetime.now(timezone.utc).isoformat(),
    }

    try:
        response = (
            client.table(TABLE_NAME)
            .update(update_data)
            .eq("user_id", user_id)
            .execute()
        )
    except APIError as exc:
        _handle_postgrest_error(exc, "Failed to update user preferences.")
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unexpected error while updating user preferences.",
        )

    rows = response.data or []
    if rows:
        return rows[0]

    updated_row = get_user_preferences(user_id, access_token)
    if updated_row is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User preferences record not found after update.",
        )
    return updated_row
