"""
Core Configuration Module
Loads application configuration and secrets from the root .env file.
"""

from pathlib import Path
from typing import List
from functools import lru_cache
from urllib.parse import urlsplit
from ipaddress import ip_address
from pydantic import model_validator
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

    @model_validator(mode="after")
    def validate_production_configuration(self) -> "Settings":
        if self.APP_ENV.strip().lower() not in {"prod", "production"}:
            return self

        errors: List[str] = []
        if self.DEBUG:
            errors.append("DEBUG must be False")

        supabase_url = urlsplit(self.SUPABASE_URL)
        if (
            supabase_url.scheme != "https"
            or not supabase_url.hostname
            or "your-project-ref" in self.SUPABASE_URL.lower()
        ):
            errors.append("SUPABASE_URL must be a configured HTTPS URL")
        if not self.publishable_key or "your_key_here" in self.publishable_key.lower():
            errors.append("SUPABASE_PUBLISHABLE_KEY must be configured")

        origins = self.cors_origins_list
        if not origins:
            errors.append("CORS_ORIGINS must contain the deployed frontend origin")
        for origin in origins:
            parsed = urlsplit(origin)
            host = (parsed.hostname or "").lower()
            try:
                loopback = ip_address(host).is_loopback
            except ValueError:
                loopback = host == "localhost" or host.endswith(".localhost")
            if (
                "*" in origin
                or parsed.scheme != "https"
                or not parsed.netloc
                or parsed.path not in {"", "/"}
                or parsed.query
                or parsed.fragment
                or parsed.username is not None
                or parsed.password is not None
                or loopback
            ):
                errors.append(
                    "CORS_ORIGINS must contain exact HTTPS frontend origins, not wildcards or loopback hosts"
                )
                break

        if errors:
            raise ValueError("Invalid production configuration: " + "; ".join(errors))
        return self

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
