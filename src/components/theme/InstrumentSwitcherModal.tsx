/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useInstrument } from '../../contexts/InstrumentContext';
import { InstrumentType } from '../../types/vibex';
import { getAllInstrumentThemes } from '../../theme/instrumentThemes';
import { X, Check, Sparkles } from 'lucide-react';

interface InstrumentSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InstrumentSwitcherModal: React.FC<InstrumentSwitcherModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { activeInstrument, setActiveInstrument, theme } = useInstrument();
  const allThemes = getAllInstrumentThemes();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative max-w-lg w-full rounded-3xl border p-6 flex flex-col gap-6 shadow-2xl animate-in zoom-in-95 duration-200"
        style={{
          backgroundColor: theme.palette.bgCard,
          borderColor: theme.palette.borderMedium,
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl" style={{ backgroundColor: theme.palette.bgSurface }}>
              <Sparkles className="w-4 h-4" style={{ color: theme.palette.primary }} />
            </span>
            <div>
              <h2 className="text-lg font-black text-white">Choose Your Instrument</h2>
              <p className="text-xs" style={{ color: theme.palette.textMuted }}>
                Switching transforms the entire visual world, curriculum, and mentor.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-neutral-400 hover:text-white transition-colors"
            style={{ backgroundColor: `${theme.palette.bgSurface}80` }}
          >
            <X className="w-5 h-5" />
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
                  setActiveInstrument(instTheme.id);
                  onClose();
                }}
                className={`relative p-4 rounded-2xl border text-left flex flex-col gap-3 transition-all hover:scale-[1.02] cursor-pointer ${
                  isSelected ? 'ring-2' : ''
                }`}
                style={{
                  backgroundColor: isSelected ? p.bgSurface : p.bgCard,
                  borderColor: isSelected ? p.primary : p.borderSubtle,
                  boxShadow: isSelected ? `0 8px 24px -4px ${p.glow}` : undefined,
                }}
              >
                {/* Active Checkmark Pill */}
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

                {/* Top: Icon + Name */}
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{instTheme.icon}</span>
                  <div>
                    <h3 className="font-extrabold text-sm text-white">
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

                {/* Mentor & Tagline */}
                <div className="text-xs leading-snug" style={{ color: p.textMuted }}>
                  <span className="font-semibold text-white/90">Mentor: {instTheme.mentorName}</span>
                  <p className="line-clamp-1 text-[11px] mt-0.5">{instTheme.tagline}</p>
                </div>

                {/* Palette Color Swatch */}
                <div className="flex items-center gap-1.5 pt-1 mt-auto border-t" style={{ borderColor: p.borderSubtle }}>
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.primary }} title="Primary" />
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.secondary }} title="Secondary" />
                  {p.blue && <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.blue }} />}
                  {p.accentBlue && <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.accentBlue }} />}
                  {p.accentPurple && <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.accentPurple }} />}
                  {p.salmon && <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.salmon }} />}
                  {p.natureGreen && <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.natureGreen }} />}
                  {p.lightPink && <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.lightPink }} />}
                  {p.earthBrown && <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.earthBrown }} />}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
