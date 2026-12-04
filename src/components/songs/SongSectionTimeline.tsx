/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Check, Lock, Play } from 'lucide-react';
import { SongSectionData } from '../../types/songs';

interface SongSectionTimelineProps {
  sections: SongSectionData[];
  activeSectionName: string | null;
  completedSections: string[];
  /** Sections beyond completed + 2 appear visually locked until reached or unlocked in free nav */
  allowFreeJump?: boolean;
  onSelectSection: (section: SongSectionData) => void;
}

export const SongSectionTimeline: React.FC<SongSectionTimelineProps> = ({
  sections,
  activeSectionName,
  completedSections,
  allowFreeJump = true,
  onSelectSection,
}) => {
  if (!sections || sections.length === 0) return null;

  // Determine highest completed index so Bridge/Outro show the progressive lock visual cleanly like the reference
  const completedSet = new Set(completedSections);
  let highestDone = -1;
  sections.forEach((sec, idx) => {
    if (completedSet.has(sec.name)) highestDone = Math.max(highestDone, idx);
  });

  return (
    <div
      data-testid="song-section-timeline"
      className="w-full flex items-center justify-start sm:justify-center gap-0 overflow-x-auto no-scrollbar py-1 px-2"
    >
      {sections.map((sec, idx) => {
        const isCompleted = completedSet.has(sec.name);
        const isActive = activeSectionName === sec.name;
        const isVisuallyLocked = !isCompleted && !isActive && idx > Math.max(2, highestDone + 2);

        let pillClass =
          'bg-[#594EAD]/80 text-white/90 border border-white/15 hover:bg-[#6E60CA]';
        if (isCompleted) {
          pillClass =
            'bg-gradient-to-r from-[#F4607B] to-[#EE538D] text-white border border-pink-300/40 shadow-[0_0_16px_rgba(244,96,123,0.45)]';
        } else if (isActive) {
          pillClass =
            'bg-gradient-to-r from-[#FFE3B3] via-[#F9C694] to-[#F99E85] text-[#4E1F47] border border-white/60 shadow-[0_0_20px_rgba(249,158,133,0.6)]';
        } else if (isVisuallyLocked) {
          pillClass =
            'bg-[#392878]/85 text-white/65 border border-white/10 hover:bg-[#4B3696]/90';
        }

        return (
          <React.Fragment key={sec.name}>
            {idx > 0 && (
              <div
                aria-hidden="true"
                className={`h-[3px] w-4 sm:w-7 shrink-0 rounded-full transition-colors ${
                  idx <= highestDone + 1 || isActive
                    ? 'bg-gradient-to-r from-[#F4607B] to-[#F99E85]'
                    : 'bg-[#594EAD]/55'
                }`}
              />
            )}
            <button
              type="button"
              data-testid={`section-pill-${sec.name.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => {
                if (allowFreeJump || !isVisuallyLocked) {
                  onSelectSection(sec);
                }
              }}
              title={
                sec.description ||
                `${sec.name}${sec.chords?.length ? ` (${sec.chords.join(' - ')})` : ''}`
              }
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-1.5 rounded-full text-xs sm:text-[13px] font-extrabold transition-all active:scale-95 ${pillClass}`}
            >
              {isActive && !isCompleted && (
                <Play className="w-3 h-3 fill-[#4E1F47] text-[#4E1F47] shrink-0" />
              )}
              <span>{sec.name}</span>
              {isCompleted && <Check className="w-3.5 h-3.5 stroke-[3] shrink-0" />}
              {isVisuallyLocked && <Lock className="w-3 h-3 opacity-80 shrink-0" />}
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );
};
