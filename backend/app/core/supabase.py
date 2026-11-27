"""
Supabase Client Initializer Module
Provides authenticated user client instances (enforcing RLS) and restricted admin clients.
"""

from typing import Optional, Any
from functools import lru_cache
from supabase import create_client, Client
from .config import get_settings


def get_supabase_client(access_token: Optional[str] = None) -> Client:
    """
    Returns an authenticated Supabase client using the public publishable key.
    
    CRITICAL SECURITY DESIGN:
    - Normal user CRUD operations MUST use this client.
    - If `access_token` (JWT from an authenticated user) is provided, it is forwarded
      to PostgREST so that PostgreSQL Row Level Security (RLS) evaluates `auth.uid()`
      as that specific user.
    - An unauthenticated client (no token) can only access public resources.
    """
    settings = get_settings()
    if not settings.is_supabase_configured:
        raise RuntimeError(
            "Supabase credentials are not configured. Please supply SUPABASE_URL "
            "and SUPABASE_PUBLISHABLE_KEY in your root .env file."
        )

    client: Client = create_client(settings.SUPABASE_URL, settings.publishable_key)
    
    # Forward the user's Bearer JWT token to enforce RLS in PostgREST
    if access_token:
        clean_token = access_token.replace("Bearer ", "").strip()
        client.postgrest.auth(clean_token)
        
    return client


def verify_user_token(access_token: str) -> Any:
    """
    Validates a user's JWT access token against Supabase Auth.
    Returns the user object if valid, or raises an exception if invalid/expired.
    """
    client = get_supabase_client()
    clean_token = access_token.replace("Bearer ", "").strip()
    user_response = client.auth.get_user(clean_token)
    return user_response.user


@lru_cache()
def get_supabase_admin_client() -> Client:
    """
    Returns an administrative Supabase client using the privileged secret key.
    
    WARNING:
    This client bypasses Row Level Security (RLS). It must NEVER be used
    for handling ordinary user CRUD requests. It is strictly reserved for
    internal maintenance, scheduled system tasks, or migration scripts.
    """
    settings = get_settings()
    if not settings.is_supabase_admin_configured:
        raise RuntimeError(
            "Supabase admin credentials are not configured. Please supply "
            "SUPABASE_URL and SUPABASE_SECRET_KEY in your root .env file."
        )

    return create_client(settings.SUPABASE_URL, settings.secret_key)
