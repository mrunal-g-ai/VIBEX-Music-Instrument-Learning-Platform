#if UNITY_5_3_OR_NEWER
using UnityEngine;

namespace Vibex.Worlds.Bridge
{
    /// <summary>
    /// Native Android Unity-as-a-Library (UAAL) communication bridge.
    /// Avoids unstable WebGL-inside-Android-WebView by integrating Unity directly
    /// into Android Activity/Fragment via UnityPlayer.UnitySendMessage and AndroidJavaClass.
    /// </summary>
    public sealed class VibexAndroidBridge : MonoBehaviour
    {
        private const string AndroidBridgeClassName = "com.vibex.music.unity.VibexUnityHostBridge";

        public void NotifyAndroidWorldLoaded(string worldId, string instrumentKey)
        {
#if UNITY_ANDROID && !UNITY_EDITOR
            try
            {
                using (var bridgeClass = new AndroidJavaClass(AndroidBridgeClassName))
                {
                    bridgeClass.CallStatic("onUnityWorldLoaded", worldId, instrumentKey);
                }
            }
            catch (System.Exception ex)
            {
                Debug.LogWarning($"[VIBEX Android Bridge] Host callback skipped: {ex.Message}");
            }
#endif
        }

        public void NotifyAndroidLandmarkTapped(string landmarkId, string effectType)
        {
#if UNITY_ANDROID && !UNITY_EDITOR
            try
            {
                using (var bridgeClass = new AndroidJavaClass(AndroidBridgeClassName))
                {
                    bridgeClass.CallStatic("onUnityLandmarkInteracted", landmarkId, effectType);
                }
            }
            catch (System.Exception ex)
            {
                Debug.LogWarning($"[VIBEX Android Bridge] Landmark callback skipped: {ex.Message}");
            }
#endif
        }
    }
}
#endif
