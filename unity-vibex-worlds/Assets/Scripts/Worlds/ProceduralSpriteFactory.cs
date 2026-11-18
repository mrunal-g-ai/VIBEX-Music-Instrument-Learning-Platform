#if UNITY_5_3_OR_NEWER
using UnityEngine;
using Vibex.Worlds.Core;

namespace Vibex.Worlds.Worlds
{
    /// <summary>
    /// Generates soft claymorphic 2D sprites (circles, rounded blocks, domes, petals)
    /// directly in memory so Unity 2.5D URP worlds render with zero missing textures.
    /// </summary>
    public static class ProceduralSpriteFactory
    {
        private static Sprite _circleSprite;
        private static Sprite _roundedRectSprite;
        private static Sprite _triangleSprite;

        public static Sprite GetCircleSprite()
        {
            if (_circleSprite != null) return _circleSprite;

            const int size = 128;
            var tex = new Texture2D(size, size, TextureFormat.RGBA32, false);
            tex.wrapMode = TextureWrapMode.Clamp;
            float center = (size - 1) * 0.5f;
            float radius = center - 2f;

            for (int y = 0; y < size; y++)
            {
                for (int x = 0; x < size; x++)
                {
                    float dx = x - center;
                    float dy = y - center;
                    float dist = Mathf.Sqrt(dx * dx + dy * dy);
                    if (dist <= radius)
                    {
                        float aa = Mathf.Clamp01((radius - dist) * 0.75f);
                        float highlight = Mathf.Clamp01(1f - Mathf.Sqrt((dx + radius * 0.25f) * (dx + radius * 0.25f) + (dy - radius * 0.28f) * (dy - radius * 0.28f)) / (radius * 1.4f));
                        float shade = 0.88f + highlight * 0.12f;
                        tex.SetPixel(x, y, new Color(shade, shade, shade, aa));
                    }
                    else
                    {
                        tex.SetPixel(x, y, Color.clear);
                    }
                }
            }
            tex.Apply();
            _circleSprite = Sprite.Create(tex, new Rect(0, 0, size, size), new Vector2(0.5f, 0.5f), 64f);
            return _circleSprite;
        }

        public static Sprite GetRoundedRectSprite()
        {
            if (_roundedRectSprite != null) return _roundedRectSprite;

            const int size = 128;
            const float corner = 24f;
            var tex = new Texture2D(size, size, TextureFormat.RGBA32, false);
            tex.wrapMode = TextureWrapMode.Clamp;

            for (int y = 0; y < size; y++)
            {
                for (int x = 0; x < size; x++)
                {
                    float dx = Mathf.Max(0f, Mathf.Abs(x - (size - 1) * 0.5f) - (size * 0.5f - corner));
                    float dy = Mathf.Max(0f, Mathf.Abs(y - (size - 1) * 0.5f) - (size * 0.5f - corner));
                    float dist = Mathf.Sqrt(dx * dx + dy * dy);
                    float alpha = dist <= corner ? Mathf.Clamp01((corner - dist) * 0.85f) : 0f;
                    float grad = 0.90f + ((float)y / size) * 0.10f;
                    tex.SetPixel(x, y, new Color(grad, grad, grad, alpha));
                }
            }
            tex.Apply();
            _roundedRectSprite = Sprite.Create(tex, new Rect(0, 0, size, size), new Vector2(0.5f, 0.5f), 64f);
            return _roundedRectSprite;
        }

        public static Sprite GetTriangleSprite()
        {
            if (_triangleSprite != null) return _triangleSprite;

            const int size = 128;
            var tex = new Texture2D(size, size, TextureFormat.RGBA32, false);
            tex.wrapMode = TextureWrapMode.Clamp;

            for (int y = 0; y < size; y++)
            {
                float normY = (float)y / (size - 1);
                float halfWidth = (1f - normY) * (size * 0.48f);
                float center = (size - 1) * 0.5f;
                for (int x = 0; x < size; x++)
                {
                    float dist = Mathf.Abs(x - center);
                    float alpha = dist <= halfWidth ? Mathf.Clamp01((halfWidth - dist) * 0.8f) : 0f;
                    tex.SetPixel(x, y, new Color(1f, 1f, 1f, alpha));
                }
            }
            tex.Apply();
            _triangleSprite = Sprite.Create(tex, new Rect(0, 0, size, size), new Vector2(0.5f, 0.5f), 64f);
            return _triangleSprite;
        }

        public static SpriteRenderer AddShape(
            Transform parent,
            string name,
            Sprite sprite,
            Vector3 localPos,
            Vector3 localScale,
            string colorHex,
            int sortingOrder,
            float alpha = 1f)
        {
            var go = new GameObject(name);
            go.transform.SetParent(parent, false);
            go.transform.localPosition = localPos;
            go.transform.localScale = localScale;

            var sr = go.AddComponent<SpriteRenderer>();
            sr.sprite = sprite;
            sr.color = VibexPalette.ToUnityColor(colorHex, alpha);
            sr.sortingOrder = sortingOrder;
            return sr;
        }

        public static LineRenderer AddCurvedRibbon(
            Transform parent,
            string name,
            Vector3[] points,
            float width,
            string colorHex,
            int sortingOrder)
        {
            var go = new GameObject(name);
            go.transform.SetParent(parent, false);
            var lr = go.AddComponent<LineRenderer>();
            lr.useWorldSpace = false;
            lr.positionCount = points.Length;
            lr.SetPositions(points);
            lr.startWidth = width;
            lr.endWidth = width;
            lr.numCapVertices = 8;
            lr.numCornerVertices = 8;
            lr.sortingOrder = sortingOrder;
            lr.material = new Material(Shader.Find("Sprites/Default"));
            Color c = VibexPalette.ToUnityColor(colorHex);
            lr.startColor = c;
            lr.endColor = c;
            return lr;
        }
    }
}
#endif
