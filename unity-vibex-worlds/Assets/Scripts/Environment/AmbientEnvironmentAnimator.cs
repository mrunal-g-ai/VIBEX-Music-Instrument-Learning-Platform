#if UNITY_5_3_OR_NEWER
using UnityEngine;

namespace Vibex.Worlds.Environment
{
    /// <summary>
    /// Animates flowing rivers, waterfalls, swaying trees/flowers, floating musical notes,
    /// and ambient magical lighting particles across all four VIBEX worlds.
    /// Respects reduced-motion accessibility preferences.
    /// </summary>
    public sealed class AmbientEnvironmentAnimator : MonoBehaviour
    {
        [Header("Water & Waterfalls")]
        [SerializeField] private Renderer[] waterRenderers;
        [SerializeField] private Vector2 riverFlowSpeed = new Vector2(0f, -0.22f);

        [Header("Swaying Flora")]
        [SerializeField] private Transform[] swayingTreesAndFlowers;
        [SerializeField] private float swayAmplitudeDegrees = 2.4f;
        [SerializeField] private float swayFrequency = 1.35f;

        [Header("Particles")]
        [SerializeField] private ParticleSystem[] ambientParticles;

        private bool _reducedMotion;

        public void SetReducedMotion(bool enabled)
        {
            _reducedMotion = enabled;
            if (ambientParticles == null) return;

            foreach (var ps in ambientParticles)
            {
                if (ps == null) continue;
                if (enabled) ps.Pause();
                else ps.Play();
            }
        }

        private void Update()
        {
            if (_reducedMotion) return;

            float t = Time.time;

            if (waterRenderers != null)
            {
                foreach (var rend in waterRenderers)
                {
                    if (rend == null || rend.material == null) continue;
                    rend.material.mainTextureOffset += riverFlowSpeed * Time.deltaTime;
                }
            }

            if (swayingTreesAndFlowers != null)
            {
                for (int i = 0; i < swayingTreesAndFlowers.Length; i++)
                {
                    var tr = swayingTreesAndFlowers[i];
                    if (tr == null) continue;
                    float angle = Mathf.Sin(t * swayFrequency + i * 0.7f) * swayAmplitudeDegrees;
                    tr.localRotation = Quaternion.Euler(0f, 0f, angle);
                }
            }
        }
    }
}
#endif
