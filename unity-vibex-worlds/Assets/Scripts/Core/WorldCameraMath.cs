using System;

namespace Vibex.Worlds.Core
{
    public struct CameraState
    {
        public float X;
        public float Y;
        public float Zoom;

        public CameraState(float x, float y, float zoom)
        {
            X = x;
            Y = y;
            Zoom = zoom;
        }
    }

    /// <summary>
    /// Pure C# mathematical engine for smooth 2.5D adventure camera panning,
    /// zooming, portrait/desktop bounds clamping, and inertia damping.
    /// </summary>
    public static class WorldCameraMath
    {
        public const float MinZoom = 0.85f;
        public const float MaxZoom = 2.4f;
        public const float DefaultZoom = 1.0f;

        public static float Clamp(float value, float min, float max)
        {
            if (value < min) return min;
            if (value > max) return max;
            return value;
        }

        public static CameraState ClampToWorldBounds(
            CameraState state,
            float worldWidth,
            float worldHeight,
            float viewportWidth,
            float viewportHeight)
        {
            float zoom = Clamp(state.Zoom, MinZoom, MaxZoom);
            float scaledWidth = worldWidth * zoom;
            float scaledHeight = worldHeight * zoom;

            float maxOffsetX = Math.Max(0f, (scaledWidth - viewportWidth) * 0.5f);
            float maxOffsetY = Math.Max(0f, (scaledHeight - viewportHeight) * 0.5f);

            return new CameraState(
                x: Clamp(state.X, -maxOffsetX, maxOffsetX),
                y: Clamp(state.Y, -maxOffsetY, maxOffsetY),
                zoom: zoom
            );
        }

        public static CameraState ApplyPanDelta(
            CameraState current,
            float deltaX,
            float deltaY,
            float worldWidth,
            float worldHeight,
            float viewportWidth,
            float viewportHeight)
        {
            CameraState next = new CameraState(current.X + deltaX, current.Y + deltaY, current.Zoom);
            return ClampToWorldBounds(next, worldWidth, worldHeight, viewportWidth, viewportHeight);
        }

        public static CameraState ApplyZoomDelta(
            CameraState current,
            float zoomDelta,
            float worldWidth,
            float worldHeight,
            float viewportWidth,
            float viewportHeight)
        {
            CameraState next = new CameraState(current.X, current.Y, current.Zoom + zoomDelta);
            return ClampToWorldBounds(next, worldWidth, worldHeight, viewportWidth, viewportHeight);
        }

        public static CameraState DampTowards(CameraState current, CameraState target, float smoothingFactor)
        {
            float t = Clamp(smoothingFactor, 0f, 1f);
            return new CameraState(
                x: current.X + (target.X - current.X) * t,
                y: current.Y + (target.Y - current.Y) * t,
                zoom: current.Zoom + (target.Zoom - current.Zoom) * t
            );
        }
    }

    /// <summary>
    /// Tracks active single-world mounting and enforces unloading previous worlds
    /// before mounting a newly selected instrument world.
    /// </summary>
    public sealed class SingleWorldLifecycleTracker
    {
        public MusicalWorldSpec ActiveWorld { get; private set; }
        public int UnloadCount { get; private set; }
        public int LoadCount { get; private set; }

        public MusicalWorldSpec SwitchTo(string instrumentKey)
        {
            MusicalWorldSpec next = VibexWorldCatalog.GetByInstrumentKey(instrumentKey);
            if (ActiveWorld != null && ActiveWorld.WorldId == next.WorldId)
            {
                return ActiveWorld;
            }

            if (ActiveWorld != null)
            {
                UnloadCount++;
                ActiveWorld = null;
            }

            ActiveWorld = next;
            LoadCount++;
            return ActiveWorld;
        }

        public void UnloadActiveWorld()
        {
            if (ActiveWorld != null)
            {
                UnloadCount++;
                ActiveWorld = null;
            }
        }
    }
}
