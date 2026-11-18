/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { InstrumentType } from '../../types/vibex';
import { useInstrument } from '../../contexts/InstrumentContext';
import { VibexMentorAvatar } from '../common/VibexMentorAvatar';
import { InstrumentSwitcherModal } from '../theme/InstrumentSwitcherModal';
import {
  VibexUnityWorldBridge,
  WorldCameraState,
  WORLD_CAMERA_BOUNDS,
  clampCameraState,
  getEmptyWorldByInstrument,
  LandmarkEffectType,
  WorldRuntimeMode,
} from '../../services/unityWorldBridge';
import { EmptyPianoKingdomWorld } from './environments/EmptyPianoKingdomWorld';
import { EmptyGuitarGroveWorld } from './environments/EmptyGuitarGroveWorld';
import { EmptyViolinValleyWorld } from './environments/EmptyViolinValleyWorld';
import { EmptyBansuriBayWorld } from './environments/EmptyBansuriBayWorld';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Repeat,
  Sparkles,
  PauseCircle,
  PlayCircle,
  Hand,
} from 'lucide-react';

interface VibexUnityWorldExplorerProps {
  activeInstrument: InstrumentType;
}

/**
 * Dedicated Empty Magical Adventure World Module.
 * Integrates Unity C# WebGL build when present in /unity-worlds/Build/
 * and provides a synchronized interactive 2.5D illustrated runtime with identical
 * camera controls, environmental animations, and purely decorative landmark interactions.
 *
 * STRICTLY EMPTY: Zero lesson numbers, zero nodes, zero stars, zero XP, zero educational cards.
 */
export const VibexUnityWorldExplorer: React.FC<VibexUnityWorldExplorerProps> = ({
  activeInstrument,
}) => {
  const { theme } = useInstrument();
  const bridge = useRef(VibexUnityWorldBridge.getInstance());
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const unityCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const worldSpec = getEmptyWorldByInstrument(activeInstrument);

  const [runtimeMode, setRuntimeMode] = useState<WorldRuntimeMode>('interactive_25d_engine');
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  // Interactive camera state (pan X, pan Y, zoom)
  const [camera, setCamera] = useState<WorldCameraState>({
    x: 0,
    y: 0,
    zoom: WORLD_CAMERA_BOUNDS.DEFAULT_ZOOM,
  });

  // Drag / Pinch gesture refs
  const isPointerDragging = useRef(false);
  const lastPointer = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const pinchDistance = useRef<number | null>(null);

  // Decorative landmark animation reaction state (never opens lessons)
  const [activeEffectLandmarkId, setActiveEffectLandmarkId] = useState<string | null>(null);
  const [decorativeToast, setDecorativeToast] = useState<string | null>(null);
  const effectTimeoutRef = useRef<number | null>(null);

  // Enforce single-world residency: load ONLY active instrument world, unload previous on change/unmount
  useEffect(() => {
    bridge.current.loadWorld(activeInstrument);
    setActiveEffectLandmarkId(null);
    setDecorativeToast(null);
    setCamera({ x: 0, y: 0, zoom: WORLD_CAMERA_BOUNDS.DEFAULT_ZOOM });

    let mounted = true;
    void bridge.current.detectBestRuntime().then((mode) => {
      if (mounted) setRuntimeMode(mode);
    });

    return () => {
      mounted = false;
      if (effectTimeoutRef.current) {
        window.clearTimeout(effectTimeoutRef.current);
      }
      bridge.current.unloadActiveWorld();
    };
  }, [activeInstrument]);

  // Sync reduced motion to Unity bridge
  useEffect(() => {
    bridge.current.sendReducedMotion(reducedMotion);
  }, [reducedMotion]);

  const getViewportDims = useCallback(() => {
    const el = viewportRef.current;
    return {
      w: el ? el.clientWidth : 420,
      h: el ? el.clientHeight : 680,
    };
  }, []);

  const updateCameraSafe = useCallback(
    (updater: (prev: WorldCameraState) => WorldCameraState) => {
      const { w, h } = getViewportDims();
      setCamera((prev) =>
        clampCameraState(updater(prev), worldSpec.worldWidth, worldSpec.worldHeight, w, h)
      );
    },
    [getViewportDims, worldSpec.worldHeight, worldSpec.worldWidth]
  );

  // Camera HUD Controls
  const handleZoomIn = () => {
    bridge.current.sendCameraCommand('ZoomIn');
    updateCameraSafe((c) => ({ ...c, zoom: c.zoom + 0.25 }));
  };

  const handleZoomOut = () => {
    bridge.current.sendCameraCommand('ZoomOut');
    updateCameraSafe((c) => ({ ...c, zoom: c.zoom - 0.25 }));
  };

  const handleResetCamera = () => {
    bridge.current.sendCameraCommand('ResetCamera');
    setCamera({ x: 0, y: 0, zoom: WORLD_CAMERA_BOUNDS.DEFAULT_ZOOM });
  };

  // Desktop Mouse Pan & Wheel Zoom
  const handleMouseDown = (e: React.MouseEvent) => {
    isPointerDragging.current = true;
    lastPointer.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPointerDragging.current) return;
    const dx = e.clientX - lastPointer.current.x;
    const dy = e.clientY - lastPointer.current.y;
    lastPointer.current = { x: e.clientX, y: e.clientY };
    updateCameraSafe((c) => ({ ...c, x: c.x + dx, y: c.y + dy }));
  };

  const handleMouseUp = () => {
    isPointerDragging.current = false;
  };

  const handleWheel = (e: React.WheelEvent) => {
    const delta = e.deltaY < 0 ? 0.14 : -0.14;
    updateCameraSafe((c) => ({ ...c, zoom: c.zoom + delta }));
  };

  // Mobile Touch Pan & Pinch-to-Zoom
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      isPointerDragging.current = true;
      lastPointer.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
      pinchDistance.current = null;
    } else if (e.touches.length === 2) {
      isPointerDragging.current = false;
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchDistance.current = Math.hypot(dx, dy);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 1 && isPointerDragging.current) {
      const dx = e.touches[0].clientX - lastPointer.current.x;
      const dy = e.touches[0].clientY - lastPointer.current.y;
      lastPointer.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
      updateCameraSafe((c) => ({ ...c, x: c.x + dx, y: c.y + dy }));
    } else if (e.touches.length === 2 && pinchDistance.current !== null) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const nextDist = Math.hypot(dx, dy);
      const scaleDelta = (nextDist - pinchDistance.current) * 0.004;
      pinchDistance.current = nextDist;
      updateCameraSafe((c) => ({ ...c, zoom: c.zoom + scaleDelta }));
    }
  };

  const handleTouchEnd = () => {
    isPointerDragging.current = false;
    pinchDistance.current = null;
  };

  // Purely decorative landmark interaction handler (NO lessons, NO educational pages)
  const handleTapLandmark = useCallback(
    (landmarkId: string, name: string, effectType: LandmarkEffectType) => {
      setActiveEffectLandmarkId(landmarkId);
      setDecorativeToast(name);
      bridge.current.playDecorativeLandmarkSound(effectType);

      if (effectTimeoutRef.current) {
        window.clearTimeout(effectTimeoutRef.current);
      }
      effectTimeoutRef.current = window.setTimeout(() => {
        setActiveEffectLandmarkId(null);
        setDecorativeToast(null);
      }, 2400);
    },
    []
  );

  // Render ONLY the active instrument's empty musical world
  const renderActiveEmptyWorld = () => {
    const props = {
      activeEffectLandmarkId,
      reducedMotion,
      onTapLandmark: handleTapLandmark,
    };

    switch (activeInstrument) {
      case 'guitar':
        return <EmptyGuitarGroveWorld key="guitar_grove" {...props} />;
      case 'violin':
        return <EmptyViolinValleyWorld key="violin_valley" {...props} />;
      case 'bansuri':
        return <EmptyBansuriBayWorld key="bansuri_bay" {...props} />;
      case 'keyboard':
      default:
        return <EmptyPianoKingdomWorld key="piano_kingdom" {...props} />;
    }
  };

  return (
    <section
      className="relative w-full max-w-4xl mx-auto flex flex-col gap-3 pb-24 safe-area-bottom select-none animate-in fade-in duration-300"
      aria-label={`${worldSpec.displayName} Interactive World`}
    >
      {/* Minimalist Top Claymorphic World Bar (Strictly NO XP, NO Stars, NO Progress Bars) */}
      <div
        className="clay-card px-4 py-3 rounded-3xl border flex items-center justify-between gap-3"
        style={{
          backgroundColor: theme.palette.bgCard,
          borderColor: theme.palette.borderSubtle,
        }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="clay-pill text-2xl p-2 rounded-2xl border shrink-0"
            style={{
              backgroundColor: theme.palette.bgSurface,
              borderColor: theme.palette.borderSubtle,
            }}
          >
            {theme.icon}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1
                className="text-base sm:text-lg font-black tracking-tight truncate"
                style={{ color: theme.palette.textPrimary }}
              >
                {worldSpec.displayName}
              </h1>
              <span
                className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: 'rgba(90, 154, 214, 0.16)',
                  color: '#5A9AD6',
                }}
              >
                Interactive World
              </span>
            </div>
            <p
              className="text-[11px] font-medium truncate"
              style={{ color: theme.palette.textMuted }}
            >
              {worldSpec.atmosphereTagline}
            </p>
          </div>
        </div>

        {/* Right: Mentor Chip + World Switcher */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full border clay-pill"
            style={{
              backgroundColor: theme.palette.bgSurface,
              borderColor: theme.palette.borderSubtle,
            }}
          >
            <VibexMentorAvatar size="xs" expression="happy" />
            <span
              className="text-[11px] font-black pr-1"
              style={{ color: theme.palette.textPrimary }}
            >
              {worldSpec.mentorName}
            </span>
          </div>

          <button
            onClick={() => setIsSwitcherOpen(true)}
            className="clay-btn-secondary px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center gap-1.5"
            title="Switch Musical World"
          >
            <Repeat className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Switch World</span>
          </button>
        </div>
      </div>

      {/* Main Interactive 2.5D / Unity WebGL World Viewport */}
      <div
        ref={viewportRef}
        className="clay-card relative w-full rounded-3xl overflow-hidden border"
        style={{
          height: 'clamp(380px, calc(100dvh - 240px), 720px)',
          borderColor: theme.palette.borderMedium,
          backgroundColor: theme.palette.bgMain,
          touchAction: 'none',
          cursor: isPointerDragging.current ? 'grabbing' : 'grab',
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {runtimeMode === 'unity_webgl' ? (
          <canvas
            ref={unityCanvasRef}
            id="vibex-unity-webgl-canvas"
            className="w-full h-full block"
          />
        ) : (
          <div
            className="w-full h-full flex items-start justify-center overflow-hidden"
            style={{
              transform: `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.zoom})`,
              transformOrigin: 'center top',
              transition:
                isPointerDragging.current || reducedMotion
                  ? 'none'
                  : 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div className="w-full max-w-[680px]">{renderActiveEmptyWorld()}</div>
          </div>
        )}

        {/* Decorative Landmark Resonance Pill (Purely atmospheric, fades out automatically) */}
        {decorativeToast && (
          <div
            className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full border backdrop-blur-md flex items-center gap-2 shadow-lg animate-in fade-in zoom-in-95 duration-200"
            style={{
              backgroundColor: 'rgba(255, 251, 247, 0.92)',
              borderColor: 'rgba(244, 96, 123, 0.35)',
              color: theme.palette.textPrimary,
            }}
          >
            <Sparkles className="w-4 h-4 text-[#F4607B]" />
            <span className="text-xs font-black whitespace-nowrap">{decorativeToast}</span>
          </div>
        )}

        {/* Subtle Bottom-Left Interaction Hint */}
        <div
          className="pointer-events-none absolute bottom-3 left-3 z-20 px-3 py-1.5 rounded-full border backdrop-blur-md flex items-center gap-1.5 text-[11px] font-bold"
          style={{
            backgroundColor: 'rgba(255, 251, 247, 0.86)',
            borderColor: theme.palette.borderSubtle,
            color: theme.palette.textSecondary,
          }}
        >
          <Hand className="w-3.5 h-3.5 text-[#5A9AD6]" />
          <span>Drag to pan · Pinch/scroll to zoom · Tap landmarks</span>
        </div>

        {/* Floating Claymorphic Camera & Motion Controls (Bottom-Right) */}
        <div className="absolute bottom-3 right-3 z-20 flex flex-col gap-2">
          <button
            onClick={handleZoomIn}
            className="clay-pill w-10 h-10 rounded-full border flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
            style={{
              backgroundColor: 'rgba(255, 251, 247, 0.94)',
              borderColor: theme.palette.borderSubtle,
              color: theme.palette.textPrimary,
            }}
            aria-label="Zoom in"
            title="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <button
            onClick={handleZoomOut}
            className="clay-pill w-10 h-10 rounded-full border flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
            style={{
              backgroundColor: 'rgba(255, 251, 247, 0.94)',
              borderColor: theme.palette.borderSubtle,
              color: theme.palette.textPrimary,
            }}
            aria-label="Zoom out"
            title="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <button
            onClick={handleResetCamera}
            className="clay-pill w-10 h-10 rounded-full border flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
            style={{
              backgroundColor: 'rgba(255, 251, 247, 0.94)',
              borderColor: theme.palette.borderSubtle,
              color: '#F4607B',
            }}
            aria-label="Reset camera view"
            title="Reset camera view"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setReducedMotion((prev) => !prev)}
            className="clay-pill w-10 h-10 rounded-full border flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
            style={{
              backgroundColor: reducedMotion
                ? '#594EAD'
                : 'rgba(255, 251, 247, 0.94)',
              borderColor: theme.palette.borderSubtle,
              color: reducedMotion ? '#FFFFFF' : '#5A9AD6',
            }}
            aria-label={reducedMotion ? 'Enable animations' : 'Reduce motion'}
            title={reducedMotion ? 'Enable environmental motion' : 'Reduce motion'}
          >
            {reducedMotion ? (
              <PlayCircle className="w-4 h-4" />
            ) : (
              <PauseCircle className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Global Instrument World Switcher Modal */}
      <InstrumentSwitcherModal
        isOpen={isSwitcherOpen}
        onClose={() => setIsSwitcherOpen(false)}
      />
    </section>
  );
};
