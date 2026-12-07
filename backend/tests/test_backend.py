import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from alembic import command
from alembic.config import Config
from sqlalchemy import create_engine, inspect

# Isolate test suite onto a fresh temporary SQLite database before app import
_TEST_DB_DIR = tempfile.TemporaryDirectory()
_TEST_DB_PATH = Path(_TEST_DB_DIR.name) / "vibex_test.db"
os.environ["DATABASE_URL"] = f"sqlite:///{_TEST_DB_PATH.as_posix()}"

from fastapi.testclient import TestClient  # noqa: E402
from sqlalchemy.orm import sessionmaker  # noqa: E402
from backend.app.database import SessionLocal, engine, normalize_database_url  # noqa: E402
from backend.app.main import app  # noqa: E402
from backend.app.models import Lesson, LessonProgress, User  # noqa: E402
from backend.app.services.cache import cache  # noqa: E402
from backend.app.services.curriculum_catalog import (  # noqa: E402
    CURRICULUM_144_CATALOG,
    REQUIRED_CONTENT_KEYS,
    sync_curriculum_to_db,
)
from backend.app.services.security import hash_password  # noqa: E402

REPO_ROOT = Path(__file__).resolve().parents[2]
ALEMBIC_INI = REPO_ROOT / "backend" / "alembic.ini"


class TestVibexBackendAPI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = TestClient(app)

    @classmethod
    def tearDownClass(cls):
        engine.dispose()
        try:
            _TEST_DB_DIR.cleanup()
        except OSError:
            pass

    def _register_and_get_token(
        self,
        email: str,
        username: str = "Test Learner",
        password: str = "StrongPass123!",
        instrument: str = "keyboard",
    ) -> dict:
        res = self.client.post(
            "/api/auth/register",
            json={
                "email": email,
                "username": username,
                "password": password,
                "selected_instrument": instrument,
            },
        )
        self.assertEqual(res.status_code, 200, msg=res.text)
        return res.json()

    def _create_admin_and_get_token(self, email: str, password: str = "AdminPass123!") -> str:
        db = SessionLocal()
        try:
            existing = db.query(User).filter(User.email == email).first()
            if not existing:
                admin = User(
                    email=email,
                    username="Platform Admin",
                    hashed_password=hash_password(password),
                    role="admin",
                    selected_instrument="keyboard",
                    level=1,
                    xp=0,
                    streak_days=0,
                )
                db.add(admin)
                db.commit()
        finally:
            db.close()

        login_res = self.client.post(
            "/api/auth/login",
            json={"email": email, "password": password},
        )
        self.assertEqual(login_res.status_code, 200, msg=login_res.text)
        data = login_res.json()
        self.assertEqual(data["role"], "admin")
        return data["access_token"]

    # ── Existing Tests (Preserved) ───────────────────────────────────────────

    def test_root_and_health(self):
        res = self.client.get("/")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.json()["status"], "online")

        res_h = self.client.get("/api/health")
        self.assertEqual(res_h.status_code, 200)
        body = res_h.json()
        self.assertEqual(body["status"], "healthy")
        self.assertEqual(body["database"], "connected")
        self.assertIn(body["cache"], ["redis", "memory-fallback"])

    def test_cors_headers(self):
        res = self.client.options(
            "/api/health",
            headers={
                "Origin": "http://localhost:3000",
                "Access-Control-Request-Method": "GET",
            },
        )
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.headers.get("access-control-allow-origin"), "http://localhost:3000")

    def test_database_url_normalization(self):
        self.assertEqual(
            normalize_database_url("postgres://user:pass@host:5432/vibex"),
            "postgresql+psycopg2://user:pass@host:5432/vibex",
        )
        self.assertEqual(
            normalize_database_url("postgresql://user:pass@host:5432/vibex"),
            "postgresql+psycopg2://user:pass@host:5432/vibex",
        )
        self.assertEqual(
            normalize_database_url("postgresql+psycopg2://user:pass@host:5432/vibex"),
            "postgresql+psycopg2://user:pass@host:5432/vibex",
        )
        self.assertTrue(normalize_database_url(None).startswith("sqlite:///"))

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
        self.assertIn("access_token", user)

        # /api/auth/me requires Bearer token
        anon_me = self.client.get("/api/auth/me")
        self.assertEqual(anon_me.status_code, 401)

        me_res = self.client.get(
            "/api/auth/me",
            headers={"Authorization": f"Bearer {user['access_token']}"},
        )
        self.assertEqual(me_res.status_code, 200)
        self.assertEqual(me_res.json()["email"], test_email)
        self.assertEqual(me_res.json()["role"], "learner")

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

    # ── New Comprehensive Production Tests ───────────────────────────────────

    def test_profile_honest_zero_initial_stats_and_patch(self):
        auth = self._register_and_get_token("zero_stats@vibex.music", username="Fresh Learner")
        headers = {"Authorization": f"Bearer {auth['access_token']}"}

        prof_res = self.client.get("/api/profile", headers=headers)
        self.assertEqual(prof_res.status_code, 200)
        prof = prof_res.json()

        self.assertEqual(prof["user"]["level"], 1)
        self.assertEqual(prof["user"]["xp"], 0)
        self.assertEqual(prof["user"]["streak_days"], 0)
        self.assertEqual(prof["stats"]["lessons_completed"], 0)
        self.assertEqual(prof["stats"]["lessons_in_progress"], 0)
        self.assertEqual(prof["stats"]["total_stars"], 0)
        self.assertEqual(prof["stats"]["practice_sessions_count"], 0)
        self.assertEqual(prof["stats"]["favorite_songs_count"], 0)
        self.assertEqual(prof["stats"]["achievements_unlocked"], 0)

        patch_res = self.client.patch(
            "/api/profile",
            headers=headers,
            json={
                "username": "Updated Virtuoso",
                "selected_instrument": "violin",
                "avatar_url": "https://cdn.vibex.example/avatars/u1.png",
            },
        )
        self.assertEqual(patch_res.status_code, 200)
        updated = patch_res.json()
        self.assertEqual(updated["user"]["username"], "Updated Virtuoso")
        self.assertEqual(updated["user"]["selected_instrument"], "violin")
        self.assertEqual(updated["user"]["avatar_url"], "https://cdn.vibex.example/avatars/u1.png")

    def test_lesson_progress_persistence_and_xp_updates(self):
        auth = self._register_and_get_token("progress_user@vibex.music", username="Progress Learner")
        headers = {"Authorization": f"Bearer {auth['access_token']}"}

        # Step 1: Mark lesson as in_progress
        in_prog = self.client.post(
            "/api/progress/lessons/guitar-m1-l1",
            headers=headers,
            json={"status": "in_progress", "stars": 1, "score": 65.0, "current_step_index": 2},
        )
        self.assertEqual(in_prog.status_code, 200, msg=in_prog.text)
        p1 = in_prog.json()
        self.assertEqual(p1["status"], "in_progress")
        self.assertEqual(p1["xp_awarded"], 0)
        self.assertEqual(p1["stars"], 1)

        # Step 2: Transition to completed -> awards XP and stars + first-lesson achievement
        completed = self.client.post(
            "/api/progress/lessons/guitar-m1-l1",
            headers=headers,
            json={"status": "completed", "stars": 3, "score": 96.5, "current_step_index": 5},
        )
        self.assertEqual(completed.status_code, 200, msg=completed.text)
        p2 = completed.json()
        self.assertEqual(p2["status"], "completed")
        self.assertEqual(p2["stars"], 3)
        self.assertEqual(p2["xp_awarded"], 50)
        # 50 lesson XP + 25 first-lesson achievement XP = 75
        self.assertGreaterEqual(p2["user_xp"], 50)

        # Step 3: Repeating completed should NOT double-award XP
        repeat = self.client.post(
            "/api/progress/lessons/guitar-m1-l1",
            headers=headers,
            json={"status": "completed", "stars": 3, "score": 98.0},
        )
        self.assertEqual(repeat.status_code, 200)
        self.assertEqual(repeat.json()["xp_awarded"], 0)
        self.assertEqual(repeat.json()["user_xp"], p2["user_xp"])

        # Step 4: Verify persisted via GET /api/progress
        summary_res = self.client.get("/api/progress", headers=headers)
        self.assertEqual(summary_res.status_code, 200)
        summary = summary_res.json()
        self.assertEqual(summary["completed_count"], 1)
        self.assertEqual(summary["total_stars"], 3)
        self.assertEqual(summary["xp"], p2["user_xp"])

    def test_songs_search_filter_and_favorite_toggle(self):
        auth = self._register_and_get_token("songs_user@vibex.music", username="Song Collector")
        headers = {"Authorization": f"Bearer {auth['access_token']}"}

        # Filter by instrument & query
        filtered = self.client.get("/api/songs?instrument=keyboard&q=bach")
        self.assertEqual(filtered.status_code, 200)
        items = filtered.json()
        self.assertEqual(len(items), 1)
        self.assertIn("Minuet", items[0]["title"])
        song_id = items[0]["id"]

        # Filter by difficulty & category
        diff_res = self.client.get("/api/songs?difficulty=Intermediate&category=Baroque")
        self.assertEqual(diff_res.status_code, 200)
        self.assertTrue(any("Canon in D" in s["title"] for s in diff_res.json()))

        # Toggle favorite ON
        fav_on = self.client.post(f"/api/songs/{song_id}/favorite", headers=headers)
        self.assertEqual(fav_on.status_code, 200)
        self.assertTrue(fav_on.json()["is_favorite"])
        self.assertEqual(fav_on.json()["favorite_count"], 1)

        # Verify favorite flag appears in GET /api/songs and GET /api/songs/favorites
        fav_list = self.client.get("/api/songs/favorites", headers=headers)
        self.assertEqual(fav_list.status_code, 200)
        self.assertEqual(len(fav_list.json()), 1)
        self.assertEqual(fav_list.json()[0]["id"], song_id)

        # Toggle favorite OFF
        fav_off = self.client.post(f"/api/songs/{song_id}/favorite", headers=headers)
        self.assertEqual(fav_off.status_code, 200)
        self.assertFalse(fav_off.json()["is_favorite"])
        self.assertEqual(fav_off.json()["favorite_count"], 0)

    def test_authenticated_practice_session_persists_and_updates_profile(self):
        auth = self._register_and_get_token("practice_user@vibex.music", username="Dedicated Player")
        headers = {"Authorization": f"Bearer {auth['access_token']}"}

        create_res = self.client.post(
            "/api/practice/sessions",
            headers=headers,
            json={
                "instrument_slug": "bansuri",
                "mode": "Swar Sadhana Drone",
                "bpm": 64,
                "duration_seconds": 600,
                "accuracy_score": 94.5,
                "notes_played": 128,
            },
        )
        self.assertEqual(create_res.status_code, 200, msg=create_res.text)
        rec = create_res.json()
        self.assertEqual(rec["instrument_slug"], "bansuri")
        self.assertEqual(rec["mode"], "Swar Sadhana Drone")
        self.assertEqual(rec["duration_seconds"], 600)
        self.assertEqual(rec["accuracy_score"], 94.5)
        self.assertEqual(rec["notes_played"], 128)

        list_res = self.client.get("/api/practice/sessions?instrument=bansuri", headers=headers)
        self.assertEqual(list_res.status_code, 200)
        self.assertEqual(len(list_res.json()), 1)

        prof = self.client.get("/api/profile", headers=headers).json()
        self.assertEqual(prof["stats"]["practice_sessions_count"], 1)
        self.assertEqual(prof["stats"]["total_practice_seconds"], 600)
        self.assertEqual(prof["stats"]["total_notes_played"], 128)
        self.assertEqual(prof["stats"]["average_accuracy"], 94.5)
        self.assertGreaterEqual(prof["stats"]["achievements_unlocked"], 2)  # first-practice + accuracy-ace

    def test_admin_cms_rbac_and_cache_invalidation(self):
        # 1. Anonymous caller gets 401
        anon_res = self.client.post(
            "/api/admin/lessons",
            json={
                "slug": "anon-lesson",
                "instrument_slug": "guitar",
                "title": "Blocked",
            },
        )
        self.assertEqual(anon_res.status_code, 401)

        # 2. Regular learner gets 403 Forbidden
        learner = self._register_and_get_token("regular_learner@vibex.music")
        learner_headers = {"Authorization": f"Bearer {learner['access_token']}"}
        for endpoint, payload in [
            ("/api/admin/lessons", {"slug": "no-access", "instrument_slug": "guitar", "title": "Nope"}),
            ("/api/admin/songs", {"title": "Nope", "artist": "None", "instrument_slug": "guitar"}),
            ("/api/admin/media", {"title": "Nope", "media_type": "video", "url": "https://cdn.example.com/a.mp4"}),
        ]:
            res = self.client.post(endpoint, headers=learner_headers, json=payload)
            self.assertEqual(res.status_code, 403, msg=f"Expected 403 for learner on {endpoint}")

        # 3. Admin user gets 201 Created for lessons, songs, media & cache is invalidated
        admin_token = self._create_admin_and_get_token("cms_admin@vibex.music")
        admin_headers = {"Authorization": f"Bearer {admin_token}"}

        # Prime songs cache before admin creation
        before_songs = self.client.get("/api/songs?instrument=violin").json()
        before_count = len(before_songs)

        lesson_res = self.client.post(
            "/api/admin/lessons",
            headers=admin_headers,
            json={
                "slug": "violin-m2-vibrato",
                "instrument_slug": "violin",
                "module_number": 2,
                "lesson_number": 1,
                "title": "Expressive Wrist Vibrato",
                "description": "Balanced wrist oscillation drills.",
                "video_url": "https://cdn.example.com/vibex/violin-vibrato.mp4",
                "duration_minutes": 18,
                "xp_reward": 100,
            },
        )
        self.assertEqual(lesson_res.status_code, 201, msg=lesson_res.text)
        self.assertEqual(lesson_res.json()["slug"], "violin-m2-vibrato")

        # Clean up temporary admin-created test lesson so authoritative 144-lesson catalog assertions remain isolated
        db_cleanup = SessionLocal()
        try:
            temp_lesson = db_cleanup.query(Lesson).filter(Lesson.slug == "violin-m2-vibrato").first()
            if temp_lesson:
                db_cleanup.delete(temp_lesson)
                db_cleanup.commit()
            cache.delete_prefix("curriculum:")
        finally:
            db_cleanup.close()

        song_res = self.client.post(
            "/api/admin/songs",
            headers=admin_headers,
            json={
                "slug": "vln-meditation-thais",
                "title": "Meditation from Thais",
                "artist": "Jules Massenet",
                "instrument_slug": "violin",
                "difficulty": "Advanced",
                "category": "Romantic Classical",
                "duration_sec": 310,
                "audio_url": "https://cdn.example.com/vibex/thais.mp3",
            },
        )
        self.assertEqual(song_res.status_code, 201, msg=song_res.text)

        # Verify cache invalidation: new song immediately appears in GET /api/songs
        after_songs = self.client.get("/api/songs?instrument=violin").json()
        self.assertEqual(len(after_songs), before_count + 1)
        self.assertTrue(any(s["slug"] == "vln-meditation-thais" for s in after_songs))

        media_res = self.client.post(
            "/api/admin/media",
            headers=admin_headers,
            json={
                "title": "Violin Vibrato HD Video",
                "media_type": "video",
                "url": "https://cdn.example.com/vibex/violin-vibrato.mp4",
                "instrument_slug": "violin",
            },
        )
        self.assertEqual(media_res.status_code, 201, msg=media_res.text)

        media_list = self.client.get("/api/admin/media?instrument_slug=violin", headers=admin_headers)
        self.assertEqual(media_list.status_code, 200)
        self.assertTrue(any(m["title"] == "Violin Vibrato HD Video" for m in media_list.json()))

    def test_alembic_migration_sanity_check(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            migration_db = Path(tmpdir) / "alembic_sanity.db"
            migration_url = f"sqlite:///{migration_db.as_posix()}"

            alembic_cfg = Config(str(ALEMBIC_INI))
            alembic_cfg.set_main_option("sqlalchemy.url", migration_url)

            with patch.dict(os.environ, {"DATABASE_URL": migration_url}):
                command.upgrade(alembic_cfg, "head")

            mig_engine = create_engine(migration_url)
            try:
                tables = set(inspect(mig_engine).get_table_names())
                expected_tables = {
                    "users",
                    "instruments",
                    "lessons",
                    "lesson_progress",
                    "songs",
                    "favorite_songs",
                    "practice_sessions",
                    "achievements",
                    "user_achievements",
                    "media_assets",
                    "user_skill_stats",
                    "alembic_version",
                }
                self.assertTrue(
                    expected_tables.issubset(tables),
                    msg=f"Missing tables after Alembic upgrade: {expected_tables - tables}",
                )
            finally:
                mig_engine.dispose()

            with patch.dict(os.environ, {"DATABASE_URL": migration_url}):
                command.downgrade(alembic_cfg, "base")
                command.upgrade(alembic_cfg, "head")

    def test_security_no_gemini_api_key_leaked(self):
        # 1. Without GEMINI_API_KEY configured -> honest 503
        with patch.dict(os.environ, {"GEMINI_API_KEY": ""}, clear=False):
            status_res = self.client.get("/api/ai-mentor/status")
            self.assertEqual(status_res.status_code, 200)
            self.assertFalse(status_res.json()["configured"])

            chat_res = self.client.post(
                "/api/ai-mentor/chat",
                json={"instrument": "keyboard", "question_or_context": "How do I play C major?"},
            )
            self.assertEqual(chat_res.status_code, 503)

        # 2. Even when GEMINI_API_KEY is set and upstream throws an error, key is NEVER leaked
        sentinel_secret = "AIzaSy-ULTRA-SECRET-TEST-KEY-987654321"
        with patch.dict(os.environ, {"GEMINI_API_KEY": sentinel_secret}, clear=False):
            health_text = self.client.get("/api/health").text
            status_text = self.client.get("/api/ai-mentor/status").text
            self.assertNotIn(sentinel_secret, health_text)
            self.assertNotIn(sentinel_secret, status_text)

            with patch("backend.app.routers.ai_mentor.httpx.Client") as mock_http_cls:
                mock_http_cls.return_value.__enter__.return_value.post.side_effect = RuntimeError(
                    f"Upstream error for {sentinel_secret}"
                )
                err_res = self.client.post(
                    "/api/ai-mentor/chat",
                    json={"instrument": "guitar", "question_or_context": "Help with barre chords"},
                )
                self.assertEqual(err_res.status_code, 503)
                self.assertNotIn(sentinel_secret, err_res.text)

    def test_cache_fallback_operations(self):
        cache.set_json("test:key:1", {"ok": True}, ttl_seconds=30)
        self.assertEqual(cache.get_json("test:key:1"), {"ok": True})
        cache.delete_prefix("test:key:")
        self.assertIsNone(cache.get_json("test:key:1"))

    # ── Authoritative 144-Lesson Curriculum Catalog & Validation Tests ───────

    def test_sync_curriculum_144_idempotent_and_preserves_admin_edits(self):
        self.assertEqual(len(CURRICULUM_144_CATALOG), 144)

        with tempfile.TemporaryDirectory() as tmpdir:
            iso_db = Path(tmpdir) / "sync_144.db"
            iso_url = f"sqlite:///{iso_db.as_posix()}"
            alembic_cfg = Config(str(ALEMBIC_INI))
            alembic_cfg.set_main_option("sqlalchemy.url", iso_url)

            with patch.dict(os.environ, {"DATABASE_URL": iso_url}):
                command.upgrade(alembic_cfg, "head")

            iso_engine = create_engine(iso_url)
            IsoSession = sessionmaker(bind=iso_engine)
            db = IsoSession()
            try:
                first_run = sync_curriculum_to_db(db)
                self.assertEqual(first_run["inserted"], 144)
                self.assertEqual(first_run["total_catalog"], 144)
                self.assertEqual(db.query(Lesson).count(), 144)

                # Running twice must be strictly idempotent with 0 duplicates and 0 fake users/progress
                second_run = sync_curriculum_to_db(db)
                self.assertEqual(second_run["inserted"], 0)
                self.assertEqual(second_run["existing"], 144)
                self.assertEqual(db.query(Lesson).count(), 144)
                self.assertEqual(db.query(User).count(), 0)
                self.assertEqual(db.query(LessonProgress).count(), 0)

                # Simulate an admin editing a lesson row -> re-sync must NOT overwrite it
                edited = db.query(Lesson).filter(Lesson.slug == "pk_01").first()
                self.assertIsNotNone(edited)
                edited.title = "Introduction to the Piano (Admin Curated)"
                db.commit()

                third_run = sync_curriculum_to_db(db)
                self.assertEqual(third_run["inserted"], 0)
                self.assertEqual(db.query(Lesson).count(), 144)
                refreshed = db.query(Lesson).filter(Lesson.slug == "pk_01").first()
                self.assertEqual(refreshed.title, "Introduction to the Piano (Admin Curated)")
            finally:
                db.close()
                iso_engine.dispose()

    def test_curriculum_lessons_endpoint_all_four_instruments(self):
        expected_specs = [
            ("piano", "keyboard", "pk_", "Vibe"),
            ("keyboard", "keyboard", "pk_", "Vibe"),
            ("guitar", "guitar", "gg_", "Vibe"),
            ("violin", "violin", "vv_", "Echo"),
            ("bansuri", "bansuri", "bb_", "Echo"),
        ]

        seen_global_titles = set()
        seen_global_slugs = set()

        for query_inst, canonical_inst, prefix, expected_mentor in expected_specs:
            res = self.client.get(f"/api/curriculum/{query_inst}/lessons")
            self.assertEqual(res.status_code, 200, msg=res.text)
            lessons = res.json()
            self.assertEqual(len(lessons), 36, msg=f"Expected 36 lessons for {query_inst}")

            # Verify ordering 1..36 and slug naming
            numbers = [l["lesson_number"] for l in lessons]
            self.assertEqual(numbers, list(range(1, 37)))

            slugs = [l["slug"] for l in lessons]
            expected_slugs = [f"{prefix}{n:02d}" for n in range(1, 37)]
            self.assertEqual(slugs, expected_slugs)

            # Verify 12 beginner, 12 intermediate, 12 advanced & mentor alignment
            difficulties = [l["difficulty"] for l in lessons]
            self.assertEqual(difficulties.count("beginner"), 12)
            self.assertEqual(difficulties.count("intermediate"), 12)
            self.assertEqual(difficulties.count("advanced"), 12)

            acts = [l["act_number"] for l in lessons]
            self.assertEqual(acts.count(1), 12)
            self.assertEqual(acts.count(2), 12)
            self.assertEqual(acts.count(3), 12)

            for lesson in lessons:
                self.assertEqual(lesson["instrument_slug"], canonical_inst)
                self.assertEqual(lesson["mentor_name"], expected_mentor)
                self.assertTrue(lesson["learning_objective"])
                self.assertIsInstance(lesson["content"], dict)
                for req_key in REQUIRED_CONTENT_KEYS:
                    self.assertTrue(
                        lesson["content"].get(req_key),
                        msg=f"Missing content key '{req_key}' in {lesson['slug']}",
                    )

                if query_inst != "piano":  # avoid double-counting alias with keyboard
                    self.assertNotIn(lesson["slug"], seen_global_slugs)
                    self.assertNotIn(lesson["title"].strip().lower(), seen_global_titles)
                    seen_global_slugs.add(lesson["slug"])
                    seen_global_titles.add(lesson["title"].strip().lower())

        self.assertEqual(len(seen_global_slugs), 144)
        self.assertEqual(len(seen_global_titles), 144)

        # Also verify /api/curriculum/piano alias resolves cleanly to keyboard curriculum
        piano_curr = self.client.get("/api/curriculum/piano")
        self.assertEqual(piano_curr.status_code, 200)
        self.assertEqual(piano_curr.json()["instrument"], "keyboard")
        self.assertEqual(len(piano_curr.json()["lessons"]), 36)

    def test_curriculum_validation_summary_endpoint(self):
        res = self.client.get("/api/curriculum/validation-summary")
        self.assertEqual(res.status_code, 200, msg=res.text)
        summary = res.json()

        self.assertEqual(summary["total_lessons"], 144)
        self.assertEqual(summary["expected_total"], 144)
        self.assertEqual(summary["duplicate_slug_count"], 0)
        self.assertEqual(summary["duplicate_title_count"], 0)
        self.assertEqual(summary["duplicate_count"], 0)
        self.assertEqual(summary["missing_content_count"], 0)
        self.assertTrue(summary["valid"])

        for inst in ("keyboard", "guitar", "violin", "bansuri"):
            self.assertIn(inst, summary["instruments"])
            info = summary["instruments"][inst]
            self.assertEqual(info["total"], 36)
            self.assertEqual(info["beginner"], 12)
            self.assertEqual(info["intermediate"], 12)
            self.assertEqual(info["advanced"], 12)
            self.assertEqual(info["duplicate_titles"], 0)
            self.assertEqual(info["missing_content"], 0)

    def test_alembic_migration_0001_to_0002_upgrade_downgrade(self):
        new_cols = {
            "act_number",
            "difficulty",
            "mentor_name",
            "learning_objective",
            "content_json",
        }
        with tempfile.TemporaryDirectory() as tmpdir:
            mig_db = Path(tmpdir) / "alembic_0002.db"
            mig_url = f"sqlite:///{mig_db.as_posix()}"

            alembic_cfg = Config(str(ALEMBIC_INI))
            alembic_cfg.set_main_option("sqlalchemy.url", mig_url)

            with patch.dict(os.environ, {"DATABASE_URL": mig_url}):
                # Step 1: Upgrade to 0001 only -> new columns should NOT exist yet
                command.upgrade(alembic_cfg, "0001_initial_vibex_schema")

            mig_engine = create_engine(mig_url)
            try:
                cols_0001 = {c["name"] for c in inspect(mig_engine).get_columns("lessons")}
                self.assertTrue(new_cols.isdisjoint(cols_0001))
            finally:
                mig_engine.dispose()

            # Step 2: Upgrade 0001 -> 0002 (head) -> all 5 new columns MUST exist
            with patch.dict(os.environ, {"DATABASE_URL": mig_url}):
                command.upgrade(alembic_cfg, "head")

            mig_engine = create_engine(mig_url)
            try:
                cols_0002 = {c["name"] for c in inspect(mig_engine).get_columns("lessons")}
                self.assertTrue(
                    new_cols.issubset(cols_0002),
                    msg=f"Missing 0002 columns: {new_cols - cols_0002}",
                )
            finally:
                mig_engine.dispose()

            # Step 3: Downgrade 0002 -> 0001 -> all 5 columns cleanly dropped
            with patch.dict(os.environ, {"DATABASE_URL": mig_url}):
                command.downgrade(alembic_cfg, "0001_initial_vibex_schema")

            mig_engine = create_engine(mig_url)
            try:
                cols_down = {c["name"] for c in inspect(mig_engine).get_columns("lessons")}
                self.assertTrue(new_cols.isdisjoint(cols_down))
            finally:
                mig_engine.dispose()

            # Step 4: Re-upgrade 0001 -> 0002 (head) -> all 5 columns restored cleanly
            with patch.dict(os.environ, {"DATABASE_URL": mig_url}):
                command.upgrade(alembic_cfg, "head")

            mig_engine = create_engine(mig_url)
            try:
                cols_reup = {c["name"] for c in inspect(mig_engine).get_columns("lessons")}
                self.assertTrue(new_cols.issubset(cols_reup))
            finally:
                mig_engine.dispose()

    def test_songs_multi_instrument_arrangements_and_sections(self):
        res = self.client.get("/api/songs/detail/song_tum_hi_ho")
        self.assertEqual(res.status_code, 200, msg=res.text)
        detail = res.json()
        self.assertEqual(detail["title"], "Tum Hi Ho")
        self.assertEqual(detail["artist"], "Arijit Singh")
        self.assertFalse(detail["has_licensed_recording"])
        self.assertTrue(detail["is_playable"])
        self.assertEqual(
            set(detail["available_instruments"]),
            {"guitar", "keyboard", "violin", "bansuri"},
        )
        arr = detail["arrangements"]
        # Ensure arrangements are genuinely instrument-specific (not identical copies)
        self.assertNotEqual(arr["guitar"]["notes"][0], arr["keyboard"]["notes"][0])
        self.assertIn("fret", arr["guitar"]["notes"][0])
        self.assertIn("stringNumber", arr["guitar"]["notes"][0])
        self.assertIn("hand", arr["keyboard"]["notes"][0])
        self.assertIn("bowDirection", arr["violin"]["notes"][0])
        self.assertIn("swara", arr["bansuri"]["notes"][0])
        self.assertIn("holes", arr["bansuri"]["notes"][0])

        sec_names = [s["name"] for s in arr["guitar"]["sections"]]
        self.assertEqual(sec_names, ["Intro", "Verse", "Chorus", "Bridge", "Outro"])

    def test_all_guitar_songs_have_distinct_verified_tablature(self):
        open_midi = {1: 64, 2: 59, 3: 55, 4: 50, 5: 45, 6: 40}
        res = self.client.get("/api/songs?instrument=guitar")
        self.assertEqual(res.status_code, 200, msg=res.text)
        guitar_songs = res.json()
        self.assertGreaterEqual(len(guitar_songs), 8)

        signatures = set()
        for item in guitar_songs:
            detail_res = self.client.get(f"/api/songs/detail/{item['slug']}")
            self.assertEqual(detail_res.status_code, 200)
            detail = detail_res.json()
            g_arr = detail["arrangements"]["guitar"]
            notes = g_arr["notes"]
            self.assertGreaterEqual(len(notes), 40, msg=f"{item['slug']} should have complete arrangement notes")
            self.assertGreaterEqual(len(g_arr["sections"]), 4)
            for n in notes:
                str_num = n["stringNumber"]
                fret = n["fret"]
                self.assertEqual(n["midi"], open_midi[str_num] + fret)
            sig = "|".join(f"{n['stringNumber']}:{n['fret']}:{n['midi']}" for n in notes[:12])
            self.assertNotIn(sig, signatures, msg=f"{item['slug']} duplicates another guitar song")
            signatures.add(sig)

    def test_song_learning_progress_and_performance_persistence(self):
        auth = self._register_and_get_token(
            "song_learner@vibex.music",
            username="SongLearner",
            instrument="guitar",
        )
        headers = {"Authorization": f"Bearer {auth['access_token']}"}

        # 1. Fresh user has empty recent songs
        recent_empty = self.client.get("/api/songs/recent", headers=headers)
        self.assertEqual(recent_empty.status_code, 200)
        self.assertEqual(recent_empty.json(), [])

        # 2. Save learning progress on Guitar Verse
        prog_res = self.client.post(
            "/api/songs/song_tum_hi_ho/progress",
            headers=headers,
            json={
                "instrument_slug": "guitar",
                "last_mode": "practice",
                "completed_sections": ["Intro"],
                "current_section_name": "Verse",
                "current_time_sec": 7.2,
                "best_accuracy": 86.5,
            },
        )
        self.assertEqual(prog_res.status_code, 200, msg=prog_res.text)
        self.assertEqual(prog_res.json()["completed_sections"], ["Intro"])
        self.assertEqual(prog_res.json()["current_section_name"], "Verse")

        # 3. Record performance result
        perf_res = self.client.post(
            "/api/songs/song_tum_hi_ho/performance",
            headers=headers,
            json={
                "instrument_slug": "guitar",
                "mode": "performance",
                "section_name": "Verse",
                "accuracy_pct": 91.2,
                "correct_notes": 9,
                "timing_issues": 1,
                "missed_notes": 0,
                "duration_seconds": 45,
                "used_microphone": True,
            },
        )
        self.assertEqual(perf_res.status_code, 201, msg=perf_res.text)

        # 4. Verify persistence in detail & recent endpoints
        detail_res = self.client.get("/api/songs/detail/song_tum_hi_ho", headers=headers)
        self.assertEqual(detail_res.status_code, 200)
        detail = detail_res.json()
        guitar_prog = detail["learning_progress"]["guitar"]
        self.assertEqual(set(guitar_prog["completed_sections"]), {"Intro", "Verse"})
        self.assertAlmostEqual(guitar_prog["best_accuracy"], 91.2, places=1)
        self.assertEqual(len(detail["recent_performances"]), 1)

        recent_res = self.client.get("/api/songs/recent", headers=headers)
        self.assertEqual(recent_res.status_code, 200)
        self.assertEqual(len(recent_res.json()), 1)
        self.assertEqual(recent_res.json()[0]["slug"], "song_tum_hi_ho")

    def test_alembic_migration_0003_songs_tables(self):
        new_tables = {
            "song_arrangements",
            "song_sections",
            "song_learning_progress",
            "song_performance_results",
        }
        with tempfile.TemporaryDirectory() as tmpdir:
            mig_db = Path(tmpdir) / "alembic_0003.db"
            mig_url = f"sqlite:///{mig_db.as_posix()}"
            alembic_cfg = Config(str(ALEMBIC_INI))
            alembic_cfg.set_main_option("sqlalchemy.url", mig_url)

            with patch.dict(os.environ, {"DATABASE_URL": mig_url}):
                command.upgrade(alembic_cfg, "head")

            mig_engine = create_engine(mig_url)
            try:
                tables = set(inspect(mig_engine).get_table_names())
                self.assertTrue(new_tables.issubset(tables))
            finally:
                mig_engine.dispose()

            with patch.dict(os.environ, {"DATABASE_URL": mig_url}):
                command.downgrade(alembic_cfg, "0002_curriculum_144_columns")

            mig_engine = create_engine(mig_url)
            try:
                tables_after = set(inspect(mig_engine).get_table_names())
                self.assertTrue(new_tables.isdisjoint(tables_after))
            finally:
                mig_engine.dispose()

    def test_global_single_instrument_lifecycle_and_progress_isolation(self):
        # 1. New user selects Guitar during onboarding registration
        auth = self._register_and_get_token(
            "single_inst@vibex.music",
            username="Global Learner",
            password="Password123!",
            instrument="guitar",
        )
        self.assertEqual(auth["selected_instrument"], "guitar")
        headers = {"Authorization": f"Bearer {auth['access_token']}"}

        # 2. Complete a Guitar lesson
        g_prog = self.client.post(
            "/api/progress/lessons/guitar-m1-l1",
            headers=headers,
            json={"status": "completed", "stars": 3, "score": 95.0},
        )
        self.assertEqual(g_prog.status_code, 200)

        # 3. Save song progress on Piano - MUST NOT silently overwrite user's selected_instrument
        s_prog = self.client.post(
            "/api/songs/song_tum_hi_ho/progress",
            headers=headers,
            json={
                "instrument_slug": "piano",
                "last_mode": "practice",
                "completed_sections": ["Intro"],
                "current_time_sec": 3.2,
            },
        )
        self.assertEqual(s_prog.status_code, 200)
        me_after_song = self.client.get("/api/auth/me", headers=headers).json()
        self.assertEqual(me_after_song["selected_instrument"], "guitar")

        # 4. Switch to Piano ('piano' normalizes to 'keyboard') via Profile endpoint
        switch_res = self.client.patch(
            "/api/profile",
            headers=headers,
            json={"selected_instrument": "piano"},
        )
        self.assertEqual(switch_res.status_code, 200, msg=switch_res.text)
        self.assertEqual(switch_res.json()["user"]["selected_instrument"], "keyboard")

        # Complete a Piano lesson while Guitar remains saved separately
        k_prog = self.client.post(
            "/api/progress/lessons/keyboard-m1-l1",
            headers=headers,
            json={"status": "completed", "stars": 2, "score": 88.0},
        )
        self.assertEqual(k_prog.status_code, 200)

        # 5. Re-login and verify selected_instrument + isolated per-instrument progress both persist
        relogin = self.client.post(
            "/api/auth/login",
            json={"email": "single_inst@vibex.music", "password": "Password123!"},
        )
        self.assertEqual(relogin.status_code, 200)
        re_data = relogin.json()
        self.assertEqual(re_data["selected_instrument"], "keyboard")

        prof = self.client.get(
            "/api/profile",
            headers={"Authorization": f"Bearer {re_data['access_token']}"},
        ).json()
        per_inst = prof["stats"]["per_instrument"]
        self.assertEqual(per_inst["guitar"]["lessons_completed"], 1)
        self.assertEqual(per_inst["keyboard"]["lessons_completed"], 1)
        self.assertEqual(per_inst["violin"]["lessons_completed"], 0)
        self.assertEqual(per_inst["bansuri"]["lessons_completed"], 0)

        # 6. Cycle Violin & Bansuri cleanly via Profile
        for target in ("violin", "bansuri"):
            sw = self.client.patch(
                "/api/profile",
                headers=headers,
                json={"selected_instrument": target},
            )
            self.assertEqual(sw.status_code, 200)
            self.assertEqual(sw.json()["user"]["selected_instrument"], target)

    def test_alembic_migration_0004_guitar_fretboard_progress(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            mig_db = Path(tmpdir) / "alembic_0004.db"
            mig_url = f"sqlite:///{mig_db.as_posix()}"
            alembic_cfg = Config(str(ALEMBIC_INI))
            alembic_cfg.set_main_option("sqlalchemy.url", mig_url)

            with patch.dict(os.environ, {"DATABASE_URL": mig_url}):
                command.upgrade(alembic_cfg, "head")

            mig_engine = create_engine(mig_url)
            try:
                tables = set(inspect(mig_engine).get_table_names())
                self.assertIn("guitar_fretboard_progress", tables)
            finally:
                mig_engine.dispose()

            with patch.dict(os.environ, {"DATABASE_URL": mig_url}):
                command.downgrade(alembic_cfg, "0003_songs_arrangements_and_progress")

            mig_engine = create_engine(mig_url)
            try:
                tables_after = set(inspect(mig_engine).get_table_names())
                self.assertNotIn("guitar_fretboard_progress", tables_after)
            finally:
                mig_engine.dispose()

    def test_guitar_fretboard_progress_endpoints_and_honest_defaults(self):
        auth = self._register_and_get_token(
            "fretboard_learner@vibex.music",
            username="Fretboard Learner",
            password="Password123!",
            instrument="guitar",
        )
        headers = {"Authorization": f"Bearer {auth['access_token']}"}

        # 1. Fresh user receives honest zero defaults
        init_res = self.client.get("/api/practice/fretboard/progress", headers=headers)
        self.assertEqual(init_res.status_code, 200, msg=init_res.text)
        init_data = init_res.json()
        self.assertEqual(init_data["instrument_slug"], "guitar")
        self.assertEqual(init_data["current_lesson"], 1)
        self.assertEqual(init_data["completed_lessons"], [])
        self.assertEqual(init_data["correct_note_identifications"], 0)
        self.assertEqual(init_data["total_note_attempts"], 0)
        self.assertEqual(init_data["practice_duration_seconds"], 0)

        # 2. Save real completed lesson + daily routine block + note stats
        save_res = self.client.put(
            "/api/practice/fretboard/progress",
            headers=headers,
            json={
                "current_lesson": 3,
                "completed_lessons": ["fb_lesson_01", "fb_lesson_02"],
                "exercise_results": {
                    "l1-ex-tap-all-open": {
                        "completed": True,
                        "attempts": 6,
                        "correctCount": 6,
                    }
                },
                "correct_note_identifications": 11,
                "total_note_attempts": 12,
                "practice_duration_seconds": 185,
                "daily_history": {
                    "2026-12-07": {
                        "seconds": 185,
                        "blocks_completed": ["routine-open-strings"],
                        "correct_notes": 6,
                        "exercises_completed": 1,
                    }
                },
            },
        )
        self.assertEqual(save_res.status_code, 200, msg=save_res.text)
        saved = save_res.json()
        self.assertEqual(saved["current_lesson"], 3)
        self.assertEqual(saved["completed_lessons"], ["fb_lesson_01", "fb_lesson_02"])
        self.assertEqual(saved["correct_note_identifications"], 11)
        self.assertEqual(saved["total_note_attempts"], 12)
        self.assertEqual(saved["practice_duration_seconds"], 185)
        self.assertIn("2026-12-07", saved["daily_history"])


if __name__ == "__main__":
    unittest.main()
