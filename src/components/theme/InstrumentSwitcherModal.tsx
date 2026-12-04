/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useInstrument } from '../../contexts/InstrumentContext';
import { getAllInstrumentThemes, VIBEX_SIX_COLOR_SWATCHES } from '../../theme/instrumentThemes';
import { X, Check, Sparkles } from 'lucide-react';

interface InstrumentSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InstrumentSwitcherModal: React.FC<InstrumentSwitcherModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { activeInstrument, changeInstrumentFromProfile, theme } = useInstrument();
  const allThemes = getAllInstrumentThemes();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D2654]/45 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="clay-card relative max-w-lg w-full rounded-3xl border p-6 flex flex-col gap-6 shadow-2xl animate-in zoom-in-95 duration-200"
        style={{
          backgroundColor: theme.palette.bgMain,
          borderColor: theme.palette.borderMedium,
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span
              className="clay-pill p-2.5 rounded-2xl border"
              style={{
                backgroundColor: theme.palette.bgCard,
                borderColor: theme.palette.borderSubtle,
              }}
            >
              <Sparkles className="w-4 h-4" style={{ color: theme.palette.primary }} />
            </span>
            <div>
              <h2 className="text-lg font-black" style={{ color: theme.palette.textPrimary }}>
                Choose Your Musical World
              </h2>
              <p className="text-xs font-medium" style={{ color: theme.palette.textMuted }}>
                Loads only the selected instrument world, curriculum, and mentor.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="clay-pill p-2 rounded-full transition-transform hover:scale-105"
            style={{
              backgroundColor: theme.palette.bgCard,
              color: theme.palette.textPrimary,
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Instrument Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {allThemes.map((instTheme) => {
            const isSelected = instTheme.id === activeInstrument;
            const p = instTheme.palette;

            return (
              <button
                key={instTheme.id}
                onClick={() => {
                  void changeInstrumentFromProfile(instTheme.id);
                  onClose();
                }}
                className={`clay-card relative p-4 rounded-2xl border text-left flex flex-col gap-3 transition-all hover:scale-[1.02] cursor-pointer ${
                  isSelected ? 'ring-2 ring-[#F4607B]' : ''
                }`}
                style={{
                  backgroundColor: isSelected ? p.bgSurface : p.bgCard,
                  borderColor: isSelected ? p.primary : p.borderSubtle,
                }}
              >
                {isSelected && (
                  <span
                    className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold flex items-center gap-1 shadow-sm"
                    style={{
                      backgroundColor: p.primary,
                      color: p.textInverse,
                    }}
                  >
                    <Check className="w-3 h-3" />
                    <span>ACTIVE</span>
                  </span>
                )}

                <div className="flex items-center gap-3">
                  <span className="text-3xl">{instTheme.icon}</span>
                  <div>
                    <h3 className="font-black text-sm" style={{ color: p.textPrimary }}>
                      {instTheme.name}
                    </h3>
                    <span
                      className="text-[11px] font-mono font-bold block"
                      style={{ color: p.primary }}
                    >
                      {instTheme.kingdomName}
                    </span>
                  </div>
                </div>

                <div className="text-xs leading-snug" style={{ color: p.textMuted }}>
                  <span className="font-bold" style={{ color: p.secondary }}>
                    Mentor: {instTheme.mentorName}
                  </span>
                  <p className="line-clamp-2 text-[11px] mt-0.5">{instTheme.tagline}</p>
                </div>

                {/* Official 6-Colour Unified Brand Swatches */}
                <div
                  className="flex items-center gap-1.5 pt-2 mt-auto border-t"
                  style={{ borderColor: p.borderSubtle }}
                >
                  {VIBEX_SIX_COLOR_SWATCHES.map((swatch) => (
                    <span
                      key={swatch.name}
                      className="w-3 h-3 rounded-full shadow-xs"
                      style={{ backgroundColor: swatch.hex }}
                      title={`${swatch.name} (${swatch.hex})`}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
