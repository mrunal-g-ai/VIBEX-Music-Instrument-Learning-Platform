/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, CheckCircle2, AlertTriangle, Music, Heart } from 'lucide-react';

export type InstructorPose =
  | 'welcome'
  | 'explaining'
  | 'playing'
  | 'pointing'
  | 'correcting'
  | 'celebrating';

interface PianoInstructorAvatarProps {
  pose?: InstructorPose;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSpeechBubble?: boolean;
  speechText?: string;
  className?: string;
  isSpeaking?: boolean;
}

export const PianoInstructorAvatar: React.FC<PianoInstructorAvatarProps> = ({
  pose = 'explaining',
  size = 'md',
  showSpeechBubble = false,
  speechText,
  className = '',
  isSpeaking = false,
}) => {
  const [imageError, setImageError] = useState(false);

  // Size dimensions
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24 sm:w-28 sm:h-28',
    lg: 'w-36 h-36 sm:w-44 sm:h-44',
    xl: 'w-48 h-48 sm:w-60 sm:h-60',
  }[size];

  // Pose badge icon & mood
  const getPoseBadge = () => {
    switch (pose) {
      case 'celebrating':
        return { icon: Sparkles, color: 'bg-amber-400 text-amber-950', border: 'border-amber-300' };
      case 'correcting':
        return { icon: AlertTriangle, color: 'bg-rose-500 text-white', border: 'border-rose-400' };
      case 'playing':
        return { icon: Music, color: 'bg-[#8067FF] text-white', border: 'border-[#A78BFA]' };
      case 'welcome':
        return { icon: Heart, color: 'bg-emerald-400 text-emerald-950', border: 'border-emerald-300' };
      case 'pointing':
      case 'explaining':
      default:
        return { icon: Sparkles, color: 'bg-indigo-500 text-white', border: 'border-indigo-400' };
    }
  };

  const badge = getPoseBadge();
  const BadgeIcon = badge.icon;

  return (
    <div className={`relative flex items-center gap-3 select-none ${className}`}>
      {/* Avatar Container with Glassmorphism Halo */}
      <div className="relative group">
        {/* Soft Ambient Radial Glow */}
        <div
          className={`absolute -inset-1.5 rounded-full blur-md opacity-70 transition-all duration-500 ${
            pose === 'celebrating'
              ? 'bg-amber-400/50'
              : pose === 'correcting'
              ? 'bg-rose-500/50'
              : 'bg-[#8067FF]/50'
          }`}
        />

        {/* Circular Avatar Frame */}
        <div
          className={`relative ${sizeClasses} rounded-full overflow-hidden border-2 border-white/20 bg-gradient-to-b from-[#2E2856] via-[#1E1B38] to-[#121024] shadow-xl flex items-center justify-center`}
        >
          {/* External Instructor Image (If provided in /assets/instructor_character.png) */}
          {!imageError ? (
            <img
              src="/assets/instructor_character.png"
              alt="Piano Instructor Aria"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            /* High-Fidelity Consistent Vector Maestro Avatar */
            <svg
              viewBox="0 0 160 160"
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Studio Background Backdrop */}
              <circle cx="80" cy="80" r="78" fill="url(#bgGrad)" />

              {/* Grand Piano Rim in background */}
              <path
                d="M10 130 C40 100, 120 100, 150 130 L160 160 L0 160 Z"
                fill="#0F0E1A"
                opacity="0.8"
              />
              <path d="M25 125 L135 125" stroke="#8067FF" strokeWidth="1" strokeDasharray="3 3" />

              {/* Shoulders & Tailored Lavender Knit Sweater */}
              <path
                d="M32 160 C32 128, 48 116, 80 116 C112 116, 128 128, 128 160 Z"
                fill="url(#sweaterGrad)"
              />
              {/* V-Neckline Collar */}
              <path d="M68 116 L80 134 L92 116 Z" fill="#FCE7D8" />
              {/* Pearl Button Detail */}
              <circle cx="80" cy="142" r="2.5" fill="#FFFFFF" />
              <circle cx="80" cy="152" r="2.5" fill="#FFFFFF" />

              {/* Neck */}
              <rect x="71" y="94" width="18" height="26" rx="4" fill="#FCE7D8" />

              {/* Face Shape */}
              <path
                d="M58 64 C58 45, 102 45, 102 64 C102 88, 80 98, 80 98 C80 98, 58 88, 58 64 Z"
                fill="#FFE2CC"
              />

              {/* Chestnut Hair - Back Half-Updo */}
              <ellipse cx="80" cy="48" rx="36" ry="32" fill="#3D2314" />
              <circle cx="80" cy="22" r="14" fill="#3D2314" />
              {/* Hair bun pearl pin */}
              <circle cx="80" cy="22" r="4" fill="#E2E8F0" />

              {/* Chestnut Hair - Front Waves Frame */}
              <path
                d="M48 54 C48 38, 62 30, 80 30 C98 30, 112 38, 112 54 C112 62, 106 72, 104 76 C98 56, 92 50, 80 50 C68 50, 62 56, 56 76 C54 72, 48 62, 48 54 Z"
                fill="#4A2A18"
              />

              {/* Eyebrows */}
              <path
                d="M64 58 Q70 55 76 58"
                stroke="#2B160C"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M84 58 Q90 55 96 58"
                stroke="#2B160C"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Hazel Eyes */}
              <ellipse cx="70" cy="66" rx="4.5" ry="5.5" fill="#FFFFFF" />
              <circle cx="70" cy="66" r="3.5" fill="#4B6043" />
              <circle cx="71" cy="65" r="1.5" fill="#000000" />
              <circle cx="72" cy="64" r="1" fill="#FFFFFF" />

              <ellipse cx="90" cy="66" rx="4.5" ry="5.5" fill="#FFFFFF" />
              <circle cx="90" cy="66" r="3.5" fill="#4B6043" />
              <circle cx="91" cy="65" r="1.5" fill="#000000" />
              <circle cx="92" cy="64" r="1" fill="#FFFFFF" />

              {/* Cute Nose */}
              <path d="M79 73 Q80 76 82 76" stroke="#E5B299" strokeWidth="1.5" strokeLinecap="round" />

              {/* Warm Mouth with Speech Animation */}
              {isSpeaking ? (
                <ellipse cx="80" cy="84" rx="4" ry="4" fill="#C24153">
                  <animate
                    attributeName="ry"
                    values="2;5;3;5;2"
                    dur="0.6s"
                    repeatCount="indefinite"
                  />
                </ellipse>
              ) : pose === 'celebrating' ? (
                <path
                  d="M72 82 Q80 92 88 82"
                  stroke="#C24153"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="#FFF1F2"
                />
              ) : pose === 'correcting' ? (
                <path
                  d="M74 86 Q80 82 86 86"
                  stroke="#9F1239"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M73 83 Q80 89 87 83"
                  stroke="#C24153"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}

              {/* Gentle Blush */}
              <circle cx="63" cy="74" r="4.5" fill="#FDA4AF" opacity="0.4" />
              <circle cx="97" cy="74" r="4.5" fill="#FDA4AF" opacity="0.4" />

              {/* Expressive Hands based on Pose */}
              {pose === 'pointing' && (
                <g>
                  <circle cx="112" cy="115" r="9" fill="#FFE2CC" />
                  <path
                    d="M112 110 L132 88"
                    stroke="#FFE2CC"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <polygon points="132,88 128,94 135,93" fill="#FFE2CC" />
                </g>
              )}
              {pose === 'celebrating' && (
                <g>
                  <circle cx="48" cy="112" r="7" fill="#FFE2CC" />
                  <circle cx="112" cy="112" r="7" fill="#FFE2CC" />
                  <path d="M48 112 Q36 90 42 80" stroke="#FFE2CC" strokeWidth="5" strokeLinecap="round" />
                  <path d="M112 112 Q124 90 118 80" stroke="#FFE2CC" strokeWidth="5" strokeLinecap="round" />
                </g>
              )}

              <defs>
                <linearGradient id="bgGrad" x1="0" y1="0" x2="160" y2="160" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#312E81" />
                  <stop offset="1" stopColor="#1E1B4B" />
                </linearGradient>
                <linearGradient id="sweaterGrad" x1="32" y1="116" x2="128" y2="160" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#B4A4EE" />
                  <stop offset="1" stopColor="#7C3AED" />
                </linearGradient>
              </defs>
            </svg>
          )}

          {/* Speaking Audio Indicator Ring */}
          {isSpeaking && (
            <div className="absolute inset-0 rounded-full border-2 border-emerald-400 animate-ping opacity-60 pointer-events-none" />
          )}
        </div>

        {/* Small Pose Action Badge */}
        <div
          className={`absolute -bottom-1 -right-1 p-1 rounded-full ${badge.color} border ${badge.border} shadow-md`}
        >
          <BadgeIcon className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Optional Speech Bubble */}
      {showSpeechBubble && speechText && (
        <div className="relative flex-1 max-w-sm p-3.5 rounded-2xl bg-[#161828]/90 backdrop-blur-md border border-white/10 shadow-xl text-xs text-[#E2E8F0] leading-relaxed animate-fade-in">
          {/* Arrow */}
          <div className="absolute top-1/2 -left-2 -translate-y-1/2 w-0 h-0 border-y-4 border-y-transparent border-r-8 border-r-[#161828]/90" />
          <div className="flex items-center gap-1.5 mb-1 font-semibold text-[#A78BFA] text-[11px] uppercase tracking-wider">
            <span>Aria</span>
            <span className="text-[#64748B]">•</span>
            <span className="text-[#94A3B8]">VIBEX Piano Mentor</span>
          </div>
          <p>{speechText}</p>
        </div>
      )}
    </div>
  );
};
