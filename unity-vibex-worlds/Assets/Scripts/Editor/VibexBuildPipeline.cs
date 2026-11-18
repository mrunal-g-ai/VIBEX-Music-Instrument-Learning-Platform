#if UNITY_EDITOR
using System;
using System.IO;
using UnityEditor;
using UnityEditor.Build.Reporting;
using UnityEngine;

namespace Vibex.Worlds.Editor
{
    public static class VibexBuildPipeline
    {
        private static readonly string[] Scenes = { VibexSceneSetup.HostScenePath };

        [MenuItem("VIBEX/Build WebGL Worlds to React App")]
        public static void BuildWebGL()
        {
            VibexSceneSetup.EnsureHostSceneExists();

            string outputDir = Path.GetFullPath(Path.Combine(Application.dataPath, "../../public/unity-worlds"));
            Directory.CreateDirectory(outputDir);

            PlayerSettings.productName = "vibex-worlds";
            PlayerSettings.companyName = "VIBEX";
            PlayerSettings.WebGL.compressionFormat = WebGLCompressionFormat.Disabled;
            PlayerSettings.WebGL.decompressionFallback = true;

            var options = new BuildPlayerOptions
            {
                scenes = Scenes,
                locationPathName = outputDir,
                target = BuildTarget.WebGL,
                options = BuildOptions.None
            };

            BuildReport report = BuildPipeline.BuildPlayer(options);
            Debug.Log("[VIBEX WebGL Build] Result: " + report.summary.result + " -> " + outputDir);

            if (report.summary.result != BuildResult.Succeeded)
            {
                throw new Exception("VIBEX Unity WebGL build failed: " + report.summary.result);
            }
        }

        [MenuItem("VIBEX/Export Android Unity-as-a-Library")]
        public static void ExportAndroidLibrary()
        {
            VibexSceneSetup.EnsureHostSceneExists();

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
            Debug.Log("[VIBEX Android Export] Result: " + report.summary.result + " -> " + outputDir);

            if (report.summary.result != BuildResult.Succeeded)
            {
                throw new Exception("VIBEX Unity Android Library export failed: " + report.summary.result);
            }
        }
    }
}
#endif
