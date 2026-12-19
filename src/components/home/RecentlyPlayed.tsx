/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { Play, Pause, ArrowRight, Disc3, Volume2 } from 'lucide-react';
import {
  getRecentlyPlayed,
  recordSongPlayed,
  RecentlyPlayedItem,
  HISTORY_UPDATED_EVENT,
} from '../../services/recentlyPlayedService';
import { VibexAudioEngine } from '../../services/audioEngine';
import { InstrumentType } from '../../types/vibex';

export interface RecentlyPlayedProps {
  onSeeAllSongs: () => void;
  activeInstrument?: InstrumentType;
}

const INSTRUMENT_LABEL_MAP: Record<string, string> = {
  keyboard: 'Piano',
  piano: 'Piano',
  guitar: 'Guitar',
  violin: 'Violin',
  bansuri: 'Bansuri',
};

function formatInstrumentLabel(instrument: string): string {
  const key = (instrument || '').toLowerCase();
  return INSTRUMENT_LABEL_MAP[key] || instrument || 'Music';
}

function normalizeInstrumentType(instrument: string): InstrumentType {
  const key = (instrument || '').toLowerCase();
  if (key === 'guitar') return 'guitar';
  if (key === 'violin') return 'violin';
  if (key === 'bansuri') return 'bansuri';
  return 'keyboard';
}

interface MelodyStep {
  freq: number;
  durationMs: number;
}

const KNOWN_MELODIES: Record<string, MelodyStep[]> = {
  'featured-twinkle': [
    { freq: 261.63, durationMs: 320 },
    { freq: 261.63, durationMs: 320 },
    { freq: 392.0, durationMs: 320 },
    { freq: 392.0, durationMs: 320 },
    { freq: 440.0, durationMs: 320 },
    { freq: 440.0, durationMs: 320 },
    { freq: 392.0, durationMs: 560 },
  ],
  'featured-happy-birthday': [
    { freq: 261.63, durationMs: 260 },
    { freq: 261.63, durationMs: 260 },
    { freq: 293.66, durationMs: 380 },
    { freq: 261.63, durationMs: 380 },
    { freq: 349.23, durationMs: 380 },
    { freq: 329.63, durationMs: 560 },
  ],
  'featured-fur-elise': [
    { freq: 659.25, durationMs: 250 },
    { freq: 622.25, durationMs: 250 },
    { freq: 659.25, durationMs: 250 },
    { freq: 622.25, durationMs: 250 },
    { freq: 659.25, durationMs: 250 },
    { freq: 493.88, durationMs: 250 },
    { freq: 587.33, durationMs: 250 },
    { freq: 523.25, durationMs: 250 },
    { freq: 440.0, durationMs: 520 },
  ],
  'featured-morning-sunrise': [
    { freq: 261.63, durationMs: 360 },
    { freq: 293.66, durationMs: 360 },
    { freq: 329.63, durationMs: 360 },
    { freq: 392.0, durationMs: 400 },
    { freq: 440.0, durationMs: 420 },
    { freq: 523.25, durationMs: 580 },
  ],
  'featured-river-flows': [
    { freq: 440.0, durationMs: 280 },
    { freq: 415.3, durationMs: 280 },
    { freq: 440.0, durationMs: 280 },
    { freq: 415.3, durationMs: 280 },
    { freq: 440.0, durationMs: 280 },
    { freq: 329.63, durationMs: 320 },
    { freq: 440.0, durationMs: 320 },
    { freq: 293.66, durationMs: 540 },
  ],
};

function getMelodyForSong(item: RecentlyPlayedItem): MelodyStep[] {
  if (KNOWN_MELODIES[item.id]) {
    return KNOWN_MELODIES[item.id];
  }
  const inst = normalizeInstrumentType(String(item.instrument));
  if (inst === 'guitar') {
    return [
      { freq: 196.0, durationMs: 300 },
      { freq: 246.94, durationMs: 300 },
      { freq: 293.66, durationMs: 300 },
      { freq: 392.0, durationMs: 320 },
      { freq: 329.63, durationMs: 320 },
      { freq: 392.0, durationMs: 520 },
    ];
  }
  if (inst === 'bansuri') {
    return [
      { freq: 293.66, durationMs: 340 },
      { freq: 329.63, durationMs: 340 },
      { freq: 392.0, durationMs: 360 },
      { freq: 440.0, durationMs: 360 },
      { freq: 523.25, durationMs: 540 },
    ];
  }
  if (inst === 'violin') {
    return [
      { freq: 392.0, durationMs: 340 },
      { freq: 440.0, durationMs: 340 },
      { freq: 493.88, durationMs: 340 },
      { freq: 587.33, durationMs: 400 },
      { freq: 659.25, durationMs: 540 },
    ];
  }
  return [
    { freq: 261.63, durationMs: 300 },
    { freq: 329.63, durationMs: 300 },
    { freq: 392.0, durationMs: 300 },
    { freq: 440.0, durationMs: 320 },
    { freq: 523.25, durationMs: 520 },
  ];
}

export const RecentlyPlayed: React.FC<RecentlyPlayedProps> = ({
  onSeeAllSongs,
  activeInstrument,
}) => {
  const filterByInstrument = useCallback(
    (list: RecentlyPlayedItem[]): RecentlyPlayedItem[] => {
      if (!activeInstrument) return list.slice(0, 3);
      return list
        .filter((entry) => normalizeInstrumentType(String(entry.instrument)) === activeInstrument)
        .slice(0, 3);
    },
    [activeInstrument]
  );

  const [items, setItems] = useState<RecentlyPlayedItem[]>(() =>
    filterByInstrument(getRecentlyPlayed())
  );
  const [playingId, setPlayingId] = useState<string | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const refresh = () => setItems(filterByInstrument(getRecentlyPlayed()));
    refresh();
    window.addEventListener(HISTORY_UPDATED_EVENT, refresh);
    window.addEventListener('vibex:instrument-changed', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(HISTORY_UPDATED_EVENT, refresh);
      window.removeEventListener('vibex:instrument-changed', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [filterByInstrument]);

  const stopPreview = useCallback(() => {
    timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    timersRef.current = [];
    setPlayingId(null);
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
      timersRef.current = [];
    };
  }, []);

  const playQuickAudioPreview = useCallback(
    (item: RecentlyPlayedItem) => {
      if (playingId === item.id) {
        stopPreview();
        return;
      }

      stopPreview();
      recordSongPlayed({
        id: item.id,
        title: item.title,
        artist: item.artist,
        instrument: item.instrument,
        difficulty: item.difficulty,
        artworkGradient: item.artworkGradient,
        artworkEmoji: item.artworkEmoji,
      });

      if (typeof window === 'undefined') return;

      try {
        const audioEngine = VibexAudioEngine.getInstance();
        const instrumentType = normalizeInstrumentType(String(item.instrument));
        const melody = getMelodyForSong(item);

        setPlayingId(item.id);

        let elapsedMs = 0;
        const scheduledTimers: number[] = [];

        melody.forEach((step) => {
          const timerId = window.setTimeout(() => {
            try {
              audioEngine.playInstrumentNote(
                instrumentType,
                step.freq,
                Math.max(step.durationMs + 140, 380),
                0.72
              );
            } catch {
              // ignore individual note synthesis errors
            }
          }, elapsedMs);
          scheduledTimers.push(timerId);
          elapsedMs += step.durationMs;
        });

        const endTimerId = window.setTimeout(() => {
          setPlayingId((curr) => (curr === item.id ? null : curr));
          timersRef.current = [];
        }, elapsedMs + 220);
        scheduledTimers.push(endTimerId);

        timersRef.current = scheduledTimers;
      } catch {
        stopPreview();
        onSeeAllSongs();
      }
    },
    [playingId, stopPreview, onSeeAllSongs]
  );

  return (
    <section aria-label="Recently played songs">
      {/* Header Row — Plum Purple Heading & Blue Lagoon Secondary Link */}
      <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3 px-0.5">
        <h2 className="text-[16px] sm:text-[18px] xl:text-xl font-black text-[#594EAD] tracking-tight">
          Recently Played
        </h2>
        <button
          type="button"
          onClick={onSeeAllSongs}
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold text-[#5A9AD6] hover:text-[#594EAD] transition-colors cursor-pointer"
        >
          <span>See All</span>
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.6} />
        </button>
      </div>

      {/* Honest Empty State (Zero Fake Listening History) */}
      {items.length === 0 ? (
        <div
          className="bg-white/95 rounded-[26px] border border-[#594EAD]/12 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3.5 text-center sm:text-left"
          style={{
            boxShadow:
              '0 12px 28px rgba(89, 78, 173, 0.10), 0 2px 6px rgba(89, 78, 173, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
          }}
        >
          <div className="flex flex-col sm:flex-row items-center gap-3.5 min-w-0">
            <div
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-[18px] shrink-0 flex items-center justify-center border border-[#5A9AD6]/20"
              style={{
                background: 'linear-gradient(135deg, rgba(90, 154, 214, 0.14) 0%, rgba(89, 78, 173, 0.10) 100%)',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.92)',
              }}
            >
              <Disc3 className="w-6 h-6 sm:w-7 sm:h-7 text-[#5A9AD6]" strokeWidth={2.2} />
            </div>
            <div className="min-w-0">
              <p className="text-sm sm:text-base font-extrabold text-[#594EAD]">
                No songs played yet
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#6B6396] mt-0.5">
                Open the Songs library to play your first track!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onSeeAllSongs}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold text-white shrink-0 cursor-pointer transition-all hover:-translate-y-0.5 active:translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
              border: '1.5px solid rgba(255, 255, 255, 0.72)',
              boxShadow:
                '0 8px 20px rgba(244, 96, 123, 0.34), inset 0 1.5px 0 rgba(255, 255, 255, 0.4)',
            }}
          >
            <span>Browse Songs</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>
      ) : (
        /* Real Persisted Song Cards (Max 3):
           - Mobile (< md): sleek horizontal stack (zero overflow)
           - Tablet (md .. < xl): 3-col vibrant pastel-illustrated banner cards
           - Laptop (xl+): 3-col sleek horizontal cards */
        <div className="flex flex-col gap-2.5 md:grid md:grid-cols-3 md:gap-3.5 xl:gap-5">
          {items.map((item) => {
            const isPlaying = playingId === item.id;
            const instrumentLabel = formatInstrumentLabel(String(item.instrument));

            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={onSeeAllSongs}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSeeAllSongs();
                  }
                }}
                className="group bg-white/95 rounded-[22px] xl:rounded-[24px] border border-[#594EAD]/12 overflow-hidden flex flex-row md:flex-col xl:flex-row items-center md:items-stretch xl:items-center gap-3 md:gap-0 xl:gap-3.5 p-3 md:p-0 xl:p-3.5 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
                style={{
                  boxShadow:
                    '0 12px 26px rgba(89, 78, 173, 0.10), 0 2px 6px rgba(89, 78, 173, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
                }}
              >
                {/* TABLET ONLY (md .. < xl): Vibrant Pastel-Illustrated Banner Artwork on Top */}
                <div
                  className="hidden md:flex xl:hidden relative w-full h-[74px] lg:h-[84px] items-center justify-center overflow-hidden shrink-0"
                  style={{ background: item.artworkGradient }}
                  aria-hidden="true"
                >
                  {/* Soft illustrated pastel clouds & musical note motif */}
                  <svg
                    viewBox="0 0 240 84"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                  >
                    <circle cx="38" cy="22" r="22" fill="#FFFFFF" opacity="0.16" />
                    <circle cx="206" cy="26" r="26" fill="#FFFFFF" opacity="0.14" />
                    <path
                      d="M0 64 C36 46, 86 50, 126 62 C166 44, 208 46, 240 58 L240 84 L0 84 Z"
                      fill="#FFFFFF"
                      opacity="0.28"
                    />
                  </svg>
                  <span className="absolute top-2 left-3 text-white/60 text-xs font-bold select-none">
                    ♪
                  </span>
                  <span className="absolute top-2.5 right-3.5 text-white/60 text-xs font-bold select-none">
                    ♫
                  </span>
                  <span className="relative z-10 text-3xl lg:text-4xl leading-none select-none drop-shadow-[0_4px_10px_rgba(45,30,98,0.22)]">
                    {item.artworkEmoji}
                  </span>
                </div>

                {/* MOBILE (< md) & LAPTOP (xl+): Square Pastel Artwork on Left */}
                <div
                  className="flex md:hidden xl:flex w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] xl:rounded-[18px] shrink-0 items-center justify-center shadow-sm border border-white/70 relative overflow-hidden"
                  style={{ background: item.artworkGradient }}
                  aria-hidden="true"
                >
                  <span className="text-2xl xl:text-[26px] leading-none select-none drop-shadow-sm">
                    {item.artworkEmoji}
                  </span>
                </div>

                {/* Metadata + Dusty Red-Dreamcicle Play/Pause Button (Spring Green on active playback) */}
                <div className="flex-1 min-w-0 flex items-center justify-between gap-2.5 md:px-3 md:py-2.5 xl:p-0">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[14px] sm:text-[15px] font-extrabold text-[#594EAD] truncate leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs font-semibold text-[#6B6396] truncate mt-0.5 flex items-center gap-1">
                      {isPlaying ? (
                        <>
                          <Volume2 className="w-3 h-3 text-[#78C681] animate-pulse shrink-0" />
                          <span className="text-[#78C681] font-bold truncate">
                            Playing preview…
                          </span>
                        </>
                      ) : (
                        <span className="truncate">
                          {instrumentLabel} · {item.difficulty}
                        </span>
                      )}
                    </p>
                  </div>

                  {/* Direct Live Audio Play/Pause Circle Button */}
                  <button
                    type="button"
                    aria-label={isPlaying ? `Pause ${item.title}` : `Play ${item.title}`}
                    aria-pressed={isPlaying}
                    onClick={(e) => {
                      e.stopPropagation();
                      playQuickAudioPreview(item);
                    }}
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full shrink-0 flex items-center justify-center text-white cursor-pointer transition-transform hover:scale-105 active:scale-95 ${
                      isPlaying ? 'ring-4 ring-[#78C681]/30' : ''
                    }`}
                    style={{
                      background: isPlaying
                        ? 'linear-gradient(135deg, #78C681 0%, #5A9AD6 100%)'
                        : 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                      border: '2px solid #FFFFFF',
                      boxShadow: isPlaying
                        ? '0 6px 14px rgba(120, 198, 129, 0.38), inset 0 1.5px 2px rgba(255, 255, 255, 0.45)'
                        : '0 6px 14px rgba(244, 96, 123, 0.36), inset 0 1.5px 2px rgba(255, 255, 255, 0.45)',
                    }}
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white text-white" />
                    ) : (
                      <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white text-white ml-0.5" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
