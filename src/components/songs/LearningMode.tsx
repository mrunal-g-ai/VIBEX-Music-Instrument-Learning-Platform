/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import { ArrangementNote, SongSectionData } from '../../types/songs';
import { InstrumentType } from '../../types/vibex';
import { OfficialMentorSprite } from '../common/OfficialMentorSprite';
import { INSTRUMENT_UI_META } from './songUiHelpers';

interface LearningModeProps {
  instrument: InstrumentType;
  activeSection: SongSectionData | null;
  activeNote: ArrangementNote | null;
  nextNote: ArrangementNote | null;
  completedSections: string[];
  onPlaySampleNote: (note: ArrangementNote) => void;
  onMarkSectionDone: (sectionName: string) => void;
  compact?: boolean;
}

export const LearningMode: React.FC<LearningModeProps> = ({
  instrument,
  activeSection,
  activeNote,
  nextNote,
  completedSections,
  onPlaySampleNote,
  onMarkSectionDone,
  compact = false,
}) => {
  const meta = INSTRUMENT_UI_META[instrument];
  const focusNote = activeNote || nextNote;
  const isSectionDone = activeSection ? completedSections.includes(activeSection.name) : false;

  const describeTechnique = (note: ArrangementNote | null): string => {
    if (!note) return 'Press Play or select any section pill to begin guided note-by-note study.';
    if (instrument === 'guitar') {
      const strNames = ['High E', 'B', 'G', 'D', 'A', 'Low E'];
      const sLabel = note.stringNumber ? strNames[note.stringNumber - 1] || `String ${note.stringNumber}` : 'String';
      return `Hold ${sLabel} · Fret ${note.fret ?? 0}${note.chord ? ` (${note.chord})` : ''}`;
    }
    if (instrument === 'keyboard') {
      return `Play ${note.pitch} (${note.hand === 'LH' ? 'Left Hand bass' : 'Right Hand melody'})${note.finger ? ` · Finger ${note.finger}` : ''}`;
    }
    if (instrument === 'violin') {
      return `${note.bowDirection === 'up' ? 'Up-bow [V]' : 'Down-bow [⨅]'} on ${note.stringName || 'A4'} · Finger ${note.finger ?? 0} (${note.pitch})`;
    }
    return `Swara ${note.swara || note.noteName} · Breath ${note.breathIntensity || 'medium'} (${note.pitch})`;
  };

  if (compact) {
    return (
      <div
        data-testid="learning-mode-strip"
        className="flex items-center justify-between gap-2 px-3 py-1 rounded-xl bg-white/8 border border-white/15 text-white/90 text-[11px] font-semibold"
      >
        <div className="flex items-center gap-2 min-w-0">
          <OfficialMentorSprite
            mentor={meta.mentor}
            variant="chibi"
            expression="explaining"
            size={22}
            shape="circle"
          />
          <span className="truncate">{describeTechnique(focusNote)}</span>
        </div>
        {activeSection && !isSectionDone && (
          <button
            type="button"
            onClick={() => onMarkSectionDone(activeSection.name)}
            className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#78C681]/25 text-[#A4F3AE] hover:bg-[#78C681]/40 font-bold"
          >
            <CheckCircle2 className="w-3 h-3" />
            <span>Mark {activeSection.name} ✓</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      data-testid="learning-mode-panel"
      className="flex flex-wrap items-center justify-between gap-3 px-4 py-2 rounded-2xl bg-[#30206E]/75 border border-white/15 text-white text-xs backdrop-blur-md"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <OfficialMentorSprite
          mentor={meta.mentor}
          variant="chibi"
          expression="encouraging"
          size={30}
          shape="circle"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-black text-[#F6D781]">
            <Sparkles className="w-3 h-3" />
            <span>{meta.mentorName}&apos;s Guided Learn Cue</span>
          </div>
          <p className="text-xs font-semibold text-white/90 truncate">{describeTechnique(focusNote)}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {focusNote && (
          <button
            type="button"
            onClick={() => onPlaySampleNote(focusNote)}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold transition-colors"
          >
            <Volume2 className="w-3 h-3" />
            <span>Hear Cue ({focusNote.pitch})</span>
          </button>
        )}
        {activeSection && (
          <button
            type="button"
            onClick={() => onMarkSectionDone(activeSection.name)}
            disabled={isSectionDone}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
              isSectionDone
                ? 'bg-[#78C681]/25 text-[#A9F6B1] cursor-default'
                : 'bg-[#F4607B] hover:bg-[#E13E5E] text-white'
            }`}
          >
            <CheckCircle2 className="w-3 h-3" />
            <span>{isSectionDone ? `${activeSection.name} Completed` : `Complete ${activeSection.name}`}</span>
          </button>
        )}
      </div>
    </div>
  );
};
