import unittest
from unittest.mock import patch

from fastapi.testclient import TestClient

from app.api.deps import AuthenticatedUser, get_current_user
from app.core.config import get_settings
from app.main import app
from app.schemas.trips import PlanBAlternative


USER = AuthenticatedUser(
    user_id="test-user-a",
    email="a@example.test",
    access_token="signed-user-a-token",
)

PREFERENCES = {
    "user_id": USER.user_id,
    "travel_style": "Culture",
    "pace_preference": "Moderate",
    "accommodation_type": "Boutique",
    "dietary_preference": "Vegetarian",
    "preferred_budget_tier": "$$",
}


class ProtectedApiFlowTests(unittest.TestCase):
    def setUp(self):
        self.previous_overrides = app.dependency_overrides.copy()
        app.dependency_overrides[get_current_user] = lambda: USER
        self.client = TestClient(app)

    def tearDown(self):
        app.dependency_overrides.clear()
        app.dependency_overrides.update(self.previous_overrides)

    def test_preferences_load_initialization_and_update_are_user_scoped(self):
        with patch(
            "app.api.routes.preferences.get_user_preferences",
            return_value=PREFERENCES,
        ) as get_preferences:
            response = self.client.get("/api/preferences")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["travel_style"], "Culture")
        self.assertEqual(get_preferences.call_args.args, (USER.user_id, USER.access_token))

        with patch(
            "app.api.routes.preferences.create_preferences_if_missing",
            return_value=(PREFERENCES, True),
        ) as create_preferences:
            response = self.client.post("/api/preferences", json={"travel_style": "Culture"})
        self.assertEqual(response.status_code, 201)
        self.assertEqual(
            create_preferences.call_args.kwargs["user_id"],
            USER.user_id,
        )
        self.assertEqual(
            create_preferences.call_args.kwargs["access_token"],
            USER.access_token,
        )

        with patch(
            "app.api.routes.preferences.replace_user_preferences",
            return_value=PREFERENCES,
        ) as update_preferences:
            response = self.client.put(
                "/api/preferences",
                json={key: value for key, value in PREFERENCES.items() if key != "user_id"},
            )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            update_preferences.call_args.kwargs["user_id"],
            USER.user_id,
        )
        self.assertEqual(
            update_preferences.call_args.kwargs["access_token"],
            USER.access_token,
        )

    def test_plan_b_and_weather_routes_return_service_results(self):
        alternative = PlanBAlternative(
            title="Indoor museum",
            category="Culture",
            location_name="Central Sampleville",
            estimated_cost=10,
            why_it_fits="Rain-friendly alternative.",
            is_indoor=True,
        )
        with patch(
            "app.api.routes.trips.generate_plan_b_alternatives",
            return_value=([alternative], "test"),
        ):
            response = self.client.post(
                "/api/trips/plan-b",
                json={
                    "destination_name": "Sampleville",
                    "activity_title": "Outdoor walk",
                    "reason": "weather",
                },
            )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["alternatives"][0]["title"], "Indoor museum")

        forecast = {
            "location": "Sampleville",
            "provider": "Open-Meteo",
            "available": False,
            "reason": "Forecast unavailable in test.",
            "guidance": "Use a backup plan.",
            "days": [],
        }
        with patch(
            "app.api.routes.weather.get_weather_for_destination",
            return_value=forecast,
        ) as get_weather:
            response = self.client.get(
                "/api/weather",
                params={
                    "location": "Sampleville",
                    "start_date": "2026-12-01",
                    "end_date": "2026-12-02",
                },
            )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["available"], False)
        self.assertEqual(get_weather.call_args.kwargs["location"], "Sampleville")

    def test_weather_rejects_end_date_before_start_date(self):
        response = self.client.get(
            "/api/weather",
            params={
                "location": "Sampleville",
                "start_date": "2026-12-02",
                "end_date": "2026-12-01",
            },
        )

        self.assertEqual(response.status_code, 422)
        self.assertIn("end_date cannot be earlier", response.json()["detail"])


class AuthenticationRequiredTests(unittest.TestCase):
    def setUp(self):
        self.previous_overrides = app.dependency_overrides.copy()
        app.dependency_overrides.pop(get_current_user, None)
        self.client = TestClient(app)

    def tearDown(self):
        app.dependency_overrides.clear()
        app.dependency_overrides.update(self.previous_overrides)

    def test_trip_and_preferences_endpoints_reject_missing_bearer_token(self):
        self.assertEqual(self.client.get("/api/trips").status_code, 401)
        self.assertEqual(self.client.get("/api/preferences").status_code, 401)

    def test_cors_preflight_allows_configured_frontend_origin(self):
        configured_origin = get_settings().cors_origins_list[0]
        response = self.client.options(
            "/api/health",
            headers={
                "Origin": configured_origin,
                "Access-Control-Request-Method": "GET",
                "Access-Control-Request-Headers": "authorization",
            },
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.headers["access-control-allow-origin"],
            configured_origin,
        )
