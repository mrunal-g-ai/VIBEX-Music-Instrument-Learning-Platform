/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from './vibex';

export type MentorId = 'vibe' | 'echo';

export type VibeExpression =
  | 'happy'
  | 'excited'
  | 'talking'
  | 'winking'
  | 'focused'
  | 'surprised'
  | 'thinking'
  | 'encouraging'
  | 'cheerful'
  | 'calm';

export type EchoExpression =
  | 'happy'
  | 'confident'
  | 'talking'
  | 'smiling'
  | 'focused'
  | 'surprised'
  | 'thinking'
  | 'encouraging'
  | 'winking'
  | 'calm';

export type MentorChibiAction =
  | 'listening'
  | 'playing'
  | 'encouraging'
  | 'explaining'
  | 'celebrating';

export interface MentorCharacterProfile {
  id: MentorId;
  name: string;
  gender: 'female' | 'male';
  roleTitle: string;
  assignedInstruments: InstrumentType[];
  personalityTraits: string[];
  bio: string;

  // Visual appearance specification from official reference sheet
  appearance: {
    hairStyle: string;
    hairColor: string;
    accessories: string;
    eyes: string;
    outfit: string;
    trousers: string;
    footwear: string;
    colorPalette: string[];
  };

  // Image assets cropped from authoritative reference sheet
  assets: {
    referenceSheet: string;
    frontView: string;
    threeQuarterView: string;
    portrait: string;
    expressions: Record<string, string>;
    chibis: Record<MentorChibiAction, string>;
  };

  // Generation prompt baseline for video & image synthesis
  consistencyPromptBaseline: string;
}

export const VIBE_MENTOR_PROFILE: MentorCharacterProfile = {
  id: 'vibe',
  name: 'Vibe',
  gender: 'female',
  roleTitle: 'Female AI Music Mentor',
  assignedInstruments: ['keyboard', 'guitar'],
  personalityTraits: ['Friendly', 'Energetic', 'Encouraging', 'Knowledgeable', 'Cheerful', 'Calm & Positive'],
  bio: 'Friendly, energetic and supportive AI mentor who makes learning music fun, easy and personal. She teaches Piano and Guitar with upbeat enthusiasm, guiding and celebrating your progress at every step.',
  appearance: {
    hairStyle: 'Short layered bob with gentle waves',
    hairColor: 'Dark navy-blue with subtle indigo highlights',
    accessories: 'Geometric golden-orange hair clip on the left temple, triangle pendant necklace',
    eyes: 'Large expressive warm amber-brown eyes with bright highlights',
    outfit: 'Cream, black and orange cropped hooded jacket with black undershirt, geometric triangle logo on sleeve and back',
    trousers: 'Dark charcoal-black relaxed cargo pants with vibrant orange/yellow utility straps',
    footwear: 'White, cream and black athletic sneakers with yellow/orange accents',
    colorPalette: ['#1E2238', '#F59E0B', '#FDF8F0', '#18181B', '#F97316'],
  },
  assets: {
    referenceSheet: '/assets/characters/vibex-mentor-reference.png',
    frontView: '/assets/characters/vibe-front.png',
    threeQuarterView: '/assets/characters/vibe-34.png',
    portrait: '/assets/characters/vibe-portrait.png',
    expressions: {
      happy: '/assets/characters/vibe-expr-happy.png',
      excited: '/assets/characters/vibe-expr-excited.png',
      talking: '/assets/characters/vibe-expr-talking.png',
      winking: '/assets/characters/vibe-expr-winking.png',
      focused: '/assets/characters/vibe-expr-focused.png',
      surprised: '/assets/characters/vibe-expr-surprised.png',
      thinking: '/assets/characters/vibe-expr-thinking.png',
      encouraging: '/assets/characters/vibe-expr-encouraging.png',
      cheerful: '/assets/characters/vibe-expr-cheerful.png',
      calm: '/assets/characters/vibe-expr-calm.png',
    },
    chibis: {
      listening: '/assets/characters/vibe-chibi-listening.png',
      playing: '/assets/characters/vibe-chibi-playing.png',
      encouraging: '/assets/characters/vibe-chibi-encouraging.png',
      explaining: '/assets/characters/vibe-chibi-explaining.png',
      celebrating: '/assets/characters/vibe-chibi-celebrating.png',
    },
  },
  consistencyPromptBaseline:
    'Vibe from VIBEX: Official female AI music mentor, youthful anime-proportioned style. Short dark navy-blue layered bob hair with subtle indigo sheen, small golden-orange triangle hairpin on left side. Large warm, expressive amber-brown eyes, lively open smile. Wearing a cream, black and orange cropped hooded studio jacket over a dark undershirt with a small gold pendant necklace, dark cargo trousers with yellow-orange utility accent straps, white/orange sneakers. Friendly, energetic, elite conservatory instructor.',
};

export const ECHO_MENTOR_PROFILE: MentorCharacterProfile = {
  id: 'echo',
  name: 'Echo',
  gender: 'male',
  roleTitle: 'Male AI Music Mentor',
  assignedInstruments: ['violin', 'bansuri'],
  personalityTraits: ['Calm', 'Confident', 'Supportive', 'Knowledgeable', 'Approachable', 'Patient'],
  bio: 'Calm, cool and inspiring AI mentor who guides you with confidence. He teaches Violin and Bansuri, explaining concepts clearly with practical tips and patient precision.',
  appearance: {
    hairStyle: 'Short slightly tousled dark navy-blue anime cut',
    hairColor: 'Dark navy-blue with subtle cerulean highlights',
    accessories: 'Black and orange studio monitor headphones worn comfortably around the neck',
    eyes: 'Warm, thoughtful, expressive hazel-brown eyes',
    outfit: 'Cream and black athletic jacket with vibrant orange interior lining and accents, dark inner tee with gold pendant',
    trousers: 'Dark cargo pants with orange side utility straps',
    footwear: 'Modern white and orange athletic street sneakers',
    colorPalette: ['#172033', '#F59E0B', '#FDF8F0', '#111827', '#06B6D4'],
  },
  assets: {
    referenceSheet: '/assets/characters/vibex-mentor-reference.png',
    frontView: '/assets/characters/echo-front.png',
    threeQuarterView: '/assets/characters/echo-34.png',
    portrait: '/assets/characters/echo-portrait.png',
    expressions: {
      happy: '/assets/characters/echo-expr-happy.png',
      confident: '/assets/characters/echo-expr-confident.png',
      talking: '/assets/characters/echo-expr-talking.png',
      smiling: '/assets/characters/echo-expr-smiling.png',
      focused: '/assets/characters/echo-expr-focused.png',
      surprised: '/assets/characters/echo-expr-surprised.png',
      thinking: '/assets/characters/echo-expr-thinking.png',
      encouraging: '/assets/characters/echo-expr-encouraging.png',
      winking: '/assets/characters/echo-expr-winking.png',
      calm: '/assets/characters/echo-expr-calm.png',
    },
    chibis: {
      listening: '/assets/characters/echo-chibi-listening.png',
      playing: '/assets/characters/echo-chibi-playing.png',
      explaining: '/assets/characters/echo-chibi-explaining.png',
      encouraging: '/assets/characters/echo-chibi-encouraging.png',
      celebrating: '/assets/characters/echo-chibi-celebrating.png',
    },
  },
  consistencyPromptBaseline:
    'Echo from VIBEX: Official male AI music mentor, youthful anime-proportioned style. Short tousled dark navy-blue hair with subtle cerulean sheen. Warm, calm, confident hazel-brown eyes, reassuring smile. Black and orange studio headphones resting around his neck. Wearing a cream, black and orange bomber/hooded studio jacket over a dark t-shirt with gold pendant, dark cargo trousers with orange utility straps, white/orange sneakers. Calm, patient, master classical instructor.',
};
