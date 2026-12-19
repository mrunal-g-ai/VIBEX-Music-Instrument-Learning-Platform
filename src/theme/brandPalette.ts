/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Official VIBEX 6-Colour Brand Palette — Single Source of Truth
 * Used consistently across Home, Map, Practice, Songs, Profile, and all Lesson screens.
 */

export const VIBEX_BRAND_PALETTE = {
  dustyRed: '#F4607B',
  dreamcicle: '#F99E85',
  dandelion: '#F6D781',
  springGreen: '#78C681',
  blueLagoon: '#5A9AD6',
  plumPurple: '#594EAD',
} as const;

export const VIBEX_BRAND_TOKENS = {
  // Primary brand roles
  sidebarBg: '#594EAD',
  sidebarBgLight: '#6559BE',
  sidebarBgDeep: '#4B4196',
  activeNavGradient: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
  primaryBtnGradient: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
  primaryBtnShadow: '0 8px 20px rgba(244, 96, 123, 0.34)',

  // Unified global atmospheric background & hero gradient (Plum Purple, Blue Lagoon, soft lavender, Dreamcicle & Dandelion tints)
  heroGradient:
    'linear-gradient(145deg, #594EAD 0%, #6B62BF 42%, #5A9AD6 82%, #8EBCE6 100%)',
  homeCanvasBg:
    'radial-gradient(circle at 12% 18%, rgba(90, 154, 214, 0.14) 0%, transparent 48%), radial-gradient(circle at 88% 24%, rgba(249, 158, 133, 0.14) 0%, transparent 46%), radial-gradient(circle at 52% 90%, rgba(246, 215, 129, 0.18) 0%, transparent 52%), linear-gradient(180deg, #F5F2FC 0%, #F2EEFA 55%, #F8F3FA 100%)',
  appCanvasBg:
    'radial-gradient(circle at 12% 18%, rgba(90, 154, 214, 0.14) 0%, transparent 48%), radial-gradient(circle at 88% 24%, rgba(249, 158, 133, 0.14) 0%, transparent 46%), radial-gradient(circle at 52% 90%, rgba(246, 215, 129, 0.18) 0%, transparent 52%), linear-gradient(180deg, #F5F2FC 0%, #F2EEFA 55%, #F8F3FA 100%)',
  blueLagoonSectionBg:
    'radial-gradient(circle at 86% 14%, rgba(249, 158, 133, 0.24) 0%, transparent 42%), radial-gradient(circle at 12% 88%, rgba(89, 78, 173, 0.30) 0%, transparent 50%), linear-gradient(155deg, #7AB5E8 0%, #5A9AD6 48%, #4A87C4 82%, #594EAD 100%)',

  // Card surfaces & typography
  cardBg: 'rgba(255, 255, 255, 0.95)',
  cardBgSoft: 'rgba(245, 242, 252, 0.94)',
  cardBorder: 'rgba(89, 78, 173, 0.13)',
  cardShadow: '0 12px 28px rgba(89, 78, 173, 0.10), 0 2px 6px rgba(89, 78, 173, 0.05)',
  headingText: '#594EAD',
  mutedText: '#6B6396',

  // Dark interactive studio surface (deep Plum Purple)
  darkStudioBg: 'linear-gradient(160deg, #3D347A 0%, #4B4196 55%, #594EAD 100%)',

  // Semantic indicators
  overallProgress: '#594EAD',
  streakIndicator: '#F4607B',
  minutesIndicator: '#5A9AD6',
  completedLessons: '#78C681',
  achievementHighlight: '#F6D781',
} as const;
