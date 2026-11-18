using System;
using System.Collections.Generic;

namespace Vibex.Worlds.Core
{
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

        public static readonly IReadOnlyList<(string Name, string Hex)> OfficialSixColours =
            new List<(string, string)>
            {
                ("Dusty Red", DustyRedHex),
                ("Dreamcicle", DreamcicleHex),
                ("Dandelion", DandelionHex),
                ("Spring Green", SpringGreenHex),
                ("Blue Lagoon", BlueLagoonHex),
                ("Plum Purple", PlumPurpleHex),
            };

        public static (byte R, byte G, byte B) ParseRgb(string hex)
        {
            if (string.IsNullOrWhiteSpace(hex))
                throw new ArgumentException("Hex colour cannot be empty.", nameof(hex));

            string clean = hex.Trim().TrimStart('#');
            if (clean.Length != 6)
                throw new FormatException($"Expected 6-character hex colour, received '{hex}'.");

            byte r = Convert.ToByte(clean.Substring(0, 2), 16);
            byte g = Convert.ToByte(clean.Substring(2, 2), 16);
            byte b = Convert.ToByte(clean.Substring(4, 2), 16);
            return (r, g, b);
        }

#if UNITY_5_3_OR_NEWER
        public static UnityEngine.Color ToUnityColor(string hex, float alpha = 1f)
        {
            var (r, g, b) = ParseRgb(hex);
            return new UnityEngine.Color(r / 255f, g / 255f, b / 255f, alpha);
        }
#endif
    }
}
