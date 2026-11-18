#if UNITY_EDITOR
using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using Cinemachine;
using Vibex.Worlds.Core;
using Vibex.Worlds.Camera;
using Vibex.Worlds.Environment;
using Vibex.Worlds.Interaction;
using Vibex.Worlds.Bridge;

namespace Vibex.Worlds.Editor
{
    /// <summary>
    /// Creates and wires Assets/Scenes/VibexWorldHost.unity automatically
    /// with Main Camera, Cinemachine Virtual Camera, VibexBridge, and WorldRoot.
    /// </summary>
    public static class VibexSceneSetup
    {
        public const string HostScenePath = "Assets/Scenes/VibexWorldHost.unity";

        [MenuItem("VIBEX/Create or Refresh Host Scene")]
        public static void EnsureHostSceneExists()
        {
            string fullDir = Path.GetFullPath(Path.Combine(Application.dataPath, "Scenes"));
            Directory.CreateDirectory(fullDir);

            var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);

            // 1. Main Camera with CinemachineBrain
            var camGo = new GameObject("Main Camera");
            camGo.tag = "MainCamera";
            camGo.transform.position = new Vector3(0f, 0f, -10f);
            var cam = camGo.AddComponent<UnityEngine.Camera>();
            cam.orthographic = true;
            cam.orthographicSize = 6.5f;
            cam.backgroundColor = VibexPalette.ToUnityColor(VibexPalette.WarmWhiteHex);
            camGo.AddComponent<AudioListener>();
            camGo.AddComponent<CinemachineBrain>();

            // 2. Camera Follow Target + Cinemachine Virtual Camera
            var targetGo = new GameObject("CameraFollowTarget");
            targetGo.transform.position = new Vector3(0f, 0f, -10f);

            var vcamGo = new GameObject("CM_WorldVirtualCamera");
            var vcam = vcamGo.AddComponent<CinemachineVirtualCamera>();
            vcam.m_Lens.Orthographic = true;
            vcam.m_Lens.OrthographicSize = 6.5f;
            vcam.Follow = targetGo.transform;

            // 3. WorldRoot container
            var worldRootGo = new GameObject("WorldRoot");

            // 4. VibexBridge GameObject (target of JS SendMessage("VibexBridge", ...))
            var bridgeGo = new GameObject("VibexBridge");
            var worldManager = bridgeGo.AddComponent<VibexWorldManager>();
            var cameraController = bridgeGo.AddComponent<AdventureCameraController>();
            var envAnimator = bridgeGo.AddComponent<AmbientEnvironmentAnimator>();
            var landmarkController = bridgeGo.AddComponent<LandmarkInteractionController>();
            var webGlBridge = bridgeGo.AddComponent<VibexWebGLBridge>();
            var androidBridge = bridgeGo.AddComponent<VibexAndroidBridge>();

            // Wire serialized fields via SerializedObject
            var wmSo = new SerializedObject(worldManager);
            wmSo.FindProperty("worldRoot").objectReferenceValue = worldRootGo.transform;
            wmSo.FindProperty("webGlBridge").objectReferenceValue = webGlBridge;
            wmSo.FindProperty("androidBridge").objectReferenceValue = androidBridge;
            wmSo.ApplyModifiedPropertiesWithoutUndo();

            var ccSo = new SerializedObject(cameraController);
            ccSo.FindProperty("virtualCamera").objectReferenceValue = vcam;
            ccSo.FindProperty("cameraFollowTarget").objectReferenceValue = targetGo.transform;
            ccSo.FindProperty("bridge").objectReferenceValue = webGlBridge;
            ccSo.ApplyModifiedPropertiesWithoutUndo();

            var lcSo = new SerializedObject(landmarkController);
            lcSo.FindProperty("mainCamera").objectReferenceValue = cam;
            lcSo.FindProperty("bridge").objectReferenceValue = webGlBridge;
            lcSo.ApplyModifiedPropertiesWithoutUndo();

            var wbSo = new SerializedObject(webGlBridge);
            wbSo.FindProperty("worldManager").objectReferenceValue = worldManager;
            wbSo.FindProperty("cameraController").objectReferenceValue = cameraController;
            wbSo.FindProperty("environmentAnimator").objectReferenceValue = envAnimator;
            wbSo.ApplyModifiedPropertiesWithoutUndo();

            EditorSceneManager.SaveScene(scene, HostScenePath);
            AssetDatabase.Refresh();
            Debug.Log("[VIBEX Scene Setup] Saved host scene to " + HostScenePath);
        }
    }
}
#endif
