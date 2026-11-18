#if UNITY_5_3_OR_NEWER
using UnityEngine;
using Vibex.Worlds.Core;
using Vibex.Worlds.Interaction;

namespace Vibex.Worlds.Worlds
{
    internal static class WorldBuilderUtils
    {
        public static GameObject CreateLayer(Transform parent, string name, int sortingOrder)
        {
            var go = new GameObject(name);
            go.transform.SetParent(parent, false);
            return go;
        }

        public static GameObject CreateInteractiveLandmark(
            Transform parent,
            DecorativeLandmark spec,
            string tintHex)
        {
            var go = new GameObject($"Landmark_{spec.Id}");
            go.transform.SetParent(parent, false);
            go.transform.localPosition = new Vector3(
                (spec.WorldX - 450f) / 100f,
                (800f - spec.WorldY) / 100f,
                0f);

            var col = go.AddComponent<CircleCollider2D>();
            col.radius = spec.InteractionRadius / 100f;

            var interactive = go.AddComponent<InteractiveLandmark>();
            interactive.landmarkId = spec.Id;
            interactive.effectType = spec.EffectType;

            var ps = go.AddComponent<ParticleSystem>();
            var main = ps.main;
            main.playOnAwake = false;
            main.startColor = VibexPalette.ToUnityColor(tintHex);
            main.startLifetime = 1.4f;
            main.startSpeed = 1.8f;
            main.maxParticles = 24;
            interactive.reactionParticles = ps;

            return go;
        }
    }

    /// <summary>
    /// Map 1 — Empty Piano Kingdom (Instructor: Vibe).
    /// Giant piano-inspired castle, flower gardens, keyboard bridges, waterfalls,
    /// flowing Blue Lagoon streams, cottages, glowing flowers. Zero lessons or nodes.
    /// </summary>
    public static class PianoKingdomBuilder
    {
        public static void Assemble(Transform root)
        {
            var bg = WorldBuilderUtils.CreateLayer(root, "Layer_01_Background_SkyAndHills", 0);
            var river = WorldBuilderUtils.CreateLayer(root, "Layer_02_BlueLagoonStreamAndWaterfalls", 10);
            var paths = WorldBuilderUtils.CreateLayer(root, "Layer_03_KeyboardBridgesAndGardenPaths", 20);
            var landmarks = WorldBuilderUtils.CreateLayer(root, "Layer_04_PianoCastleAndCottages", 30);
            var flora = WorldBuilderUtils.CreateLayer(root, "Layer_05_ForegroundFlowersAndParticles", 40);

            foreach (var lm in VibexWorldCatalog.PianoKingdom.Landmarks)
            {
                string color = lm.Id == "pk_castle" ? VibexPalette.PlumPurpleHex :
                               lm.Id == "pk_waterfall" ? VibexPalette.BlueLagoonHex :
                               lm.Id == "pk_bridge" ? VibexPalette.DandelionHex :
                               VibexPalette.DustyRedHex;
                WorldBuilderUtils.CreateInteractiveLandmark(landmarks.transform, lm, color);
            }
        }
    }

    /// <summary>
    /// Map 2 — Empty Guitar Grove (Instructor: Vibe).
    /// Guitar-inspired trees, acoustic guitar landmarks, musical string bridges,
    /// fretboard pathways, enchanted woodland cottages, glowing mushrooms, distant stage.
    /// </summary>
    public static class GuitarGroveBuilder
    {
        public static void Assemble(Transform root)
        {
            WorldBuilderUtils.CreateLayer(root, "Layer_01_Background_EnchantedCanopy", 0);
            WorldBuilderUtils.CreateLayer(root, "Layer_02_ForestStreams", 10);
            WorldBuilderUtils.CreateLayer(root, "Layer_03_FretboardPathsAndStringBridges", 20);
            var landmarks = WorldBuilderUtils.CreateLayer(root, "Layer_04_AcousticLandmarksAndConcertStage", 30);
            WorldBuilderUtils.CreateLayer(root, "Layer_05_GlowingMushroomsAndFlowers", 40);

            foreach (var lm in VibexWorldCatalog.GuitarGrove.Landmarks)
            {
                string color = lm.Id == "gg_stage" ? VibexPalette.DustyRedHex :
                               lm.Id == "gg_acoustic" ? VibexPalette.DreamcicleHex :
                               lm.Id == "gg_bridge" ? VibexPalette.DandelionHex :
                               VibexPalette.SpringGreenHex;
                WorldBuilderUtils.CreateInteractiveLandmark(landmarks.transform, lm, color);
            }
        }
    }

    /// <summary>
    /// Map 3 — Empty Violin Valley (Instructor: Echo).
    /// Purple and colourful mountain scenery, violin architecture, bow bridges,
    /// musical staff pathways, reflective rivers, distant performance hall.
    /// </summary>
    public static class ViolinValleyBuilder
    {
        public static void Assemble(Transform root)
        {
            WorldBuilderUtils.CreateLayer(root, "Layer_01_Background_PlumPurplePeaks", 0);
            WorldBuilderUtils.CreateLayer(root, "Layer_02_ReflectiveLagoonRiver", 10);
            WorldBuilderUtils.CreateLayer(root, "Layer_03_StaffPathwaysAndBowBridges", 20);
            var landmarks = WorldBuilderUtils.CreateLayer(root, "Layer_04_PerformanceHallAndScrollSpire", 30);
            WorldBuilderUtils.CreateLayer(root, "Layer_05_FloatingSheetDecorationsAndFlora", 40);

            foreach (var lm in VibexWorldCatalog.ViolinValley.Landmarks)
            {
                string color = lm.Id == "vv_hall" ? VibexPalette.PlumPurpleHex :
                               lm.Id == "vv_bow_bridge" ? VibexPalette.DandelionHex :
                               lm.Id == "vv_spire" ? VibexPalette.DustyRedHex :
                               VibexPalette.BlueLagoonHex;
                WorldBuilderUtils.CreateInteractiveLandmark(landmarks.transform, lm, color);
            }
        }
    }

    /// <summary>
    /// Map 4 — Empty Bansuri Bay (Instructor: Echo).
    /// Bamboo forests, lotus ponds, flowing rivers, bansuri architecture,
    /// bamboo bridges, Indian garden pavilions, waterfalls.
    /// </summary>
    public static class BansuriBayBuilder
    {
        public static void Assemble(Transform root)
        {
            WorldBuilderUtils.CreateLayer(root, "Layer_01_Background_BambooForestAndHills", 0);
            WorldBuilderUtils.CreateLayer(root, "Layer_02_FlowingRiverAndLotusPonds", 10);
            WorldBuilderUtils.CreateLayer(root, "Layer_03_GardenWalkwaysAndBambooBridges", 20);
            var landmarks = WorldBuilderUtils.CreateLayer(root, "Layer_04_RiversidePavilionAndWaterfall", 30);
            WorldBuilderUtils.CreateLayer(root, "Layer_05_LotusBlossomsAndWindParticles", 40);

            foreach (var lm in VibexWorldCatalog.BansuriBay.Landmarks)
            {
                string color = lm.Id == "bb_pavilion" ? VibexPalette.DreamcicleHex :
                               lm.Id == "bb_waterfall" ? VibexPalette.BlueLagoonHex :
                               lm.Id == "bb_bridge" ? VibexPalette.SpringGreenHex :
                               VibexPalette.DustyRedHex;
                WorldBuilderUtils.CreateInteractiveLandmark(landmarks.transform, lm, color);
            }
        }
    }
}
#endif
