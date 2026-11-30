import unittest

from pydantic import ValidationError

from app.core.config import Settings


class ProductionSettingsTests(unittest.TestCase):
    def test_accepts_explicit_production_configuration(self):
        settings = Settings(
            _env_file=None,
            APP_ENV="production",
            DEBUG=False,
            CORS_ORIGINS="https://planner.example",
            SUPABASE_URL="https://planner-project.supabase.co",
            SUPABASE_PUBLISHABLE_KEY="sb_publishable_test_key",
        )

        self.assertEqual(settings.APP_ENV, "production")
        self.assertFalse(settings.DEBUG)
        self.assertEqual(settings.cors_origins_list, ["https://planner.example"])

    def test_rejects_production_defaults_and_wildcard_cors(self):
        with self.assertRaises(ValidationError) as raised:
            Settings(
                _env_file=None,
                APP_ENV="production",
                DEBUG=True,
                CORS_ORIGINS="*",
                SUPABASE_URL="https://your-project-ref.supabase.co",
                SUPABASE_PUBLISHABLE_KEY="sb_publishable_your_key_here",
            )

        error_text = str(raised.exception)
        self.assertIn("DEBUG must be False", error_text)
        self.assertIn("CORS_ORIGINS", error_text)
        self.assertIn("SUPABASE_URL", error_text)

    def test_leaves_development_loopback_defaults_unchanged(self):
        settings = Settings(
            _env_file=None,
            APP_ENV="development",
            DEBUG=True,
        )

        self.assertEqual(settings.cors_origins_list, [
            "http://localhost:5173",
            "http://127.0.0.1:5173",
        ])


if __name__ == "__main__":
    unittest.main()
