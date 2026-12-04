/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { InstrumentType } from '../../types/vibex';
import { SongArrangement, SongLearningProgressRecord, SongRecord } from '../../types/songs';
import { OfficialMentorSprite } from '../common/OfficialMentorSprite';
import { INSTRUMENT_UI_META } from './songUiHelpers';

interface InstrumentSelectorProps {
  song: SongRecord;
  selectedInstrument: InstrumentType;
  onSelectInstrument: (inst: InstrumentType) => void;
  onLaunchInstrument: (inst: InstrumentType) => void;
}

const ORDERED_INSTRUMENTS: InstrumentType[] = ['guitar', 'keyboard', 'violin', 'bansuri'];

export const InstrumentSelector: React.FC<InstrumentSelectorProps> = ({
  song,
  selectedInstrument,
  onSelectInstrument,
  onLaunchInstrument,
}) => {
  return (
    <div className="space-y-3" data-testid="instrument-selector">
      <div className="flex items-center justify-between">
        <h3 className="text-sm sm:text-base font-black text-[#231B4D] flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#F4607B]" />
          Choose Instrument Learning Interface
        </h3>
        <span className="text-[11px] font-semibold text-[#594EAD]/70">
          Tailored notation &amp; sound per instrument
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {ORDERED_INSTRUMENTS.map((inst) => {
          const meta = INSTRUMENT_UI_META[inst];
          const arr: SongArrangement | undefined = song.arrangements?.[inst];
          const isAvailable =
            Boolean(arr && arr.is_playable && arr.notes.length > 0) ||
            song.availableInstruments.includes(inst);
          const progress: SongLearningProgressRecord | undefined =
            song.learningProgress?.[inst];
          const isSelected = selectedInstrument === inst;
          const totalSections = arr?.sections?.length ?? 0;
          const completedSections = progress?.completed_sections?.length ?? 0;

          return (
            <div
              key={inst}
              data-testid={`instrument-option-${inst}`}
              onClick={() => isAvailable && onSelectInstrument(inst)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && isAvailable) {
                  e.preventDefault();
                  onSelectInstrument(inst);
                }
              }}
              className={`relative rounded-[22px] p-4 transition-all border flex flex-col justify-between gap-3 ${
                !isAvailable
                  ? 'bg-purple-50/60 border-purple-200/50 opacity-60 cursor-not-allowed'
                  : isSelected
                  ? 'bg-white border-[#F4607B] ring-2 ring-[#F4607B]/25 shadow-[0_12px_28px_rgba(244,96,123,0.18)] cursor-pointer'
                  : 'bg-white/95 border-purple-200/70 hover:border-[#594EAD]/50 hover:shadow-md cursor-pointer'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl shadow-sm text-white"
                    style={{ background: meta.bgGradient }}
                  >
                    {meta.emoji}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <OfficialMentorSprite
                      mentor={meta.mentor}
                      variant="chibi"
                      expression="encouraging"
                      size={30}
                      shape="circle"
                      className="ring-1 ring-[#594EAD]/20"
                    />
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <h4 className="font-black text-base text-[#231B4D]">{meta.label}</h4>
                  {isAvailable ? (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#78C681]/18 text-[#287D37]">
                      {arr?.difficulty || song.difficulty}
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 inline-flex items-center gap-1">
                      <Lock className="w-2.5 h-2.5" /> N/A
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#594EAD]/80 mt-1 leading-snug line-clamp-2">
                  {meta.description}
                </p>

                {arr && (
                  <p className="text-[11px] font-semibold text-[#594EAD]/75 mt-2">
                    {arr.sections?.length || 0} sections · {arr.notes?.length || 0} notes · {arr.tempo_bpm} BPM
                  </p>
                )}

                {progress && (completedSections > 0 || progress.best_accuracy > 0) && (
                  <div className="mt-2 flex items-center gap-2 text-[11px] font-bold text-[#287D37]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>
                      {totalSections > 0
                        ? `${completedSections}/${totalSections} sections`
                        : `${completedSections} sections`}
                      {progress.best_accuracy > 0 ? ` · Best ${Math.round(progress.best_accuracy)}%` : ''}
                    </span>
                  </div>
                )}
              </div>

              <button
                type="button"
                disabled={!isAvailable}
                data-testid={`launch-instrument-${inst}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (isAvailable) onLaunchInstrument(inst);
                }}
                className={`w-full py-2 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all ${
                  !isAvailable
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : isSelected
                    ? 'bg-gradient-to-r from-[#F4607B] to-[#E13E5E] text-white shadow-md hover:brightness-105'
                    : 'bg-[#594EAD]/10 text-[#594EAD] hover:bg-[#594EAD] hover:text-white'
                }`}
              >
                <span>Open {meta.label} Studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
