"""
Pydantic Schemas for Trips, Daily Itineraries, Activities, and Plan B Alternatives.
Maps cleanly to public.trips, public.itinerary_days, and public.itinerary_activities.
"""

from datetime import date, datetime
from typing import List, Literal, Optional
from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator

TimeSlot = Literal["Morning", "Afternoon", "Evening", "Night"]
TripStatus = Literal["planning", "confirmed", "completed", "archived"]
MAX_TRIP_DAYS = 30


def _clean_text(value: Optional[str]) -> Optional[str]:
    if value is None:
        return None
    cleaned = " ".join(value.strip().split())
    return cleaned or None


class ActivityPayload(BaseModel):
    model_config = ConfigDict(extra="forbid")

    time_slot: TimeSlot = "Morning"
    activity_title: str = Field(..., min_length=1, max_length=200)
    activity_category: Optional[str] = Field(default="Sightseeing", max_length=80)
    location_name: Optional[str] = Field(default=None, max_length=200)
    estimated_cost: float = Field(default=0.0, ge=0.0, le=10_000_000.0)
    notes: Optional[str] = Field(default=None, max_length=1000)
    sort_order: int = Field(default=0, ge=0, le=100)


class DayPayload(BaseModel):
    model_config = ConfigDict(extra="forbid")

    day_number: int = Field(..., ge=1, le=MAX_TRIP_DAYS)
    day_date: Optional[date] = None
    theme_title: Optional[str] = Field(default=None, max_length=200)
    summary: Optional[str] = Field(default=None, max_length=1000)
    activities: List[ActivityPayload] = Field(default_factory=list)


class TripGenerateRequest(BaseModel):
    """Input payload for generating (and optionally saving) a personalized itinerary."""

    model_config = ConfigDict(extra="forbid")

    title: Optional[str] = Field(default=None, max_length=200)
    destination_name: str = Field(..., min_length=2, max_length=150)
    destination_id: Optional[str] = Field(default=None, max_length=100)
    country: Optional[str] = Field(default=None, max_length=100)
    state: Optional[str] = Field(default=None, max_length=100)
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    days_count: int = Field(default=3, ge=1)
    travelers_count: int = Field(default=2, ge=1, le=20)
    total_budget: float = Field(default=25000.0, ge=0.0, le=50_000_000.0)
    currency: str = Field(default="INR", min_length=1, max_length=10)

    # Personalization & constraints
    travel_style: Optional[str] = Field(default=None, max_length=100)
    pace_preference: Optional[str] = Field(default=None, max_length=100)
    accommodation_type: Optional[str] = Field(default=None, max_length=100)
    dietary_preference: Optional[str] = Field(default=None, max_length=100)
    preferred_budget_tier: Optional[str] = Field(default=None, max_length=50)
    interests: List[str] = Field(default_factory=list, max_length=15)
    highlights: List[str] = Field(default_factory=list, max_length=15)
    weather_considerations: Optional[str] = Field(default=None, max_length=500)
    travel_constraints: Optional[str] = Field(default=None, max_length=500)
    cover_image_url: Optional[str] = Field(default=None, max_length=500)
    save_to_db: bool = True

    @field_validator(
        "title",
        "destination_name",
        "country",
        "state",
        "travel_style",
        "pace_preference",
        "accommodation_type",
        "dietary_preference",
        "weather_considerations",
        "travel_constraints",
    )
    @classmethod
    def sanitize_strings(cls, value: Optional[str]) -> Optional[str]:
        return _clean_text(value)

    @field_validator("days_count")
    @classmethod
    def validate_days_count(cls, value: int) -> int:
        if value > MAX_TRIP_DAYS:
            raise ValueError(
                f"Trip duration cannot exceed {MAX_TRIP_DAYS} days in a single itinerary."
            )
        return value

    @model_validator(mode="after")
    def validate_dates(self) -> "TripGenerateRequest":
        if self.start_date and self.end_date:
            if self.end_date < self.start_date:
                raise ValueError("end_date cannot be earlier than start_date.")
            delta_days = (self.end_date - self.start_date).days + 1
            if delta_days > MAX_TRIP_DAYS:
                raise ValueError(
                    f"Trip duration cannot exceed {MAX_TRIP_DAYS} days in a single itinerary."
                )
            self.days_count = delta_days
        return self


class TripUpdateRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    title: Optional[str] = Field(default=None, min_length=1, max_length=200)
    status: Optional[TripStatus] = None
    spent_budget: Optional[float] = Field(default=None, ge=0.0, le=50_000_000.0)


class ActivityResponse(BaseModel):
    id: Optional[str] = None
    day_id: Optional[str] = None
    time_slot: TimeSlot
    activity_title: str
    activity_category: Optional[str] = None
    location_name: Optional[str] = None
    estimated_cost: float = 0.0
    notes: Optional[str] = None
    sort_order: int = 0


class DayResponse(BaseModel):
    id: Optional[str] = None
    trip_id: Optional[str] = None
    day_number: int
    day_date: Optional[date] = None
    theme_title: Optional[str] = None
    summary: Optional[str] = None
    activities: List[ActivityResponse] = Field(default_factory=list)


class TripResponse(BaseModel):
    id: str
    user_id: str
    title: str
    destination_name: str
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    days_count: int
    travelers_count: int
    travel_style: Optional[str] = None
    total_budget: float = 0.0
    spent_budget: float = 0.0
    status: str = "planning"
    cover_image_url: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    days: List[DayResponse] = Field(default_factory=list)
    generation_mode: Optional[str] = None
    prompt_preview: Optional[str] = None


class PlanBRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    destination_name: str = Field(..., min_length=2, max_length=150)
    activity_title: str = Field(..., min_length=2, max_length=200)
    activity_category: Optional[str] = Field(default="Sightseeing", max_length=80)
    reason: Literal["weather", "closed", "crowded", "energy"] = "weather"
    travel_style: Optional[str] = Field(default=None, max_length=100)
    dietary_preference: Optional[str] = Field(default=None, max_length=100)


class PlanBAlternative(BaseModel):
    title: str
    category: str
    location_name: str
    estimated_cost: float
    why_it_fits: str
    is_indoor: bool = True


class PlanBResponse(BaseModel):
    destination_name: str
    original_activity: str
    reason: str
    generation_mode: str
    disclaimer: str
    alternatives: List[PlanBAlternative]
