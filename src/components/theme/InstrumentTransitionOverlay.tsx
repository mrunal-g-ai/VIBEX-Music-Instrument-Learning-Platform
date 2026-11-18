/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useInstrument } from '../../contexts/InstrumentContext';
import { VIBEX_SIX_COLOR_SWATCHES } from '../../theme/instrumentThemes';
import { Sparkles } from 'lucide-react';

export const InstrumentTransitionOverlay: React.FC = () => {
  const { isTransitioning, transitionTheme, theme } = useInstrument();

  if (!isTransitioning) return null;

  const currentTheme = transitionTheme || theme;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in duration-200"
      style={{
        backgroundColor: `${currentTheme.palette.bgMain}EB`,
      }}
    >
      <div
        className="clay-card relative max-w-sm w-full p-8 rounded-3xl border flex flex-col items-center text-center gap-4 shadow-2xl animate-in zoom-in-95 duration-300"
        style={{
          backgroundColor: currentTheme.palette.bgCard,
          borderColor: currentTheme.palette.borderMedium,
        }}
      >
        <div
          className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-30 pointer-events-none"
          style={{ backgroundColor: currentTheme.palette.primary }}
        />

        {/* Instrument Icon & Mentor Chip */}
        <div className="relative">
          <div
            className="clay-pill w-20 h-20 rounded-2xl flex items-center justify-center text-4xl border"
            style={{
              backgroundColor: currentTheme.palette.bgSurface,
              borderColor: currentTheme.palette.borderMedium,
            }}
          >
            {currentTheme.icon}
          </div>
          <span
            className="absolute -bottom-2 -right-2 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold shadow-md"
            style={{
              backgroundColor: currentTheme.palette.primary,
              color: currentTheme.palette.textInverse,
            }}
          >
            {currentTheme.mentorName}
          </span>
        </div>

        {/* Kingdom & Title */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" style={{ color: currentTheme.palette.primary }} />
            <span
              className="text-xs font-mono font-bold uppercase tracking-widest"
              style={{ color: currentTheme.palette.primary }}
            >
              Entering Musical World
            </span>
          </div>
          <h2
            className="text-2xl font-black tracking-tight"
            style={{ color: currentTheme.palette.textPrimary }}
          >
            {currentTheme.kingdomName}
          </h2>
          <p
            className="text-xs mt-1 leading-relaxed font-medium"
            style={{ color: currentTheme.palette.textMuted }}
          >
            {currentTheme.tagline}
          </p>
        </div>

        {/* Official 6-Colour VIBEX Brand Palette Stripe */}
        <div className="flex items-center gap-1.5 pt-2">
          {VIBEX_SIX_COLOR_SWATCHES.map((swatch) => (
            <span
              key={swatch.name}
              className="w-4 h-1.5 rounded-full"
              style={{ backgroundColor: swatch.hex }}
              title={swatch.name}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
