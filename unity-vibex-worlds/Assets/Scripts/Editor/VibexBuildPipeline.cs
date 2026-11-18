#if UNITY_EDITOR
using System.IO;
using UnityEditor;
using UnityEditor.Build.Reporting;
using UnityEngine;

namespace Vibex.Worlds.Editor
{
    public static class VibexBuildPipeline
    {
        private static readonly string[] Scenes = { "Assets/Scenes/VibexWorldHost.unity" };

        [MenuItem("VIBEX/Build WebGL Worlds to React App")]
        public static void BuildWebGL()
        {
            string outputDir = Path.GetFullPath(Path.Combine(Application.dataPath, "../../public/unity-worlds"));
            Directory.CreateDirectory(outputDir);

            PlayerSettings.WebGL.compressionFormat = WebGLCompressionFormat.Brotli;
            PlayerSettings.WebGL.decompressionFallback = true;

            var options = new BuildPlayerOptions
            {
                scenes = Scenes,
                locationPathName = outputDir,
                target = BuildTarget.WebGL,
                options = BuildOptions.None
            };

            BuildReport report = BuildPipeline.BuildPlayer(options);
            Debug.Log($"[VIBEX WebGL Build] Result: {report.summary.result} -> {outputDir}");
        }

        [MenuItem("VIBEX/Export Android Unity-as-a-Library")]
        public static void ExportAndroidLibrary()
        {
            string outputDir = Path.GetFullPath(Path.Combine(Application.dataPath, "../../android-unity-library"));
            Directory.CreateDirectory(outputDir);

            EditorUserBuildSettings.exportAsGoogleAndroidProject = true;

            var options = new BuildPlayerOptions
            {
                scenes = Scenes,
                locationPathName = outputDir,
                target = BuildTarget.Android,
                options = BuildOptions.None
            };

            BuildReport report = BuildPipeline.BuildPlayer(options);
            Debug.Log($"[VIBEX Android Export] Result: {report.summary.result} -> {outputDir}");
        }
    }
}
#endif
