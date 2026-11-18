/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { InstrumentType } from '../../types/vibex';

export type OfficialMentorId = 'vibe' | 'echo';
export type OfficialMentorVariant = 'front' | '34' | 'portrait' | 'chibi' | 'expr';

export interface OfficialMentorSpriteProps {
  mentor: OfficialMentorId;
  variant?: OfficialMentorVariant;
  expression?: string;
  size?: number;
  shape?: 'rounded' | 'circle';
  className?: string;
  alt?: string;
}

const VALID_CHIBI_EXPRESSIONS = new Set([
  'celebrating',
  'encouraging',
  'explaining',
  'listening',
  'playing',
]);

const VALID_VIBE_EXPRESSIONS = new Set([
  'happy',
  'excited',
  'talking',
  'winking',
  'focused',
  'surprised',
  'thinking',
  'encouraging',
  'cheerful',
  'calm',
]);

const VALID_ECHO_EXPRESSIONS = new Set([
  'happy',
  'confident',
  'talking',
  'smiling',
  'focused',
  'surprised',
  'thinking',
  'encouraging',
  'winking',
  'calm',
]);

/**
 * Returns the official AI mentor assigned to each VIBEX instrument:
 * - Vibe (Female AI Mentor): Piano / Keyboard & Guitar
 * - Echo (Male AI Mentor): Violin & Bansuri
 */
export function getMentorForInstrument(
  instrument: InstrumentType | 'piano' | string
): OfficialMentorId {
  const normalized = String(instrument || '').toLowerCase().trim();
  if (normalized === 'violin' || normalized === 'bansuri') {
    return 'echo';
  }
  // piano, keyboard, guitar -> vibe
  return 'vibe';
}

/**
 * Resolves the exact verified PNG asset path in /assets/characters/
 * for the requested mentor, variant, and expression.
 */
export function getOfficialMentorAssetPath(
  mentor: OfficialMentorId,
  variant: OfficialMentorVariant = 'portrait',
  expression?: string
): string {
  const normalizedExpr = (expression || '').toLowerCase().trim();

  if (variant === 'front') {
    return `/assets/characters/${mentor}-front.png`;
  }
  if (variant === '34') {
    return `/assets/characters/${mentor}-34.png`;
  }
  if (variant === 'portrait') {
    return `/assets/characters/${mentor}-portrait.png`;
  }
  if (variant === 'chibi') {
    const pose = VALID_CHIBI_EXPRESSIONS.has(normalizedExpr)
      ? normalizedExpr
      : 'encouraging';
    return `/assets/characters/${mentor}-chibi-${pose}.png`;
  }

  // variant === 'expr'
  if (mentor === 'vibe') {
    let mapped = normalizedExpr || 'happy';
    if (mapped === 'confident') mapped = 'excited';
    if (mapped === 'smiling') mapped = 'cheerful';
    const safeExpr = VALID_VIBE_EXPRESSIONS.has(mapped) ? mapped : 'happy';
    return `/assets/characters/vibe-expr-${safeExpr}.png`;
  }

  let mapped = normalizedExpr || 'happy';
  if (mapped === 'excited') mapped = 'confident';
  if (mapped === 'cheerful') mapped = 'smiling';
  const safeExpr = VALID_ECHO_EXPRESSIONS.has(mapped) ? mapped : 'happy';
  return `/assets/characters/echo-expr-${safeExpr}.png`;
}

/**
 * Per-asset framing adjustments so character-sheet margin text ("Encouraging",
 * "Explaining", "Front View", etc.) and adjacent sprites never show, while
 * keeping each official Vibe/Echo face & upper body cleanly centered.
 */
function getSpriteCropStyle(
  mentor: OfficialMentorId,
  variant: OfficialMentorVariant
): React.CSSProperties {
  if (variant === 'chibi') {
    // object-cover + object-top already clips the bottom label band;
    // scale-[1.14..1.18] further ensures zero sheet labels or edge slivers show.
    if (mentor === 'vibe') {
      return {
        transform: 'scale(1.18) translateX(-7%)',
        transformOrigin: 'top center',
      };
    }
    return {
      transform: 'scale(1.14)',
      transformOrigin: 'top center',
    };
  }

  if (variant === 'expr') {
    if (mentor === 'vibe') {
      return {
        transform: 'scale(1.22) translateX(-5%)',
        transformOrigin: 'top center',
      };
    }
    return {
      transform: 'scale(1.24) translate(-4%, -13%)',
      transformOrigin: 'top center',
    };
  }

  if (variant === 'portrait') {
    if (mentor === 'echo') {
      return {
        transform: 'scale(1.14) translateY(-6%)',
        transformOrigin: 'top center',
      };
    }
    return {
      transform: 'scale(1.04)',
      transformOrigin: 'top center',
    };
  }

  if (variant === 'front' || variant === '34') {
    if (mentor === 'echo') {
      return {
        clipPath: 'inset(6.5% 0% 9% 0% round 12px)',
        transform: 'scale(1.12) translateY(-5%)',
        transformOrigin: 'top center',
      };
    }
    if (variant === '34') {
      return {
        clipPath: 'inset(0% 0% 0% 6% round 12px)',
        transform: 'scale(1.05)',
        transformOrigin: 'top center',
      };
    }
    return {
      clipPath: 'inset(0% 0% 0% 13% round 12px)',
      transform: 'scale(1.08) translateX(-4%)',
      transformOrigin: 'top center',
    };
  }

  return {};
}

export const OfficialMentorSprite: React.FC<OfficialMentorSpriteProps> = ({
  mentor,
  variant = 'portrait',
  expression,
  size = 96,
  shape = 'rounded',
  className = '',
  alt,
}) => {
  const [fallbackLevel, setFallbackLevel] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    setFallbackLevel(0);
  }, [mentor, variant, expression]);

  const mentorLabel = mentor === 'vibe' ? 'Vibe' : 'Echo';
  const resolvedAlt =
    alt || `${mentorLabel} — Official VIBEX AI Music Mentor`;

  const primarySrc = getOfficialMentorAssetPath(mentor, variant, expression);
  const portraitFallbackSrc = `/assets/characters/${mentor}-portrait.png`;
  const activeSrc = fallbackLevel === 0 ? primarySrc : portraitFallbackSrc;

  const isTallVariant = variant === 'front' || variant === '34';
  const containerWidth = isTallVariant ? Math.round(size * 0.48) : size;
  const containerHeight = size;

  const cropStyle =
    fallbackLevel === 0
      ? getSpriteCropStyle(mentor, variant)
      : getSpriteCropStyle(mentor, 'portrait');

  const frameRoundingClass =
    shape === 'circle'
      ? 'rounded-full'
      : isTallVariant
      ? 'rounded-2xl'
      : 'rounded-[24%]';

  const imgFitClass = isTallVariant
    ? 'w-full h-full object-contain object-top pointer-events-none'
    : 'w-full h-full object-cover object-top pointer-events-none';

  const handleError = () => {
    if (fallbackLevel === 0 && primarySrc !== portraitFallbackSrc) {
      setFallbackLevel(1);
    } else {
      setFallbackLevel(2);
    }
  };

  if (fallbackLevel === 2) {
    const gradient =
      mentor === 'vibe'
        ? 'linear-gradient(135deg, #F4607B 0%, #F99E85 100%)'
        : 'linear-gradient(135deg, #5A9AD6 0%, #594EAD 100%)';

    return (
      <div
        role="img"
        aria-label={resolvedAlt}
        className={`inline-flex items-center justify-center font-black text-white select-none shrink-0 shadow-[0_8px_20px_rgba(45,30,98,0.28)] ${frameRoundingClass} ${className}`}
        style={{
          width: containerWidth,
          height: containerHeight,
          background: gradient,
          fontSize: Math.max(14, Math.round(size * 0.34)),
        }}
      >
        {mentorLabel[0]}
      </div>
    );
  }

  return (
    <div
      className={`relative inline-flex items-center justify-center overflow-hidden shrink-0 select-none ${
        isTallVariant ? 'bg-[#F8F6FF]' : 'bg-[#FFF9FD]'
      } ${frameRoundingClass} ${className}`}
      style={{
        width: containerWidth,
        height: containerHeight,
        filter: 'drop-shadow(0 8px 18px rgba(38, 24, 86, 0.24))',
      }}
    >
      <img
        src={activeSrc}
        alt={resolvedAlt}
        draggable={false}
        onError={handleError}
        className={imgFitClass}
        style={cropStyle}
      />
    </div>
  );
};
