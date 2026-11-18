/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../types/vibex';

export type EmptyWorldId =
  | 'piano_kingdom'
  | 'guitar_grove'
  | 'violin_valley'
  | 'bansuri_bay';

export type LandmarkEffectType =
  | 'PianoKeysCascade'
  | 'WaterfallChime'
  | 'KeyboardBridgeGlow'
  | 'GuitarStringStrum'
  | 'ConcertStagePulse'
  | 'MushroomGlowChord'
  | 'ViolinBowGlide'
  | 'StaffRiverShimmer'
  | 'OrchestralHallResonance'
  | 'BansuriWindSwirl'
  | 'LotusPondRipple'
  | 'PavilionBellHarmonic';

export interface EmptyWorldLandmark {
  id: string;
  name: string;
  x: number;
  y: number;
  effectType: LandmarkEffectType;
  opensLessonPage: false; // Strictly decorative — never opens lessons
}

export interface EmptyWorldSpec {
  worldId: EmptyWorldId;
  instrument: InstrumentType;
  displayName: string;
  mentor: 'vibe' | 'echo';
  mentorName: 'Vibe' | 'Echo';
  atmosphereTagline: string;
  addressableKey: string;
  worldWidth: number;
  worldHeight: number;
  containsLessons: false;
  lessonNodeCount: 0;
  landmarks: EmptyWorldLandmark[];
}

export interface WorldCameraState {
  x: number;
  y: number;
  zoom: number;
}

export interface UnityLessonNodePayload {
  id: string;
  lessonNumber: number;
  title: string;
  status: 'locked' | 'unlocked' | 'in_progress' | 'completed';
  stars: number;
  isBoss: boolean;
  x: number;
  y: number;
}

export const WORLD_CAMERA_BOUNDS = {
  MIN_ZOOM: 0.85,
  MAX_ZOOM: 2.35,
  DEFAULT_ZOOM: 1.0,
} as const;

export const EMPTY_MUSICAL_WORLDS: Record<InstrumentType, EmptyWorldSpec> = {
  keyboard: {
    worldId: 'piano_kingdom',
    instrument: 'keyboard',
    displayName: 'Piano Kingdom',
    mentor: 'vibe',
    mentorName: 'Vibe',
    atmosphereTagline: 'Magical Musical Garden & Grand Piano Castle',
    addressableKey: 'Worlds/PianoKingdom_Empty25D',
    worldWidth: 900,
    worldHeight: 1600,
    containsLessons: false,
    lessonNodeCount: 0,
    landmarks: [
      { id: 'pk_castle', name: 'Grand Piano Castle', x: 450, y: 230, effectType: 'PianoKeysCascade', opensLessonPage: false },
      { id: 'pk_waterfall', name: 'Harmony Waterfall', x: 170, y: 520, effectType: 'WaterfallChime', opensLessonPage: false },
      { id: 'pk_bridge', name: 'Keyboard Arch Bridge', x: 455, y: 890, effectType: 'KeyboardBridgeGlow', opensLessonPage: false },
      { id: 'pk_cottage', name: 'Melody Garden Cottage', x: 705, y: 1210, effectType: 'PianoKeysCascade', opensLessonPage: false },
    ],
  },
  guitar: {
    worldId: 'guitar_grove',
    instrument: 'guitar',
    displayName: 'Guitar Grove',
    mentor: 'vibe',
    mentorName: 'Vibe',
    atmosphereTagline: 'Enchanted Guitar Forest & Distant Woodland Stage',
    addressableKey: 'Worlds/GuitarGrove_Empty25D',
    worldWidth: 900,
    worldHeight: 1600,
    containsLessons: false,
    lessonNodeCount: 0,
    landmarks: [
      { id: 'gg_stage', name: 'Woodland Concert Stage', x: 450, y: 235, effectType: 'ConcertStagePulse', opensLessonPage: false },
      { id: 'gg_acoustic', name: 'Acoustic Guitar Landmark', x: 225, y: 630, effectType: 'GuitarStringStrum', opensLessonPage: false },
      { id: 'gg_bridge', name: 'Musical String Bridge', x: 460, y: 940, effectType: 'GuitarStringStrum', opensLessonPage: false },
      { id: 'gg_mushrooms', name: 'Glowing Mushroom Glade', x: 690, y: 1245, effectType: 'MushroomGlowChord', opensLessonPage: false },
    ],
  },
  violin: {
    worldId: 'violin_valley',
    instrument: 'violin',
    displayName: 'Violin Valley',
    mentor: 'echo',
    mentorName: 'Echo',
    atmosphereTagline: 'Orchestral Mountain Valley & Reflective Rivers',
    addressableKey: 'Worlds/ViolinValley_Empty25D',
    worldWidth: 900,
    worldHeight: 1600,
    containsLessons: false,
    lessonNodeCount: 0,
    landmarks: [
      { id: 'vv_hall', name: 'Violin Performance Hall', x: 450, y: 230, effectType: 'OrchestralHallResonance', opensLessonPage: false },
      { id: 'vv_bow_bridge', name: 'Bow-Shaped Arch Bridge', x: 450, y: 765, effectType: 'ViolinBowGlide', opensLessonPage: false },
      { id: 'vv_spire', name: 'Violin Scroll Pavilion', x: 210, y: 1060, effectType: 'ViolinBowGlide', opensLessonPage: false },
      { id: 'vv_river', name: 'Reflective Staff River', x: 665, y: 1295, effectType: 'StaffRiverShimmer', opensLessonPage: false },
    ],
  },
  bansuri: {
    worldId: 'bansuri_bay',
    instrument: 'bansuri',
    displayName: 'Bansuri Bay',
    mentor: 'echo',
    mentorName: 'Echo',
    atmosphereTagline: 'Bamboo Forests, Lotus Gardens & Riverside Pavilion',
    addressableKey: 'Worlds/BansuriBay_Empty25D',
    worldWidth: 900,
    worldHeight: 1600,
    containsLessons: false,
    lessonNodeCount: 0,
    landmarks: [
      { id: 'bb_pavilion', name: 'Riverside Musical Pavilion', x: 450, y: 235, effectType: 'BansuriWindSwirl', opensLessonPage: false },
      { id: 'bb_waterfall', name: 'Bamboo Cascade Falls', x: 185, y: 555, effectType: 'WaterfallChime', opensLessonPage: false },
      { id: 'bb_bridge', name: 'Woven Bamboo Bridge', x: 465, y: 890, effectType: 'PavilionBellHarmonic', opensLessonPage: false },
      { id: 'bb_lotus', name: 'Sacred Lotus Pond', x: 675, y: 1230, effectType: 'LotusPondRipple', opensLessonPage: false },
    ],
  },
};

export function getEmptyWorldByInstrument(instrument: InstrumentType): EmptyWorldSpec {
  return EMPTY_MUSICAL_WORLDS[instrument] || EMPTY_MUSICAL_WORLDS.keyboard;
}

export function getAllEmptyWorlds(): EmptyWorldSpec[] {
  return [
    EMPTY_MUSICAL_WORLDS.keyboard,
    EMPTY_MUSICAL_WORLDS.guitar,
    EMPTY_MUSICAL_WORLDS.violin,
    EMPTY_MUSICAL_WORLDS.bansuri,
  ];
}

export function clampCameraState(
  state: WorldCameraState,
  worldWidth: number,
  worldHeight: number,
  viewportWidth: number,
  viewportHeight: number
): WorldCameraState {
  const zoom = Math.max(
    WORLD_CAMERA_BOUNDS.MIN_ZOOM,
    Math.min(WORLD_CAMERA_BOUNDS.MAX_ZOOM, state.zoom)
  );
  const scaledW = worldWidth * zoom;
  const scaledH = worldHeight * zoom;
  const maxX = Math.max(0, (scaledW - viewportWidth) * 0.5);
  const maxY = Math.max(0, (scaledH - viewportHeight) * 0.5);

  return {
    x: Math.max(-maxX, Math.min(maxX, state.x)),
    y: Math.max(-maxY, Math.min(maxY, state.y)),
    zoom,
  };
}

/**
 * Unity WebGL / Android Runtime Detection & JS-to-Unity Bridge Interface
 */
export interface UnityInstanceLike {
  SendMessage: (gameObjectName: string, methodName: string, value?: string | number) => void;
  Quit?: () => Promise<void>;
}

declare global {
  interface Window {
    createUnityInstance?: (
      canvas: HTMLCanvasElement,
      config: Record<string, unknown>,
      onProgress?: (progress: number) => void
    ) => Promise<UnityInstanceLike>;
    vibexUnityCallbacks?: {
      onWorldLoaded?: (worldId: string, instrument: string) => void;
      onLandmarkInteracted?: (landmarkId: string, effectType: string) => void;
      onCameraChanged?: (camera: WorldCameraState) => void;
      onLessonNodeSelected?: (lessonId: string) => void;
    };
  }
}

export type WorldRuntimeMode = 'unity_webgl' | 'interactive_25d_engine';

export class VibexUnityWorldBridge {
  private static instance: VibexUnityWorldBridge;
  private unityInstance: UnityInstanceLike | null = null;
  private activeWorldId: EmptyWorldId | null = null;
  private loadedCount = 0;
  private unloadedCount = 0;
  private audioCtx: AudioContext | null = null;

  public static getInstance(): VibexUnityWorldBridge {
    if (!VibexUnityWorldBridge.instance) {
      VibexUnityWorldBridge.instance = new VibexUnityWorldBridge();
    }
    return VibexUnityWorldBridge.instance;
  }

  /**
   * Checks whether a compiled Unity WebGL loader exists at /unity-worlds/Build/vibex-worlds.loader.js
   * and whether the current browser is a desktop/supported WebGL2 context (avoiding fragile Android WebViews).
   */
  public async detectBestRuntime(): Promise<WorldRuntimeMode> {
    if (typeof window === 'undefined' || typeof fetch === 'undefined') {
      return 'interactive_25d_engine';
    }

    const ua = navigator.userAgent || '';
    const isAndroidWebView = /Android/i.test(ua) && /; wv\)/i.test(ua);
    if (isAndroidWebView) {
      // Android WebViews should use native Unity-as-a-Library (UAAL) or lightweight 2.5D runtime
      return 'interactive_25d_engine';
    }

    try {
      const resp = await fetch('/unity-worlds/Build/vibex-worlds.loader.js', { method: 'HEAD' });
      const contentType = resp.headers.get('content-type') || '';
      if (resp.ok && contentType.includes('javascript')) {
        return 'unity_webgl';
      }
    } catch {
      // Unity WebGL build artifact not exported yet; use interactive 2.5D engine seamlessly
    }

    return 'interactive_25d_engine';
  }

  public attachUnityInstance(instance: UnityInstanceLike | null): void {
    this.unityInstance = instance;
  }

  /**
   * Enforces single-world residency: unloads previous world before loading the newly selected one.
   */
  public loadWorld(instrument: InstrumentType): EmptyWorldSpec {
    const spec = getEmptyWorldByInstrument(instrument);
    if (this.activeWorldId && this.activeWorldId !== spec.worldId) {
      this.unloadedCount += 1;
    }
    if (this.activeWorldId !== spec.worldId) {
      this.activeWorldId = spec.worldId;
      this.loadedCount += 1;
    }

    if (this.unityInstance) {
      this.unityInstance.SendMessage('VibexBridge', 'LoadWorld', instrument);
    }

    return spec;
  }

  public unloadActiveWorld(): void {
    if (this.activeWorldId) {
      this.unloadedCount += 1;
      this.activeWorldId = null;
    }
  }

  public getLifecycleMetrics() {
    return {
      activeWorldId: this.activeWorldId,
      loadedCount: this.loadedCount,
      unloadedCount: this.unloadedCount,
    };
  }

  public sendCameraCommand(command: 'ZoomIn' | 'ZoomOut' | 'ResetCamera'): void {
    if (this.unityInstance) {
      this.unityInstance.SendMessage('VibexBridge', command);
    }
  }

  public sendReducedMotion(enabled: boolean): void {
    if (this.unityInstance) {
      this.unityInstance.SendMessage('VibexBridge', 'SetReducedMotion', enabled ? 'true' : 'false');
    }
  }

  /**
   * Authoritative lesson-node metadata sync from React/Backend -> Unity.
   * Unity never duplicates or owns curriculum content; it renders nodes supplied by React.
   */
  public syncLessonNodes(nodes: UnityLessonNodePayload[]): void {
    if (this.unityInstance) {
      this.unityInstance.SendMessage('VibexBridge', 'LoadLessonNodes', JSON.stringify({ nodes }));
    }
  }

  public updateNodeProgress(
    lessonId: string,
    status: 'locked' | 'unlocked' | 'in_progress' | 'completed',
    stars: number
  ): void {
    if (this.unityInstance) {
      this.unityInstance.SendMessage(
        'VibexBridge',
        'UpdateNodeProgress',
        JSON.stringify({ lessonId, status, stars })
      );
    }
  }

  /**
   * Purely decorative Web Audio musical feedback when tapping landmarks on the empty map.
   */
  public playDecorativeLandmarkSound(effectType: LandmarkEffectType): void {
    if (typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      if (!this.audioCtx) {
        this.audioCtx = new AudioCtx();
      }
      if (this.audioCtx.state === 'suspended') {
        void this.audioCtx.resume();
      }

      const now = this.audioCtx.currentTime;
      let freqs: number[];
      let oscType: OscillatorType = 'sine';
      let stepGap = 0.085;

      switch (effectType) {
        case 'PianoKeysCascade':
        case 'KeyboardBridgeGlow':
          freqs = [523.25, 659.25, 783.99, 987.77, 1046.5]; // Cmaj7 arpeggio
          oscType = 'triangle';
          break;
        case 'GuitarStringStrum':
        case 'ConcertStagePulse':
          freqs = [196.0, 246.94, 293.66, 392.0, 493.88]; // G major acoustic strum
          oscType = 'triangle';
          stepGap = 0.055;
          break;
        case 'ViolinBowGlide':
        case 'OrchestralHallResonance':
        case 'StaffRiverShimmer':
          freqs = [440.0, 554.37, 659.25, 880.0]; // A major cantabile swell
          oscType = 'sine';
          stepGap = 0.14;
          break;
        case 'BansuriWindSwirl':
        case 'LotusPondRipple':
        case 'PavilionBellHarmonic':
          freqs = [261.63, 293.66, 329.63, 392.0, 440.0]; // Peaceful pentatonic (Bhupali Sa-Re-Ga-Pa-Dha)
          oscType = 'sine';
          stepGap = 0.13;
          break;
        default:
          freqs = [587.33, 739.99, 880.0];
          oscType = 'sine';
          break;
      }

      freqs.forEach((freq, idx) => {
        if (!this.audioCtx) return;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = oscType;
        osc.frequency.setValueAtTime(freq, now + idx * stepGap);

        gain.gain.setValueAtTime(0.0001, now + idx * stepGap);
        gain.gain.exponentialRampToValueAtTime(0.08, now + idx * stepGap + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * stepGap + 0.65);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now + idx * stepGap);
        osc.stop(now + idx * stepGap + 0.7);
      });
    } catch {
      // Non-blocking decorative audio fallback
    }
  }
}
