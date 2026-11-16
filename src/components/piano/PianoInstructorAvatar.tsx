/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, CheckCircle2, AlertTriangle, Music, Heart } from 'lucide-react';
import { MentorId, VIBE_MENTOR_PROFILE, ECHO_MENTOR_PROFILE } from '../../types/characterMentor';
import { CharacterMentorService } from '../../services/characterMentorService';

export type InstructorPose =
  | 'welcome'
  | 'explaining'
  | 'playing'
  | 'pointing'
  | 'correcting'
  | 'celebrating';

interface PianoInstructorAvatarProps {
  mentorId?: MentorId; // 'vibe' (default for piano/guitar) or 'echo' (for violin/bansuri)
  pose?: InstructorPose;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'portrait' | 'chibi' | 'full';
  showSpeechBubble?: boolean;
  speechText?: string;
  className?: string;
  isSpeaking?: boolean;
}

export const PianoInstructorAvatar: React.FC<PianoInstructorAvatarProps> = ({
  mentorId = 'vibe',
  pose = 'explaining',
  size = 'md',
  variant = 'portrait',
  showSpeechBubble = false,
  speechText,
  className = '',
  isSpeaking = false,
}) => {
  const [imageError, setImageError] = useState(false);
  const mentorProfile = mentorId === 'echo' ? ECHO_MENTOR_PROFILE : VIBE_MENTOR_PROFILE;

  // Size dimensions
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24 sm:w-28 sm:h-28',
    lg: 'w-36 h-36 sm:w-44 sm:h-44',
    xl: 'w-48 h-48 sm:w-60 sm:h-60',
  }[size];

  // Map pose to reference expression or chibi action
  const getAssetUrl = () => {
    if (variant === 'full') {
      return pose === 'playing' ? mentorProfile.assets.threeQuarterView : mentorProfile.assets.frontView;
    }

    if (variant === 'chibi') {
      const chibiMap: Record<InstructorPose, keyof typeof VIBE_MENTOR_PROFILE.assets.chibis> = {
        welcome: 'encouraging',
        explaining: 'explaining',
        playing: 'playing',
        pointing: 'explaining',
        correcting: 'listening',
        celebrating: 'celebrating',
      };
      return mentorProfile.assets.chibis[chibiMap[pose]] || mentorProfile.assets.portrait;
    }

    // Default portrait expression
    const exprMap: Record<InstructorPose, string> = {
      welcome: mentorId === 'vibe' ? 'cheerful' : 'smiling',
      explaining: 'talking',
      playing: 'focused',
      pointing: mentorId === 'vibe' ? 'excited' : 'confident',
      correcting: 'thinking',
      celebrating: mentorId === 'vibe' ? 'happy' : 'happy',
    };
    return mentorProfile.assets.expressions[exprMap[pose]] || mentorProfile.assets.portrait;
  };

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
        return { icon: Sparkles, color: 'bg-amber-500 text-white', border: 'border-amber-400' };
    }
  };

  const badge = getPoseBadge();
  const BadgeIcon = badge.icon;
  const assetUrl = getAssetUrl();

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      {/* Speaking Halo Animation */}
      {isSpeaking && (
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400/30 via-orange-500/30 to-indigo-500/30 animate-ping opacity-60 pointer-events-none scale-110" />
      )}

      {/* Main Avatar Container */}
      <div
        className={`relative ${sizeClasses} rounded-3xl overflow-hidden border-2 transition-all duration-300 shadow-xl backdrop-blur-md ${
          isSpeaking
            ? 'border-amber-400 ring-4 ring-amber-400/40 shadow-amber-500/30 scale-105'
            : 'border-amber-500/30 shadow-indigo-950/50 hover:border-amber-400/60'
        }`}
        style={{
          background: 'linear-gradient(135deg, rgba(30, 34, 56, 0.9) 0%, rgba(15, 23, 42, 0.95) 100%)',
        }}
      >
        {/* Soft studio backdrop lighting glow */}
        <div className="absolute inset-0 bg-radial from-amber-400/20 via-transparent to-transparent pointer-events-none" />

        {/* Character Illustration */}
        {!imageError ? (
          <img
            src={assetUrl}
            alt={`${mentorProfile.name} - ${mentorProfile.roleTitle}`}
            className="w-full h-full object-cover object-center transform transition-transform duration-300 hover:scale-105"
            onError={() => setImageError(true)}
          />
        ) : (
          // Vector SVG Fallback with exact Vibe / Echo appearance
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Background Gradient */}
            <defs>
              <linearGradient id={`mentorBg-${mentorId}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E2238" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill={`url(#mentorBg-${mentorId})`} />

            {/* Shoulders / Cream & Orange Jacket */}
            <path d="M 20 100 L 25 76 Q 50 68 75 76 L 80 100 Z" fill="#FDF8F0" />
            <path d="M 30 73 L 40 100 L 60 100 L 70 73 Z" fill="#18181B" />
            {/* Orange utility trim */}
            <path d="M 26 77 L 30 100" stroke="#F59E0B" strokeWidth="2.5" />
            <path d="M 74 77 L 70 100" stroke="#F59E0B" strokeWidth="2.5" />

            {/* Neck & Gold Pendant */}
            <path d="M 44 65 L 56 65 L 54 75 L 46 75 Z" fill="#FCD34D" opacity="0.9" />
            <polygon points="50,73 47,78 53,78" fill="#F59E0B" />

            {/* Head & Face */}
            <circle cx="50" cy="48" r="22" fill="#FDE68A" />

            {/* Dark Navy-Blue Anime Hair */}
            <path
              d="M 28 48 C 24 30, 36 22, 50 22 C 64 22, 76 30, 72 48 C 68 38, 62 30, 50 30 C 38 30, 32 38, 28 48 Z"
              fill="#1E2238"
            />
            {/* Hair bangs and side locks */}
            <path d="M 28 46 Q 32 60 38 52 Q 44 42 50 44 Q 56 42 62 52 Q 68 60 72 46 Z" fill="#1E2238" />

            {/* Hair Accessory: Orange triangle clip on left temple for Vibe / Headphones for Echo */}
            {mentorId === 'vibe' ? (
              <polygon points="34,36 40,33 38,40" fill="#F59E0B" stroke="#B45309" strokeWidth="0.8" />
            ) : (
              <path d="M 34 68 Q 50 78 66 68" stroke="#F59E0B" strokeWidth="4" fill="none" strokeLinecap="round" />
            )}

            {/* Large Expressive Eyes */}
            <ellipse cx="42" cy="48" rx="3.5" ry="4.5" fill="#78350F" />
            <circle cx="43" cy="46" r="1.3" fill="#FFFFFF" />
            <ellipse cx="58" cy="48" rx="3.5" ry="4.5" fill="#78350F" />
            <circle cx="59" cy="46" r="1.3" fill="#FFFFFF" />

            {/* Cheerful Mouth */}
            {pose === 'celebrating' || pose === 'welcome' ? (
              <path d="M 44 57 Q 50 63 56 57 Z" fill="#E11D48" />
            ) : (
              <path d="M 46 58 Q 50 62 54 58" stroke="#BE123C" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            )}

            {/* Soft Cheek Blush */}
            <circle cx="36" cy="53" r="3" fill="#FB7185" opacity="0.4" />
            <circle cx="64" cy="53" r="3" fill="#FB7185" opacity="0.4" />
          </svg>
        )}

        {/* Floating Pose Badge */}
        <div
          className={`absolute bottom-1 right-1 w-6 h-6 rounded-full ${badge.color} border ${badge.border} flex items-center justify-center shadow-md transform transition-transform duration-200 group-hover:scale-110`}
          title={`Mentor ${mentorProfile.name} is ${pose}`}
        >
          <BadgeIcon className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Mentor Identity Name Pill */}
      <div className="mt-1 flex items-center gap-1">
        <span className="text-[11px] font-extrabold text-amber-300 tracking-wide uppercase">
          {mentorProfile.name}
        </span>
        <span className="text-[9px] text-slate-400 font-medium">
          • {mentorProfile.assignedInstruments.includes('keyboard') ? 'Piano Mentor' : 'Violin Mentor'}
        </span>
      </div>

      {/* Speech Bubble */}
      {showSpeechBubble && speechText && (
        <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-64 bg-slate-900/95 border border-amber-400/40 text-slate-100 text-xs rounded-2xl p-2.5 shadow-2xl backdrop-blur-md pointer-events-none z-30 animate-in fade-in zoom-in-95 duration-200">
          <p className="text-center font-medium leading-tight text-slate-200">
            &ldquo;{speechText}&rdquo;
          </p>
          {/* Arrow */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900 border-b border-r border-amber-400/40 rotate-45" />
        </div>
      )}
    </div>
  );
};
