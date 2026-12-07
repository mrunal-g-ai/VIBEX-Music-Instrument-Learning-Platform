/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive Guitar Fretboard Component
 *
 * Renders standard-tuned 6 strings (6th Low E thickest -> 1st High E thinnest),
 * visible metallic fret wires, ivory nut, pearloid inlay & double-dot octave markers,
 * crisp note badges with consistent sharp/flat spelling, 0–12 / 0–24 range toggle,
 * and Karplus-Strong acoustic guitar audio on every tap.
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Volume2, Eye, EyeOff, Maximize2 } from 'lucide-react';
import {
  FretboardCoord,
  FretPositionInfo,
  getFretPosition,
  GUITAR_STRINGS_STANDARD,
  NoteSpellingMode,
} from '../../data/guitarFretboardMasteryCurriculum';
import { GuitarFretboardAudioEngine } from '../../services/guitarFretboardAudio';

export interface FretHighlightSpec {
  stringIndex: number;
  fret: number;
  label?: string;
  variant?: 'target' | 'root' | 'octave' | 'scale' | 'anchor' | 'chord' | 'found' | 'selected';
}

interface GuitarFretboardInteractiveProps {
  maxFret?: 12 | 24;
  onChangeMaxFret?: (nextMax: 12 | 24) => void;
  spellingMode?: NoteSpellingMode;
  highlights?: FretHighlightSpec[];
  activeDemoCoord?: FretboardCoord | null;
  hideUnfocusedNotes?: boolean;
  onSelectPosition?: (info: FretPositionInfo) => void;
  feedbackBanner?: {
    type: 'success' | 'error' | 'info';
    text: string;
  } | null;
  compactHeader?: boolean;
  resetKey?: string | number;
}

const INLAY_SINGLE_FRETS = new Set([3, 5, 7, 9, 15, 17, 19, 21]);
const INLAY_DOUBLE_FRETS = new Set([12, 24]);

// Displayed guitarist orientation: 1st (High e, index 5) on top -> 6th (Low E, index 0) on bottom
const DISPLAY_STRING_INDICES = [5, 4, 3, 2, 1, 0] as const;

export const GuitarFretboardInteractive: React.FC<GuitarFretboardInteractiveProps> = ({
  maxFret: controlledMaxFret,
  onChangeMaxFret,
  spellingMode = 'sharp',
  highlights = [],
  activeDemoCoord = null,
  hideUnfocusedNotes = false,
  onSelectPosition,
  feedbackBanner = null,
  compactHeader = false,
  resetKey,
}) => {
  const [internalMaxFret, setInternalMaxFret] = useState<12 | 24>(controlledMaxFret ?? 12);
  const [showAllLabels, setShowAllLabels] = useState<boolean>(!hideUnfocusedNotes);
  const [lastTapped, setLastTapped] = useState<FretPositionInfo | null>(null);
  const [pluckedCoord, setPluckedCoord] = useState<FretboardCoord | null>(null);

  useEffect(() => {
    setLastTapped(null);
    setPluckedCoord(null);
  }, [resetKey]);

  useEffect(() => {
    if (controlledMaxFret) {
      setInternalMaxFret(controlledMaxFret);
    }
  }, [controlledMaxFret]);

  useEffect(() => {
    setShowAllLabels(!hideUnfocusedNotes);
  }, [hideUnfocusedNotes]);

  const activeMaxFret = controlledMaxFret ?? internalMaxFret;
  const frets = useMemo(
    () => Array.from({ length: activeMaxFret + 1 }, (_, i) => i),
    [activeMaxFret]
  );

  const highlightLookup = useMemo(() => {
    const map = new Map<string, FretHighlightSpec>();
    for (const h of highlights) {
      map.set(`${h.stringIndex}:${h.fret}`, h);
    }
    return map;
  }, [highlights]);

  const handleToggleRange = (next: 12 | 24) => {
    setInternalMaxFret(next);
    if (onChangeMaxFret) onChangeMaxFret(next);
  };

  const handleTapFret = (stringIndex: number, fret: number) => {
    const info = getFretPosition(stringIndex, fret, spellingMode);
    setLastTapped(info);
    setPluckedCoord({ stringIndex, fret });
    GuitarFretboardAudioEngine.getInstance().playGuitarPluck(
      info.frequency,
      1300,
      stringIndex
    );
    window.setTimeout(() => {
      setPluckedCoord((prev) =>
        prev && prev.stringIndex === stringIndex && prev.fret === fret ? null : prev
      );
    }, 420);

    if (onSelectPosition) {
      onSelectPosition(info);
    }
  };

  return (
    <div
      data-testid="interactive-guitar-fretboard"
      className="w-full rounded-[24px] p-3 sm:p-4 flex flex-col gap-3 select-none"
      style={{
        background: 'linear-gradient(165deg, #271E54 0%, #1B143D 100%)',
        border: '1.5px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 14px 32px rgba(24, 15, 62, 0.38)',
      }}
    >
      {/* Top Toolbar: Live Position Readout + Range & Note Visibility Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-extrabold text-white">
            <Volume2 className="w-3.5 h-3.5 text-[#F6D781]" />
            {lastTapped ? (
              <span data-testid="fretboard-live-readout">
                String {lastTapped.stringNumber} ({GUITAR_STRINGS_STANDARD[lastTapped.stringIndex].shortLabel}) · Fret {lastTapped.fret} ·{' '}
                <strong className="text-[#F6D781]">{lastTapped.displayNote}</strong>{' '}
                <span className="text-white/70 font-mono">
                  ({lastTapped.displayNoteWithOctave} · {lastTapped.frequency.toFixed(1)} Hz)
                </span>
              </span>
            ) : (
              <span data-testid="fretboard-live-readout" className="text-white/85">
                Tap any string &amp; fret to hear its acoustic pitch
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {!compactHeader && (
            <button
              type="button"
              onClick={() => setShowAllLabels((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold transition-colors cursor-pointer bg-white/12 hover:bg-white/20 text-white border border-white/20"
            >
              {showAllLabels ? (
                <>
                  <EyeOff className="w-3.5 h-3.5 text-[#F6D781]" />
                  <span>Hide Labels</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5 text-[#78C681]" />
                  <span>Show Notes</span>
                </>
              )}
            </button>
          )}

          <div className="inline-flex items-center rounded-full p-0.5 bg-white/10 border border-white/20">
            <button
              type="button"
              onClick={() => handleToggleRange(12)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-black transition-all cursor-pointer ${
                activeMaxFret === 12
                  ? 'bg-[#F4607B] text-white shadow'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              0–12 Frets
            </button>
            <button
              type="button"
              onClick={() => handleToggleRange(24)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black transition-all cursor-pointer ${
                activeMaxFret === 24
                  ? 'bg-[#5A9AD6] text-white shadow'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              <Maximize2 className="w-2.5 h-2.5" />
              <span>0–24 Full</span>
            </button>
          </div>
        </div>
      </div>

      {/* Immediate Exercise or Tap Feedback Banner */}
      {feedbackBanner && (
        <div
          data-testid="fretboard-feedback-banner"
          className="px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2"
          style={
            feedbackBanner.type === 'success'
              ? {
                  background: 'rgba(120, 198, 129, 0.22)',
                  border: '1px solid rgba(120, 198, 129, 0.7)',
                  color: '#DDF7E0',
                }
              : feedbackBanner.type === 'error'
              ? {
                  background: 'rgba(244, 96, 123, 0.24)',
                  border: '1px solid rgba(244, 96, 123, 0.75)',
                  color: '#FFE0E7',
                }
              : {
                  background: 'rgba(90, 154, 214, 0.24)',
                  border: '1px solid rgba(90, 154, 214, 0.65)',
                  color: '#E5F2FF',
                }
          }
        >
          <span>{feedbackBanner.text}</span>
        </div>
      )}

      {/* Rosewood Guitar Neck Scroll Container */}
      <div className="w-full overflow-x-auto rounded-2xl border-2 border-[#4B3123] bg-gradient-to-b from-[#3E2417] via-[#2F1A11] to-[#23120B] shadow-inner">
        <div
          style={{
            minWidth: activeMaxFret === 24 ? '1360px' : '640px',
          }}
          className="p-2 sm:p-2.5"
        >
          {/* Fret Numbers Header Row */}
          <div
            className="grid items-center gap-0 mb-1.5 text-[10px] font-black text-amber-100/85 text-center"
            style={{
              gridTemplateColumns: `74px repeat(${frets.length}, minmax(0, 1fr))`,
            }}
          >
            <div className="sticky left-0 z-20 bg-[#2C180F]/95 py-1 rounded-l-lg border-r border-amber-200/20 text-[10px] font-extrabold text-amber-200">
              String
            </div>
            {frets.map((fret) => {
              const isOctave = INLAY_DOUBLE_FRETS.has(fret);
              const isSingle = INLAY_SINGLE_FRETS.has(fret);
              return (
                <div
                  key={`head-${fret}`}
                  className="py-1 flex flex-col items-center justify-center gap-0.5"
                >
                  <span
                    className={
                      isOctave
                        ? 'px-1.5 py-0.5 rounded-md bg-[#F6D781]/25 text-[#F6D781] font-black'
                        : fret === 0
                        ? 'text-[#F99E85]'
                        : ''
                    }
                  >
                    {fret === 0 ? 'Open' : fret}
                  </span>
                  {(isSingle || isOctave) && (
                    <span
                      aria-hidden="true"
                      className={`inline-flex items-center gap-0.5 ${
                        isOctave ? 'text-[#F6D781]' : 'text-amber-100/75'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {isOctave && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* 6 Strings (High e Top -> Low E Bottom) with Fret Wires & Interactive Targets */}
          <div className="relative flex flex-col">
            {DISPLAY_STRING_INDICES.map((stringIdx) => {
              const str = GUITAR_STRINGS_STANDARD[stringIdx];
              const isPluckedRow = pluckedCoord?.stringIndex === stringIdx;
              return (
                <div
                  key={str.stringNumber}
                  data-string-row={str.stringNumber}
                  className="grid items-center h-11 sm:h-11 relative"
                  style={{
                    gridTemplateColumns: `74px repeat(${frets.length}, minmax(0, 1fr))`,
                  }}
                >
                  {/* Sticky String Label Column */}
                  <div className="sticky left-0 z-20 h-full flex items-center justify-between px-2 bg-[#2B170E]/95 border-r border-amber-200/25">
                    <span className="text-[10px] font-bold text-amber-200/75">
                      {str.stringNumber}
                      {str.stringNumber === 6 ? 'th' : str.stringNumber === 5 ? 'th' : str.stringNumber === 4 ? 'th' : str.stringNumber === 3 ? 'rd' : str.stringNumber === 2 ? 'nd' : 'st'}
                    </span>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black transition-transform ${
                        isPluckedRow
                          ? 'bg-[#F4607B] text-white scale-110 shadow'
                          : 'bg-white/15 text-amber-100'
                      }`}
                    >
                      {str.shortLabel}
                    </span>
                  </div>

                  {/* Fret Positions (0 .. maxFret) */}
                  {frets.map((fret) => {
                    const info = getFretPosition(stringIdx, fret, spellingMode);
                    const highlight = highlightLookup.get(`${stringIdx}:${fret}`);
                    const isPlucked =
                      pluckedCoord?.stringIndex === stringIdx &&
                      pluckedCoord?.fret === fret;
                    const isDemo =
                      activeDemoCoord?.stringIndex === stringIdx &&
                      activeDemoCoord?.fret === fret;
                    const isOctaveFret = INLAY_DOUBLE_FRETS.has(fret);

                    let dotBg = 'bg-white/90 text-[#2D2654]';
                    let dotRing = '';
                    let forceVisible = showAllLabels;

                    if (isPlucked || isDemo) {
                      dotBg = 'bg-[#F4607B] text-white scale-110 shadow-lg';
                      dotRing = 'ring-2 ring-white';
                      forceVisible = true;
                    } else if (highlight) {
                      forceVisible = true;
                      switch (highlight.variant) {
                        case 'root':
                        case 'found':
                          dotBg = 'bg-[#78C681] text-[#17281C] shadow-md';
                          dotRing = 'ring-2 ring-white/90';
                          break;
                        case 'octave':
                          dotBg = 'bg-[#5A9AD6] text-white shadow-md';
                          dotRing = 'ring-2 ring-white/85';
                          break;
                        case 'anchor':
                          dotBg = 'bg-[#F6D781] text-[#2D2654] shadow-md';
                          dotRing = 'ring-2 ring-[#F4607B]';
                          break;
                        case 'chord':
                        case 'scale':
                          dotBg = 'bg-[#F99E85] text-[#2D2654] shadow-sm';
                          break;
                        default:
                          dotBg = 'bg-[#F6D781] text-[#2D2654] shadow-md';
                          break;
                      }
                    }

                    const badgeText =
                      highlight?.label && hideUnfocusedNotes
                        ? highlight.label
                        : highlight?.label && !showAllLabels
                        ? highlight.label
                        : info.displayNote;

                    return (
                      <button
                        key={`${stringIdx}-${fret}`}
                        type="button"
                        data-fret-cell={`${stringIdx}-${fret}`}
                        data-string-number={str.stringNumber}
                        data-fret-number={fret}
                        data-note-name={info.displayNote}
                        aria-label={`String ${str.stringNumber} (${str.shortLabel}), Fret ${fret}, Note ${info.displayNote}`}
                        onClick={() => handleTapFret(stringIdx, fret)}
                        className={`relative h-full flex items-center justify-center cursor-pointer group transition-colors ${
                          fret === 0
                            ? 'border-r-[5px] border-[#F5E7CC] bg-black/25'
                            : isOctaveFret
                            ? 'border-r-2 border-[#F6D781]/75 bg-[#F6D781]/5 hover:bg-white/10'
                            : 'border-r-2 border-[#C8B296]/55 hover:bg-white/10'
                        }`}
                      >
                        {/* Metallic String Wire */}
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 pointer-events-none transition-all"
                          style={{
                            height: `${str.gaugePx}px`,
                            background: isPlucked || isDemo
                              ? '#F6D781'
                              : 'linear-gradient(90deg, #C7B293, #F5E6CD, #B89D7A)',
                            boxShadow:
                              isPlucked || isDemo
                                ? '0 0 10px rgba(246, 215, 129, 0.9)'
                                : '0 1px 2px rgba(0,0,0,0.45)',
                          }}
                        />

                        {/* Note / Highlight Circle */}
                        <span
                          className={`relative z-10 min-w-[26px] h-[26px] px-1 rounded-full flex items-center justify-center text-[10px] font-black transition-all ${dotBg} ${dotRing} ${
                            forceVisible
                              ? 'opacity-100'
                              : 'opacity-0 group-hover:opacity-100'
                          }`}
                        >
                          {badgeText}
                        </span>
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Concise Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-white/80">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#78C681]" /> Root / Matched
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5A9AD6]" /> Octave
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F6D781]" /> Target / Anchor
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F4607B]" /> Active Pluck
          </span>
        </div>
        <span className="text-amber-200/80 font-mono">Standard Tuning: E2 · A2 · D3 · G3 · B3 · E4</span>
      </div>
    </div>
  );
};
