/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { Wind } from 'lucide-react';
import { ArrangementNote, NoteFeedbackState } from '../../types/songs';

interface BansuriFingeringGuideProps {
  notes: ArrangementNote[];
  currentTimeSec: number;
  feedbackMap: Map<number, NoteFeedbackState>;
  activeNoteIndex: number | null;
  onTapNote: (note: ArrangementNote) => void;
}

const DEFAULT_HOLES = [1, 1, 1, 0, 0, 0];

const SWARA_QUICK_PADS: Array<{ swara: string; pitch: string; midi: number; holes: number[] }> = [
  { swara: 'Sa', pitch: 'C4', midi: 60, holes: [1, 1, 1, 0, 0, 0] },
  { swara: 'Re', pitch: 'D4', midi: 62, holes: [1, 1, 0, 0, 0, 0] },
  { swara: 'Ga', pitch: 'E4', midi: 64, holes: [1, 0, 0, 0, 0, 0] },
  { swara: 'Ma', pitch: 'F4', midi: 65, holes: [0.5, 0, 0, 0, 0, 0] },
  { swara: 'Pa', pitch: 'G4', midi: 67, holes: [1, 1, 1, 1, 1, 1] },
  { swara: 'Dha', pitch: 'A4', midi: 69, holes: [1, 1, 1, 1, 1, 0] },
  { swara: 'Ni', pitch: 'B4', midi: 71, holes: [1, 1, 1, 1, 0, 0] },
];

export const BansuriFingeringGuide: React.FC<BansuriFingeringGuideProps> = ({
  notes,
  currentTimeSec,
  feedbackMap,
  activeNoteIndex,
  onTapNote,
}) => {
  const visibleNotes = useMemo(() => {
    return notes
      .map((note, idx) => ({ note, idx }))
      .filter(({ note }) => {
        const end = note.startTimeSec + note.durationSec;
        return end >= currentTimeSec - 1.2 && note.startTimeSec <= currentTimeSec + 4.2;
      });
  }, [notes, currentTimeSec]);

  const currentNote = useMemo(() => {
    if (activeNoteIndex !== null && notes[activeNoteIndex]) return notes[activeNoteIndex];
    return (
      visibleNotes.find(
        ({ note }) =>
          currentTimeSec >= note.startTimeSec - 0.1 &&
          currentTimeSec <= note.startTimeSec + note.durationSec
      )?.note || visibleNotes[0]?.note || null
    );
  }, [activeNoteIndex, notes, visibleNotes, currentTimeSec]);

  const holes = currentNote?.holes && currentNote.holes.length === 6 ? currentNote.holes : DEFAULT_HOLES;
  const breathLevel =
    currentNote?.breathIntensity === 'strong' ? 92 : currentNote?.breathIntensity === 'soft' ? 40 : 66;

  return (
    <div
      data-testid="bansuri-fingering-stage"
      className="flex-1 w-full flex flex-col justify-between gap-3 rounded-[26px] bg-gradient-to-b from-[#1C2A4F]/88 to-[#221955]/90 border border-[#78C681]/35 p-3.5 sm:p-5 shadow-2xl backdrop-blur-md select-none"
    >
      {/* Scrolling Swara Timeline Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-bold text-white/90">
          <span className="px-2.5 py-0.5 rounded-full bg-[#78C681]/25 text-[#9FF3A9] border border-[#78C681]/45">
            Bansuri Sargam Flow &amp; Meend Cues
          </span>
          {currentNote && (
            <span className="text-[#F6D781]">
              Swara: {currentNote.swara || currentNote.noteName} ({currentNote.pitch})
              {currentNote.articulation === 'meend' ? ' · Glide (Meend)' : ''}
            </span>
          )}
        </div>

        <div className="relative h-14 rounded-2xl bg-[#141A38]/85 border border-white/12 overflow-hidden flex items-center">
          {/* Playhead at 30% */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[30%] w-[3px] bg-[#F4607B] shadow-[0_0_12px_#F4607B] z-20"
          />

          {visibleNotes.map(({ note, idx }) => {
            const leftPct = 30 + (note.startTimeSec - currentTimeSec) * 18;
            const widthPct = Math.max(7, note.durationSec * 18 - 1);
            const state = feedbackMap.get(idx);
            const isNow =
              activeNoteIndex === idx ||
              (currentTimeSec >= note.startTimeSec - 0.1 &&
                currentTimeSec <= note.startTimeSec + note.durationSec);

            let badgeBg = 'bg-[#5A9AD6]/80 border-[#9DD3FF]';
            if (state === 'correct') badgeBg = 'bg-[#78C681] border-white text-[#103616]';
            else if (state === 'missed') badgeBg = 'bg-[#F4607B] border-white';
            else if (isNow) badgeBg = 'bg-[#F6D781] border-white text-[#3B2600]';

            return (
              <button
                key={`${idx}-${note.startTimeSec}`}
                type="button"
                onClick={() => onTapNote(note)}
                style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                className={`absolute h-9 rounded-full border-2 px-2 flex items-center justify-center gap-1 text-xs font-black text-white shadow transition-transform ${badgeBg} ${
                  isNow ? 'scale-105 z-10' : ''
                }`}
              >
                <span>{note.swara || note.noteName}</span>
                <span className="text-[10px] opacity-80 hidden sm:inline">{note.pitch}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Center: Horizontal Bamboo Bansuri Flute with 6 Animated Finger Holes + Breath Meter */}
      <div className="flex flex-col sm:flex-row items-center gap-4 justify-center py-1">
        <div className="relative flex-1 w-full max-w-2xl rounded-full bg-gradient-to-b from-[#F4CB7C] via-[#DC9E4A] to-[#B67628] h-14 sm:h-16 border-2 border-[#FCE0A6]/70 shadow-[0_12px_28px_rgba(0,0,0,0.45)] flex items-center px-5 sm:px-7 justify-between">
          {/* Decorative silk binding bands */}
          <div className="w-2.5 h-full bg-[#F4607B] opacity-90 rounded-sm" />
          {/* Blow hole */}
          <div className="flex flex-col items-center">
            <div className="w-4 h-4 rounded-full bg-[#2A1508] border border-[#FFE9B8]/60" title="Blow Hole" />
            <span className="text-[8px] font-black text-[#472508] mt-0.5">BLOW</span>
          </div>

          {/* 6 Playing Holes */}
          <div className="flex items-center gap-3 sm:gap-5">
            {holes.map((holeVal, i) => {
              const isClosed = holeVal >= 0.9;
              const isHalf = holeVal > 0 && holeVal < 0.9;
              return (
                <div key={i} className="flex flex-col items-center">
                  <div
                    className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 transition-all flex items-center justify-center ${
                      isClosed
                        ? 'bg-[#231206] border-[#78C681] shadow-[0_0_12px_rgba(120,198,129,0.9)]'
                        : isHalf
                        ? 'border-[#F6D781] shadow-[0_0_12px_rgba(246,215,129,0.85)]'
                        : 'bg-[#FFF5DF]/85 border-[#7A4B16]'
                    }`}
                    style={
                      isHalf
                        ? { background: 'linear-gradient(90deg, #231206 50%, #FFF5DF 50%)' }
                        : undefined
                    }
                  />
                  <span className="text-[9px] font-black text-[#3B1E06] mt-0.5">H{i + 1}</span>
                </div>
              );
            })}
          </div>

          <div className="w-2.5 h-full bg-[#F4607B] opacity-90 rounded-sm" />
        </div>

        {/* Breath Intensity Meter */}
        <div className="w-full sm:w-44 shrink-0 rounded-2xl bg-white/8 border border-white/15 p-3 text-white space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold">
            <span className="inline-flex items-center gap-1 text-[#9DD3FF]">
              <Wind className="w-3.5 h-3.5" /> Breath Flow
            </span>
            <span className="capitalize text-[#F6D781]">{currentNote?.breathIntensity || 'medium'}</span>
          </div>
          <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#78C681] via-[#5A9AD6] to-[#F4607B] transition-all duration-300"
              style={{ width: `${breathLevel}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Interactive Swara Pad Row */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
        {SWARA_QUICK_PADS.map((pad) => {
          const isCurrent = currentNote?.swara === pad.swara || currentNote?.noteName === pad.pitch.charAt(0);
          return (
            <button
              key={pad.swara}
              type="button"
              onClick={() =>
                onTapNote({
                  pitch: pad.pitch,
                  noteName: pad.pitch.replace(/\d+$/, ''),
                  octave: 4,
                  midi: pad.midi,
                  freq: 440 * Math.pow(2, (pad.midi - 69) / 12),
                  startTimeSec: currentTimeSec,
                  durationSec: 0.7,
                  section: 'Swara Tap',
                  swara: pad.swara,
                  holes: pad.holes,
                  breathIntensity: 'medium',
                })
              }
              className={`px-3 py-1.5 rounded-xl text-xs font-black border transition-all ${
                isCurrent
                  ? 'bg-[#78C681] text-[#0E2F14] border-white shadow-md scale-105'
                  : 'bg-white/10 text-white border-white/15 hover:bg-white/20'
              }`}
            >
              {pad.swara} · {pad.pitch}
            </button>
          );
        })}
      </div>
    </div>
  );
};
