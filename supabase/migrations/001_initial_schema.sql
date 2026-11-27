-- =============================================================================
-- Personalized Travel Itinerary Planner - Supabase Initial Database Migration
-- File: supabase/migrations/001_initial_schema.sql
-- Description: Core 6-table schema, safe timestamps triggers, hardened RLS policies
-- =============================================================================

-- Enable required cryptographic and UUID extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =============================================================================
-- 1. PROFILES TABLE (Linked 1:1 to auth.users)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    avatar_url TEXT,
    bio TEXT,
    home_city TEXT DEFAULT NULL,
    membership_tier TEXT DEFAULT 'CapStone Explorer',
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- =============================================================================
-- 2. USER PREFERENCES TABLE (Linked 1:1 to auth.users)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.user_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    travel_style TEXT DEFAULT 'Cultural Heritage',
    pace_preference TEXT DEFAULT 'Moderate',
    accommodation_type TEXT DEFAULT 'Mid-range Boutique',
    dietary_preference TEXT DEFAULT 'No restrictions',
    preferred_budget_tier TEXT DEFAULT '$$',
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- =============================================================================
-- 3. SAVED DESTINATIONS TABLE (User Bucketlist)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.saved_destinations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    destination_id TEXT NOT NULL, -- Destination ID matching frontend catalogue (e.g. 'dest-in-kedarnath')
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT uq_user_destination UNIQUE (user_id, destination_id)
);

CREATE INDEX IF NOT EXISTS idx_saved_destinations_user_id ON public.saved_destinations(user_id);

-- =============================================================================
-- 4. TRIPS TABLE (User Trips / Itineraries)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.trips (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    destination_name TEXT NOT NULL,
    start_date DATE,
    end_date DATE,
    days_count INT NOT NULL DEFAULT 1 CHECK (days_count > 0),
    travelers_count INT NOT NULL DEFAULT 1 CHECK (travelers_count > 0),
    travel_style TEXT DEFAULT 'Cultural Heritage',
    total_budget NUMERIC(12, 2) NOT NULL DEFAULT 0.00 CHECK (total_budget >= 0),
    spent_budget NUMERIC(12, 2) NOT NULL DEFAULT 0.00 CHECK (spent_budget >= 0),
    status TEXT DEFAULT 'planning' CHECK (status IN ('planning', 'confirmed', 'completed', 'archived')),
    cover_image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT chk_trips_date_range CHECK (end_date IS NULL OR start_date IS NULL OR end_date >= start_date)
);

CREATE INDEX IF NOT EXISTS idx_trips_user_id ON public.trips(user_id);

-- =============================================================================
-- 5. ITINERARY DAYS TABLE (Child of Trips)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.itinerary_days (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trip_id UUID NOT NULL REFERENCES public.trips(id) ON DELETE CASCADE,
    day_number INT NOT NULL CHECK (day_number > 0),
    day_date DATE,
    theme_title TEXT,
    summary TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT uq_trip_day UNIQUE (trip_id, day_number)
);

CREATE INDEX IF NOT EXISTS idx_itinerary_days_trip_id ON public.itinerary_days(trip_id);

-- =============================================================================
-- 6. ITINERARY ACTIVITIES TABLE (Child of Itinerary Days)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.itinerary_activities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    day_id UUID NOT NULL REFERENCES public.itinerary_days(id) ON DELETE CASCADE,
    time_slot TEXT NOT NULL DEFAULT 'Morning' CHECK (time_slot IN ('Morning', 'Afternoon', 'Evening', 'Night')),
    activity_title TEXT NOT NULL,
    activity_category TEXT,
    location_name TEXT,
    estimated_cost NUMERIC(10, 2) NOT NULL DEFAULT 0.00 CHECK (estimated_cost >= 0),
    notes TEXT,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_itinerary_activities_day_id ON public.itinerary_activities(day_id);

-- =============================================================================
-- 7. REUSABLE UPDATED_AT TIMESTAMP TRIGGER FUNCTION
-- =============================================================================
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

-- Restrict direct execution on timestamp trigger function
REVOKE EXECUTE ON FUNCTION public.handle_updated_at() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.handle_updated_at() FROM anon;
REVOKE EXECUTE ON FUNCTION public.handle_updated_at() FROM authenticated;

-- Attach updated_at triggers to tables with updated_at columns
DROP TRIGGER IF EXISTS set_profiles_updated_at ON public.profiles;
CREATE TRIGGER set_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_user_preferences_updated_at ON public.user_preferences;
CREATE TRIGGER set_user_preferences_updated_at
    BEFORE UPDATE ON public.user_preferences
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_trips_updated_at ON public.trips;
CREATE TRIGGER set_trips_updated_at
    BEFORE UPDATE ON public.trips
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- =============================================================================
-- 8. PROFILE AUTO-CREATION TRIGGER FUNCTION
-- =============================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
    INSERT INTO public.profiles (id, full_name, avatar_url)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', ''),
        COALESCE(NEW.raw_user_meta_data->>'avatar_url', '')
    )
    ON CONFLICT (id) DO NOTHING;

    INSERT INTO public.user_preferences (user_id)
    VALUES (NEW.id)
    ON CONFLICT (user_id) DO NOTHING;

    RETURN NEW;
END;
$$;

-- Restrict direct execution on profile creation trigger function
-- (Trigger will still execute automatically via auth.users internal events)
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM anon;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM authenticated;

-- Attach trigger to auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =============================================================================
-- 9. PERMISSION HARDENING: REVOKE UNRESTRICTED ACCESS
-- =============================================================================

-- Revoke all default table privileges from PUBLIC
REVOKE ALL ON TABLE public.profiles FROM PUBLIC;
REVOKE ALL ON TABLE public.user_preferences FROM PUBLIC;
REVOKE ALL ON TABLE public.saved_destinations FROM PUBLIC;
REVOKE ALL ON TABLE public.trips FROM PUBLIC;
REVOKE ALL ON TABLE public.itinerary_days FROM PUBLIC;
REVOKE ALL ON TABLE public.itinerary_activities FROM PUBLIC;

-- Revoke all table privileges from anonymous role
REVOKE ALL ON TABLE public.profiles FROM anon;
REVOKE ALL ON TABLE public.user_preferences FROM anon;
REVOKE ALL ON TABLE public.saved_destinations FROM anon;
REVOKE ALL ON TABLE public.trips FROM anon;
REVOKE ALL ON TABLE public.itinerary_days FROM anon;
REVOKE ALL ON TABLE public.itinerary_activities FROM anon;

-- Grant schema usage and CRUD permissions to authenticated role (RLS filters rows)
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.user_preferences TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.saved_destinations TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.trips TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.itinerary_days TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.itinerary_activities TO authenticated;

-- =============================================================================
-- 10. ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itinerary_days ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itinerary_activities ENABLE ROW LEVEL SECURITY;

-- -----------------------------------------------------------------------------
-- PROFILES POLICIES
-- -----------------------------------------------------------------------------
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile"
    ON public.profiles FOR SELECT
    TO authenticated
    USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
    ON public.profiles FOR UPDATE
    TO authenticated
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- -----------------------------------------------------------------------------
-- USER PREFERENCES POLICIES
-- -----------------------------------------------------------------------------
DROP POLICY IF EXISTS "Users can view own preferences" ON public.user_preferences;
CREATE POLICY "Users can view own preferences"
    ON public.user_preferences FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own preferences" ON public.user_preferences;
CREATE POLICY "Users can insert own preferences"
    ON public.user_preferences FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own preferences" ON public.user_preferences;
CREATE POLICY "Users can update own preferences"
    ON public.user_preferences FOR UPDATE
    TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- SAVED DESTINATIONS POLICIES
-- -----------------------------------------------------------------------------
DROP POLICY IF EXISTS "Users can view own saved destinations" ON public.saved_destinations;
CREATE POLICY "Users can view own saved destinations"
    ON public.saved_destinations FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own saved destinations" ON public.saved_destinations;
CREATE POLICY "Users can insert own saved destinations"
    ON public.saved_destinations FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own saved destinations" ON public.saved_destinations;
CREATE POLICY "Users can delete own saved destinations"
    ON public.saved_destinations FOR DELETE
    TO authenticated
    USING (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- TRIPS POLICIES
-- -----------------------------------------------------------------------------
DROP POLICY IF EXISTS "Users can view own trips" ON public.trips;
CREATE POLICY "Users can view own trips"
    ON public.trips FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own trips" ON public.trips;
CREATE POLICY "Users can insert own trips"
    ON public.trips FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own trips" ON public.trips;
CREATE POLICY "Users can update own trips"
    ON public.trips FOR UPDATE
    TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own trips" ON public.trips;
CREATE POLICY "Users can delete own trips"
    ON public.trips FOR DELETE
    TO authenticated
    USING (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- ITINERARY DAYS POLICIES (Enforced via owning trip)
-- -----------------------------------------------------------------------------
DROP POLICY IF EXISTS "Users can view days of own trips" ON public.itinerary_days;
CREATE POLICY "Users can view days of own trips"
    ON public.itinerary_days FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.trips 
            WHERE public.trips.id = public.itinerary_days.trip_id 
              AND public.trips.user_id = auth.uid()
        )
    );

DROP POLICY IF EXISTS "Users can insert days of own trips" ON public.itinerary_days;
CREATE POLICY "Users can insert days of own trips"
    ON public.itinerary_days FOR INSERT
    TO authenticated
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.trips 
            WHERE public.trips.id = public.itinerary_days.trip_id 
              AND public.trips.user_id = auth.uid()
        )
    );

DROP POLICY IF EXISTS "Users can update days of own trips" ON public.itinerary_days;
CREATE POLICY "Users can update days of own trips"
    ON public.itinerary_days FOR UPDATE
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.trips 
            WHERE public.trips.id = public.itinerary_days.trip_id 
              AND public.trips.user_id = auth.uid()
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.trips 
            WHERE public.trips.id = public.itinerary_days.trip_id 
              AND public.trips.user_id = auth.uid()
        )
    );

DROP POLICY IF EXISTS "Users can delete days of own trips" ON public.itinerary_days;
CREATE POLICY "Users can delete days of own trips"
    ON public.itinerary_days FOR DELETE
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.trips 
            WHERE public.trips.id = public.itinerary_days.trip_id 
              AND public.trips.user_id = auth.uid()
        )
    );

-- -----------------------------------------------------------------------------
-- ITINERARY ACTIVITIES POLICIES (Enforced via owning day -> owning trip)
-- -----------------------------------------------------------------------------
DROP POLICY IF EXISTS "Users can view activities of own trips" ON public.itinerary_activities;
CREATE POLICY "Users can view activities of own trips"
    ON public.itinerary_activities FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.itinerary_days
            JOIN public.trips ON public.trips.id = public.itinerary_days.trip_id
            WHERE public.itinerary_days.id = public.itinerary_activities.day_id
              AND public.trips.user_id = auth.uid()
        )
    );

DROP POLICY IF EXISTS "Users can insert activities of own trips" ON public.itinerary_activities;
CREATE POLICY "Users can insert activities of own trips"
    ON public.itinerary_activities FOR INSERT
    TO authenticated
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.itinerary_days
            JOIN public.trips ON public.trips.id = public.itinerary_days.trip_id
            WHERE public.itinerary_days.id = public.itinerary_activities.day_id
              AND public.trips.user_id = auth.uid()
        )
    );

DROP POLICY IF EXISTS "Users can update activities of own trips" ON public.itinerary_activities;
CREATE POLICY "Users can update activities of own trips"
    ON public.itinerary_activities FOR UPDATE
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.itinerary_days
            JOIN public.trips ON public.trips.id = public.itinerary_days.trip_id
            WHERE public.itinerary_days.id = public.itinerary_activities.day_id
              AND public.trips.user_id = auth.uid()
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.itinerary_days
            JOIN public.trips ON public.trips.id = public.itinerary_days.trip_id
            WHERE public.itinerary_days.id = public.itinerary_activities.day_id
              AND public.trips.user_id = auth.uid()
        )
    );

DROP POLICY IF EXISTS "Users can delete activities of own trips" ON public.itinerary_activities;
CREATE POLICY "Users can delete activities of own trips"
    ON public.itinerary_activities FOR DELETE
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.itinerary_days
            JOIN public.trips ON public.trips.id = public.itinerary_days.trip_id
            WHERE public.itinerary_days.id = public.itinerary_activities.day_id
              AND public.trips.user_id = auth.uid()
        )
    );
