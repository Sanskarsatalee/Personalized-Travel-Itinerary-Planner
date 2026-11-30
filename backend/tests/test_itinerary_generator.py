import json
import sys
import unittest
from datetime import date, timedelta
from types import ModuleType, SimpleNamespace
from unittest.mock import Mock, patch

from app.schemas.trips import TripGenerateRequest
from app.services.itinerary_generator import generate_itinerary


def _thirty_day_request():
    return TripGenerateRequest(
        destination_name="Badrinath",
        start_date=date(2026, 11, 30),
        end_date=date(2026, 12, 29),
        days_count=1,
        highlights=["Badrinath Temple", "Mana Village"],
    )


class ItineraryGeneratorDurationTests(unittest.TestCase):
    def test_rule_based_generation_covers_all_30_days_and_activities(self):
        request = _thirty_day_request()

        with patch("app.services.itinerary_generator._has_gemini_key", return_value=False):
            days, mode, _preview = generate_itinerary(request)

        self.assertEqual(len(days), 30)
        self.assertEqual([day.day_number for day in days], list(range(1, 31)))
        self.assertEqual(
            [day.day_date for day in days],
            [request.start_date + timedelta(days=index) for index in range(30)],
        )
        self.assertTrue(all(day.activities for day in days))
        self.assertTrue(mode.startswith("rule-based-personalized"))

    def test_incomplete_gemini_result_falls_back_to_complete_30_day_itinerary(self):
        request = _thirty_day_request()
        google_module = ModuleType("google")
        google_module.__path__ = []
        genai_module = ModuleType("google.genai")
        genai_module.__path__ = []
        types_module = ModuleType("google.genai.types")
        types_module.GenerateContentConfig = Mock(return_value=object())
        genai_module.types = types_module
        response = SimpleNamespace(
            text=json.dumps(
                {
                    "days": [
                        {
                            "theme_title": "Only generated day",
                            "activities": [
                                {
                                    "time_slot": "Morning",
                                    "activity_title": "Visit the temple",
                                }
                            ],
                        }
                    ]
                }
            )
        )
        client = SimpleNamespace(
            models=SimpleNamespace(generate_content=Mock(return_value=response))
        )
        genai_module.Client = Mock(return_value=client)
        google_module.genai = genai_module

        with patch("app.services.itinerary_generator._has_gemini_key", return_value=True):
            with patch(
                "app.services.itinerary_generator.get_settings",
                return_value=SimpleNamespace(
                    GEMINI_API_KEY="test-key",
                    GEMINI_MODEL="test-model",
                ),
            ):
                with patch.dict(
                    sys.modules,
                    {
                        "google": google_module,
                        "google.genai": genai_module,
                        "google.genai.types": types_module,
                    },
                ):
                    days, mode, _preview = generate_itinerary(request)

        self.assertEqual(len(days), 30)
        self.assertEqual(days[-1].day_date, request.end_date)
        self.assertTrue(all(day.activities for day in days))
        self.assertEqual(mode, "rule-based-fallback (AI returned incomplete itinerary)")


if __name__ == "__main__":
    unittest.main()
