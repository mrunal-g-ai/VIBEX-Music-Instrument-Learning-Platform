/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Official VIBEX Cherry Blossom Lesson Colour Palette — Single Source of Truth
 * Applied strictly across Guitar, Piano, Violin, and Bansuri lesson screens.
 */

export const CHERRY_BLOSSOM_LESSON_PALETTE = {
  clematis: '#A382F9',
  purpleUrnOrchid: '#C068BA',
  lupine: '#C484C3',
  lilac: '#AB0F14',
  cherryBlossom: '#690207',
  jasmine: '#F8F1F8',
} as const;

export const CHERRY_BLOSSOM_LESSON_TOKENS = {
  // Soft Cherry Blossom atmospheric lesson background (Jasmine base + Clematis, Purple Urn Orchid & Lupine tints)
  lessonBg:
    'radial-gradient(circle at 12% 14%, rgba(163, 130, 249, 0.22) 0%, transparent 46%), radial-gradient(circle at 88% 18%, rgba(192, 104, 186, 0.20) 0%, transparent 44%), radial-gradient(circle at 52% 92%, rgba(196, 132, 195, 0.18) 0%, transparent 50%), linear-gradient(180deg, #F8F1F8 0%, #F4E9F6 55%, #F8F1F8 100%)',

  // Primary & secondary gradients
  primaryGradient: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)',
  secondaryGradient: 'linear-gradient(135deg, rgba(196, 132, 195, 0.24) 0%, #F8F1F8 100%)',
  primaryBtnShadow: '0 8px 20px rgba(163, 130, 249, 0.34)',

  // Surfaces & borders
  cardBg: '#F8F1F8',
  cardBgLight: 'rgba(255, 252, 255, 0.94)',
  secondaryPanelBg: 'rgba(248, 241, 248, 0.92)',
  cardBorder: 'rgba(196, 132, 195, 0.42)',
  cardShadow: '0 12px 28px rgba(105, 2, 7, 0.08), 0 2px 8px rgba(163, 130, 249, 0.12)',

  // Readable typography on Jasmine
  headingText: '#690207',
  mutedText: '#7D3B62',

  // Semantic indicators
  progressPrimary: '#C068BA',
  progressSecondary: '#A382F9',
  errorAccent: '#AB0F14',
  successAccent: '#2E8B57',
} as const;
