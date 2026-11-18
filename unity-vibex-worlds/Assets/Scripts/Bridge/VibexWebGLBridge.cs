#if UNITY_5_3_OR_NEWER
using System.Runtime.InteropServices;
using UnityEngine;
using Vibex.Worlds.Core;
using Vibex.Worlds.Camera;
using Vibex.Worlds.Environment;

namespace Vibex.Worlds.Bridge
{
    /// <summary>
    /// Bidirectional React <-> Unity WebGL communication bridge.
    /// React calls SendMessage("VibexBridge", "LoadWorld", "keyboard" | "guitar" | "violin" | "bansuri").
    /// Unity invokes VibexBridge.jslib callbacks back to React.
    /// </summary>
    public sealed class VibexWebGLBridge : MonoBehaviour
    {
        [SerializeField] private VibexWorldManager worldManager;
        [SerializeField] private AdventureCameraController cameraController;
        [SerializeField] private AmbientEnvironmentAnimator environmentAnimator;

#if UNITY_WEBGL && !UNITY_EDITOR
        [DllImport("__Internal")]
        private static extern void Vibex_NotifyWorldLoaded(string worldId, string instrument);

        [DllImport("__Internal")]
        private static extern void Vibex_NotifyLandmarkInteracted(string landmarkId, string effectType);

        [DllImport("__Internal")]
        private static extern void Vibex_NotifyCameraChanged(float x, float y, float zoom);

        [DllImport("__Internal")]
        private static extern void Vibex_NotifyLessonNodeSelected(string lessonId);
#endif

        // === Methods called from React via unityInstance.SendMessage("VibexBridge", ...) ===

        public void LoadWorld(string instrumentKey)
        {
            if (worldManager != null)
            {
                worldManager.LoadWorldByInstrument(instrumentKey);
            }
        }

        /// <summary>
        /// Receives authoritative curriculum node metadata JSON from React/Backend.
        /// Unity renders the nodes without duplicating lesson content.
        /// </summary>
        public void LoadLessonNodes(string nodesJson)
        {
            Debug.Log("[VIBEX Unity Bridge] Received authoritative lesson nodes payload (" +
                (nodesJson != null ? nodesJson.Length : 0) + " bytes)");
        }

        public void UpdateNodeProgress(string progressJson)
        {
            Debug.Log("[VIBEX Unity Bridge] Updated lesson node progress: " + progressJson);
        }

        public void ZoomIn()
        {
            if (cameraController != null) cameraController.ZoomIn();
        }

        public void ZoomOut()
        {
            if (cameraController != null) cameraController.ZoomOut();
        }

        public void ResetCamera()
        {
            if (cameraController != null) cameraController.ResetCamera();
        }

        public void SetReducedMotion(string enabledFlag)
        {
            bool enabled = enabledFlag == "1" || enabledFlag?.ToLowerInvariant() == "true";
            if (cameraController != null) cameraController.SetReducedMotion(enabled);
            if (environmentAnimator != null) environmentAnimator.SetReducedMotion(enabled);
        }

        // === Callbacks sent from Unity -> React ===

        public void NotifyWorldLoaded(string worldId, string instrument)
        {
#if UNITY_WEBGL && !UNITY_EDITOR
            Vibex_NotifyWorldLoaded(worldId, instrument);
#endif
        }

        public void NotifyLandmarkInteracted(string landmarkId, string effectType)
        {
#if UNITY_WEBGL && !UNITY_EDITOR
            Vibex_NotifyLandmarkInteracted(landmarkId, effectType);
#endif
        }

        public void NotifyCameraChanged(float x, float y, float zoom)
        {
#if UNITY_WEBGL && !UNITY_EDITOR
            Vibex_NotifyCameraChanged(x, y, zoom);
#endif
        }

        public void NotifyLessonNodeSelected(string lessonId)
        {
#if UNITY_WEBGL && !UNITY_EDITOR
            Vibex_NotifyLessonNodeSelected(lessonId);
#endif
        }
    }
}
#endif
