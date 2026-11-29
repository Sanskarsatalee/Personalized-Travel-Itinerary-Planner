import unittest
from unittest.mock import patch

from fastapi import HTTPException
from fastapi.testclient import TestClient

from app.api.deps import AuthenticatedUser, get_current_user
from app.main import app
from app.schemas.trips import ActivityPayload, DayPayload, TripGenerateRequest
from app.services.trips_service import create_trip_with_itinerary


class MockResponse:
    def __init__(self, data):
        self.data = data


class MockQuery:
    def __init__(self, table_client, table_name):
        self.table_client = table_client
        self.table_name = table_name
        self.operation = None
        self.payload = None
        self.filters = []

    def insert(self, payload):
        self.operation = "insert"
        self.payload = payload
        return self

    def delete(self):
        self.operation = "delete"
        return self

    def eq(self, column, value):
        self.filters.append((column, value))
        return self

    def execute(self):
        table_state = self.table_client.tables[self.table_name]
        if self.operation == "delete":
            self.table_client.delete_filters.append((self.table_name, self.filters))
            error = table_state.get("delete_error")
            if error:
                raise error
            return MockResponse(table_state.get("delete_data", []))

        insert_error = table_state.get("insert_error")
        if insert_error:
            raise insert_error
        responses = table_state["insert_responses"]
        if not responses:
            return MockResponse([])
        response = responses.pop(0)
        if isinstance(response, Exception):
            raise response
        return MockResponse(response)


class MockClient:
    def __init__(self, tables):
        self.tables = tables
        self.delete_filters = []

    def table(self, table_name):
        self.tables.setdefault(table_name, {"insert_responses": []})
        return MockQuery(self, table_name)


class TripRollbackTests(unittest.TestCase):
    def setUp(self):
        self.request = TripGenerateRequest(
            destination_name="Paris",
            days_count=1,
            travelers_count=2,
            total_budget=1000,
        )
        self.days = [
            DayPayload(
                day_number=1,
                theme_title="Museums",
                activities=[
                    ActivityPayload(
                        activity_title="Louvre",
                        activity_category="Museum",
                        estimated_cost=75,
                        sort_order=0,
                    )
                ],
            )
        ]

    def _trip_table(self, delete_error=None):
        return {
            "insert_responses": [[{"id": "trip-1", "title": "Paris (1-Day Plan)", "days": []}]],
            "delete_error": delete_error,
        }

    def test_day_insert_failure_rolls_back_parent(self):
        client = MockClient({
            "trips": self._trip_table(),
            "itinerary_days": {"insert_responses": [[]]},
            "itinerary_activities": {"insert_responses": []},
        })

        with patch("app.services.trips_service.get_supabase_client", return_value=client):
            with self.assertRaises(HTTPException) as raised:
                create_trip_with_itinerary("user-1", "token", self.request, self.days, "Cultural Heritage")

        self.assertEqual(raised.exception.detail, "Failed to create itinerary day record.")
        self.assertIn(("trips", [("id", "trip-1"), ("user_id", "user-1")]), client.delete_filters)

    def test_activity_insert_failure_rolls_back_parent(self):
        client = MockClient({
            "trips": self._trip_table(),
            "itinerary_days": {"insert_responses": [[{"id": "day-1", "day_number": 1}]]},
            "itinerary_activities": {"insert_responses": [[]]},
        })

        with patch("app.services.trips_service.get_supabase_client", return_value=client):
            with self.assertRaises(HTTPException) as raised:
                create_trip_with_itinerary("user-1", "token", self.request, self.days, "Cultural Heritage")

        self.assertEqual(raised.exception.detail, "Failed to create itinerary activity records.")
        self.assertIn(("trips", [("id", "trip-1"), ("user_id", "user-1")]), client.delete_filters)

    def test_cleanup_failure_logs_without_hiding_original_exception(self):
        client = MockClient({
            "trips": self._trip_table(delete_error=RuntimeError("cleanup unavailable")),
            "itinerary_days": {"insert_responses": [[]]},
            "itinerary_activities": {"insert_responses": []},
        })

        with patch("app.services.trips_service.get_supabase_client", return_value=client):
            with patch("app.services.trips_service.logger.exception") as log_exception:
                with self.assertRaises(HTTPException) as raised:
                    create_trip_with_itinerary("user-1", "token", self.request, self.days, "Cultural Heritage")

        self.assertEqual(raised.exception.detail, "Failed to create itinerary day record.")
        log_exception.assert_called_once()
        self.assertIn(("trips", [("id", "trip-1"), ("user_id", "user-1")]), client.delete_filters)

    def test_successful_creation_returns_days_and_activities(self):
        client = MockClient({
            "trips": self._trip_table(),
            "itinerary_days": {
                "insert_responses": [[{"id": "day-1", "trip_id": "trip-1", "day_number": 1}]]
            },
            "itinerary_activities": {
                "insert_responses": [[
                    {
                        "id": "activity-1",
                        "day_id": "day-1",
                        "activity_title": "Louvre",
                        "time_slot": "Morning",
                    }
                ]]
            },
        })

        with patch("app.services.trips_service.get_supabase_client", return_value=client):
            result = create_trip_with_itinerary(
                "user-1",
                "token",
                self.request,
                self.days,
                "Cultural Heritage",
            )

        self.assertEqual(result["id"], "trip-1")
        self.assertEqual(len(result["days"]), 1)
        self.assertEqual(result["days"][0]["activities"][0]["id"], "activity-1")
        self.assertEqual(client.delete_filters, [])


class TripGenerateRequestTests(unittest.TestCase):
    def setUp(self):
        app.dependency_overrides[get_current_user] = lambda: AuthenticatedUser(
            user_id="validation-test-user",
            email=None,
            access_token="test-token",
        )
        self.client = TestClient(app)
        self.payload = {
            "destination_name": "Badrinath",
            "start_date": "2026-11-30",
            "end_date": "2026-12-13",
            "days_count": 1,
            "travelers_count": 1,
            "total_budget": 24000,
            "currency": "INR",
        }

    def tearDown(self):
        app.dependency_overrides.pop(get_current_user, None)

    def test_matching_14_day_dates_generate_with_calculated_duration(self):
        trip = {
            "id": "trip-validation",
            "user_id": "validation-test-user",
            "title": "Badrinath (14-Day Plan)",
            "destination_name": "Badrinath",
            "start_date": "2026-11-30",
            "end_date": "2026-12-13",
            "days_count": 14,
            "travelers_count": 1,
            "total_budget": 24000,
            "spent_budget": 0,
            "status": "planning",
            "days": [],
        }

        with patch("app.api.routes.trips.get_user_preferences", return_value={}):
            with patch("app.api.routes.trips.generate_itinerary", return_value=([], "test", "preview")):
                with patch("app.api.routes.trips.create_trip_with_itinerary", return_value=trip) as create_trip:
                    response = self.client.post("/api/trips/generate", json=self.payload)

        self.assertEqual(response.status_code, 201)
        self.assertEqual(create_trip.call_args.kwargs["request"].days_count, 14)

    def test_over_14_day_date_range_returns_validation_detail(self):
        payload = {
            **self.payload,
            "end_date": "2026-12-16",
            "days_count": 14,
        }

        response = self.client.post("/api/trips/generate", json=payload)

        self.assertEqual(response.status_code, 422)
        self.assertEqual(response.json()["detail"][0]["loc"], ["body"])
        self.assertIn("Trip duration cannot exceed 14 days", response.json()["detail"][0]["msg"])

    def test_end_date_before_start_returns_validation_detail(self):
        payload = {
            **self.payload,
            "end_date": "2026-11-29",
        }

        response = self.client.post("/api/trips/generate", json=payload)

        self.assertEqual(response.status_code, 422)
        self.assertEqual(response.json()["detail"][0]["loc"], ["body"])
        self.assertIn("end_date cannot be earlier", response.json()["detail"][0]["msg"])


if __name__ == "__main__":
    unittest.main()
