/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { ArrangementNote, NoteFeedbackState } from '../../types/songs';

interface PianoRollProps {
  notes: ArrangementNote[];
  currentTimeSec: number;
  feedbackMap: Map<number, NoteFeedbackState>;
  activeNoteIndex: number | null;
  onTapNote: (note: ArrangementNote) => void;
}

const WHITE_NOTE_OFFSETS = [0, 2, 4, 5, 7, 9, 11]; // C D E F G A B
const NOTE_NAMES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function isBlackMidi(midi: number): boolean {
  return [1, 3, 6, 8, 10].includes(((midi % 12) + 12) % 12);
}

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function midiToLabel(midi: number): string {
  const name = NOTE_NAMES_SHARP[((midi % 12) + 12) % 12];
  const octave = Math.floor(midi / 12) - 1;
  return `${name}${octave}`;
}

export const PianoRoll: React.FC<PianoRollProps> = ({
  notes,
  currentTimeSec,
  feedbackMap,
  activeNoteIndex,
  onTapNote,
}) => {
  // Determine smart 2-octave keyboard window (C3-B4 or C4-B5 depending on arrangement notes)
  const { minMidi, maxMidi, whiteKeys, blackKeys } = useMemo(() => {
    const midis = notes.map((n) => n.midi).filter((m) => m >= 36 && m <= 96);
    const minNote = midis.length ? Math.min(...midis) : 60;
    const startOctave = minNote < 55 ? 3 : 4;
    const low = (startOctave + 1) * 12; // C3=48 or C4=60
    const high = low + 24; // Inclusive up to C5 or C6 (2 full octaves + top C)

    const whites: Array<{ midi: number; label: string; whiteIdx: number }> = [];
    const blacks: Array<{ midi: number; label: string; leftPct: number }> = [];

    for (let m = low; m <= high; m++) {
      if (!isBlackMidi(m)) {
        whites.push({ midi: m, label: midiToLabel(m), whiteIdx: whites.length });
      }
    }

    const totalWhite = whites.length;
    let wCount = 0;
    for (let m = low; m <= high; m++) {
      if (!isBlackMidi(m)) {
        wCount++;
      } else {
        // Position centered on boundary between previous white key and next white key
        const leftPct = (wCount / totalWhite) * 100;
        blacks.push({ midi: m, label: midiToLabel(m), leftPct });
      }
    }

    // Silence unused lint on WHITE_NOTE_OFFSETS
    void WHITE_NOTE_OFFSETS;

    return { minMidi: low, maxMidi: high, whiteKeys: whites, blackKeys: blacks };
  }, [notes]);

  const totalWhite = whiteKeys.length;

  // Map any midi into horizontal % across the keyboard width
  const getKeyPositionPct = (midi: number): { leftPct: number; widthPct: number } => {
    const clamped = Math.max(minMidi, Math.min(maxMidi, midi));
    const bk = blackKeys.find((b) => b.midi === clamped);
    if (bk) {
      const w = (100 / totalWhite) * 0.62;
      return { leftPct: bk.leftPct - w / 2, widthPct: w };
    }
    const wk = whiteKeys.find((w) => w.midi === clamped);
    const w = 100 / totalWhite;
    return { leftPct: (wk ? wk.whiteIdx : 0) * w, widthPct: w };
  };

  // Lookahead vertical highway window: 0s (bottom line) -> +3.0s (top)
  const WINDOW_SEC = 3.0;
  const upcomingNotes = useMemo(() => {
    return notes
      .map((note, idx) => ({ note, idx }))
      .filter(({ note }) => {
        const end = note.startTimeSec + note.durationSec;
        return end >= currentTimeSec - 0.15 && note.startTimeSec <= currentTimeSec + WINDOW_SEC;
      });
  }, [notes, currentTimeSec]);

  const activeMidis = new Set<number>();
  upcomingNotes.forEach(({ note }) => {
    if (currentTimeSec >= note.startTimeSec - 0.08 && currentTimeSec <= note.startTimeSec + note.durationSec) {
      activeMidis.add(note.midi);
    }
  });

  const nextNote =
    upcomingNotes.find(({ note }) => note.startTimeSec + note.durationSec >= currentTimeSec)?.note || null;

  return (
    <div
      data-testid="piano-roll-stage"
      className="flex-1 w-full flex flex-col rounded-[26px] bg-[#1F1448]/85 border border-white/15 overflow-hidden shadow-2xl select-none"
    >
      {/* Top Info Ribbon */}
      <div className="flex items-center justify-between px-4 py-1.5 bg-white/6 border-b border-white/10 text-[11px] font-bold text-white/85">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#F4607B]" />
            Right Hand (Melody)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#5A9AD6]" />
            Left Hand (Harmony)
          </span>
        </div>
        {nextNote && (
          <span className="text-[#F6D781]">
            Next: {nextNote.pitch} {nextNote.finger ? `· Finger ${nextNote.finger}` : ''}
          </span>
        )}
      </div>

      {/* Falling Note Waterfall Highway */}
      <div className="relative flex-1 min-h-[140px] bg-gradient-to-b from-[#170F38] to-[#261858] overflow-hidden">
        {/* Subtle vertical white-key lane guides */}
        <div className="absolute inset-0 flex pointer-events-none">
          {whiteKeys.map((wk) => (
            <div key={wk.midi} className="flex-1 border-r border-white/6" />
          ))}
        </div>

        {/* Falling Note Bars */}
        {upcomingNotes.map(({ note, idx }) => {
          const { leftPct, widthPct } = getKeyPositionPct(note.midi);
          const timeToHit = note.startTimeSec - currentTimeSec;
          const bottomPct = (timeToHit / WINDOW_SEC) * 100;
          const heightPct = Math.max(8, (note.durationSec / WINDOW_SEC) * 100);
          const state = feedbackMap.get(idx);

          let barGradient =
            note.hand === 'LH'
              ? 'linear-gradient(180deg, #5A9AD6, #3C78B5)'
              : 'linear-gradient(180deg, #F99E85, #F4607B)';
          if (state === 'correct') {
            barGradient = 'linear-gradient(180deg, #78C681, #38B85B)';
          } else if (state === 'missed') {
            barGradient = 'linear-gradient(180deg, #FF6B86, #C92647)';
          }

          const isActive = activeNoteIndex === idx || (timeToHit <= 0.08 && timeToHit + note.durationSec >= 0);

          return (
            <button
              key={`${idx}-${note.startTimeSec}`}
              type="button"
              onClick={() => onTapNote(note)}
              style={{
                left: `${leftPct}%`,
                width: `${widthPct}%`,
                bottom: `${bottomPct}%`,
                height: `${heightPct}%`,
                background: barGradient,
              }}
              className={`absolute rounded-lg px-0.5 flex flex-col items-center justify-end pb-1 text-[10px] font-black text-white shadow-md transition-shadow ${
                isActive ? 'ring-2 ring-white shadow-[0_0_18px_rgba(244,96,123,0.9)]' : ''
              }`}
            >
              <span className="truncate leading-none drop-shadow">{note.noteName}</span>
            </button>
          );
        })}

        {/* Glowing Strike Line at bottom of waterfall */}
        <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#5A9AD6] via-[#F4607B] to-[#F6D781] shadow-[0_0_12px_#F4607B]" />
      </div>

      {/* Interactive Piano Keys */}
      <div className="relative h-24 sm:h-28 w-full bg-[#130C2E] px-1 pb-1 pt-0.5">
        <div className="relative flex w-full h-full">
          {whiteKeys.map((wk) => {
            const lit = activeMidis.has(wk.midi);
            return (
              <button
                key={wk.midi}
                type="button"
                onClick={() =>
                  onTapNote({
                    pitch: wk.label,
                    noteName: wk.label.replace(/\d+$/, ''),
                    octave: Math.floor(wk.midi / 12) - 1,
                    midi: wk.midi,
                    freq: midiToFreq(wk.midi),
                    startTimeSec: currentTimeSec,
                    durationSec: 0.45,
                    section: 'Free Tap',
                    hand: wk.midi < 60 ? 'LH' : 'RH',
                  })
                }
                className={`flex-1 h-full mx-[1px] rounded-b-xl border transition-all flex flex-col items-center justify-end pb-1.5 text-[10px] font-black ${
                  lit
                    ? 'bg-gradient-to-b from-[#FFC4D0] to-[#F4607B] text-white border-white shadow-[0_0_20px_rgba(244,96,123,0.85)]'
                    : 'bg-gradient-to-b from-white to-[#ECE6FF] hover:from-[#FFF7FA] text-[#3B2B72] border-[#C9BDF2]'
                }`}
              >
                <span>{wk.label}</span>
              </button>
            );
          })}

          {/* Black Keys Overlay */}
          {blackKeys.map((bk) => {
            const lit = activeMidis.has(bk.midi);
            const widthPct = (100 / totalWhite) * 0.62;
            return (
              <button
                key={bk.midi}
                type="button"
                onClick={() =>
                  onTapNote({
                    pitch: bk.label,
                    noteName: bk.label.replace(/\d+$/, ''),
                    octave: Math.floor(bk.midi / 12) - 1,
                    midi: bk.midi,
                    freq: midiToFreq(bk.midi),
                    startTimeSec: currentTimeSec,
                    durationSec: 0.45,
                    section: 'Free Tap',
                    hand: bk.midi < 60 ? 'LH' : 'RH',
                  })
                }
                style={{
                  left: `${bk.leftPct - widthPct / 2}%`,
                  width: `${widthPct}%`,
                }}
                className={`absolute top-0 h-[58%] rounded-b-lg border z-20 flex items-end justify-center pb-1 text-[8px] font-bold transition-all ${
                  lit
                    ? 'bg-gradient-to-b from-[#F99E85] to-[#F4607B] text-white border-white shadow-[0_0_14px_#F4607B]'
                    : 'bg-gradient-to-b from-[#2A204C] to-[#110B26] text-white/75 border-[#493A7E] hover:bg-[#3A2D69]'
                }`}
              >
                {bk.label.replace(/\d+$/, '')}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
