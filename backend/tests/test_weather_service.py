import unittest
from datetime import date, timedelta
from unittest.mock import patch

from app.services.weather_service import get_weather_for_destination


class MockResponse:
    def __init__(self, payload):
        self.payload = payload

    def raise_for_status(self):
        return None

    def json(self):
        return self.payload


class MockHttpClient:
    def __init__(self, responses):
        self.responses = responses
        self.requests = []

    def __enter__(self):
        return self

    def __exit__(self, *_args):
        return None

    def get(self, url, params):
        self.requests.append((url, params))
        return self.responses.pop(0)


class WeatherServiceTests(unittest.TestCase):
    def test_forecast_uses_geocoded_coordinates_and_returns_daily_values(self):
        today = date.today()
        client = MockHttpClient([
            MockResponse({
                "results": [{
                    "latitude": 48.8,
                    "longitude": 2.3,
                    "name": "Paris",
                    "country": "France",
                }]
            }),
            MockResponse({
                "daily": {
                    "time": [today.isoformat()],
                    "weather_code": [61],
                    "temperature_2m_max": [18],
                    "temperature_2m_min": [11],
                    "precipitation_probability_max": [70],
                }
            }),
        ])

        with patch("app.services.weather_service.httpx.Client", return_value=client):
            forecast = get_weather_for_destination(
                "Paris",
                today,
                today + timedelta(days=1),
            )

        self.assertTrue(forecast["available"])
        self.assertEqual(forecast["days"][0]["condition"], "Slight rain")
        self.assertTrue(forecast["days"][0]["suggest_plan_b"])
        self.assertEqual(client.requests[1][1]["latitude"], 48.8)

    def test_past_and_out_of_horizon_ranges_do_not_call_provider(self):
        today = date.today()
        with patch("app.services.weather_service.httpx.Client") as http_client:
            past = get_weather_for_destination(
                "Paris",
                today - timedelta(days=3),
                today - timedelta(days=1),
            )
            future = get_weather_for_destination(
                "Paris",
                today + timedelta(days=16),
                today + timedelta(days=17),
            )

        self.assertFalse(past["available"])
        self.assertIn("already passed", past["reason"])
        self.assertFalse(future["available"])
        self.assertIn("16 days ahead", future["reason"])
        http_client.assert_not_called()

    def test_provider_errors_return_an_explicit_unavailable_result(self):
        today = date.today()
        with patch(
            "app.services.weather_service.httpx.Client",
            side_effect=RuntimeError("network unavailable"),
        ):
            result = get_weather_for_destination("Paris", today, today)

        self.assertFalse(result["available"])
        self.assertIn("currently unreachable", result["reason"])


if __name__ == "__main__":
    unittest.main()
