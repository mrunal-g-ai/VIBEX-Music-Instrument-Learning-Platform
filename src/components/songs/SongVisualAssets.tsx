/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { InstrumentType } from '../../types/vibex';
import { ArrangementNote } from '../../types/songs';
import { getSongGradient } from './songUiHelpers';

/**
 * Custom crafted SVG instrument icon (replaces stock system emojis in badges & headers).
 */
export const InstrumentBadgeIcon: React.FC<{
  instrument: InstrumentType;
  className?: string;
}> = ({ instrument, className = 'w-4 h-4' }) => {
  if (instrument === 'guitar') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M17.6 3.2L20.8 6.4L19.1 8.1L15.9 4.9L17.6 3.2Z"
          fill="#F6D781"
        />
        <path
          d="M15.8 5.2L18.8 8.2L13.4 13.6L10.4 10.6L15.8 5.2Z"
          fill="#F99E85"
        />
        <path
          d="M10.8 10.2C8.6 9.6 6.4 10.6 5.1 12.2C3.7 13.8 3.2 16.5 5.2 18.7C7.2 20.8 10 20.5 11.8 19C13.4 17.6 14.3 15.3 13.7 13.2L10.8 10.2Z"
          fill="#F99E85"
          stroke="#FFE6D6"
          strokeWidth="1.2"
        />
        <circle cx="8.9" cy="15.1" r="1.7" fill="#2B185A" stroke="#F6D781" strokeWidth="0.9" />
      </svg>
    );
  }
  if (instrument === 'keyboard') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="2.5" y="4.5" width="19" height="15" rx="3" fill="#FFFFFF" stroke="#E0D6FF" strokeWidth="1.2" />
        <line x1="7.2" y1="4.5" x2="7.2" y2="19.5" stroke="#B6A8E8" strokeWidth="1" />
        <line x1="12" y1="4.5" x2="12" y2="19.5" stroke="#B6A8E8" strokeWidth="1" />
        <line x1="16.8" y1="4.5" x2="16.8" y2="19.5" stroke="#B6A8E8" strokeWidth="1" />
        <rect x="5.6" y="4.5" width="3.1" height="9.2" rx="1" fill="#2A1C59" />
        <rect x="10.4" y="4.5" width="3.1" height="9.2" rx="1" fill="#2A1C59" />
        <rect x="15.2" y="4.5" width="3.1" height="9.2" rx="1" fill="#F4607B" />
      </svg>
    );
  }
  if (instrument === 'violin') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M17.5 3.5C18.6 3.5 19.5 4.4 19.5 5.5C19.5 6.4 18.8 7 18 7.2L13.5 11.7C15 13.8 14.5 16.8 12.6 18.5C10.5 20.4 7.3 20.4 5.5 18.5C3.6 16.6 3.6 13.5 5.5 11.4C7.2 9.5 10.1 9 12.2 10.4L16.7 5.9C16.8 4.6 17 3.5 17.5 3.5Z"
          fill="#F99E85"
          stroke="#FFE6D6"
          strokeWidth="1.2"
        />
        <line x1="5" y1="20" x2="20" y2="5" stroke="#F6D781" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect
        x="2.2"
        y="9.2"
        width="19.6"
        height="5.6"
        rx="2.8"
        transform="rotate(-18 12 12)"
        fill="#F6D781"
        stroke="#FFF0C4"
        strokeWidth="1.1"
      />
      <circle cx="8" cy="13.2" r="0.9" fill="#2A1B57" />
      <circle cx="11" cy="12.2" r="0.9" fill="#2A1B57" />
      <circle cx="14" cy="11.2" r="0.9" fill="#2A1B57" />
      <circle cx="17" cy="10.2" r="0.9" fill="#2A1B57" />
    </svg>
  );
};

/**
 * Resolves the authoritative square artwork path for a song (real artwork image first, then bespoke SVG card).
 */
export function resolveSongArtworkPath(slug?: string, artworkUrl?: string | null): string | null {
  if (artworkUrl && artworkUrl.trim()) return artworkUrl;
  const s = (slug || '').toLowerCase();
  if (s.includes('tum_hi_ho') || s.includes('tum-hi-ho')) {
    return '/assets/songs/tum-hi-ho-art.png';
  }
  return null;
}

export const SongCoverThumb: React.FC<{
  slug?: string;
  title: string;
  artworkUrl?: string | null;
  gradient?: string;
  instrument: InstrumentType;
  className?: string;
}> = ({ slug, title, artworkUrl, gradient, instrument, className = 'w-10 h-10 rounded-xl' }) => {
  const src = resolveSongArtworkPath(slug, artworkUrl);

  return (
    <div
      className={`relative shrink-0 overflow-hidden border border-white/30 shadow-[0_6px_16px_rgba(12,6,34,0.45),inset_0_1px_0_rgba(255,255,255,0.45)] flex items-center justify-center ${className}`}
      style={{ background: gradient || getSongGradient(slug || title, instrument) }}
    >
      {src ? (
        <img
          src={src}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-white/15 to-transparent">
          <InstrumentBadgeIcon instrument={instrument} className="w-5 h-5 drop-shadow" />
        </div>
      )}
    </div>
  );
};

/**
 * Twilight Dreamscape Cloud + Star + Floating Musical Note Edge Decoration matching the VIBEX reference.
 */
export const DreamyCloudBackdrop: React.FC<{ hideFloatingNotes?: boolean }> = React.memo(
  ({ hideFloatingNotes = false }) => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle radial top twilight horizon glow */}
      <div
        className="absolute inset-x-0 top-0 h-56 opacity-65"
        style={{
          background:
            'radial-gradient(ellipse 75% 100% at 50% 0%, rgba(114, 88, 224, 0.42) 0%, rgba(36, 20, 92, 0) 100%)',
        }}
      />

      {/* Bottom-left billowing luminous pink-violet cloud cluster */}
      <svg
        viewBox="0 0 420 180"
        className="absolute -bottom-3 -left-6 w-56 sm:w-80 lg:w-96 opacity-90 drop-shadow-[0_-6px_28px_rgba(244,96,123,0.35)]"
      >
        <defs>
          <linearGradient id="vibexCloudL" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F99E85" stopOpacity="0.92" />
            <stop offset="48%" stopColor="#F4607B" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#6B4FD1" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <path
          d="M-20 185 L-20 115 C15 95 48 102 68 122 C86 85 135 76 168 105 C195 82 238 92 254 126 C285 112 325 128 338 158 L355 185 Z"
          fill="url(#vibexCloudL)"
        />
        <path
          d="M-20 185 L-20 140 C12 122 45 128 70 144 C102 118 148 122 178 148 C210 132 248 142 268 168 L280 185 Z"
          fill="#FF94B6"
          opacity="0.48"
        />
      </svg>

      {/* Bottom-right billowing luminous violet-pink cloud cluster */}
      <svg
        viewBox="0 0 420 180"
        className="absolute -bottom-3 -right-6 w-56 sm:w-80 lg:w-96 opacity-90 drop-shadow-[0_-6px_28px_rgba(244,96,123,0.35)]"
      >
        <defs>
          <linearGradient id="vibexCloudR" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF97B3" stopOpacity="0.92" />
            <stop offset="52%" stopColor="#D662C9" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#594EAD" stopOpacity="0.88" />
          </linearGradient>
        </defs>
        <path
          d="M440 185 L440 105 C402 84 362 92 340 118 C316 80 264 76 232 108 C202 88 158 102 142 136 C112 124 80 140 66 168 L52 185 Z"
          fill="url(#vibexCloudR)"
        />
        <path
          d="M440 185 L440 135 C404 118 370 124 342 146 C308 118 260 124 234 150 C198 136 164 148 148 172 L138 185 Z"
          fill="#FFB5C9"
          opacity="0.45"
        />
      </svg>

      {/* Crisp subtle edge musical note sparkles (omitted in minimal Guitar view when hideFloatingNotes is true) */}
      {!hideFloatingNotes && (
        <>
          <svg
            viewBox="0 0 48 48"
            className="hidden md:block absolute top-16 left-5 w-7 h-7 text-[#F99E85] opacity-65 motion-reduce:animate-none"
          >
            <path
              d="M19 34a5 5 0 1 1-4-4.9V13l18-3.5v19.4a5 5 0 1 1-4-4.9V15.5l-10 2V34z"
              fill="currentColor"
            />
          </svg>
          <svg
            viewBox="0 0 48 48"
            className="hidden md:block absolute top-20 right-6 w-6 h-6 text-[#F6D781] opacity-60 motion-reduce:animate-none"
          >
            <path
              d="M19 34a5 5 0 1 1-4-4.9V13l18-3.5v19.4a5 5 0 1 1-4-4.9V15.5l-10 2V34z"
              fill="currentColor"
            />
          </svg>
        </>
      )}
    </div>
  );
});

/**
 * Optional compact live fretboard preview strip shown exclusively on wide Laptop screens (Section 9)
 * without touching mobile landscape or cluttering the main tablature.
 */
export const CompactGuitarFretboardBar: React.FC<{
  activeNote: ArrangementNote | null;
  upcomingNote: ArrangementNote | null;
}> = React.memo(({ activeNote, upcomingNote }) => {
  const focus = activeNote || upcomingNote;
  const fret = focus?.fret ?? null;
  const strNum = focus?.stringNumber ?? null;
  const strLabels = ['E', 'B', 'G', 'D', 'A', 'E'];

  return (
    <div
      data-testid="laptop-compact-fretboard"
      className="hidden xl:flex items-center justify-between gap-4 px-4 py-1.5 rounded-2xl bg-[#1D124B]/75 border border-white/15 backdrop-blur-md text-xs text-white/90"
    >
      <div className="flex items-center gap-2.5 shrink-0">
        <span className="px-2.5 py-0.5 rounded-full bg-[#594EAD]/80 border border-white/15 font-extrabold text-[11px]">
          Fretboard Guide
        </span>
        {focus ? (
          <span className="font-bold text-[#F6D781] tabular-nums">
            {focus.chord ? `${focus.chord} · ` : ''}
            {strLabels[(focus.stringNumber ?? 1) - 1] || 'E'} String · Fret {focus.fret ?? 0} ({focus.pitch})
          </span>
        ) : (
          <span className="text-white/70 font-semibold">Press Play or tap any note to preview</span>
        )}
      </div>

      {/* Compact 6-string × 5-fret mini grid */}
      <div className="flex items-center gap-1.5">
        <span className="text-[10px] font-bold text-white/60 mr-1">Open</span>
        {[0, 1, 2, 3, 4, 5].map((f) => {
          const isTargetFret = fret === f;
          return (
            <div
              key={f}
              className={`px-2 py-0.5 rounded-md border text-[10px] font-black tabular-nums transition-colors ${
                isTargetFret
                  ? 'bg-[#78C681] text-[#0D2E14] border-white shadow-[0_0_10px_rgba(120,198,129,0.75)]'
                  : 'bg-white/8 text-white/65 border-white/10'
              }`}
            >
              {f === 0 ? 'O' : `F${f}`}
              {isTargetFret && strNum ? `·S${strNum}` : ''}
            </div>
          );
        })}
      </div>
    </div>
  );
});
