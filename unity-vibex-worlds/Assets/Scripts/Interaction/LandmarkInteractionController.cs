#if UNITY_5_3_OR_NEWER
using UnityEngine;
using Vibex.Worlds.Core;
using Vibex.Worlds.Bridge;

namespace Vibex.Worlds.Interaction
{
    /// <summary>
    /// Attached to interactive environmental landmarks (Piano Castle, Guitar Landmark,
    /// Violin Bow Bridge, Bansuri Pavilion, etc.).
    /// Purely decorative: plays musical animation + particle burst, never opens lessons.
    /// </summary>
    [RequireComponent(typeof(Collider2D))]
    public sealed class InteractiveLandmark : MonoBehaviour
    {
        public string landmarkId;
        public LandmarkEffectType effectType;
        public Animator landmarkAnimator;
        public ParticleSystem reactionParticles;
        public AudioSource decorativeChimeAudio;

        private static readonly int TriggerHash = Animator.StringToHash("PlayDecorative");

        public void TriggerDecorativeReaction()
        {
            if (landmarkAnimator != null)
            {
                landmarkAnimator.SetTrigger(TriggerHash);
            }

            if (reactionParticles != null)
            {
                reactionParticles.Play();
            }

            if (decorativeChimeAudio != null)
            {
                decorativeChimeAudio.Play();
            }
        }
    }

    public sealed class LandmarkInteractionController : MonoBehaviour
    {
        [SerializeField] private UnityEngine.Camera mainCamera;
        [SerializeField] private VibexWebGLBridge bridge;

        private Vector3 _pointerDownPos;
        private const float MaxTapMovementPixels = 16f;

        private void Update()
        {
            if (Input.GetMouseButtonDown(0))
            {
                _pointerDownPos = Input.mousePosition;
            }
            else if (Input.GetMouseButtonUp(0))
            {
                if (Vector3.Distance(_pointerDownPos, Input.mousePosition) <= MaxTapMovementPixels)
                {
                    TryTapLandmark(Input.mousePosition);
                }
            }
        }

        private void TryTapLandmark(Vector3 screenPos)
        {
            var cam = mainCamera != null ? mainCamera : UnityEngine.Camera.main;
            if (cam == null) return;

            Vector2 worldPoint = cam.ScreenToWorldPoint(screenPos);
            Collider2D hit = Physics2D.OverlapPoint(worldPoint);
            if (hit == null) return;

            var landmark = hit.GetComponent<InteractiveLandmark>();
            if (landmark == null) return;

            landmark.TriggerDecorativeReaction();

            if (bridge != null)
            {
                bridge.NotifyLandmarkInteracted(landmark.landmarkId, landmark.effectType.ToString());
            }
        }
    }
}
#endif
