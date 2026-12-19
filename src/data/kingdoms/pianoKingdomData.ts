/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Piano Kingdom — Complete 10-Stage, 100-Lesson Curriculum Map Configuration
 * Preserves the exact Piano Kingdom visual palette, officialHexes, path style, and nodeStyle.
 */

import {
  KingdomLesson,
  KingdomRegion,
  MusicalKingdomConfig,
} from '../../types/kingdomAdventure';
import {
  PIANO_BEGINNER_LESSONS,
  PIANO_FINAL_ACHIEVEMENT,
  PIANO_STAGES,
  PianoBeginnerLesson,
} from '../pianoBeginnerLessons';

const STAGE_ICONS = ['🌸', '📖', '🎹', '🌊', '🎶', '🏰', '🎷', '🎼', '🤝', '👑'];
const STAGE_ACCENTS = [
  '#7EA758',
  '#6792E0',
  '#F9C30C',
  '#DE85B9',
  '#F68586',
  '#886196',
  '#6792E0',
  '#F9C30C',
  '#DE85B9',
  '#F68586',
];

const LANDMARKS_BY_LESSON: Record<number, string> = {
  1: 'pianoPetalCottage',
  10: 'fairyLeafCottage',
  20: 'ancientMusicTree',
  30: 'melodyMountains',
  40: 'rhythmRiverBridge',
  50: 'harmonyMeadowConservatory',
  60: 'grandPianoCastle',
  70: 'nocturneMoonPavilion',
  80: 'baroquePipeOrganSpire',
  90: 'conservatoryColonnade',
  100: 'royalConcertHall',
};

function buildNodeCoordinates(
  total: number
): MusicalKingdomConfig['nodeCoordinates'] {
  const coords: MusicalKingdomConfig['nodeCoordinates'] = {};
  const startY = 4040;
  const endY = 55;
  const spanY = startY - endY;

  for (let i = 1; i <= total; i++) {
    const t = (i - 1) / Math.max(1, total - 1);
    const y = Math.round(startY - t * spanY);
    // Smooth S-curve winding path across the Piano Kingdom canvas (x in [175, 470])
    const wave = Math.sin((i - 1) * 0.58 + 0.35);
    const x = Math.round(322 + wave * 142);
    const isBoss = i % 10 === 0;
    const isSpecial = i === 1 || i % 10 === 1 || i % 10 === 5;
    const landmarkNear = LANDMARKS_BY_LESSON[i];

    coords[i] = {
      x,
      y,
      ...(isBoss ? { isBoss: true } : {}),
      ...(isSpecial && !isBoss ? { isSpecial: true } : {}),
      ...(landmarkNear ? { landmarkNear } : {}),
    };
  }

  return coords;
}

const NODE_COORDINATES = buildNodeCoordinates(PIANO_BEGINNER_LESSONS.length);

const PIANO_REGIONS: KingdomRegion[] = PIANO_STAGES.map((stage, idx) => {
  const [startId, endId] = stage.lessonRange;
  const lessonIds: string[] = [];
  for (let n = startId; n <= endId; n++) {
    lessonIds.push(`pk_${String(n).padStart(2, '0')}`);
  }
  const midLesson = Math.min(PIANO_BEGINNER_LESSONS.length, startId + 4);
  const midY = NODE_COORDINATES[midLesson]?.y ?? 2000;

  return {
    regionNumber: stage.stageNumber,
    id: stage.id,
    name: stage.name,
    subtitle: `Lessons ${startId}–${endId} · ${stage.subtitle}`,
    description: `Notation focus: ${stage.notationChecklist.slice(0, 3).join(', ')}.`,
    icon: stage.icon || STAGE_ICONS[idx] || '🎹',
    accentColor: stage.accentColor || STAGE_ACCENTS[idx] || '#F9C30C',
    bossTitle: stage.bossTitle,
    bossSkill: stage.bossSkill,
    targetY: midY,
    lessonIds,
  };
});

function toActAndDifficulty(lessonNumber: number): {
  actNumber: 1 | 2 | 3;
  actName: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
} {
  if (lessonNumber <= 30) {
    return { actNumber: 1, actName: 'Act I · Foundations', difficulty: 'beginner' };
  }
  if (lessonNumber <= 60) {
    return { actNumber: 2, actName: 'Act II · Intermediate', difficulty: 'intermediate' };
  }
  return { actNumber: 3, actName: 'Act III · Advanced & Mastery', difficulty: 'advanced' };
}

function toKingdomLesson(item: PianoBeginnerLesson): KingdomLesson {
  const { actNumber, actName, difficulty } = toActAndDifficulty(item.lessonNumber);
  const isBoss = Boolean(item.isStageAssessment);
  const isFinal = item.lessonNumber === 100;
  const durationMinutes = item.sessionPlan.reduce((sum, s) => sum + s.minutes, 0) || 35;

  return {
    id: item.lessonId,
    instrument: 'keyboard',
    kingdomId: 'piano_kingdom',
    lessonNumber: item.lessonNumber,
    regionNumber: item.stageNumber,
    regionName: item.stageName,
    actNumber,
    actName,
    difficulty,
    title: item.title,
    subtitle: `${item.stageName} · Lesson ${item.lessonNumber}`,
    durationMinutes,
    xpReward: item.xpReward,
    isBoss,
    ...(isFinal ? { isFinalPerformance: true } : {}),
    ...(isBoss
      ? {
          bossTitle: isFinal
            ? `${PIANO_FINAL_ACHIEVEMENT.title} — Lesson 100 Capstone`
            : `Stage ${item.stageNumber} Assessment`,
        }
      : {}),
    concept: item.mainObjective,
    mentorDialogue: item.shortInstruction,
    practiceTarget: item.passCriteria,
    targetBpm: item.defaultBpm ?? 72,
    passingAccuracy: item.lessonNumber >= 61 ? 88 : item.lessonNumber >= 31 ? 84 : 80,
    pedagogy: {
      learningObjective: item.mainObjective,
      stepByStepExplanation: item.sessionPlan.map((s) => `${s.minutes} min — ${s.activity}`),
      instrumentDemonstration: `Listen to the acoustic piano demonstration for ${item.title} and follow the highlighted keys and standard 1–5 fingerings.`,
      practicalExercise: item.shortInstruction,
      commonMistakesAndCorrections: [
        {
          mistake: 'Rushing through notes with flat fingers or uneven pulse.',
          correction: 'Keep rounded fingers, count steadily, and play slowly enough for clean accuracy.',
        },
      ],
      guidedPractice: `Notation: ${item.notationTopic}`,
      independentPractice: `Home practice (15–20 min daily): ${item.homePractice}`,
      shortAssessment: item.passCriteria,
      completionCriteria: item.passCriteria,
      mediaStatus: 'interactive_synth_demo',
    },
  };
}

export const PIANO_KINGDOM_CONFIG: MusicalKingdomConfig = {
  id: 'piano_kingdom',
  instrument: 'keyboard',
  name: 'Piano Kingdom',
  tagline: 'The Musical Flower Kingdom',
  subtitle:
    'Complete 10-Stage, 100-Lesson Acoustic Piano Curriculum — from first notes on the grand staff to concert artistry and VIBEX – PIANO MASTERY.',
  mentor: 'vibe',
  mentorName: 'Vibe',
  mentorTitle: 'Keyboard & Piano AI Mentor',
  palette: {
    primary: '#F9C30C', // Primary yellow
    secondary: '#DE85B9', // Pink
    accent: '#6792E0', // Blue
    dark: '#886196', // Purple
    light: '#F68586', // Coral
    highlight: '#7EA758', // Green
    pathColor: '#F9C30C',
    streamColor: '#6792E0',
    groundColors: ['#7EA758', '#5b823e', '#3f5c29'],
    officialHexes: {
      primaryYellow: '#F9C30C',
      coral: '#F68586',
      pink: '#DE85B9',
      purple: '#886196',
      blue: '#6792E0',
      green: '#7EA758',
    },
  },
  regions: PIANO_REGIONS,
  lessons: PIANO_BEGINNER_LESSONS.map(toKingdomLesson),
  nodeCoordinates: NODE_COORDINATES,
  nodeStyle: {
    shape: 'piano_key',
    accentBorder: '#F9C30C',
    numberColor: '#b45309',
    decorSymbol: '🎹',
  },
};
