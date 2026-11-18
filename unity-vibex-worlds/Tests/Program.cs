using System;
using Vibex.Worlds.Core;

namespace Vibex.Worlds.Tests
{
    internal static class Program
    {
        private static int _passed = 0;
        private static int _failed = 0;

        private static void Assert(bool condition, string message)
        {
            if (condition)
            {
                _passed++;
                Console.WriteLine("  [PASS] " + message);
            }
            else
            {
                _failed++;
                Console.Error.WriteLine("  [FAIL] " + message);
            }
        }

        private static int Main()
        {
            Console.WriteLine("=== VIBEX Unity C# Worlds Core Verification Suite ===");

            // 1. Official 6-Colour Palette
            Assert(VibexPalette.OfficialSixColours.Count == 6, "Exactly 6 official VIBEX brand colours defined");
            Assert(VibexPalette.DustyRedHex == "#F4607B", "Dusty Red matches #F4607B");
            Assert(VibexPalette.DreamcicleHex == "#F99E85", "Dreamcicle matches #F99E85");
            Assert(VibexPalette.DandelionHex == "#F6D781", "Dandelion matches #F6D781");
            Assert(VibexPalette.SpringGreenHex == "#78C681", "Spring Green matches #78C681");
            Assert(VibexPalette.BlueLagoonHex == "#5A9AD6", "Blue Lagoon matches #5A9AD6");
            Assert(VibexPalette.PlumPurpleHex == "#594EAD", "Plum Purple matches #594EAD");

            RgbColor rgb = VibexPalette.ParseRgb(VibexPalette.DustyRedHex);
            Assert(rgb.R == 244 && rgb.G == 96 && rgb.B == 123, "ParseRgb accurately converts #F4607B to (244, 96, 123)");

            // 2. Four Empty Worlds & Mentor Association
            Assert(VibexWorldCatalog.AllWorlds.Count == 4, "Catalog contains exactly 4 musical worlds");
            Assert(VibexWorldCatalog.PianoKingdom.MentorName == "Vibe", "Piano Kingdom mentor is Vibe");
            Assert(VibexWorldCatalog.GuitarGrove.MentorName == "Vibe", "Guitar Grove mentor is Vibe");
            Assert(VibexWorldCatalog.ViolinValley.MentorName == "Echo", "Violin Valley mentor is Echo");
            Assert(VibexWorldCatalog.BansuriBay.MentorName == "Echo", "Bansuri Bay mentor is Echo");

            // 3. Strict Empty Map Requirement (ZERO lessons/nodes/progress)
            foreach (MusicalWorldSpec world in VibexWorldCatalog.AllWorlds)
            {
                Assert(!world.ContainsLessons && world.LessonNodeCount == 0,
                    world.DisplayName + " strictly contains zero lessons and zero nodes");
                Assert(world.Landmarks.Count >= 4,
                    world.DisplayName + " has interactive decorative landmarks (" + world.Landmarks.Count + ")");
                foreach (DecorativeLandmark lm in world.Landmarks)
                {
                    Assert(!lm.OpensLessonPage, "Landmark " + lm.Id + " is strictly decorative (OpensLessonPage == false)");
                }
            }

            // 4. Camera Pan / Zoom Bounds & Inertia Math
            CameraState cam = new CameraState(0f, 0f, 1.0f);
            CameraState zoomed = WorldCameraMath.ApplyZoomDelta(cam, 5.0f, 900f, 1600f, 400f, 700f);
            Assert(Math.Abs(zoomed.Zoom - WorldCameraMath.MaxZoom) < 0.001f, "Camera zoom clamps at MaxZoom");

            CameraState zoomedMin = WorldCameraMath.ApplyZoomDelta(cam, -5.0f, 900f, 1600f, 400f, 700f);
            Assert(Math.Abs(zoomedMin.Zoom - WorldCameraMath.MinZoom) < 0.001f, "Camera zoom clamps at MinZoom");

            CameraState panned = WorldCameraMath.ApplyPanDelta(cam, 99999f, -99999f, 900f, 1600f, 400f, 700f);
            Assert(Math.Abs(panned.X - 250f) < 0.01f && Math.Abs(panned.Y - (-450f)) < 0.01f,
                "Camera pan smoothly clamps to world bounds");

            CameraState damped = WorldCameraMath.DampTowards(new CameraState(0f, 0f, 1f), new CameraState(100f, 50f, 2f), 0.5f);
            Assert(Math.Abs(damped.X - 50f) < 0.01f && Math.Abs(damped.Zoom - 1.5f) < 0.01f,
                "Camera inertia damping interpolates smoothly");

            // 5. Single-World Lifecycle Loader (Loads only active instrument, unloads previous)
            SingleWorldLifecycleTracker tracker = new SingleWorldLifecycleTracker();
            tracker.SwitchTo("keyboard");
            Assert(tracker.ActiveWorld != null && tracker.ActiveWorld.WorldId == "piano_kingdom" && tracker.LoadCount == 1 && tracker.UnloadCount == 0,
                "Initial load mounts Piano Kingdom only");

            tracker.SwitchTo("guitar");
            Assert(tracker.ActiveWorld != null && tracker.ActiveWorld.WorldId == "guitar_grove" && tracker.LoadCount == 2 && tracker.UnloadCount == 1,
                "Switching to Guitar unloads Piano Kingdom before mounting Guitar Grove");

            tracker.SwitchTo("violin");
            tracker.SwitchTo("bansuri");
            Assert(tracker.ActiveWorld != null && tracker.ActiveWorld.WorldId == "bansuri_bay" && tracker.LoadCount == 4 && tracker.UnloadCount == 3,
                "Sequential switching enforces single-world residency");

            Console.WriteLine("\nC# Suite Summary: " + _passed + " passed, " + _failed + " failed.");
            return _failed == 0 ? 0 : 1;
        }
    }
}
