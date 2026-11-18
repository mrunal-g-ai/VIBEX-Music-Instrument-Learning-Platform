#if UNITY_5_3_OR_NEWER
using System.Collections;
using UnityEngine;
using UnityEngine.AddressableAssets;
using UnityEngine.ResourceManagement.AsyncOperations;
using Vibex.Worlds.Bridge;
using Vibex.Worlds.Worlds;

namespace Vibex.Worlds.Core
{
    /// <summary>
    /// Loads ONLY the active instrument's empty musical world (2.5D URP)
    /// and explicitly unloads previous world assets to keep mobile memory low.
    /// </summary>
    public sealed class VibexWorldManager : MonoBehaviour
    {
        [Header("World Root Container")]
        [SerializeField] private Transform worldRoot;

        [Header("Bridge")]
        [SerializeField] private VibexWebGLBridge webGlBridge;
        [SerializeField] private VibexAndroidBridge androidBridge;

        [Header("Startup")]
        [SerializeField] private string initialInstrumentKey = "keyboard";
        [SerializeField] private bool loadInitialWorldOnStart = true;

        private readonly SingleWorldLifecycleTracker _lifecycle = new SingleWorldLifecycleTracker();
        private GameObject _activeWorldInstance;
        private AsyncOperationHandle<GameObject>? _activeHandle;

        public MusicalWorldSpec CurrentWorld { get { return _lifecycle.ActiveWorld; } }

        public void SetWorldRootForTesting(Transform root)
        {
            worldRoot = root;
            loadInitialWorldOnStart = false;
        }

        private void Start()
        {
            if (worldRoot == null)
            {
                var rootGo = new GameObject("WorldRoot");
                rootGo.transform.SetParent(transform, false);
                worldRoot = rootGo.transform;
            }

            if (loadInitialWorldOnStart)
            {
                LoadWorldByInstrument(initialInstrumentKey);
            }
        }

        public void LoadWorldByInstrument(string instrumentKey)
        {
            StartCoroutine(SwitchWorldRoutine(instrumentKey));
        }

        private IEnumerator SwitchWorldRoutine(string instrumentKey)
        {
            MusicalWorldSpec targetSpec = VibexWorldCatalog.GetByInstrumentKey(instrumentKey);
            if (_lifecycle.ActiveWorld != null && _lifecycle.ActiveWorld.WorldId == targetSpec.WorldId)
            {
                yield break;
            }

            // 1. Unload previous world & release Addressables handle
            UnloadCurrentWorld();

            // 2. Track lifecycle transition
            _lifecycle.SwitchTo(instrumentKey);

            // 3. Attempt Addressables prefab load; gracefully fall back to procedural 2.5D URP renderer
            bool loadedFromAddressables = false;
            AsyncOperationHandle<System.Collections.Generic.IList<UnityEngine.ResourceManagement.ResourceLocations.IResourceLocation>> locHandle = default;
            bool locStarted = false;

            try
            {
                locHandle = Addressables.LoadResourceLocationsAsync(targetSpec.AddressablePrefabKey);
                locStarted = true;
            }
            catch
            {
                locStarted = false;
            }

            if (locStarted)
            {
                yield return locHandle;
                if (locHandle.Status == AsyncOperationStatus.Succeeded && locHandle.Result != null && locHandle.Result.Count > 0)
                {
                    var instantiateHandle = Addressables.InstantiateAsync(targetSpec.AddressablePrefabKey, worldRoot);
                    _activeHandle = instantiateHandle;
                    yield return instantiateHandle;

                    if (instantiateHandle.Status == AsyncOperationStatus.Succeeded)
                    {
                        _activeWorldInstance = instantiateHandle.Result;
                        loadedFromAddressables = true;
                    }
                }
                Addressables.Release(locHandle);
            }

            if (!loadedFromAddressables)
            {
                _activeWorldInstance = BuildProceduralWorld(targetSpec);
            }

            // 4. Release unused textures & audio from previous world
            yield return Resources.UnloadUnusedAssets();

            // 5. Notify React WebGL / Android host
            if (webGlBridge != null)
            {
                webGlBridge.NotifyWorldLoaded(targetSpec.WorldId, instrumentKey);
            }
            if (androidBridge != null)
            {
                androidBridge.NotifyAndroidWorldLoaded(targetSpec.WorldId, instrumentKey);
            }
        }

        private GameObject BuildProceduralWorld(MusicalWorldSpec spec)
        {
            var container = new GameObject("World_" + spec.WorldId);
            if (worldRoot != null)
            {
                container.transform.SetParent(worldRoot, false);
            }

            switch (spec.Instrument)
            {
                case VibexInstrument.Guitar:
                    GuitarGroveBuilder.Assemble(container.transform);
                    break;
                case VibexInstrument.Violin:
                    ViolinValleyBuilder.Assemble(container.transform);
                    break;
                case VibexInstrument.Bansuri:
                    BansuriBayBuilder.Assemble(container.transform);
                    break;
                default:
                    PianoKingdomBuilder.Assemble(container.transform);
                    break;
            }

            return container;
        }

        public void UnloadCurrentWorld()
        {
            if (_activeHandle.HasValue)
            {
                Addressables.ReleaseInstance(_activeHandle.Value);
                _activeHandle = null;
            }
            else if (_activeWorldInstance != null)
            {
                Destroy(_activeWorldInstance);
            }

            _activeWorldInstance = null;
            _lifecycle.UnloadActiveWorld();
        }

        private void OnDestroy()
        {
            UnloadCurrentWorld();
        }
    }
}
#endif
