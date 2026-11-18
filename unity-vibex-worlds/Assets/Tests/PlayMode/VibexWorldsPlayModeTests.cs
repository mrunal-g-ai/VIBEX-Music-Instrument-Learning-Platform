#if UNITY_5_3_OR_NEWER
using System.Collections;
using NUnit.Framework;
using UnityEngine;
using UnityEngine.TestTools;
using Vibex.Worlds.Core;
using Vibex.Worlds.Interaction;

namespace Vibex.Worlds.Tests.PlayMode
{
    public class VibexWorldsPlayModeTests
    {
        [UnityTest]
        public IEnumerator SingleWorldManager_LoadsOnlyActiveInstrumentAndUnloadsPrevious()
        {
            var host = new GameObject("TestHost");
            var root = new GameObject("WorldRoot");
            root.transform.SetParent(host.transform);

            var manager = host.AddComponent<VibexWorldManager>();
            manager.SetWorldRootForTesting(root.transform);

            manager.LoadWorldByInstrument("keyboard");
            yield return new WaitForSeconds(0.1f);
            Assert.AreEqual("piano_kingdom", manager.CurrentWorld.WorldId);
            Assert.AreEqual(1, root.transform.childCount);

            manager.LoadWorldByInstrument("guitar");
            yield return new WaitForSeconds(0.1f);
            Assert.AreEqual("guitar_grove", manager.CurrentWorld.WorldId);
            Assert.AreEqual(1, root.transform.childCount);

            manager.LoadWorldByInstrument("violin");
            yield return new WaitForSeconds(0.1f);
            Assert.AreEqual("violin_valley", manager.CurrentWorld.WorldId);
            Assert.AreEqual(1, root.transform.childCount);

            manager.LoadWorldByInstrument("bansuri");
            yield return new WaitForSeconds(0.1f);
            Assert.AreEqual("bansuri_bay", manager.CurrentWorld.WorldId);
            Assert.AreEqual(1, root.transform.childCount);

            Object.Destroy(host);
        }

        [UnityTest]
        public IEnumerator AllFourWorlds_ContainDecorativeLandmarksAndZeroLessonNodes()
        {
            var host = new GameObject("EmptyWorldAuditHost");
            var root = new GameObject("WorldRoot");
            root.transform.SetParent(host.transform);
            var manager = host.AddComponent<VibexWorldManager>();
            manager.SetWorldRootForTesting(root.transform);

            string[] keys = { "keyboard", "guitar", "violin", "bansuri" };
            foreach (string key in keys)
            {
                manager.LoadWorldByInstrument(key);
                yield return new WaitForSeconds(0.1f);

                Assert.IsFalse(manager.CurrentWorld.ContainsLessons);
                Assert.AreEqual(0, manager.CurrentWorld.LessonNodeCount);

                var landmarks = root.GetComponentsInChildren<InteractiveLandmark>(true);
                Assert.GreaterOrEqual(landmarks.Length, 4, "Each empty world must include >= 4 decorative landmarks");

                // Trigger decorative reaction without errors or lesson modals
                landmarks[0].TriggerDecorativeReaction();
            }

            Object.Destroy(host);
        }
    }
}
#endif
