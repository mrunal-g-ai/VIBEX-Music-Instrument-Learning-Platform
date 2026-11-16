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
import { PianoLessonId, PianoLesson } from '../types/pianoKingdom';
import { VIBE_MENTOR_PROFILE, ECHO_MENTOR_PROFILE } from '../types/characterMentor';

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
      const mentorProfile = VIBE_MENTOR_PROFILE; // Vibe strictly teaches Piano & Guitar

      const scenes = this.build8SceneStoryboardForLesson(lesson, worldName);

      const manifest: LessonVideoManifest = {
        lessonId: lesson.id,
        lessonNumber: lesson.lessonNumber,
        title: lesson.title,
        worldName,
        targetResolution: '1080p',
        aspectRatio: '16:9',
        status: 'awaiting_generation',
        statusMessage:
          'Official 8-scene production storyboard prompts generated with Vibe character reference conditioning. Awaiting video synthesis pipeline dispatch. High-fidelity procedural interactive simulation is currently active.',
        lastUpdated: new Date().toISOString(),
        estimatedDurationSeconds: scenes.reduce((acc, s) => acc + s.durationSeconds, 0),
        scenes,
      };

      this.manifests.set(lesson.id, manifest);
    }
  }

  /**
   * Generates the complete 8-scene educational storyboard for a piano lesson:
   * SCENE 1 – INTRODUCTION (Vibe welcomes learner & introduces lesson)
   * SCENE 2 – CONCEPT EXPLANATION (Vibe explains musical concept with clear demonstrations)
   * SCENE 3 – INSTRUMENT DEMONSTRATION (Realistic piano with close-up angles)
   * SCENE 4 – HAND AND FINGER DEMONSTRATION (Accurate finger positions, hand movements & keys)
   * SCENE 5 – VISUAL EXPLANATION (Animated piano keys, note names, musical notation & diagrams)
   * SCENE 6 – COMMON MISTAKES (Incorrect and correct techniques)
   * SCENE 7 – RECAP (Vibe summarizes key takeaways)
   * SCENE 8 – TRANSITION (Vibe invites learner to separate Practice section)
   */
  private build8SceneStoryboardForLesson(
    lesson: PianoLesson,
    worldName: string
  ): ScenePromptSpecification[] {
    const targetKeysStr = lesson.diagramKeybed.highlightKeys.join(', ');
    const primaryConcept = lesson.importantConcepts[0]?.term || 'Core Piano Technique';
    const primaryMistake = lesson.commonMistakes[0] || {
      mistake: 'Tense wrists and collapsed knuckles',
      fix: 'Keep wrists flexible at keybed height with natural curved finger domes.',
    };

    return [
      // SCENE 1 – INTRODUCTION
      {
        sceneIndex: 1,
        sceneTitle: 'Introduction & Welcome',
        durationSeconds: 12,
        cameraPerspective: 'instructor_portrait',
        lightingDescription:
          'Diffused softbox studio lighting, warm rim light, pastel bokeh reflecting the environment of ' + worldName,
        instructorActionDescription:
          'Vibe greets learner warmly with an energetic wave, smiling confidently beside a polished concert grand piano.',
        characterConsistencyPrompt: VIBE_MENTOR_PROFILE.consistencyPromptBaseline,
        instrumentActionPrompt: 'Polished Steinway Concert Grand Piano with lid open in a premium glass pavilion.',
        fullVideoGenPrompt: `[Scene 1: Introduction] Vibe welcomes the student to Lesson ${lesson.lessonNumber}: ${lesson.title}. Character: ${VIBE_MENTOR_PROFILE.consistencyPromptBaseline}. Action: Vibe waves warmly, smiling with bright amber eyes. Premium pastel glassmorphic lighting. 16:9 4K 60fps.`,
        audioNarrationScript: `Welcome to Lesson ${lesson.lessonNumber}: ${lesson.title}! I am Vibe, your piano mentor. Today, we're exploring ${lesson.subtitle}. Let's make music together!`,
        closedCaptionsCue: `Welcome to Lesson ${lesson.lessonNumber}: ${lesson.title}! I'm Vibe. Let's get started!`,
      },

      // SCENE 2 – CONCEPT EXPLANATION
      {
        sceneIndex: 2,
        sceneTitle: 'Musical Concept Explanation',
        durationSeconds: 18,
        cameraPerspective: 'instructor_portrait',
        lightingDescription:
          'Bright, even educational lighting with glowing pastel holographic staves in background.',
        instructorActionDescription:
          'Vibe explains the core concept with clear hand gestures, pointing to an illuminated musical graphic.',
        characterConsistencyPrompt: VIBE_MENTOR_PROFILE.consistencyPromptBaseline,
        instrumentActionPrompt: 'Concert grand piano keyboard with soft ambient glow on keys.',
        fullVideoGenPrompt: `[Scene 2: Concept Explanation] Vibe explains ${primaryConcept}. Character: ${VIBE_MENTOR_PROFILE.consistencyPromptBaseline}. Action: Vibe points to floating musical diagrams with an encouraging expression. Studio lighting. 16:9 4K 60fps.`,
        audioNarrationScript: `Let's break down the theory: ${lesson.detailedTheory.slice(0, 160)}... Understanding this will give your playing immediate clarity.`,
        closedCaptionsCue: `Theory focus: ${lesson.importantConcepts[0]?.definition || lesson.subtitle}`,
      },

      // SCENE 3 – INSTRUMENT DEMONSTRATION
      {
        sceneIndex: 3,
        sceneTitle: 'Realistic Piano Demonstration',
        durationSeconds: 15,
        cameraPerspective: 'topdown_overhead',
        lightingDescription: 'Direct overhead light illuminating the full 88-key keyboard and wooden fallboard.',
        instructorActionDescription:
          'Camera pans down to a top-down view of the grand piano as Vibe demonstrates keys ' + targetKeysStr,
        characterConsistencyPrompt: VIBE_MENTOR_PROFILE.consistencyPromptBaseline,
        instrumentActionPrompt: `88-key piano keyboard, keys ${targetKeysStr} softly illuminated with amber glow.`,
        fullVideoGenPrompt: `[Scene 3: Instrument Demonstration] Overhead 45-degree view of piano keyboard. Beautiful natural wooden grain, crisp white ivory keys and polished ebony sharps. Keys ${targetKeysStr} illuminated. 16:9 4K 60fps.`,
        audioNarrationScript: `Listen closely to the instrument. Here is how ${targetKeysStr} sound in context. Notice the rich resonance and balanced tone.`,
        closedCaptionsCue: `Demonstrating keys: ${targetKeysStr} on Concert Grand Piano`,
      },

      // SCENE 4 – HAND AND FINGER DEMONSTRATION
      {
        sceneIndex: 4,
        sceneTitle: 'Hand & Finger Positioning',
        durationSeconds: 16,
        cameraPerspective: 'closeup_knuckles',
        lightingDescription: 'Crisp macro studio lighting emphasizing knuckle curvature and fingertip contact points.',
        instructorActionDescription:
          'Macro closeup of hands with natural curved fingers dropping relaxed arm weight into the keys.',
        characterConsistencyPrompt: VIBE_MENTOR_PROFILE.consistencyPromptBaseline,
        instrumentActionPrompt: `Piano keys depressed smoothly with clean hammer release; keys ${targetKeysStr} active.`,
        fullVideoGenPrompt: `[Scene 4: Hand & Finger Demo] Extreme closeup on pianist hands. Relaxed, arched hand dome, curved fingers pressing keys ${targetKeysStr} without collapsing the first knuckle joint. Macro 4K 60fps.`,
        audioNarrationScript: `Look at my hand arch. Fingers are curved like holding a gentle tennis ball. The thumb plays on its side tip, and the knuckles stay tall and arched.`,
        closedCaptionsCue: `Maintain curved finger domes and flexible wrists at keybed level.`,
      },

      // SCENE 5 – VISUAL EXPLANATION & DIAGRAMS
      {
        sceneIndex: 5,
        sceneTitle: 'Visual Keybed & Notation Diagrams',
        durationSeconds: 15,
        cameraPerspective: 'topdown_overhead',
        lightingDescription: 'High contrast educational overlay with pastel glowing key outlines and note labels.',
        instructorActionDescription:
          'Animated diagram highlighting relevant keys ' + targetKeysStr + ' with finger numbers 1 through 5.',
        characterConsistencyPrompt: VIBE_MENTOR_PROFILE.consistencyPromptBaseline,
        instrumentActionPrompt: `Animated glowing markers on keys ${targetKeysStr} matching VIBEX UI schema.`,
        fullVideoGenPrompt: `[Scene 5: Visual Explanation] Top-down schematic diagram of piano keys. Keys ${targetKeysStr} pulse with luminous cyan and gold outlines. Clean musical staff overlay. 16:9 4K 60fps.`,
        audioNarrationScript: `Here is the visual layout on your screen. The highlighted keys show your exact target. Match the finger numbers shown above each key.`,
        closedCaptionsCue: `Key layout: ${lesson.diagramKeybed.caption}`,
      },

      // SCENE 6 – COMMON MISTAKES & CORRECTIONS
      {
        sceneIndex: 6,
        sceneTitle: 'Common Mistakes & Tactile Fixes',
        durationSeconds: 16,
        cameraPerspective: 'side_posture_90deg',
        lightingDescription: 'Side profile split lighting, subtle red alert glow transitioning to clean emerald green.',
        instructorActionDescription:
          'Vibe demonstrates the common pitfall with a gentle correcting expression, followed immediately by the correct technique.',
        characterConsistencyPrompt: VIBE_MENTOR_PROFILE.consistencyPromptBaseline,
        instrumentActionPrompt: 'Side view of keyboard showing wrist alignment and forearm height.',
        fullVideoGenPrompt: `[Scene 6: Mistakes & Corrections] Side angle 90 degrees. Vibe shows posture comparison. Split frame showing common mistake versus professional ergonomic correction. Character: ${VIBE_MENTOR_PROFILE.consistencyPromptBaseline}. 16:9 4K 60fps.`,
        audioNarrationScript: `A common pitfall is: ${primaryMistake.mistake}. When this happens, sound becomes thin. Instead: ${primaryMistake.fix}!`,
        closedCaptionsCue: `Avoid: ${primaryMistake.mistake} ❌ | Fix: ${primaryMistake.fix} ✅`,
      },

      // SCENE 7 – RECAP & TAKEAWAYS
      {
        sceneIndex: 7,
        sceneTitle: 'Lesson Recap & Summary',
        durationSeconds: 12,
        cameraPerspective: 'instructor_portrait',
        lightingDescription: 'Warm golden studio backlight with floating celebration sparkles.',
        instructorActionDescription:
          'Vibe smiles happily, delivering a concise 3-point recap with affirmative nods.',
        characterConsistencyPrompt: VIBE_MENTOR_PROFILE.consistencyPromptBaseline,
        instrumentActionPrompt: 'Grand piano in background with warm glowing ambiance.',
        fullVideoGenPrompt: `[Scene 7: Lesson Recap] Vibe delivers a cheerful summary. Character: ${VIBE_MENTOR_PROFILE.consistencyPromptBaseline}. Action: Vibe counts points on her fingers with an upbeat expression. Warm ambient lighting. 16:9 4K 60fps.`,
        audioNarrationScript: `Great job! You now understand the concept, the key geography, and the proper finger motion. You are fully ready!`,
        closedCaptionsCue: `Recap: ${lesson.lessonSummary[0] || 'Core concepts understood'}`,
      },

      // SCENE 8 – TRANSITION TO PRACTICE
      {
        sceneIndex: 8,
        sceneTitle: 'Transition to Practice Section',
        durationSeconds: 10,
        cameraPerspective: 'instructor_portrait',
        lightingDescription: 'Vibrant energetic studio lighting with a glowing green and gold CTA aura.',
        instructorActionDescription:
          'Vibe gives a proud thumbs up and points toward the bottom "READY TO PRACTICE" button, inviting the student to play.',
        characterConsistencyPrompt: VIBE_MENTOR_PROFILE.consistencyPromptBaseline,
        instrumentActionPrompt: 'Concert Grand Piano ready for student hands.',
        fullVideoGenPrompt: `[Scene 8: Transition to Practice] Vibe gives an encouraging thumbs up with a cheerful grin. Character: ${VIBE_MENTOR_PROFILE.consistencyPromptBaseline}. Action: Gesturing toward the practice button. Sparkles and musical energy. 16:9 4K 60fps.`,
        audioNarrationScript: `Now, take your hands to the keys! Click the glowing 'READY TO PRACTICE' button below to enter your interactive practice studio. I'll see you there!`,
        closedCaptionsCue: `Ready to play? Click 'READY TO PRACTICE' below to begin! 🎹`,
      },
    ];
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
