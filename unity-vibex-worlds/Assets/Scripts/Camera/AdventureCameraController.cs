#if UNITY_5_3_OR_NEWER
using UnityEngine;
using Cinemachine;
using Vibex.Worlds.Core;
using Vibex.Worlds.Bridge;

namespace Vibex.Worlds.Camera
{
    /// <summary>
    /// Smooth 2.5D Adventure Map camera supporting Cinemachine virtual camera framing,
    /// desktop mouse pan & scroll zoom, and mobile touch pan & pinch-to-zoom.
    /// </summary>
    public sealed class AdventureCameraController : MonoBehaviour
    {
        [Header("Cinemachine & Bounds")]
        [SerializeField] private CinemachineVirtualCamera virtualCamera;
        [SerializeField] private Transform cameraFollowTarget;
        [SerializeField] private float worldWidth = 9f;
        [SerializeField] private float worldHeight = 16f;
        [SerializeField] private float baseOrthoSize = 6.5f;

        [Header("Feel & Accessibility")]
        [SerializeField] private float dragSensitivity = 0.014f;
        [SerializeField] private float zoomSpeed = 0.25f;
        [SerializeField] private float damping = 10f;
        [SerializeField] private bool reducedMotion;

        [SerializeField] private VibexWebGLBridge bridge;

        private CameraState _current = new CameraState(0f, 0f, WorldCameraMath.DefaultZoom);
        private CameraState _target = new CameraState(0f, 0f, WorldCameraMath.DefaultZoom);
        private Vector3 _lastMousePos;
        private bool _isDragging;

        public void SetReducedMotion(bool enabled) => reducedMotion = enabled;

        public void ZoomIn() => ApplyZoom(0.25f);
        public void ZoomOut() => ApplyZoom(-0.25f);

        public void ResetCamera()
        {
            _target = new CameraState(0f, 0f, WorldCameraMath.DefaultZoom);
            if (reducedMotion) _current = _target;
        }

        private void ApplyZoom(float delta)
        {
            _target = WorldCameraMath.ApplyZoomDelta(
                _target, delta, worldWidth, worldHeight, baseOrthoSize * 1.2f, baseOrthoSize * 2f);
        }

        private void Update()
        {
            HandleDesktopInput();
            HandleTouchInput();

            float factor = reducedMotion ? 1f : Mathf.Clamp01(Time.deltaTime * damping);
            _current = WorldCameraMath.DampTowards(_current, _target, factor);

            if (cameraFollowTarget != null)
            {
                cameraFollowTarget.position = new Vector3(_current.X, _current.Y, -10f);
            }

            if (virtualCamera != null)
            {
                virtualCamera.m_Lens.OrthographicSize = baseOrthoSize / _current.Zoom;
            }
        }

        private void HandleDesktopInput()
        {
            if (Input.GetMouseButtonDown(0))
            {
                _isDragging = true;
                _lastMousePos = Input.mousePosition;
            }
            else if (Input.GetMouseButtonUp(0))
            {
                _isDragging = false;
            }

            if (_isDragging)
            {
                Vector3 delta = Input.mousePosition - _lastMousePos;
                _lastMousePos = Input.mousePosition;

                _target = WorldCameraMath.ApplyPanDelta(
                    _target,
                    -delta.x * dragSensitivity / _current.Zoom,
                    -delta.y * dragSensitivity / _current.Zoom,
                    worldWidth, worldHeight, baseOrthoSize * 1.2f, baseOrthoSize * 2f);
            }

            float scroll = Input.mouseScrollDelta.y;
            if (Mathf.Abs(scroll) > 0.01f)
            {
                ApplyZoom(scroll * zoomSpeed);
            }
        }

        private void HandleTouchInput()
        {
            if (Input.touchCount == 1)
            {
                Touch t = Input.GetTouch(0);
                if (t.phase == TouchPhase.Moved)
                {
                    _target = WorldCameraMath.ApplyPanDelta(
                        _target,
                        -t.deltaPosition.x * dragSensitivity / _current.Zoom,
                        -t.deltaPosition.y * dragSensitivity / _current.Zoom,
                        worldWidth, worldHeight, baseOrthoSize * 1.2f, baseOrthoSize * 2f);
                }
            }
            else if (Input.touchCount == 2)
            {
                Touch t0 = Input.GetTouch(0);
                Touch t1 = Input.GetTouch(1);

                float prevDist = ((t0.position - t0.deltaPosition) - (t1.position - t1.deltaPosition)).magnitude;
                float currDist = (t0.position - t1.position).magnitude;
                float pinchDelta = (currDist - prevDist) * 0.004f;

                if (Mathf.Abs(pinchDelta) > 0.001f)
                {
                    ApplyZoom(pinchDelta);
                }
            }
        }
    }
}
#endif
