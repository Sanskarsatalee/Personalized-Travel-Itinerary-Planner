"""
User Preferences API Routes
Protected endpoints for retrieving, initializing, and replacing user preferences.
"""

from typing import Optional
from fastapi import APIRouter, Body, Depends, HTTPException, Response, status
from app.api.deps import AuthenticatedUser, get_current_user
from app.schemas.preferences import (
    PreferenceInitRequest,
    PreferencePutRequest,
    PreferenceResponse,
)
from app.services.preferences_service import (
    create_preferences_if_missing,
    get_user_preferences,
    replace_user_preferences,
)

router = APIRouter()


@router.get(
    "",
    response_model=PreferenceResponse,
    status_code=status.HTTP_200_OK,
    summary="Get authenticated user's preferences",
)
def read_preferences(
    current_user: AuthenticatedUser = Depends(get_current_user),
) -> PreferenceResponse:
    """Return the authenticated user's preferences record."""
    record = get_user_preferences(current_user.user_id, current_user.access_token)
    if record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No preferences found for the authenticated user.",
        )
    return PreferenceResponse(**record)


@router.post(
    "",
    response_model=PreferenceResponse,
    summary="Initialize user preferences if missing",
)
def init_preferences(
    response: Response,
    payload: Optional[PreferenceInitRequest] = Body(default=None),
    current_user: AuthenticatedUser = Depends(get_current_user),
) -> PreferenceResponse:
    """
    Create preferences for the authenticated user only if no row exists yet.
    If a row was already created (e.g. by the signup trigger), returns it unchanged.
    """
    record, created = create_preferences_if_missing(
        user_id=current_user.user_id,
        access_token=current_user.access_token,
        payload=payload,
    )
    response.status_code = status.HTTP_201_CREATED if created else status.HTTP_200_OK
    return PreferenceResponse(**record)


@router.put(
    "",
    response_model=PreferenceResponse,
    status_code=status.HTTP_200_OK,
    summary="Replace authenticated user's preferences",
)
def update_preferences(
    payload: PreferencePutRequest,
    current_user: AuthenticatedUser = Depends(get_current_user),
) -> PreferenceResponse:
    """Replace all five preference fields for the authenticated user."""
    record = replace_user_preferences(
        user_id=current_user.user_id,
        access_token=current_user.access_token,
        payload=payload,
    )
    return PreferenceResponse(**record)
