/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicalKingdomConfig } from '../../types/kingdomAdventure';
import {
  ALL_GUITAR_CURRICULUM_LESSONS,
  GUITAR_STAGE_ROADMAPS,
} from '../guitarKingdomCurriculum';

const STAGE_LESSON_IDS = {
  beginner: ALL_GUITAR_CURRICULUM_LESSONS.filter((l) => l.stage === 'beginner').map((l) => l.id),
  intermediate: ALL_GUITAR_CURRICULUM_LESSONS.filter((l) => l.stage === 'intermediate').map((l) => l.id),
  advanced: ALL_GUITAR_CURRICULUM_LESSONS.filter((l) => l.stage === 'advanced').map((l) => l.id),
  mastery: ALL_GUITAR_CURRICULUM_LESSONS.filter((l) => l.stage === 'mastery').map((l) => l.id),
  artist: ALL_GUITAR_CURRICULUM_LESSONS.filter((l) => l.stage === 'artist').map((l) => l.id),
};

export const GUITAR_GROVE_CONFIG: MusicalKingdomConfig = {
  id: 'guitar_grove',
  instrument: 'guitar',
  name: 'Guitar Grove',
  tagline: 'The Enchanted Musical Forest',
  subtitle:
    'Progress across 50 lessons through Beginner foundations, Intermediate fretboard mastery, Advanced technique, Masterclass artistry, and Professional Artist portfolio mastery.',
  mentor: 'vibe',
  mentorName: 'Vibe',
  mentorTitle: 'Acoustic Guitar AI Mentor',
  palette: {
    primary: '#64A0F1',
    secondary: '#ECB0EB',
    accent: '#C3F79F',
    dark: '#2371BA',
    light: '#987FD5',
    highlight: '#4A9082',
    pathColor: '#ECB0EB',
    streamColor: '#64A0F1',
    groundColors: ['#2371BA', '#1c558c', '#13395e'],
    officialHexes: {
      lavenderPink: '#ECB0EB',
      purple: '#987FD5',
      skyBlue: '#64A0F1',
      deepBlue: '#2371BA',
      teal: '#4A9082',
      limeGreen: '#C3F79F',
    },
  },
  nodeStyle: {
    shape: 'fretboard_pick',
    accentBorder: '#C3F79F',
    numberColor: '#FFFFFF',
    decorSymbol: '🎸',
  },
  nodeCoordinates: [
    { x: 320, y: 9800 },
    ...ALL_GUITAR_CURRICULUM_LESSONS.map((_l, idx) => ({
      x: idx % 2 === 0 ? 320 : 680,
      y: 9600 - idx * 180,
    })),
  ],
  regions: [
    {
      regionNumber: 1,
      id: 'guitar_stage_beginner',
      name: GUITAR_STAGE_ROADMAPS[0].name,
      subtitle: GUITAR_STAGE_ROADMAPS[0].goal,
      description: GUITAR_STAGE_ROADMAPS[0].topics.join(' • '),
      icon: '🎸',
      accentColor: '#C3F79F',
      bossTitle: 'Beginner Stage Completion',
      bossSkill: 'Open chords, strumming, riffs, barre chords, Position 1 pentatonic & beginner songs',
      targetY: 8700,
      lessonIds: STAGE_LESSON_IDS.beginner,
    },
    {
      regionNumber: 2,
      id: 'guitar_stage_intermediate',
      name: GUITAR_STAGE_ROADMAPS[1].name,
      subtitle: GUITAR_STAGE_ROADMAPS[1].goal,
      description: GUITAR_STAGE_ROADMAPS[1].topics.join(' • '),
      icon: '🌲',
      accentColor: '#987FD5',
      bossTitle: 'Intermediate Stage Completion',
      bossSkill: '5 pentatonic positions, major scale, barre/7th/sus/slash chords, Travis picking & ear training',
      targetY: 6900,
      lessonIds: STAGE_LESSON_IDS.intermediate,
    },
    {
      regionNumber: 3,
      id: 'guitar_stage_advanced',
      name: GUITAR_STAGE_ROADMAPS[2].name,
      subtitle: GUITAR_STAGE_ROADMAPS[2].goal,
      description: GUITAR_STAGE_ROADMAPS[2].topics.join(' • '),
      icon: '✨',
      accentColor: '#F472B6',
      bossTitle: 'VIBEX – ADVANCED GUITARIST',
      bossSkill: 'Modes, arpeggios, expressive bends/legato, sweep picking, tapping, chord melody, arrangement & performance',
      targetY: 5100,
      lessonIds: STAGE_LESSON_IDS.advanced,
    },
    {
      regionNumber: 4,
      id: 'guitar_stage_mastery',
      name: GUITAR_STAGE_ROADMAPS[3].name,
      subtitle: GUITAR_STAGE_ROADMAPS[3].goal,
      description: GUITAR_STAGE_ROADMAPS[3].topics.join(' • '),
      icon: '👑',
      accentColor: '#FDE047',
      bossTitle: 'VIBEX – GUITAR MASTERY',
      bossSkill:
        'Modal interchange, economy/hybrid picking, odd meters, tone shaping, recording, collaboration, transcription, EP composition & final recital',
      targetY: 3300,
      lessonIds: STAGE_LESSON_IDS.mastery,
    },
    {
      regionNumber: 5,
      id: 'guitar_stage_artist',
      name: GUITAR_STAGE_ROADMAPS[4].name,
      subtitle: GUITAR_STAGE_ROADMAPS[4].goal,
      description: GUITAR_STAGE_ROADMAPS[4].topics.join(' • '),
      icon: '🌟',
      accentColor: '#38BDF8',
      bossTitle: 'VIBEX – INDEPENDENT GUITAR ARTIST',
      bossSkill:
        'Solo chord melody, string skipping, legato/tapping, multi-inversion sweeps, jazz comping, outside playing, metric modulation, studio sessions, teaching & capstone portfolio',
      targetY: 1400,
      lessonIds: STAGE_LESSON_IDS.artist,
    },
  ],
  lessons: ALL_GUITAR_CURRICULUM_LESSONS.map((l, idx) => {
    const regionNumber =
      l.stage === 'beginner'
        ? 1
        : l.stage === 'intermediate'
        ? 2
        : l.stage === 'advanced'
        ? 3
        : l.stage === 'mastery'
        ? 4
        : 5;
    const regionId =
      l.stage === 'beginner'
        ? 'guitar_stage_beginner'
        : l.stage === 'intermediate'
        ? 'guitar_stage_intermediate'
        : l.stage === 'advanced'
        ? 'guitar_stage_advanced'
        : l.stage === 'mastery'
        ? 'guitar_stage_mastery'
        : 'guitar_stage_artist';
    const isBoss = [10, 20, 30, 40, 50].includes(l.lessonNumber);
    const bossTitle =
      l.lessonNumber === 10
        ? 'Beginner Stage Completion'
        : l.lessonNumber === 20
        ? 'Intermediate Stage Completion'
        : l.lessonNumber === 30
        ? 'VIBEX – ADVANCED GUITARIST'
        : l.lessonNumber === 40
        ? 'VIBEX – GUITAR MASTERY'
        : l.lessonNumber === 50
        ? 'VIBEX – INDEPENDENT GUITAR ARTIST'
        : undefined;
    return {
      id: l.id,
      instrument: 'guitar' as const,
      kingdomId: 'guitar_grove',
      lessonNumber: l.lessonNumber,
      regionId,
      regionNumber,
      regionName: GUITAR_STAGE_ROADMAPS[regionNumber - 1].name,
      title: l.title,
      subtitle: l.objective,
      xpReward: 50 + idx * 10,
      durationMinutes: 10 + (idx % 3) * 5,
      difficulty:
        l.stage === 'mastery' || l.stage === 'artist' ? ('advanced' as const) : l.stage,
      concept: l.teach[0] || l.objective,
      notes: l.exercises[0]?.notes.map((n) => n.name) ?? ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'],
      practiceTarget: l.completionTest,
      aiPrompt: l.objective,
      mentorDialogue: l.objective,
      targetBpm: l.exercises[0]?.tempoBpm ?? 60,
      passingAccuracy: 80,
      bossTitle,
      rewardBadge:
        l.lessonNumber === 50
          ? 'VIBEX – INDEPENDENT GUITAR ARTIST'
          : l.lessonNumber === 40
          ? 'VIBEX – GUITAR MASTERY'
          : l.lessonNumber === 30
          ? 'VIBEX – ADVANCED GUITARIST'
          : `Guitar Lesson ${l.lessonNumber}`,
      isBoss,
      isFinalPerformance: l.lessonNumber === 50,
      position: {
        x: idx % 2 === 0 ? 320 : 680,
        y: 9600 - idx * 180,
      },
    };
  }),
};
