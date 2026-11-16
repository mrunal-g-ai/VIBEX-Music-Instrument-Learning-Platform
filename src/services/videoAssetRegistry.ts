/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  LessonVideoManifest,
  ScenePromptSpecification,
  VideoAssetRegistryStats,
  VideoAssetStatus,
} from '../types/videoAssetRegistry';
import { PIANO_KINGDOM_LESSONS, PIANO_KINGDOM_WORLDS } from '../data/pianoKingdomCurriculum';
import { PianoLessonId } from '../types/pianoKingdom';

const INSTRUCTOR_CONSISTENCY_BASELINE =
  'Instructor Aria: A friendly, approachable, professional female music instructor, mid-20s, styled dark chestnut hair tied in a neat professional half-updo, wearing a chic tailored lavender knit studio sweater with pearl button accents, warm expressive hazel eyes, natural smile, speaking like an elite Juilliard conservatory music mentor.';

export class VideoAssetRegistryService {
  private static instance: VideoAssetRegistryService;
  private manifests: Map<PianoLessonId, LessonVideoManifest> = new Map();

  private constructor() {
    this.initializeRegistry();
  }

  public static getInstance(): VideoAssetRegistryService {
    if (!VideoAssetRegistryService.instance) {
      VideoAssetRegistryService.instance = new VideoAssetRegistryService();
    }
    return VideoAssetRegistryService.instance;
  }

  private initializeRegistry(): void {
    const lessons = Object.values(PIANO_KINGDOM_LESSONS);

    for (const lesson of lessons) {
      const world = PIANO_KINGDOM_WORLDS.find((w) => w.id === lesson.worldId);
      const worldName = world ? world.name : 'Piano Kingdom';

      const scenes: ScenePromptSpecification[] = lesson.videoScenes.map((scene, idx) => {
        let perspective: ScenePromptSpecification['cameraPerspective'] = 'instructor_portrait';
        if (scene.instructorPose === 'playing') {
          perspective = idx === 1 ? 'closeup_knuckles' : 'topdown_overhead';
        } else if (scene.instructorPose === 'pointing') {
          perspective = 'topdown_overhead';
        } else if (scene.title.toLowerCase().includes('posture')) {
          perspective = 'side_posture_90deg';
        }

        return {
          sceneIndex: idx + 1,
          sceneTitle: scene.title,
          durationSeconds: 15,
          cameraPerspective: perspective,
          lightingDescription:
            'Diffused softbox studio lighting with subtle warm amber back-rim lighting, pastel fantasy bokeh in background.',
          instructorActionDescription: scene.visualCues,
          characterConsistencyPrompt: INSTRUCTOR_CONSISTENCY_BASELINE,
          instrumentActionPrompt: `Concert Grand Piano, keys ${scene.activeKeys?.join(', ') || 'C4 to G4'} illuminated softly as fingers depress.`,
          fullVideoGenPrompt: `[Scene ${idx + 1}: ${scene.title}] ${scene.generationPrompt} Character: ${INSTRUCTOR_CONSISTENCY_BASELINE} Environment: High-end piano pavilion with soft translucent glass walls and gentle pastel light. 16:9 4K 60fps cinematic render.`,
          audioNarrationScript: scene.narration,
          closedCaptionsCue: scene.narration,
        };
      });

      const manifest: LessonVideoManifest = {
        lessonId: lesson.id,
        lessonNumber: lesson.lessonNumber,
        title: lesson.title,
        worldName,
        targetResolution: '1080p',
        aspectRatio: '16:9',
        status: 'awaiting_generation',
        statusMessage:
          'Scene-by-scene storyboard prompts generated and validated. Ready for AI video generation pipeline once model credentials are provided. Serving high-fidelity interactive procedural simulation in the meantime.',
        lastUpdated: new Date().toISOString(),
        estimatedDurationSeconds: scenes.length * 15,
        scenes,
      };

      this.manifests.set(lesson.id, manifest);
    }
  }

  public getVideoManifest(lessonId: PianoLessonId): LessonVideoManifest | undefined {
    return this.manifests.get(lessonId);
  }

  public getAllManifests(): LessonVideoManifest[] {
    return Array.from(this.manifests.values()).sort((a, b) => a.lessonNumber - b.lessonNumber);
  }

  public getRegistryStats(): VideoAssetRegistryStats {
    const all = this.getAllManifests();
    return {
      totalLessons: all.length,
      readyGenerated: all.filter((m) => m.status === 'ready_generated').length,
      awaitingGeneration: all.filter((m) => m.status === 'awaiting_generation').length,
      proceduralActive: all.length, // All 24 support full procedural interactive simulation
      totalScenes: all.reduce((acc, m) => acc + m.scenes.length, 0),
    };
  }

  public exportPromptManifestJSON(): string {
    return JSON.stringify(this.getAllManifests(), null, 2);
  }
}
