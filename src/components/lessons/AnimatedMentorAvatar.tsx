/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { InstrumentType } from '../../types/vibex';
import { AnyMentorAction, MentorPosture } from '../../types/proceduralLesson';
import { Sparkles, Activity, CheckCircle, Volume2 } from 'lucide-react';

interface AnimatedMentorAvatarProps {
  instrument: InstrumentType;
  mentorAction: AnyMentorAction;
  mentorPosture: MentorPosture;
  isSpeaking: boolean;
  isPlayingAudio: boolean;
  activeNoteLabel?: string;
  className?: string;
}

export const AnimatedMentorAvatar: React.FC<AnimatedMentorAvatarProps> = ({
  instrument,
  mentorAction,
  mentorPosture,
  isSpeaking,
  isPlayingAudio,
  activeNoteLabel,
  className = '',
}) => {
  // Blinking cycle
  const [isBlinking, setIsBlinking] = useState(false);
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 160);
    }, 3800);
    return () => clearInterval(blinkInterval);
  }, []);

  // Mouth animation frame
  const [mouthPhase, setMouthPhase] = useState(0);
  useEffect(() => {
    if (!isSpeaking) {
      setMouthPhase(0);
      return;
    }
    const mouthInterval = setInterval(() => {
      setMouthPhase((prev) => (prev + 1) % 4);
    }, 120);
    return () => clearInterval(mouthInterval);
  }, [isSpeaking]);

  // Dynamic posture score simulation (reflecting mentor's teaching focus)
  const postureScore = mentorPosture === 'sitting_upright' ? 99 : 96;

  // Strumming / bowing / playing animation phase
  const [motionPhase, setMotionPhase] = useState(0);
  useEffect(() => {
    if (!isPlayingAudio) {
      setMotionPhase(0);
      return;
    }
    const motionInterval = setInterval(() => {
      setMotionPhase((p) => (p + 1) % 8);
    }, 90);
    return () => clearInterval(motionInterval);
  }, [isPlayingAudio]);

  // Instrument-specific accent colors & mentor identity
  const mentorName = instrument === 'keyboard' || instrument === 'guitar' ? 'Vibe' : 'Echo';
  const accentColor =
    instrument === 'guitar'
      ? '#8067FF'
      : instrument === 'keyboard'
      ? '#54D6C3'
      : instrument === 'violin'
      ? '#FF8066'
      : '#F4BB55';

  return (
    <div
      className={`relative rounded-3xl bg-[#0D0E17]/90 border border-[#303348] p-4 flex flex-col items-center justify-between overflow-hidden shadow-2xl backdrop-blur-md ${className}`}
    >
      {/* Background Studio Glow */}
      <div
        className="absolute -top-12 -left-12 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ backgroundColor: accentColor }}
      />
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#8067FF]/15 rounded-full blur-2xl pointer-events-none" />

      {/* Top Header Badge */}
      <div className="w-full flex items-center justify-between z-10 mb-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-mono tracking-wider text-[#A9A8BA] uppercase font-semibold">
            AI Mentor • {mentorName}
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#151725] border border-[#303348] text-[10px] font-mono text-emerald-300">
          <Activity className="w-3 h-3 text-emerald-400" />
          <span>Posture {postureScore}%</span>
        </div>
      </div>

      {/* 2D Vector Avatar Canvas / SVG Stage */}
      <div className="relative w-full max-w-[280px] aspect-square flex items-center justify-center my-auto">
        <svg
          viewBox="0 0 300 300"
          className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
        >
          <defs>
            <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E2034" />
              <stop offset="100%" stopColor="#121320" />
            </linearGradient>
            <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F9D7C2" />
              <stop offset="100%" stopColor="#E5BFA8" />
            </linearGradient>
            <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2D2B55" />
              <stop offset="100%" stopColor="#191833" />
            </linearGradient>
            <linearGradient id="instrumentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={accentColor} />
              <stop offset="100%" stopColor="#303348" />
            </linearGradient>
          </defs>

          {/* Torso & Shoulders */}
          <path
            d="M 80 270 C 80 210, 100 185, 150 185 C 200 185, 220 210, 220 270 Z"
            fill="url(#bodyGrad)"
            stroke="#303348"
            strokeWidth="2.5"
          />

          {/* Neck */}
          <rect
            x="136"
            y="150"
            width="28"
            height="40"
            rx="8"
            fill="url(#skinGrad)"
            stroke="#D09E83"
            strokeWidth="1.5"
          />

          {/* Head */}
          <ellipse
            cx="150"
            cy="120"
            rx="46"
            ry="52"
            fill="url(#skinGrad)"
            stroke="#D09E83"
            strokeWidth="1.5"
          />

          {/* Modern Hair */}
          <path
            d="M 104 125 C 100 80, 130 55, 175 60 C 205 65, 202 100, 196 125 C 185 85, 125 80, 104 125 Z"
            fill="url(#hairGrad)"
          />
          <path
            d="M 100 110 C 95 90, 115 65, 150 65 C 170 65, 185 75, 190 90 C 175 75, 135 75, 112 110 Z"
            fill="#4D4A80"
            opacity="0.6"
          />

          {/* Eyebrows */}
          <path
            d="M 122 102 Q 132 98 140 102"
            stroke="#2D2B55"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 160 102 Q 168 98 178 102"
            stroke="#2D2B55"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Eyes (Blinking support) */}
          {isBlinking ? (
            <>
              <line x1="124" y1="112" x2="138" y2="112" stroke="#2D2B55" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="162" y1="112" x2="176" y2="112" stroke="#2D2B55" strokeWidth="2.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              {/* Left Eye */}
              <ellipse cx="131" cy="112" rx="6" ry="6.5" fill="#151725" />
              <circle cx="133" cy="110" r="2" fill="#FFFFFF" />
              {/* Right Eye */}
              <ellipse cx="169" cy="112" rx="6" ry="6.5" fill="#151725" />
              <circle cx="171" cy="110" r="2" fill="#FFFFFF" />
            </>
          )}

          {/* Cute Nose */}
          <path
            d="M 150 115 Q 152 125 147 127"
            stroke="#C48E73"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Mouth with Speech Lip-Sync */}
          {isSpeaking ? (
            <ellipse
              cx="150"
              cy="142"
              rx={5 + mouthPhase * 1.5}
              ry={3 + mouthPhase * 1.8}
              fill="#984752"
              stroke="#682A33"
              strokeWidth="1.5"
            />
          ) : (
            <path
              d="M 142 140 Q 150 146 158 140"
              stroke="#984752"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          )}

          {/* Audio Resonance Wavelets when playing */}
          {isPlayingAudio && (
            <g opacity="0.7">
              <circle
                cx="150"
                cy="142"
                r={20 + motionPhase * 4}
                fill="none"
                stroke={accentColor}
                strokeWidth="1.5"
                opacity={1 - motionPhase / 8}
              />
            </g>
          )}

          {/* ========================================================= */}
          {/* INSTRUMENT SPECIFIC OVERLAYS */}
          {/* ========================================================= */}

          {/* GUITAR RENDERING */}
          {instrument === 'guitar' && (
            <g transform="translate(10, 30)">
              {/* Guitar Body */}
              <path
                d="M 70 210 C 60 170, 110 160, 130 180 C 150 200, 200 170, 230 220 C 250 255, 170 270, 110 260 Z"
                fill="url(#instrumentGrad)"
                stroke="#4C3FB5"
                strokeWidth="2.5"
              />
              {/* Soundhole */}
              <circle cx="160" cy="220" r="16" fill="#121320" stroke="#FF8066" strokeWidth="1.5" />
              {/* Fretboard Neck */}
              <line x1="50" y1="165" x2="160" y2="220" stroke="#25273B" strokeWidth="10" strokeLinecap="round" />
              {/* Strings */}
              <line x1="52" y1="163" x2="162" y2="218" stroke="#F6F4FF" strokeWidth="1" opacity="0.8" />
              <line x1="50" y1="165" x2="160" y2="220" stroke="#F6F4FF" strokeWidth="1.2" opacity="0.9" />
              <line x1="48" y1="167" x2="158" y2="222" stroke="#F6F4FF" strokeWidth="1.5" opacity="0.8" />
              {/* Animated Right Arm / Strumming Hand */}
              <path
                d={`M 195 200 Q 185 ${215 + (motionPhase % 2) * 8} 165 ${225 + (motionPhase % 2) * 6}`}
                stroke="url(#skinGrad)"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
              />
              {/* Pick in fingers */}
              <polygon
                points={`164,${223 + (motionPhase % 2) * 6} 168,${226 + (motionPhase % 2) * 6} 162,${229 + (motionPhase % 2) * 6}`}
                fill="#FF8066"
              />
            </g>
          )}

          {/* PIANO / KEYBOARD RENDERING */}
          {instrument === 'keyboard' && (
            <g transform="translate(45, 190)">
              {/* Keyboard Base */}
              <rect x="0" y="25" width="210" height="35" rx="6" fill="#151725" stroke="#303348" strokeWidth="2" />
              {/* White keys */}
              {[...Array(14)].map((_, i) => (
                <rect
                  key={i}
                  x={8 + i * 14}
                  y="28"
                  width="12"
                  height="28"
                  rx="2"
                  fill="#F6F4FF"
                  stroke="#A9A8BA"
                  strokeWidth="0.8"
                />
              ))}
              {/* Black keys */}
              {[1, 2, 4, 5, 6, 8, 9, 11, 12].map((k) => (
                <rect key={k} x={18 + k * 14} y="28" width="8" height="17" rx="1.5" fill="#121320" />
              ))}
              {/* Hands Arched Over Keys */}
              <ellipse
                cx={75 + (motionPhase % 2) * 4}
                cy="22"
                rx="18"
                ry="10"
                fill="url(#skinGrad)"
                stroke="#C48E73"
                strokeWidth="1"
              />
              <ellipse
                cx={135 - (motionPhase % 2) * 4}
                cy="22"
                rx="18"
                ry="10"
                fill="url(#skinGrad)"
                stroke="#C48E73"
                strokeWidth="1"
              />
            </g>
          )}

          {/* VIOLIN RENDERING */}
          {instrument === 'violin' && (
            <g transform="translate(50, 60)">
              {/* Violin Body tucked at shoulder */}
              <path
                d="M 60 110 C 50 85, 75 75, 90 90 C 95 95, 105 95, 110 90 C 125 75, 150 85, 140 110 C 130 130, 135 150, 115 160 C 85 160, 70 130, 60 110 Z"
                fill="#C86A4B"
                stroke="#8A3B22"
                strokeWidth="2"
              />
              <line x1="100" y1="80" x2="100" y2="160" stroke="#151725" strokeWidth="6" />
              {/* Animated Bow Gliding Horizontally */}
              <line
                x1={20 + (motionPhase % 8) * 16}
                y1="125"
                x2={160 + (motionPhase % 8) * 16}
                y2="135"
                stroke="#FF8066"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <line
                x1={22 + (motionPhase % 8) * 16}
                y1="129"
                x2={158 + (motionPhase % 8) * 16}
                y2="139"
                stroke="#F6F4FF"
                strokeWidth="1.5"
                opacity="0.9"
              />
            </g>
          )}

          {/* BANSURI RENDERING */}
          {instrument === 'bansuri' && (
            <g transform="translate(60, 115)">
              {/* Flute Shaft Held at 45 degree angle */}
              <rect
                x="30"
                y="15"
                width="150"
                height="12"
                rx="5"
                transform="rotate(18, 30, 15)"
                fill="#E5B263"
                stroke="#B28236"
                strokeWidth="2"
              />
              {/* Tone Holes */}
              {[60, 78, 96, 114, 132, 150].map((hx, idx) => (
                <circle
                  key={idx}
                  cx={hx}
                  cy={15 + hx * 0.3}
                  r="3.5"
                  fill={idx < 3 ? '#5B3B11' : '#F6F4FF'}
                  stroke="#331F04"
                  strokeWidth="1"
                />
              ))}
              {/* Subtle Breath Jet ripples */}
              {isPlayingAudio && (
                <path
                  d="M 32 12 Q 20 8 10 12"
                  stroke="#54D6C3"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  opacity={0.8}
                />
              )}
            </g>
          )}
        </svg>

        {/* Live Floating Note/Swara Badge */}
        {activeNoteLabel && (
          <div className="absolute top-2 right-2 px-3 py-1 rounded-xl bg-[#8067FF]/90 border border-white/20 text-white font-mono font-bold text-xs shadow-lg animate-bounce flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{activeNoteLabel}</span>
          </div>
        )}
      </div>

      {/* Bottom Status Cues */}
      <div className="w-full text-center mt-2 z-10">
        <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#F6F4FF]">
          {isSpeaking && <Volume2 className="w-3.5 h-3.5 text-[#8067FF] animate-pulse" />}
          <span className="capitalize">{mentorAction.replace(/_/g, ' ')}</span>
        </div>
        <p className="text-[11px] text-[#A9A8BA] mt-0.5 font-mono">
          Alignment: {mentorPosture.replace(/_/g, ' ')}
        </p>
      </div>
    </div>
  );
};
