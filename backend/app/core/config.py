"""
Core Configuration Module
Loads application configuration and secrets from the root .env file.
"""

from pathlib import Path
from typing import List
from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict

# Determine repository root directory: backend/app/core -> 3 levels up -> repo root
ROOT_DIR = Path(__file__).resolve().parents[3]
ENV_FILE_PATH = ROOT_DIR / ".env"


class Settings(BaseSettings):
    """
    Application Settings schema.
    Reads values from environment variables or the root .env file.
    """
    model_config = SettingsConfigDict(
        env_file=ENV_FILE_PATH,
        env_file_encoding="utf-8",
        extra="ignore"
    )

    # Server Configuration
    APP_NAME: str = "Personalized Travel Itinerary Planner"
    APP_ENV: str = "development"
    PORT: int = 8000
    DEBUG: bool = True
    CORS_ORIGINS: str = "http://localhost:5173,http://127.0.0.1:5173"

    # Supabase Credentials
    SUPABASE_URL: str = ""
    SUPABASE_PUBLISHABLE_KEY: str = ""
    SUPABASE_ANON_KEY: str = ""  # Backward-compatible fallback
    SUPABASE_SECRET_KEY: str = ""
    SUPABASE_SERVICE_ROLE_KEY: str = ""  # Backward-compatible fallback

    # Generative AI Credentials
    GEMINI_API_KEY: str = ""
    GEMINI_MODEL: str = "gemini-2.5-flash"

    @property
    def cors_origins_list(self) -> List[str]:
        """Parse comma-separated CORS origins into a list of strings."""
        if not self.CORS_ORIGINS:
            return ["http://localhost:5173", "http://127.0.0.1:5173"]
        return [origin.strip() for origin in self.CORS_ORIGINS.split(",") if origin.strip()]

    @property
    def publishable_key(self) -> str:
        """Return the public publishable key (supporting SUPABASE_PUBLISHABLE_KEY and legacy fallback)."""
        return self.SUPABASE_PUBLISHABLE_KEY or self.SUPABASE_ANON_KEY

    @property
    def secret_key(self) -> str:
        """Return the privileged secret key (supporting SUPABASE_SECRET_KEY and legacy fallback)."""
        return self.SUPABASE_SECRET_KEY or self.SUPABASE_SERVICE_ROLE_KEY

    @property
    def is_supabase_configured(self) -> bool:
        """Check whether basic Supabase public configuration has been supplied."""
        return bool(self.SUPABASE_URL and self.publishable_key)

    @property
    def is_supabase_admin_configured(self) -> bool:
        """Check whether Supabase privileged administrative configuration is supplied."""
        return bool(self.SUPABASE_URL and self.secret_key)


@lru_cache()
def get_settings() -> Settings:
    """Cached accessor for application settings."""
    return Settings()
