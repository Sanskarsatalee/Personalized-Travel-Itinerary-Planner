"""
Weather-Aware Itinerary API Route (Task 10)
Provides live forecast lookup via Open-Meteo (with graceful fallback when out of range or offline).
"""

from datetime import date
from typing import Any, Dict, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from app.api.deps import AuthenticatedUser, get_current_user
from app.services.weather_service import get_weather_for_destination

router = APIRouter()


@router.get(
    "",
    status_code=200,
    summary="Get weather forecast for a destination and date range",
)
def read_weather(
    location: str = Query(..., min_length=2, max_length=150),
    start_date: Optional[date] = Query(default=None),
    end_date: Optional[date] = Query(default=None),
    _current_user: AuthenticatedUser = Depends(get_current_user),
) -> Dict[str, Any]:
    if start_date and end_date and end_date < start_date:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            detail="end_date cannot be earlier than start_date.",
        )
    return get_weather_for_destination(
        location=location,
        start_date=start_date,
        end_date=end_date,
    )
