/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { Play, Pause, ArrowRight, Disc3 } from 'lucide-react';
import {
  getRecentlyPlayed,
  recordSongPlayed,
  RecentlyPlayedItem,
  HISTORY_UPDATED_EVENT,
} from '../../services/recentlyPlayedService';

export interface RecentlyPlayedProps {
  onSeeAllSongs: () => void;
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

export const RecentlyPlayed: React.FC<RecentlyPlayedProps> = ({
  onSeeAllSongs,
}) => {
  const [items, setItems] = useState<RecentlyPlayedItem[]>(() =>
    getRecentlyPlayed(3)
  );
  const [playingId, setPlayingId] = useState<string | null>(null);
  const previewTimerRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const refresh = () => setItems(getRecentlyPlayed(3));
    refresh();
    window.addEventListener(HISTORY_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(HISTORY_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (previewTimerRef.current !== null) {
        window.clearTimeout(previewTimerRef.current);
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const stopPreview = useCallback(() => {
    if (previewTimerRef.current !== null) {
      window.clearTimeout(previewTimerRef.current);
      previewTimerRef.current = null;
    }
    setPlayingId(null);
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
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) {
        onSeeAllSongs();
        return;
      }

      try {
        if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }

        const freqs = [261.63, 329.63, 392.0, 523.25];
        const inst = String(item.instrument).toLowerCase();
        const wave: OscillatorType =
          inst === 'bansuri'
            ? 'sine'
            : inst === 'violin'
            ? 'sawtooth'
            : 'triangle';

        const now = ctx.currentTime;
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const filter = ctx.createBiquadFilter();
          osc.type = wave;
          osc.frequency.setValueAtTime(freq, now + idx * 0.24);
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(2400, now + idx * 0.24);

          gain.gain.setValueAtTime(0.0001, now + idx * 0.24);
          gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.24 + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.24 + 0.36);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now + idx * 0.24);
          osc.stop(now + idx * 0.24 + 0.38);
        });

        setPlayingId(item.id);
        previewTimerRef.current = window.setTimeout(() => {
          setPlayingId(null);
          previewTimerRef.current = null;
        }, 1250);
      } catch {
        onSeeAllSongs();
      }
    },
    [playingId, stopPreview, onSeeAllSongs]
  );

  return (
    <section aria-label="Recently played songs">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2 mb-3 px-0.5">
        <h2 className="text-base sm:text-lg xl:text-xl font-extrabold text-white tracking-tight drop-shadow-sm">
          Recently Played
        </h2>
        <button
          type="button"
          onClick={onSeeAllSongs}
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-white/90 hover:text-white transition-colors cursor-pointer"
        >
          <span>See All</span>
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.5} />
        </button>
      </div>

      {/* Honest Empty State (Zero Fake Listening History) */}
      {items.length === 0 ? (
        <div
          className="bg-[#FFF9FD]/95 rounded-[26px] border border-white p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
          style={{
            boxShadow:
              '0 14px 32px rgba(56, 39, 117, 0.16), inset 0 2px 0 rgba(255, 255, 255, 0.96)',
          }}
        >
          <div className="flex flex-col sm:flex-row items-center gap-3.5 min-w-0">
            <div
              className="w-14 h-14 rounded-[20px] shrink-0 flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #ECE8FF 0%, #FFE4EC 100%)',
                boxShadow: 'inset 0 2px 0 rgba(255, 255, 255, 0.9)',
              }}
            >
              <Disc3 className="w-7 h-7 text-[#594EAD]" strokeWidth={2.2} />
            </div>
            <div className="min-w-0">
              <p className="text-sm sm:text-base font-extrabold text-[#2D2654]">
                No songs played yet
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#625B84] mt-0.5">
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
              border: '2px solid rgba(255, 255, 255, 0.72)',
              boxShadow:
                '0 8px 18px rgba(244, 96, 123, 0.38), inset 0 1.5px 0 rgba(255, 255, 255, 0.48)',
            }}
          >
            <span>Browse Songs</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </button>
        </div>
      ) : (
        /* Real Persisted Song Cards (Max 3): Horizontal Scroll Row on Mobile, 3-Column Grid on Tablet & Desktop */
        <div className="flex gap-3 overflow-x-auto pb-1 snap-x snap-mandatory md:grid md:grid-cols-3 md:gap-4 xl:gap-5 md:overflow-visible md:pb-0">
          {items.map((item) => {
            const isPlaying = playingId === item.id;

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
                className="snap-start min-w-[260px] flex-1 md:min-w-0 bg-[#FFF9FD]/95 rounded-[24px] border border-white p-3.5 sm:p-4 flex items-center gap-3.5 cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-[0.99]"
                style={{
                  boxShadow:
                    '0 12px 26px rgba(56, 39, 117, 0.16), inset 0 2px 0 rgba(255, 255, 255, 0.96)',
                }}
              >
                {/* Square Gradient Song Artwork */}
                <div
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-[18px] shrink-0 flex items-center justify-center shadow-sm border border-white/60"
                  style={{ background: item.artworkGradient }}
                  aria-hidden="true"
                >
                  <span className="text-2xl sm:text-3xl leading-none select-none drop-shadow-sm">
                    {item.artworkEmoji}
                  </span>
                </div>

                {/* Song Title & Instrument + Difficulty Subtitle */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm sm:text-[15px] font-extrabold text-[#2D2654] truncate leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#625B84] truncate mt-0.5">
                    {formatInstrumentLabel(String(item.instrument))} · {item.difficulty}
                  </p>
                </div>

                {/* Glossy Dusty Red Circular Play Button */}
                <button
                  type="button"
                  aria-label={isPlaying ? `Stop preview for ${item.title}` : `Play ${item.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    playQuickAudioPreview(item);
                  }}
                  className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center text-white cursor-pointer transition-transform hover:scale-105 active:scale-95"
                  style={{
                    background: 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)',
                    border: '2px solid #FFFFFF',
                    boxShadow:
                      '0 6px 14px rgba(244, 96, 123, 0.42), inset 0 1.5px 2px rgba(255, 255, 255, 0.48)',
                  }}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-white text-white" />
                  ) : (
                    <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
