/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../types/vibex';
import { InstrumentTheme } from '../types/theme';

/**
 * PIANO KINGDOM THEME
 * Mentor: Vibe
 * Official Palette:
 * Primary: #F9C30C (Yellow)
 * Secondary: #F68586 (Coral)
 * Accent Pink: #DE85B9
 * Deep Purple: #886196
 * Blue: #6792E0
 * Nature Green: #7EA758
 */
export const PIANO_THEME: InstrumentTheme = {
  id: 'keyboard',
  name: 'Piano',
  icon: '🎹',
  kingdomId: 'piano_kingdom',
  kingdomName: 'Piano Kingdom',
  tagline: 'Step across enchanted keys to the Grand Piano Castle',
  mentor: 'vibe',
  mentorName: 'Vibe',
  mentorRole: 'Your AI Piano Mentor',
  mentorAvatar: '/assets/characters/vibe-portrait.png',
  mentorChibi: '/assets/characters/vibe-chibi.png',
  mentorTagline: 'Friendly, energetic and supportive. Let’s make the keys sing! ♫',
  palette: {
    primary: '#F9C30C',
    secondary: '#F68586',
    accentPink: '#DE85B9',
    deepPurple: '#886196',
    blue: '#6792E0',
    natureGreen: '#7EA758',

    bgMain: '#100D1B',
    bgCard: '#1A152B',
    bgSurface: '#241D3B',
    bgSurfaceHover: '#2E254C',
    bgSurfaceActive: '#3B3060',

    textPrimary: '#FFFDF7',
    textSecondary: '#F7E7CD',
    textMuted: '#B9AECF',
    textInverse: '#140E02',

    borderSubtle: '#88619633', // 20% opacity
    borderMedium: '#88619666', // 40% opacity
    borderFocus: '#F9C30C',

    success: '#7EA758',
    warning: '#F9C30C',
    error: '#F68586',
    info: '#6792E0',

    glow: 'rgba(249, 195, 12, 0.25)',
    accentGradient: 'linear-gradient(135deg, #F9C30C 0%, #F68586 50%, #DE85B9 100%)',
    cardGradient: 'linear-gradient(145deg, #1A152B 0%, #120E1E 100%)',
  },
  buttons: {
    primaryBg: '#F9C30C',
    primaryText: '#1A1201',
    primaryHoverBg: '#E5B107',
    primaryShadow: '0 8px 24px -4px rgba(249, 195, 12, 0.35)',
    secondaryBg: '#241D3B',
    secondaryText: '#FFFDF7',
    secondaryBorder: '#88619666',
    secondaryHoverBg: '#2E254C',
  },
  cards: {
    bg: '#1A152B',
    border: '#88619640',
    hoverBorder: '#F9C30C80',
    shadow: '0 12px 32px -8px rgba(16, 13, 27, 0.65)',
  },
  navigation: {
    bg: '#141022F2',
    border: '#88619633',
    activeColor: '#F9C30C',
    inactiveColor: '#B9AECF',
  },
  environmentName: 'Floral Waterfalls & Grand Piano Castle',
  environmentDescription: 'A lush fantasy kingdom of blossoming musical flora, piano-key bridges, and water lilies.',
};

/**
 * GUITAR GROVE THEME
 * Mentor: Vibe
 * Official Palette:
 * Primary: #ECB0EB (Lavender Pink)
 * Secondary: #987FD5 (Purple)
 * Accent Blue: #64A0F1
 * Deep Blue: #2371BA
 * Teal: #4A9082
 * Nature Green: #C3F79F
 */
export const GUITAR_THEME: InstrumentTheme = {
  id: 'guitar',
  name: 'Guitar',
  icon: '🎸',
  kingdomId: 'guitar_grove',
  kingdomName: 'Guitar Grove',
  tagline: 'Strum through enchanted woodlands to the Concert Stage',
  mentor: 'vibe',
  mentorName: 'Vibe',
  mentorRole: 'Your AI Guitar Mentor',
  mentorAvatar: '/assets/characters/vibe-portrait.png',
  mentorChibi: '/assets/characters/vibe-chibi.png',
  mentorTagline: 'Energetic rhythm guide. Keep your wrist arched and strings ringing! 🎸',
  palette: {
    primary: '#ECB0EB',
    secondary: '#987FD5',
    accentBlue: '#64A0F1',
    deepBlue: '#2371BA',
    teal: '#4A9082',
    natureGreen: '#C3F79F',

    bgMain: '#0A1020',
    bgCard: '#111A33',
    bgSurface: '#19264A',
    bgSurfaceHover: '#223464',
    bgSurfaceActive: '#2D4585',

    textPrimary: '#F6F9FF',
    textSecondary: '#D6E2FA',
    textMuted: '#94A6CB',
    textInverse: '#12091A',

    borderSubtle: '#2371BA33',
    borderMedium: '#2371BA66',
    borderFocus: '#987FD5',

    success: '#C3F79F',
    warning: '#ECB0EB',
    error: '#FF6B8B',
    info: '#64A0F1',

    glow: 'rgba(152, 127, 213, 0.28)',
    accentGradient: 'linear-gradient(135deg, #ECB0EB 0%, #987FD5 50%, #64A0F1 100%)',
    cardGradient: 'linear-gradient(145deg, #111A33 0%, #0B1224 100%)',
  },
  buttons: {
    primaryBg: '#987FD5',
    primaryText: '#FFFFFF',
    primaryHoverBg: '#866EC3',
    primaryShadow: '0 8px 24px -4px rgba(152, 127, 213, 0.35)',
    secondaryBg: '#19264A',
    secondaryText: '#F6F9FF',
    secondaryBorder: '#2371BA66',
    secondaryHoverBg: '#223464',
  },
  cards: {
    bg: '#111A33',
    border: '#2371BA40',
    hoverBorder: '#64A0F180',
    shadow: '0 12px 32px -8px rgba(10, 16, 32, 0.65)',
  },
  navigation: {
    bg: '#0E162CF2',
    border: '#2371BA33',
    activeColor: '#64A0F1',
    inactiveColor: '#94A6CB',
  },
  environmentName: 'Acoustic Canopies & Festival Concert Stage',
  environmentDescription: 'An enchanted pine forest with fretboard trees, 6-string bridges, and glowing amplifier stages.',
};

/**
 * VIOLIN VALLEY THEME
 * Mentor: Echo
 * Official Palette:
 * Primary: #3B4029 (Deep Olive)
 * Secondary: #3A3472 (Dark Indigo)
 * Accent Purple: #8A70C7 (Lavender)
 * Mauve: #B368A9
 * Rose: #E687B1
 * Light Pink: #FDCFEA
 */
export const VIOLIN_THEME: InstrumentTheme = {
  id: 'violin',
  name: 'Violin',
  icon: '🎻',
  kingdomId: 'violin_valley',
  kingdomName: 'Violin Valley',
  tagline: 'Ascend the cantabile staves to the Philharmonic Hall',
  mentor: 'echo',
  mentorName: 'Echo',
  mentorRole: 'Your AI Violin Mentor',
  mentorAvatar: '/assets/characters/echo-portrait.png',
  mentorChibi: '/assets/characters/echo-chibi.png',
  mentorTagline: 'Calm, focused, and precise. Let your bow glide with pure cantabile expression. 🎻',
  palette: {
    primary: '#3B4029',
    secondary: '#3A3472',
    accentPurple: '#8A70C7',
    mauve: '#B368A9',
    rose: '#E687B1',
    lightPink: '#FDCFEA',

    bgMain: '#10101C',
    bgCard: '#1A182C',
    bgSurface: '#24213E',
    bgSurfaceHover: '#302B52',
    bgSurfaceActive: '#3E3869',

    textPrimary: '#FDF7FA',
    textSecondary: '#FDCFEA',
    textMuted: '#AC9FBE',
    textInverse: '#14121E',

    borderSubtle: '#3A34724D',
    borderMedium: '#8A70C74D',
    borderFocus: '#8A70C7',

    success: '#A3D977',
    warning: '#E687B1',
    error: '#E06277',
    info: '#8A70C7',

    glow: 'rgba(138, 112, 199, 0.28)',
    accentGradient: 'linear-gradient(135deg, #8A70C7 0%, #B368A9 50%, #E687B1 100%)',
    cardGradient: 'linear-gradient(145deg, #1A182C 0%, #121020 100%)',
  },
  buttons: {
    primaryBg: '#8A70C7',
    primaryText: '#FFFFFF',
    primaryHoverBg: '#795EB8',
    primaryShadow: '0 8px 24px -4px rgba(138, 112, 199, 0.35)',
    secondaryBg: '#24213E',
    secondaryText: '#FDCFEA',
    secondaryBorder: '#3A347280',
    secondaryHoverBg: '#302B52',
  },
  cards: {
    bg: '#1A182C',
    border: '#3A347266',
    hoverBorder: '#8A70C780',
    shadow: '0 12px 32px -8px rgba(16, 16, 28, 0.65)',
  },
  navigation: {
    bg: '#131124F2',
    border: '#3A347240',
    activeColor: '#8A70C7',
    inactiveColor: '#AC9FBE',
  },
  environmentName: 'Twilight Pines & Philharmonic Hall',
  environmentDescription: 'An atmospheric alpine valley with arched horsehair bridges, f-hole rock spires, and acoustic shells.',
};

/**
 * BANSURI BAY THEME
 * Mentor: Echo
 * Official Palette:
 * Primary: #E7AE75 (Peach)
 * Secondary: #F6DFB3 (Wheat)
 * Accent: #FAD6D3 (Misty Rose)
 * Salmon: #F28AA1
 * Earth Brown: #83513E
 */
export const BANSURI_THEME: InstrumentTheme = {
  id: 'bansuri',
  name: 'Bansuri',
  icon: '🎋',
  kingdomId: 'bansuri_bay',
  kingdomName: 'Bansuri Bay',
  tagline: 'Flow along the sacred river to the Sunset Sangeet Mandap',
  mentor: 'echo',
  mentorName: 'Echo',
  mentorRole: 'Your AI Bansuri Mentor',
  mentorAvatar: '/assets/characters/echo-portrait.png',
  mentorChibi: '/assets/characters/echo-chibi.png',
  mentorTagline: 'Deep breath control and steady swara meditation. Find the soul in every note. 🎋',
  palette: {
    primary: '#E7AE75',
    secondary: '#F6DFB3',
    accent: '#FAD6D3',
    salmon: '#F28AA1',
    earthBrown: '#83513E',

    bgMain: '#140E0B',
    bgCard: '#211813',
    bgSurface: '#30221B',
    bgSurfaceHover: '#402E24',
    bgSurfaceActive: '#543D30',

    textPrimary: '#FFF8EE',
    textSecondary: '#F6DFB3',
    textMuted: '#BD9E8A',
    textInverse: '#221208',

    borderSubtle: '#83513E40',
    borderMedium: '#83513E70',
    borderFocus: '#E7AE75',

    success: '#82C06B',
    warning: '#E7AE75',
    error: '#F28AA1',
    info: '#83513E',

    glow: 'rgba(231, 174, 117, 0.28)',
    accentGradient: 'linear-gradient(135deg, #E7AE75 0%, #F28AA1 50%, #F6DFB3 100%)',
    cardGradient: 'linear-gradient(145deg, #211813 0%, #170F0B 100%)',
  },
  buttons: {
    primaryBg: '#E7AE75',
    primaryText: '#221208',
    primaryHoverBg: '#DB9E62',
    primaryShadow: '0 8px 24px -4px rgba(231, 174, 117, 0.35)',
    secondaryBg: '#30221B',
    secondaryText: '#F6DFB3',
    secondaryBorder: '#83513E80',
    secondaryHoverBg: '#402E24',
  },
  cards: {
    bg: '#211813',
    border: '#83513E50',
    hoverBorder: '#E7AE7580',
    shadow: '0 12px 32px -8px rgba(20, 14, 11, 0.65)',
  },
  navigation: {
    bg: '#18100DF2',
    border: '#83513E40',
    activeColor: '#E7AE75',
    inactiveColor: '#BD9E8A',
  },
  environmentName: 'Bamboo Estuaries & Sunset Sangeet Mandap',
  environmentDescription: 'A tranquil Indian musical landscape of sacred golden waters, bamboo groves, and ancient stone ghats.',
};

export const INSTRUMENT_THEMES: Record<InstrumentType, InstrumentTheme> = {
  keyboard: PIANO_THEME,
  guitar: GUITAR_THEME,
  violin: VIOLIN_THEME,
  bansuri: BANSURI_THEME,
};

export function getInstrumentTheme(instrument: InstrumentType): InstrumentTheme {
  return INSTRUMENT_THEMES[instrument] || INSTRUMENT_THEMES.keyboard;
}

export function getAllInstrumentThemes(): InstrumentTheme[] {
  return [PIANO_THEME, GUITAR_THEME, VIOLIN_THEME, BANSURI_THEME];
}
