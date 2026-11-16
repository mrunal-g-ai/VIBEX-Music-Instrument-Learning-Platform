/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useInstrument } from '../../contexts/InstrumentContext';
import { MentorId } from '../../types/theme';

export type MentorExpression =
  | 'portrait'
  | 'happy'
  | 'excited'
  | 'confident'
  | 'talking'
  | 'focused'
  | 'calm'
  | 'encouraging'
  | 'chibi_playing'
  | 'chibi_encouraging'
  | 'chibi_explaining'
  | 'chibi_celebrating';

interface VibexMentorAvatarProps {
  mentor?: MentorId; // Defaults to active instrument's mentor
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  expression?: MentorExpression;
  showBadge?: boolean;
  className?: string;
  animate?: boolean;
}

const SIZE_MAP = {
  xs: 'w-7 h-7 text-xs',
  sm: 'w-10 h-10 text-sm',
  md: 'w-14 h-14 text-base',
  lg: 'w-20 h-20 text-xl',
  xl: 'w-28 h-28 text-2xl',
};

export const VibexMentorAvatar: React.FC<VibexMentorAvatarProps> = ({
  mentor: mentorProp,
  size = 'md',
  expression = 'portrait',
  showBadge = false,
  className = '',
  animate = false,
}) => {
  const { theme } = useInstrument();
  const mentorId: MentorId = mentorProp || theme.mentor;
  const isVibe = mentorId === 'vibe';
  const mentorName = isVibe ? 'Vibe' : 'Echo';

  const [hasError, setHasError] = useState(false);

  // Map expression to local asset file
  const getAssetPath = (): string => {
    const prefix = isVibe ? 'vibe' : 'echo';

    if (expression === 'portrait') return `/assets/characters/${prefix}-portrait.png`;
    if (expression === 'chibi_playing') return `/assets/characters/${prefix}-chibi-playing.png`;
    if (expression === 'chibi_encouraging') return `/assets/characters/${prefix}-chibi-encouraging.png`;
    if (expression === 'chibi_explaining') return `/assets/characters/${prefix}-chibi-explaining.png`;
    if (expression === 'chibi_celebrating') return `/assets/characters/${prefix}-chibi-celebrating.png`;

    if (expression === 'excited' && !isVibe) {
      return `/assets/characters/echo-expr-confident.png`;
    }
    if (expression === 'confident' && isVibe) {
      return `/assets/characters/vibe-expr-excited.png`;
    }

    return `/assets/characters/${prefix}-expr-${expression}.png`;
  };

  const assetSrc = getAssetPath();
  const sizeClasses = SIZE_MAP[size];

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      <div
        className={`rounded-2xl overflow-hidden border flex items-center justify-center transition-all ${sizeClasses} ${
          animate ? 'hover:scale-105' : ''
        }`}
        style={{
          backgroundColor: theme.palette.bgSurface,
          borderColor: theme.palette.borderMedium,
          boxShadow: `0 4px 16px -2px ${theme.palette.glow}`,
        }}
      >
        {!hasError ? (
          <img
            src={assetSrc}
            alt={`${mentorName} Mentor`}
            className="w-full h-full object-cover object-top"
            onError={() => setHasError(true)}
          />
        ) : (
          /* Sleek vector fallback with mentor initials and theme styling */
          <div
            className="w-full h-full flex flex-col items-center justify-center font-black"
            style={{
              background: theme.palette.accentGradient,
              color: isVibe ? '#1A1201' : '#FFFFFF',
            }}
          >
            <span>{mentorName[0]}</span>
          </div>
        )}
      </div>

      {showBadge && (
        <span
          className="absolute -bottom-1 -right-1 px-1.5 py-0.2 rounded-md text-[9px] font-mono font-bold shadow-md uppercase tracking-tight"
          style={{
            backgroundColor: theme.palette.primary,
            color: theme.palette.textInverse,
          }}
        >
          {mentorName}
        </span>
      )}
    </div>
  );
};
