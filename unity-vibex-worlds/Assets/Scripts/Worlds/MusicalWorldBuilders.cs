#if UNITY_5_3_OR_NEWER
using UnityEngine;
using Vibex.Worlds.Core;
using Vibex.Worlds.Interaction;

namespace Vibex.Worlds.Worlds
{
    internal static class WorldBuilderUtils
    {
        public static GameObject CreateLayer(Transform parent, string name)
        {
            var go = new GameObject(name);
            go.transform.SetParent(parent, false);
            return go;
        }

        public static Vector3 ToUnityWorldPos(float x, float y)
        {
            return new Vector3((x - 450f) / 100f, (800f - y) / 100f, 0f);
        }

        public static GameObject CreateInteractiveLandmark(
            Transform parent,
            DecorativeLandmark spec,
            string primaryHex,
            string accentHex,
            int sortingOrder)
        {
            var go = new GameObject("Landmark_" + spec.Id);
            go.transform.SetParent(parent, false);
            go.transform.localPosition = ToUnityWorldPos(spec.WorldX, spec.WorldY);

            var col = go.AddComponent<CircleCollider2D>();
            col.radius = spec.InteractionRadius / 100f;

            // Visual 2.5D claymorphic landmark base + crest
            ProceduralSpriteFactory.AddShape(
                go.transform, "Base", ProceduralSpriteFactory.GetRoundedRectSprite(),
                Vector3.zero, new Vector3(1.1f, 0.78f, 1f), primaryHex, sortingOrder);
            ProceduralSpriteFactory.AddShape(
                go.transform, "Crest", ProceduralSpriteFactory.GetCircleSprite(),
                new Vector3(0f, 0.52f, 0f), new Vector3(0.55f, 0.55f, 1f), accentHex, sortingOrder + 1);

            var interactive = go.AddComponent<InteractiveLandmark>();
            interactive.landmarkId = spec.Id;
            interactive.effectType = spec.EffectType;

            var ps = go.AddComponent<ParticleSystem>();
            var main = ps.main;
            main.playOnAwake = false;
            main.startColor = VibexPalette.ToUnityColor(accentHex);
            main.startLifetime = 1.4f;
            main.startSpeed = 1.8f;
            main.maxParticles = 24;
            interactive.reactionParticles = ps;

            return go;
        }

        public static void AddBackdropAndMeadows(Transform bgLayer, string skyTintHex, string hillHex)
        {
            var rect = ProceduralSpriteFactory.GetRoundedRectSprite();
            var circle = ProceduralSpriteFactory.GetCircleSprite();

            ProceduralSpriteFactory.AddShape(bgLayer, "SkyCanvas", rect, new Vector3(0f, 0f, 0f), new Vector3(10f, 17f, 1f), VibexPalette.WarmWhiteHex, 0);
            ProceduralSpriteFactory.AddShape(bgLayer, "AtmosphereGlow", circle, new Vector3(0f, 5.8f, 0f), new Vector3(5.2f, 5.2f, 1f), skyTintHex, 1, 0.35f);
            ProceduralSpriteFactory.AddShape(bgLayer, "UpperMeadow", circle, new Vector3(-1.4f, 1.8f, 0f), new Vector3(7.5f, 4.4f, 1f), hillHex, 2);
            ProceduralSpriteFactory.AddShape(bgLayer, "MidMeadow", circle, new Vector3(1.8f, -1.6f, 0f), new Vector3(8.0f, 4.8f, 1f), VibexPalette.SpringGreenHex, 3);
            ProceduralSpriteFactory.AddShape(bgLayer, "LowerMeadow", circle, new Vector3(-0.6f, -5.8f, 0f), new Vector3(8.8f, 4.6f, 1f), hillHex, 4);
        }

        public static void AddBlueLagoonRiverAndSunlitPath(Transform riverLayer, Transform pathLayer)
        {
            Vector3[] riverPts =
            {
                ToUnityWorldPos(175f, 560f),
                ToUnityWorldPos(520f, 680f),
                ToUnityWorldPos(640f, 800f),
                ToUnityWorldPos(240f, 1020f),
                ToUnityWorldPos(650f, 1340f),
                ToUnityWorldPos(460f, 1580f),
            };
            ProceduralSpriteFactory.AddCurvedRibbon(riverLayer, "BlueLagoonRiver", riverPts, 0.85f, VibexPalette.BlueLagoonHex, 10);

            Vector3[] pathPts =
            {
                ToUnityWorldPos(450f, 320f),
                ToUnityWorldPos(540f, 640f),
                ToUnityWorldPos(455f, 890f),
                ToUnityWorldPos(520f, 1200f),
                ToUnityWorldPos(380f, 1560f),
            };
            ProceduralSpriteFactory.AddCurvedRibbon(pathLayer, "SunlitPathway", pathPts, 0.44f, VibexPalette.DandelionHex, 15);
        }
    }

    public static class PianoKingdomBuilder
    {
        public static void Assemble(Transform root)
        {
            var bg = WorldBuilderUtils.CreateLayer(root, "Layer_01_SkyAndRollingGardens");
            var river = WorldBuilderUtils.CreateLayer(root, "Layer_02_BlueLagoonStream");
            var paths = WorldBuilderUtils.CreateLayer(root, "Layer_03_KeyboardBridgesAndPaths");
            var landmarks = WorldBuilderUtils.CreateLayer(root, "Layer_04_PianoCastleAndCottages");

            WorldBuilderUtils.AddBackdropAndMeadows(bg.transform, VibexPalette.DandelionHex, VibexPalette.SpringGreenHex);
            WorldBuilderUtils.AddBlueLagoonRiverAndSunlitPath(river.transform, paths.transform);

            // Piano Castle Towers
            ProceduralSpriteFactory.AddShape(landmarks.transform, "CastleSpire", ProceduralSpriteFactory.GetTriangleSprite(),
                WorldBuilderUtils.ToUnityWorldPos(450f, 130f), new Vector3(1.2f, 1.3f, 1f), VibexPalette.PlumPurpleHex, 28);

            foreach (DecorativeLandmark lm in VibexWorldCatalog.PianoKingdom.Landmarks)
            {
                string primary = lm.Id == "pk_castle" ? VibexPalette.PlumPurpleHex :
                                 lm.Id == "pk_waterfall" ? VibexPalette.BlueLagoonHex :
                                 lm.Id == "pk_bridge" ? VibexPalette.WarmWhiteHex :
                                 VibexPalette.DreamcicleHex;
                string accent = lm.Id == "pk_bridge" ? VibexPalette.PlumPurpleHex : VibexPalette.DustyRedHex;
                WorldBuilderUtils.CreateInteractiveLandmark(landmarks.transform, lm, primary, accent, 30);
            }
        }
    }

    public static class GuitarGroveBuilder
    {
        public static void Assemble(Transform root)
        {
            var bg = WorldBuilderUtils.CreateLayer(root, "Layer_01_EnchantedCanopy");
            var river = WorldBuilderUtils.CreateLayer(root, "Layer_02_ForestStreams");
            var paths = WorldBuilderUtils.CreateLayer(root, "Layer_03_FretboardPaths");
            var landmarks = WorldBuilderUtils.CreateLayer(root, "Layer_04_GuitarLandmarksAndStage");

            WorldBuilderUtils.AddBackdropAndMeadows(bg.transform, VibexPalette.DreamcicleHex, VibexPalette.SpringGreenHex);
            WorldBuilderUtils.AddBlueLagoonRiverAndSunlitPath(river.transform, paths.transform);

            foreach (DecorativeLandmark lm in VibexWorldCatalog.GuitarGrove.Landmarks)
            {
                string primary = lm.Id == "gg_stage" ? VibexPalette.PlumPurpleHex :
                                 lm.Id == "gg_acoustic" ? VibexPalette.DreamcicleHex :
                                 lm.Id == "gg_bridge" ? VibexPalette.DandelionHex :
                                 VibexPalette.DustyRedHex;
                WorldBuilderUtils.CreateInteractiveLandmark(landmarks.transform, lm, primary, VibexPalette.DandelionHex, 30);
            }
        }
    }

    public static class ViolinValleyBuilder
    {
        public static void Assemble(Transform root)
        {
            var bg = WorldBuilderUtils.CreateLayer(root, "Layer_01_PlumPurpleMountains");
            var river = WorldBuilderUtils.CreateLayer(root, "Layer_02_ReflectiveRiver");
            var paths = WorldBuilderUtils.CreateLayer(root, "Layer_03_StaffPathways");
            var landmarks = WorldBuilderUtils.CreateLayer(root, "Layer_04_PerformanceHallAndBowBridge");

            WorldBuilderUtils.AddBackdropAndMeadows(bg.transform, VibexPalette.PlumPurpleHex, VibexPalette.SpringGreenHex);
            ProceduralSpriteFactory.AddShape(bg.transform, "MountainPeakLeft", ProceduralSpriteFactory.GetTriangleSprite(),
                WorldBuilderUtils.ToUnityWorldPos(180f, 260f), new Vector3(2.4f, 2.2f, 1f), VibexPalette.PlumPurpleHex, 5);
            ProceduralSpriteFactory.AddShape(bg.transform, "MountainPeakRight", ProceduralSpriteFactory.GetTriangleSprite(),
                WorldBuilderUtils.ToUnityWorldPos(720f, 250f), new Vector3(2.6f, 2.3f, 1f), VibexPalette.PlumPurpleHex, 5);
            WorldBuilderUtils.AddBlueLagoonRiverAndSunlitPath(river.transform, paths.transform);

            foreach (DecorativeLandmark lm in VibexWorldCatalog.ViolinValley.Landmarks)
            {
                string primary = lm.Id == "vv_hall" ? VibexPalette.PlumPurpleHex :
                                 lm.Id == "vv_bow_bridge" ? VibexPalette.DreamcicleHex :
                                 lm.Id == "vv_spire" ? VibexPalette.DustyRedHex :
                                 VibexPalette.BlueLagoonHex;
                WorldBuilderUtils.CreateInteractiveLandmark(landmarks.transform, lm, primary, VibexPalette.DandelionHex, 30);
            }
        }
    }

    public static class BansuriBayBuilder
    {
        public static void Assemble(Transform root)
        {
            var bg = WorldBuilderUtils.CreateLayer(root, "Layer_01_BambooForestAndHills");
            var river = WorldBuilderUtils.CreateLayer(root, "Layer_02_RiverAndLotusPonds");
            var paths = WorldBuilderUtils.CreateLayer(root, "Layer_03_GardenWalkways");
            var landmarks = WorldBuilderUtils.CreateLayer(root, "Layer_04_RiversidePavilionAndLotus");

            WorldBuilderUtils.AddBackdropAndMeadows(bg.transform, VibexPalette.DreamcicleHex, VibexPalette.SpringGreenHex);
            WorldBuilderUtils.AddBlueLagoonRiverAndSunlitPath(river.transform, paths.transform);

            foreach (DecorativeLandmark lm in VibexWorldCatalog.BansuriBay.Landmarks)
            {
                string primary = lm.Id == "bb_pavilion" ? VibexPalette.DreamcicleHex :
                                 lm.Id == "bb_waterfall" ? VibexPalette.BlueLagoonHex :
                                 lm.Id == "bb_bridge" ? VibexPalette.SpringGreenHex :
                                 VibexPalette.DustyRedHex;
                WorldBuilderUtils.CreateInteractiveLandmark(landmarks.transform, lm, primary, VibexPalette.DandelionHex, 30);
            }
        }
    }
}
#endif
