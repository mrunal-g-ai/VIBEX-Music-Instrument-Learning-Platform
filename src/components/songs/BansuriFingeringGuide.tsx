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

// Normalized X% centers of the 6 playing holes on `public/assets/instruments/bansuri-3d.png` (measured from pixel centers)
const FLUTE_HOLE_X_PCT = [47.47, 54.7, 62.0, 69.3, 76.54, 83.78];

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
      className="flex-1 min-h-0 w-full flex flex-col justify-between gap-3 rounded-[26px] bg-gradient-to-b from-[#232061]/88 to-[#1D124B]/92 border border-[#78C681]/40 p-3.5 sm:p-5 shadow-[inset_0_1px_20px_rgba(120,198,129,0.18),0_18px_46px_rgba(10,6,34,0.52)] backdrop-blur-md select-none"
    >
      {/* Top: Scrolling Swara & Pitch Timeline Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-white/90">
          <span className="px-3 py-1 rounded-full bg-[#78C681]/22 text-[#A8F7B2] border border-[#78C681]/45 font-black">
            Bansuri Sargam Flow &amp; Meend Cues
          </span>
          {currentNote && (
            <span className="text-[#F6D781] font-extrabold tabular-nums">
              Swara: {currentNote.swara || currentNote.noteName} ({currentNote.pitch})
              {currentNote.articulation === 'meend' ? ' · Meend Glide' : ''}
            </span>
          )}
        </div>

        <div className="relative h-14 sm:h-16 rounded-2xl bg-[#141438]/85 border border-white/12 overflow-hidden flex items-center">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[30%] w-[3px] bg-[#F4607B] shadow-[0_0_14px_2px_#F4607B] z-20"
          />

          {visibleNotes.map(({ note, idx }) => {
            const leftPct = 30 + (note.startTimeSec - currentTimeSec) * 18;
            const widthPct = Math.max(8, note.durationSec * 18 - 1);
            const state = feedbackMap.get(idx);
            const isNow =
              activeNoteIndex === idx ||
              (currentTimeSec >= note.startTimeSec - 0.1 &&
                currentTimeSec <= note.startTimeSec + note.durationSec);

            let badgeBg = 'bg-[#5A9AD6]/85 border-[#9DD3FF]';
            if (state === 'correct') badgeBg = 'bg-[#78C681] border-white text-[#103616]';
            else if (state === 'timing_warn') badgeBg = 'bg-[#F6D781] border-white text-[#3B2600]';
            else if (state === 'missed') badgeBg = 'bg-[#F4607B] border-white';
            else if (isNow) badgeBg = 'bg-gradient-to-r from-[#F99E85] to-[#F4607B] border-white text-white';

            return (
              <button
                key={`${idx}-${note.startTimeSec}`}
                type="button"
                onClick={() => onTapNote(note)}
                style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                className={`absolute h-9 sm:h-10 rounded-full border-2 px-2.5 flex items-center justify-center gap-1.5 text-xs sm:text-sm font-black text-white shadow-md transition-transform motion-reduce:transition-none cursor-pointer ${badgeBg} ${
                  isNow ? 'scale-105 z-10' : ''
                }`}
              >
                <span>{note.swara || note.noteName}</span>
                <span className="text-[10px] opacity-85 hidden sm:inline">{note.pitch}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Center: High-Craft 3D Bamboo Bansuri with Precision Hole-Coverage Overlay + Breath Meter */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row items-center justify-center gap-4 sm:gap-6 py-2">
        <div className="relative w-full max-w-3xl flex flex-col items-center">
          <div className="relative w-full">
            <img
              src="/assets/instruments/bansuri-3d.png"
              alt="Indian Classical Bamboo Bansuri Flute"
              loading="lazy"
              className="w-full h-auto object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.55)]"
            />
            {/* Interactive Finger-Hole State Indicators overlaid directly onto the 6 bamboo tone holes */}
            {holes.map((holeVal, i) => {
              const isClosed = holeVal >= 0.9;
              const isHalf = holeVal > 0 && holeVal < 0.9;
              const leftPct = FLUTE_HOLE_X_PCT[i] ?? 50;

              return (
                <div
                  key={i}
                  style={{ left: `${leftPct}%`, top: '49.5%' }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none"
                >
                  <div
                    className={`w-4 h-4 sm:w-5 sm:h-5 lg:w-[23px] lg:h-[23px] rounded-full border-2 transition-all motion-reduce:transition-none ${
                      isClosed
                        ? 'bg-[#1D124B]/90 border-[#78C681] shadow-[0_0_14px_2px_rgba(120,198,129,0.95)]'
                        : isHalf
                        ? 'border-[#F6D781] shadow-[0_0_14px_2px_rgba(246,215,129,0.9)]'
                        : 'bg-[#FFF5DF]/80 border-white/80'
                    }`}
                    style={
                      isHalf
                        ? { background: 'linear-gradient(90deg, #1D124B 50%, #FFF5DF 50%)' }
                        : undefined
                    }
                  />
                </div>
              );
            })}
          </div>

          {/* Hole Labels aligned below flute */}
          <div className="w-full flex items-center justify-center gap-3 sm:gap-5 mt-2 text-[11px] font-bold text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1D124B] border border-[#78C681]" />
              Closed
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full border border-[#F6D781]"
                style={{ background: 'linear-gradient(90deg, #1D124B 50%, #FFF5DF 50%)' }}
              />
              Komal (Half)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFF5DF] border border-white" />
              Open
            </span>
          </div>
        </div>

        {/* Breath Intensity Card */}
        <div className="w-full lg:w-56 shrink-0 rounded-2xl bg-white/10 border border-white/18 p-3.5 text-white space-y-2 backdrop-blur-md">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 text-[#9DD3FF]">
              <Wind className="w-4 h-4" /> Breath Intensity
            </span>
            <span className="capitalize text-[#F6D781] font-black">
              {currentNote?.breathIntensity || 'medium'}
            </span>
          </div>
          <div className="h-3 rounded-full bg-white/15 overflow-hidden p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#78C681] via-[#5A9AD6] to-[#F4607B] transition-all duration-300 motion-reduce:transition-none"
              style={{ width: `${breathLevel}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Interactive Swara Selector Pads */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 flex-wrap">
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
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-black border transition-all motion-reduce:transition-none cursor-pointer ${
                isCurrent
                  ? 'bg-[#78C681] text-[#0E2F14] border-white shadow-[0_0_14px_rgba(120,198,129,0.7)] scale-105'
                  : 'bg-white/10 text-white border-white/15 hover:bg-white/22'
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
