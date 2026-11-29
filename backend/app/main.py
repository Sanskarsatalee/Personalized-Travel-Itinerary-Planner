"""
FastAPI Application Entry Point
Initializes the Personalized Travel Itinerary Planner backend, CORS middleware, and API routers.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes.preferences import router as preferences_router
from app.api.routes.trips import router as trips_router
from app.api.routes.weather import router as weather_router
from app.core.config import get_settings

settings = get_settings()

app = FastAPI(
    title=settings.APP_NAME,
    description="Backend API for the Personalized Travel Itinerary Planner",
    version="0.1.0",
    debug=settings.DEBUG,
)

# Configure CORS using origins from root .env
allowed_origins = settings.cors_origins_list
allow_credentials = "*" not in allowed_origins

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=allow_credentials,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "Accept"],
)

# Register API routers
app.include_router(
    preferences_router,
    prefix="/api/preferences",
    tags=["Preferences"],
)
app.include_router(
    trips_router,
    prefix="/api/trips",
    tags=["Trips & Itineraries"],
)
app.include_router(
    weather_router,
    prefix="/api/weather",
    tags=["Weather"],
)


@app.get("/api/health", tags=["Health"])
def health_check() -> dict:
    """Verify that the FastAPI server is running and responsive."""
    return {
        "status": "healthy",
        "app_name": settings.APP_NAME,
        "environment": settings.APP_ENV,
    }