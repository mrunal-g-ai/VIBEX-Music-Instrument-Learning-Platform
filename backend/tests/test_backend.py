import unittest
from fastapi.testclient import TestClient
from backend.app.main import app


class TestVibexBackendAPI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = TestClient(app)

    def test_root_and_health(self):
        res = self.client.get("/")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.json()["status"], "online")

        res_h = self.client.get("/api/health")
        self.assertEqual(res_h.status_code, 200)
        self.assertEqual(res_h.json()["status"], "healthy")

    def test_instruments_list(self):
        res = self.client.get("/api/instruments")
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertEqual(len(data), 4)
        inst_ids = [d["id"] for d in data]
        self.assertIn("guitar", inst_ids)
        self.assertIn("keyboard", inst_ids)
        self.assertIn("violin", inst_ids)
        self.assertIn("bansuri", inst_ids)

    def test_curriculum_endpoints(self):
        for inst in ["guitar", "keyboard", "violin", "bansuri"]:
            res = self.client.get(f"/api/curriculum/{inst}")
            self.assertEqual(res.status_code, 200)
            curr = res.json()
            self.assertEqual(curr["instrument"], inst)
            self.assertIn("levels", curr)
            self.assertTrue(len(curr["levels"]) >= 1)

    def test_auth_workflow(self):
        test_email = "tester_unique@vibex.music"
        reg_res = self.client.post(
            "/api/auth/register",
            json={
                "name": "Jane Doe",
                "email": test_email,
                "password": "Password123",
                "experience_level": "Beginner",
                "active_instrument": "guitar",
            },
        )
        self.assertIn(reg_res.status_code, [200, 400])

        login_res = self.client.post(
            "/api/auth/login",
            json={"email": test_email, "password": "Password123"},
        )
        self.assertEqual(login_res.status_code, 200)
        user = login_res.json()
        self.assertEqual(user["email"], test_email)
        self.assertEqual(user["name"], "Jane Doe")

    def test_practice_session_logging(self):
        res = self.client.post(
            "/api/practice/sessions",
            json={
                "instrument": "guitar",
                "exercise_name": "C Major Chord Formation",
                "category": "Chords",
                "duration_minutes": 15,
                "bpm": 60,
                "clean_repetitions": 12,
            },
        )
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertEqual(data["exercise_name"], "C Major Chord Formation")
        self.assertEqual(data["duration_minutes"], 15)

        get_res = self.client.get("/api/practice/sessions?instrument=guitar")
        self.assertEqual(get_res.status_code, 200)
        sessions = get_res.json()
        self.assertTrue(len(sessions) >= 1)

    def test_songs_catalog(self):
        res = self.client.get("/api/songs")
        self.assertEqual(res.status_code, 200)
        songs = res.json()
        self.assertTrue(len(songs) >= 4)

    def test_ai_pitch_analysis(self):
        res = self.client.post(
            "/api/ai/analyze-pitch",
            json={
                "target_frequency": 440.0,
                "target_note_name": "A4",
                "instrument": "guitar",
            },
        )
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertIsNotNone(data["detected_frequency"])
        self.assertTrue(abs(data["detected_frequency"] - 440.0) < 5.0)
        self.assertIn(data["status"], ["in_tune", "sharp", "flat"])

    def test_ai_mentor_chat(self):
        res = self.client.post(
            "/api/ai/mentor/chat",
            json={
                "instrument": "bansuri",
                "question_or_context": "Why does my note sound sharp?",
                "current_lesson": "Swar Sadhana",
            },
        )
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertTrue("blowhole" in data["response"] or "sharp" in data["response"])
        self.assertIn("actionable_tip", data)


if __name__ == "__main__":
    unittest.main()
