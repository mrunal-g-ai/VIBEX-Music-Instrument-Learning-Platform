/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PracticeMapDiagram } from '../../types/practiceMapCurriculum';
import { InstrumentType } from '../../types/vibex';

interface PracticeDiagramViewerProps {
  diagram: PracticeMapDiagram;
  instrument: InstrumentType;
}

export const PracticeDiagramViewer: React.FC<PracticeDiagramViewerProps> = ({
  diagram,
  instrument,
}) => {
  // Render specific SVG visualizations based on diagram type
  const renderVisual = () => {
    switch (diagram.type) {
      case 'fretboard':
        return (
          <div className="w-full flex flex-col items-center py-4 bg-[#0A0C14] rounded-xl border border-[#202236]">
            <svg
              viewBox="0 0 500 160"
              className="w-full max-w-lg h-auto select-none"
              aria-label={diagram.title}
            >
              {/* Wooden neck base */}
              <rect x="30" y="20" width="440" height="110" rx="6" fill="#181A2A" stroke="#2B2D46" strokeWidth="2" />
              {/* Nut */}
              <rect x="50" y="20" width="10" height="110" fill="#E2E8F0" rx="2" />
              {/* Fret wires */}
              {[120, 190, 260, 330, 400, 460].map((x, idx) => (
                <line key={idx} x1={x} y1="20" x2={x} y2="130" stroke="#71717A" strokeWidth="2.5" />
              ))}
              {/* Fret marker inlays */}
              <circle cx="155" cy="75" r="5" fill="#3B3D5A" />
              <circle cx="225" cy="75" r="5" fill="#3B3D5A" />
              <circle cx="295" cy="75" r="5" fill="#3B3D5A" />
              <circle cx="365" cy="75" r="5" fill="#8067FF" />
              {/* 6 Guitar strings with gauges */}
              {[
                { y: 30, w: 3.5, note: 'E' },
                { y: 48, w: 2.8, note: 'A' },
                { y: 66, w: 2.2, note: 'D' },
                { y: 84, w: 1.8, note: 'G' },
                { y: 102, w: 1.4, note: 'B' },
                { y: 120, w: 1.0, note: 'e' },
              ].map((s, idx) => (
                <g key={idx}>
                  <line x1="40" y1={s.y} x2="470" y2={s.y} stroke="#CBD5E1" strokeWidth={s.w} opacity={0.85} />
                  <text x="22" y={s.y + 4} fill="#94A3B8" fontSize="11" fontFamily="monospace" textAnchor="middle">
                    {s.note}
                  </text>
                </g>
              ))}
              {/* Fret numbers */}
              <text x="85" y="148" fill="#64748B" fontSize="11" textAnchor="middle" fontFamily="monospace">Fret 1</text>
              <text x="155" y="148" fill="#64748B" fontSize="11" textAnchor="middle" fontFamily="monospace">Fret 2</text>
              <text x="225" y="148" fill="#64748B" fontSize="11" textAnchor="middle" fontFamily="monospace">Fret 3</text>
              <text x="295" y="148" fill="#64748B" fontSize="11" textAnchor="middle" fontFamily="monospace">Fret 4</text>
              <text x="365" y="148" fill="#8067FF" fontSize="11" textAnchor="middle" fontFamily="monospace" fontWeight="bold">Fret 5</text>
            </svg>
          </div>
        );

      case 'keyboard':
        return (
          <div className="w-full flex flex-col items-center py-4 bg-[#0A0C14] rounded-xl border border-[#202236]">
            <svg
              viewBox="0 0 460 150"
              className="w-full max-w-md h-auto select-none"
              aria-label={diagram.title}
            >
              {/* 14 White keys (2 octaves C to B) */}
              {[
                'C', 'D', 'E', 'F', 'G', 'A', 'B',
                'C', 'D', 'E', 'F', 'G', 'A', 'B'
              ].map((note, idx) => {
                const x = 20 + idx * 30;
                const isMiddleC = idx === 0 || idx === 7;
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y="15"
                      width="28"
                      height="115"
                      rx="3"
                      fill={isMiddleC ? '#1E2238' : '#141624'}
                      stroke={isMiddleC ? '#8067FF' : '#2D304A'}
                      strokeWidth={isMiddleC ? '2' : '1.5'}
                    />
                    <text
                      x={x + 14}
                      y="118"
                      fill={isMiddleC ? '#8067FF' : '#94A3B8'}
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight={isMiddleC ? 'bold' : 'normal'}
                      textAnchor="middle"
                    >
                      {note}
                    </text>
                  </g>
                );
              })}
              {/* Black keys */}
              {[
                38, 68,        // C#, D#
                128, 158, 188, // F#, G#, A#
                248, 278,      // C#, D#
                338, 368, 398  // F#, G#, A#
              ].map((bx, idx) => (
                <rect
                  key={idx}
                  x={bx}
                  y="15"
                  width="18"
                  height="72"
                  rx="2"
                  fill="#0B0C15"
                  stroke="#383B55"
                  strokeWidth="1.5"
                />
              ))}
              {/* Middle C marker pin */}
              <circle cx="34" cy="50" r="5" fill="#8067FF" />
              <text x="34" y="40" fill="#8067FF" fontSize="10" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">
                Mid C
              </text>
            </svg>
          </div>
        );

      case 'fingerboard':
        return (
          <div className="w-full flex flex-col items-center py-4 bg-[#0A0C14] rounded-xl border border-[#202236]">
            <svg
              viewBox="0 0 460 140"
              className="w-full max-w-md h-auto select-none"
              aria-label={diagram.title}
            >
              {/* Fingerboard wooden taper */}
              <polygon points="40,35 420,20 420,120 40,105" fill="#131522" stroke="#2B2D46" strokeWidth="2" />
              {/* Nut */}
              <rect x="40" y="32" width="8" height="76" fill="#F1F5F9" rx="1" />
              {/* Finger tape guide positions (1st, 2nd, 3rd, 4th fingers) */}
              {[120, 180, 240, 300].map((tx, idx) => (
                <g key={idx}>
                  <line x1={tx} y1="28" x2={tx} y2="112" stroke="#6366F1" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.6" />
                  <text x={tx} y="128" fill="#818CF8" fontSize="10" fontFamily="monospace" textAnchor="middle">
                    Finger {idx + 1}
                  </text>
                </g>
              ))}
              {/* 4 Violin strings: G, D, A, E */}
              {[
                { y1: 45, y2: 35, w: 2.8, note: 'G' },
                { y1: 62, y2: 55, w: 2.2, note: 'D' },
                { y1: 78, y2: 80, w: 1.6, note: 'A' },
                { y1: 95, y2: 105, w: 1.0, note: 'E' },
              ].map((s, idx) => (
                <g key={idx}>
                  <line x1="45" y1={s.y1} x2="420" y2={s.y2} stroke="#CBD5E1" strokeWidth={s.w} opacity="0.9" />
                  <text x="24" y={s.y1 + 4} fill="#94A3B8" fontSize="11" fontFamily="monospace" textAnchor="middle">
                    {s.note}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        );

      case 'bansuri_holes':
        return (
          <div className="w-full flex flex-col items-center py-4 bg-[#0A0C14] rounded-xl border border-[#202236]">
            <svg
              viewBox="0 0 520 120"
              className="w-full max-w-lg h-auto select-none"
              aria-label={diagram.title}
            >
              {/* Natural bamboo tube with node rings */}
              <rect x="20" y="35" width="480" height="50" rx="8" fill="#1C1813" stroke="#524330" strokeWidth="2" />
              {/* Closed cork end */}
              <rect x="20" y="35" width="22" height="50" rx="4" fill="#3D3222" stroke="#6B593C" strokeWidth="1.5" />
              {/* Thread bindings */}
              <rect x="52" y="34" width="12" height="52" fill="#D97706" opacity="0.85" rx="1" />
              <rect x="475" y="34" width="12" height="52" fill="#D97706" opacity="0.85" rx="1" />

              {/* Mukharandhra (Blow hole) */}
              <ellipse cx="90" cy="60" rx="11" ry="9" fill="#0D0B08" stroke="#F59E0B" strokeWidth="2.5" />
              <text x="90" y="24" fill="#F59E0B" fontSize="10" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">
                BLOW HOLE
              </text>

              {/* Left hand 3 holes (1, 2, 3) */}
              {[
                { cx: 180, num: '1', hand: 'LH Index' },
                { cx: 230, num: '2', hand: 'LH Middle' },
                { cx: 280, num: '3', hand: 'LH Ring' },
              ].map((h) => (
                <g key={h.num}>
                  <circle cx={h.cx} cy="60" r="9" fill="#0D0B08" stroke="#38BDF8" strokeWidth="2" />
                  <text x={h.cx} y="102" fill="#38BDF8" fontSize="10" fontFamily="monospace" textAnchor="middle">
                    Hole {h.num}
                  </text>
                </g>
              ))}

              {/* Right hand 3 holes (4, 5, 6) */}
              {[
                { cx: 345, num: '4', hand: 'RH Index' },
                { cx: 395, num: '5', hand: 'RH Middle' },
                { cx: 445, num: '6', hand: 'RH Ring' },
              ].map((h) => (
                <g key={h.num}>
                  <circle cx={h.cx} cy="60" r="9" fill="#0D0B08" stroke="#A78BFA" strokeWidth="2" />
                  <text x={h.cx} y="102" fill="#A78BFA" fontSize="10" fontFamily="monospace" textAnchor="middle">
                    Hole {h.num}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        );

      default:
        // Generic clean schematic/notation fallback
        return null;
    }
  };

  return (
    <div className="w-full flex flex-col gap-3 p-4 bg-[#10121D] rounded-xl border border-[#25283D]">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h4 className="text-sm font-semibold text-[#F1F3FB] tracking-wide flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#8067FF]" />
          {diagram.title}
        </h4>
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#8A8FAD] px-2 py-0.5 rounded bg-[#181B2B] border border-[#262A42]">
          {diagram.type.replace('_', ' ')}
        </span>
      </div>

      {/* SVG Canvas */}
      {renderVisual()}

      {/* Monospace ASCII diagram if provided */}
      {diagram.asciiDiagram && (
        <div className="w-full bg-[#080910] p-3 rounded-lg border border-[#1E2135] overflow-x-auto">
          <pre className="text-xs font-mono text-[#CBD5E1] leading-relaxed whitespace-pre">
            {diagram.asciiDiagram}
          </pre>
        </div>
      )}

      {/* Caption & Key Elements */}
      <div className="flex flex-col gap-2 pt-1 border-t border-[#1C1F32]">
        <p className="text-xs text-[#A9ADC6] leading-relaxed italic">
          {diagram.caption}
        </p>

        {diagram.keyElements && diagram.keyElements.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {diagram.keyElements.map((el, idx) => (
              <span
                key={idx}
                className="text-[11px] font-sans px-2.5 py-0.5 rounded-full bg-[#181B2D] text-[#CBD5E1] border border-[#272B44]"
              >
                {el}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
