using System;
using System.Collections.Generic;

namespace Vibex.Worlds.Core
{
    public struct RgbColor
    {
        public byte R;
        public byte G;
        public byte B;

        public RgbColor(byte r, byte g, byte b)
        {
            R = r;
            G = g;
            B = b;
        }
    }

    public sealed class PaletteSwatch
    {
        public string Name { get; private set; }
        public string Hex { get; private set; }

        public PaletteSwatch(string name, string hex)
        {
            Name = name;
            Hex = hex;
        }
    }

    /// <summary>
    /// Official VIBEX Six-Colour Brand Palette.
    /// Single unified colour identity shared across Piano Kingdom, Guitar Grove,
    /// Violin Valley, and Bansuri Bay.
    /// </summary>
    public static class VibexPalette
    {
        public const string DustyRedHex = "#F4607B";
        public const string DreamcicleHex = "#F99E85";
        public const string DandelionHex = "#F6D781";
        public const string SpringGreenHex = "#78C681";
        public const string BlueLagoonHex = "#5A9AD6";
        public const string PlumPurpleHex = "#594EAD";

        // Supporting neutrals for readability, shadows, highlights, and depth
        public const string WarmWhiteHex = "#FFFBF7";
        public const string SoftCloudHex = "#F6F4FC";
        public const string DeepTextHex = "#2D2654";

        public static readonly IReadOnlyList<PaletteSwatch> OfficialSixColours =
            new List<PaletteSwatch>
            {
                new PaletteSwatch("Dusty Red", DustyRedHex),
                new PaletteSwatch("Dreamcicle", DreamcicleHex),
                new PaletteSwatch("Dandelion", DandelionHex),
                new PaletteSwatch("Spring Green", SpringGreenHex),
                new PaletteSwatch("Blue Lagoon", BlueLagoonHex),
                new PaletteSwatch("Plum Purple", PlumPurpleHex),
            }.AsReadOnly();

        public static RgbColor ParseRgb(string hex)
        {
            if (string.IsNullOrWhiteSpace(hex))
                throw new ArgumentException("Hex colour cannot be empty.", "hex");

            string clean = hex.Trim().TrimStart('#');
            if (clean.Length != 6)
                throw new FormatException("Expected 6-character hex colour, received '" + hex + "'.");

            byte r = Convert.ToByte(clean.Substring(0, 2), 16);
            byte g = Convert.ToByte(clean.Substring(2, 2), 16);
            byte b = Convert.ToByte(clean.Substring(4, 2), 16);
            return new RgbColor(r, g, b);
        }

#if UNITY_5_3_OR_NEWER
        public static UnityEngine.Color ToUnityColor(string hex, float alpha = 1f)
        {
            RgbColor rgb = ParseRgb(hex);
            return new UnityEngine.Color(rgb.R / 255f, rgb.G / 255f, rgb.B / 255f, alpha);
        }
#endif
    }
}
