using System;
using System.Collections.Generic;
using System.Linq;

namespace Vibex.Worlds.Core
{
    public enum VibexInstrument
    {
        Keyboard,
        Guitar,
        Violin,
        Bansuri
    }

    public enum LandmarkEffectType
    {
        PianoKeysCascade,
        WaterfallChime,
        KeyboardBridgeGlow,
        GuitarStringStrum,
        ConcertStagePulse,
        MushroomGlowChord,
        ViolinBowGlide,
        StaffRiverShimmer,
        OrchestralHallResonance,
        BansuriWindSwirl,
        LotusPondRipple,
        PavilionBellHarmonic
    }

    public sealed class DecorativeLandmark
    {
        public string Id { get; private set; }
        public string Name { get; private set; }
        public float WorldX { get; private set; }
        public float WorldY { get; private set; }
        public float InteractionRadius { get; private set; }
        public LandmarkEffectType EffectType { get; private set; }
        public bool OpensLessonPage { get { return false; } }

        public DecorativeLandmark(
            string id,
            string name,
            float worldX,
            float worldY,
            float interactionRadius,
            LandmarkEffectType effectType)
        {
            Id = id;
            Name = name;
            WorldX = worldX;
            WorldY = worldY;
            InteractionRadius = interactionRadius;
            EffectType = effectType;
        }
    }

    public sealed class MusicalWorldSpec
    {
        public string WorldId { get; private set; }
        public string DisplayName { get; private set; }
        public VibexInstrument Instrument { get; private set; }
        public string MentorName { get; private set; }
        public string AddressablePrefabKey { get; private set; }
        public float WorldWidth { get; private set; }
        public float WorldHeight { get; private set; }
        public bool ContainsLessons { get { return false; } }
        public int LessonNodeCount { get { return 0; } }
        public IReadOnlyList<DecorativeLandmark> Landmarks { get; private set; }

        public MusicalWorldSpec(
            string worldId,
            string displayName,
            VibexInstrument instrument,
            string mentorName,
            string addressablePrefabKey,
            float worldWidth,
            float worldHeight,
            IReadOnlyList<DecorativeLandmark> landmarks)
        {
            WorldId = worldId;
            DisplayName = displayName;
            Instrument = instrument;
            MentorName = mentorName;
            AddressablePrefabKey = addressablePrefabKey;
            WorldWidth = worldWidth;
            WorldHeight = worldHeight;
            Landmarks = landmarks;
        }
    }

    /// <summary>
    /// Registry of all four empty interactive VIBEX musical worlds.
    /// Strictly contains scenery, architecture, pathways, and decorative landmarks only.
    /// </summary>
    public static class VibexWorldCatalog
    {
        public static readonly MusicalWorldSpec PianoKingdom = new MusicalWorldSpec(
            worldId: "piano_kingdom",
            displayName: "Piano Kingdom",
            instrument: VibexInstrument.Keyboard,
            mentorName: "Vibe",
            addressablePrefabKey: "Worlds/PianoKingdom_Empty25D",
            worldWidth: 900f,
            worldHeight: 1600f,
            landmarks: new List<DecorativeLandmark>
            {
                new DecorativeLandmark("pk_castle", "Grand Piano Castle", 450f, 240f, 120f, LandmarkEffectType.PianoKeysCascade),
                new DecorativeLandmark("pk_waterfall", "Harmony Waterfall", 170f, 520f, 95f, LandmarkEffectType.WaterfallChime),
                new DecorativeLandmark("pk_bridge", "Keyboard Arch Bridge", 450f, 880f, 105f, LandmarkEffectType.KeyboardBridgeGlow),
                new DecorativeLandmark("pk_cottage", "Melody Garden Cottage", 710f, 1180f, 90f, LandmarkEffectType.PianoKeysCascade),
            }.AsReadOnly());

        public static readonly MusicalWorldSpec GuitarGrove = new MusicalWorldSpec(
            worldId: "guitar_grove",
            displayName: "Guitar Grove",
            instrument: VibexInstrument.Guitar,
            mentorName: "Vibe",
            addressablePrefabKey: "Worlds/GuitarGrove_Empty25D",
            worldWidth: 900f,
            worldHeight: 1600f,
            landmarks: new List<DecorativeLandmark>
            {
                new DecorativeLandmark("gg_stage", "Woodland Concert Stage", 450f, 250f, 120f, LandmarkEffectType.ConcertStagePulse),
                new DecorativeLandmark("gg_acoustic", "Giant Acoustic Landmark", 220f, 640f, 105f, LandmarkEffectType.GuitarStringStrum),
                new DecorativeLandmark("gg_bridge", "Six-String Suspension Bridge", 460f, 960f, 105f, LandmarkEffectType.GuitarStringStrum),
                new DecorativeLandmark("gg_mushrooms", "Glowing Mushroom Glade", 690f, 1240f, 90f, LandmarkEffectType.MushroomGlowChord),
            }.AsReadOnly());

        public static readonly MusicalWorldSpec ViolinValley = new MusicalWorldSpec(
            worldId: "violin_valley",
            displayName: "Violin Valley",
            instrument: VibexInstrument.Violin,
            mentorName: "Echo",
            addressablePrefabKey: "Worlds/ViolinValley_Empty25D",
            worldWidth: 900f,
            worldHeight: 1600f,
            landmarks: new List<DecorativeLandmark>
            {
                new DecorativeLandmark("vv_hall", "Valley Performance Hall", 450f, 240f, 120f, LandmarkEffectType.OrchestralHallResonance),
                new DecorativeLandmark("vv_bow_bridge", "Arched Bow Bridge", 440f, 760f, 110f, LandmarkEffectType.ViolinBowGlide),
                new DecorativeLandmark("vv_spire", "Violin Scroll Pavilion", 210f, 1040f, 95f, LandmarkEffectType.ViolinBowGlide),
                new DecorativeLandmark("vv_river", "Reflective Staff River", 660f, 1290f, 95f, LandmarkEffectType.StaffRiverShimmer),
            }.AsReadOnly());

        public static readonly MusicalWorldSpec BansuriBay = new MusicalWorldSpec(
            worldId: "bansuri_bay",
            displayName: "Bansuri Bay",
            instrument: VibexInstrument.Bansuri,
            mentorName: "Echo",
            addressablePrefabKey: "Worlds/BansuriBay_Empty25D",
            worldWidth: 900f,
            worldHeight: 1600f,
            landmarks: new List<DecorativeLandmark>
            {
                new DecorativeLandmark("bb_pavilion", "Riverside Sangeet Pavilion", 450f, 250f, 120f, LandmarkEffectType.BansuriWindSwirl),
                new DecorativeLandmark("bb_waterfall", "Bamboo Cascade Falls", 180f, 560f, 95f, LandmarkEffectType.WaterfallChime),
                new DecorativeLandmark("bb_bridge", "Woven Bamboo Bridge", 460f, 890f, 105f, LandmarkEffectType.PavilionBellHarmonic),
                new DecorativeLandmark("bb_lotus", "Sacred Lotus Pond", 670f, 1220f, 100f, LandmarkEffectType.LotusPondRipple),
            }.AsReadOnly());

        public static readonly IReadOnlyList<MusicalWorldSpec> AllWorlds = new List<MusicalWorldSpec>
        {
            PianoKingdom,
            GuitarGrove,
            ViolinValley,
            BansuriBay
        }.AsReadOnly();

        public static MusicalWorldSpec GetByInstrument(VibexInstrument instrument)
        {
            MusicalWorldSpec match = AllWorlds.FirstOrDefault(w => w.Instrument == instrument);
            return match != null ? match : PianoKingdom;
        }

        public static MusicalWorldSpec GetByInstrumentKey(string instrumentKey)
        {
            string normalized = (instrumentKey ?? string.Empty).Trim().ToLowerInvariant();
            switch (normalized)
            {
                case "guitar":
                    return GuitarGrove;
                case "violin":
                    return ViolinValley;
                case "bansuri":
                    return BansuriBay;
                default:
                    return PianoKingdom;
            }
        }
    }
}
