"""
Pydantic Schemas for User Preferences API
Strictly validates supported fields in public.user_preferences.
"""

from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field, field_validator


def _normalize_non_empty_text(value: Optional[str]) -> Optional[str]:
    if value is None:
        return None
    cleaned = value.strip()
    if not cleaned:
        raise ValueError("Preference fields cannot be empty or whitespace-only.")
    return cleaned


class PreferenceInitRequest(BaseModel):
    """
    Optional initialization payload for POST /api/preferences.
    Used only if the authenticated user does not yet have a preferences row.
    """

    model_config = ConfigDict(extra="forbid")

    travel_style: Optional[str] = Field(default=None, min_length=1, max_length=100)
    pace_preference: Optional[str] = Field(default=None, min_length=1, max_length=100)
    accommodation_type: Optional[str] = Field(default=None, min_length=1, max_length=100)
    dietary_preference: Optional[str] = Field(default=None, min_length=1, max_length=100)
    preferred_budget_tier: Optional[str] = Field(default=None, min_length=1, max_length=100)

    @field_validator(
        "travel_style",
        "pace_preference",
        "accommodation_type",
        "dietary_preference",
        "preferred_budget_tier",
    )
    @classmethod
    def validate_optional_text(cls, value: Optional[str]) -> Optional[str]:
        return _normalize_non_empty_text(value)


class PreferencePutRequest(BaseModel):
    """
    Full replacement payload for PUT /api/preferences.
    Requires all five supported preference fields.
    """

    model_config = ConfigDict(extra="forbid")

    travel_style: str = Field(..., min_length=1, max_length=100)
    pace_preference: str = Field(..., min_length=1, max_length=100)
    accommodation_type: str = Field(..., min_length=1, max_length=100)
    dietary_preference: str = Field(..., min_length=1, max_length=100)
    preferred_budget_tier: str = Field(..., min_length=1, max_length=100)

    @field_validator(
        "travel_style",
        "pace_preference",
        "accommodation_type",
        "dietary_preference",
        "preferred_budget_tier",
    )
    @classmethod
    def validate_required_text(cls, value: str) -> str:
        cleaned = _normalize_non_empty_text(value)
        assert cleaned is not None
        return cleaned


class PreferenceResponse(BaseModel):
    """Serialized response representing a row from public.user_preferences."""

    user_id: str
    travel_style: Optional[str] = None
    pace_preference: Optional[str] = None
    accommodation_type: Optional[str] = None
    dietary_preference: Optional[str] = None
    preferred_budget_tier: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
