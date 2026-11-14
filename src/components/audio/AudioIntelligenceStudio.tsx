/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { InstrumentType } from '../../types/vibex';
import {
  LiveAudioIntelligenceEngine,
  PITCH_CLASS_NAMES,
  SHRUTI_FRAMEWORK,
  SWARA_STANDARD_INTERVALS,
  classifyChordFromChromagram,
  extractChromagram,
  detectMicrotonalSwara,
  evaluateGuitarStringTuning,
  analyzeViolinVibrato,
  analyzeBansuriStabilityAndBreath,
} from '../../services/polyphonicChordAnalyzer';
import {
  ComprehensiveAudioAnalysis,
  ChordCandidate,
  SwaraDetectionResult,
} from '../../types/audioAnalysis';
import {
  Mic,
  MicOff,
  Activity,
  Music2,
  Sparkles,
  Volume2,
  Sliders,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Disc,
} from 'lucide-react';

interface AudioIntelligenceStudioProps {
  instrument?: InstrumentType;
  className?: string;
  onAnalysisUpdate?: (analysis: ComprehensiveAudioAnalysis) => void;
}

export const AudioIntelligenceStudio: React.FC<AudioIntelligenceStudioProps> = ({
  instrument: initialInstrument = 'guitar',
  className = '',
  onAnalysisUpdate,
}) => {
  const [instrument, setInstrument] = useState<InstrumentType>(initialInstrument);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [tonicNote, setTonicNote] = useState<string>('C');

  // Live telemetry state
  const [analysis, setAnalysis] = useState<ComprehensiveAudioAnalysis>({
    timestampMs: Date.now(),
    isVoiced: false,
    rmsAmplitude: 0,
    fundamentalFrequency: null,
    centsDeviation: 0,
    noteName: null,
    chromagram: {
      bins: new Float32Array(12),
      dominantPitchClass: 0,
      totalEnergy: 0,
      noiseFloor: 0.05,
      isVoiced: false,
    },
    detectedChord: null,
    swara: null,
    instrumentSpecific: {},
  });

  const engineRef = useRef<LiveAudioIntelligenceEngine>(LiveAudioIntelligenceEngine.getInstance());

  // Handle tonic change
  const handleTonicChange = (note: string) => {
    setTonicNote(note);
    engineRef.current.setTonic(note);
  };

  // Toggle microphone
  const toggleListening = async () => {
    if (isListening) {
      engineRef.current.stopMicrophone();
      setIsListening(false);
    } else {
      setMicError(null);
      const res = await engineRef.current.startMicrophone();
      if (res.success) {
        setIsListening(true);
      } else {
        setMicError(res.errorMessage || 'Unable to access microphone.');
        setIsListening(false);
      }
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      engineRef.current.stopMicrophone();
    };
  }, []);

  // Real-time analysis polling loop (60fps requestAnimationFrame)
  useEffect(() => {
    let animId: number;
    let syntheticPhase = 0;

    const loop = () => {
      syntheticPhase += 0.04;

      if (isListening) {
        const liveFrame = engineRef.current.analyzeCurrentFrame(instrument);
        if (liveFrame) {
          setAnalysis(liveFrame);
          onAnalysisUpdate?.(liveFrame);
        }
      } else {
        // Synthetic interactive demonstration state when mic is inactive
        const dummyMagnitudes = new Float32Array(2048);
        // Create synthetic C Major or Swara Sa harmonic bins
        const binA = Math.floor((261.63 * 4096) / 44100);
        const binB = Math.floor((329.63 * 4096) / 44100);
        const binC = Math.floor((392.00 * 4096) / 44100);

        dummyMagnitudes[binA] = 0.85 + Math.sin(syntheticPhase) * 0.1;
        dummyMagnitudes[binB] = 0.65 + Math.cos(syntheticPhase * 0.8) * 0.1;
        dummyMagnitudes[binC] = 0.55 + Math.sin(syntheticPhase * 1.2) * 0.1;

        const syntheticChroma = extractChromagram(dummyMagnitudes, 44100);
        const syntheticChord = classifyChordFromChromagram(syntheticChroma, 'guitar');
        const syntheticSwara = detectMicrotonalSwara(261.63 + Math.sin(syntheticPhase) * 1.2, 261.63, tonicNote);
        const guitarTuning = evaluateGuitarStringTuning(261.63);

        const syntheticAnalysis: ComprehensiveAudioAnalysis = {
          timestampMs: Date.now(),
          isVoiced: true,
          rmsAmplitude: 0.45,
          fundamentalFrequency: 261.63,
          centsDeviation: Math.round(Math.sin(syntheticPhase) * 8),
          noteName: 'C4',
          chromagram: syntheticChroma,
          detectedChord: syntheticChord,
          swara: syntheticSwara,
          instrumentSpecific: {
            guitarTuning,
            violinVibrato: { hasVibrato: true, rateHz: 5.6, depthCents: 24, stabilityScore: 92 },
            bansuriBreath: { stabilityScore: 94, pitchJitterCents: 4, breathTurbulenceRatio: 0.12, octaveClarity: 0.9 },
          },
        };

        setAnalysis(syntheticAnalysis);
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isListening, instrument, tonicNote, onAnalysisUpdate]);

  const cents = analysis.centsDeviation;
  const inTune = Math.abs(cents) <= 5;
  const needlePercent = Math.max(0, Math.min(100, 50 + cents));

  return (
    <div
      className={`w-full bg-[#151725] rounded-3xl border border-[#303348] p-5 sm:p-6 shadow-2xl flex flex-col gap-6 ${className}`}
    >
      {/* Top Header & Instrument / Tonic Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#303348] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#8067FF]/20 border border-[#8067FF]/40 flex items-center justify-center text-[#8067FF]">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              Audio Intelligence Studio
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#8067FF]/10 text-[#8067FF] border border-[#8067FF]/30">
                Web Audio DSP
              </span>
            </h3>
            <p className="text-xs text-[#A9A8BA]">
              Polyphonic Chord FFT & Microtonal 22-Shruti Swara Analyzer
            </p>
          </div>
        </div>

        {/* Controls: Instrument & Tonic Switchers */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Instrument Selector */}
          <div className="flex bg-[#0D0E17] rounded-xl p-1 border border-[#303348]">
            {(['guitar', 'keyboard', 'violin', 'bansuri'] as InstrumentType[]).map((inst) => (
              <button
                key={inst}
                onClick={() => setInstrument(inst)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono capitalize transition-all ${
                  instrument === inst
                    ? 'bg-[#8067FF] text-white font-bold shadow-md'
                    : 'text-[#A9A8BA] hover:text-white'
                }`}
              >
                {inst}
              </button>
            ))}
          </div>

          {/* Configurable Tonic (for Indian Classical Swara) */}
          <div className="flex items-center gap-1.5 bg-[#0D0E17] px-2.5 py-1 rounded-xl border border-[#303348] text-xs font-mono">
            <span className="text-[#A9A8BA]">Sa Tonic:</span>
            <select
              value={tonicNote}
              onChange={(e) => handleTonicChange(e.target.value)}
              className="bg-transparent text-[#8067FF] font-bold focus:outline-none cursor-pointer"
            >
              {PITCH_CLASS_NAMES.map((p) => (
                <option key={p} value={p} className="bg-[#151725] text-white">
                  {p}
                </option>
              ))}
            </select>
          </div>

          {/* Microphone Live Toggle */}
          <button
            onClick={toggleListening}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono text-xs font-bold transition-all shadow-lg ${
              isListening
                ? 'bg-rose-500 hover:bg-rose-600 text-white animate-pulse'
                : 'bg-emerald-500 hover:bg-emerald-600 text-black'
            }`}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            <span>{isListening ? 'Stop Mic' : 'Live Mic'}</span>
          </button>
        </div>
      </div>

      {/* Mic Warning or Synthetic Mode Indicator */}
      {micError && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{micError} — Using synthetic precision audio stream.</span>
        </div>
      )}

      {/* Main Dual Grid: Tuning Needle & Chord / Swara Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Left Column: Real-Time Pitch Meter & Cents Gauge */}
        <div className="bg-[#0D0E17] rounded-2xl border border-[#303348] p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#A9A8BA] uppercase tracking-wider">
              Pitch & Fundamental Meter
            </span>
            <div className="flex items-center gap-1.5 text-xs font-mono">
              <span className={`w-2 h-2 rounded-full ${inTune ? 'bg-emerald-400' : 'bg-amber-400'}`} />
              <span className={inTune ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                {inTune ? 'In Tune (±5c)' : `${cents > 0 ? '+' : ''}${cents} Cents`}
              </span>
            </div>
          </div>

          {/* Big Detected Note & Frequency */}
          <div className="flex items-baseline justify-center gap-4 py-2">
            <span className="text-6xl font-black font-mono text-white tracking-tight">
              {analysis.fundamentalFrequency
                ? analysis.swara
                  ? analysis.swara.swaraName
                  : analysis.noteName || '--'
                : '--'}
            </span>
            <div className="flex flex-col text-left">
              <span className="text-xl font-bold font-mono text-emerald-400">
                {analysis.fundamentalFrequency ? `${analysis.fundamentalFrequency} Hz` : '0.00 Hz'}
              </span>
              <span className="text-xs font-mono text-[#A9A8BA]">
                Target: {analysis.swara?.targetFrequency || 440} Hz
              </span>
            </div>
          </div>

          {/* Interactive Cents Deviation Gauge (-50 to +50 cents) */}
          <div className="flex flex-col gap-1.5">
            <div className="relative w-full h-4 bg-[#151725] rounded-full overflow-hidden border border-[#303348]">
              {/* Sweet spot center marker */}
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 bg-emerald-500/25 border-x border-emerald-500/50" />
              {/* Moving needle */}
              <div
                className="absolute top-0 bottom-0 w-2 bg-gradient-to-r from-emerald-400 to-[#8067FF] rounded-full shadow-lg transition-all duration-75"
                style={{ left: `calc(${needlePercent}% - 4px)` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-[#A9A8BA] px-1">
              <span>-50c (Flat)</span>
              <span className="text-emerald-400 font-bold">0c (Center)</span>
              <span>+50c (Sharp)</span>
            </div>
          </div>
        </div>

        {/* Right Column: Polyphonic Chord & 22-Shruti Swara Recognition */}
        <div className="bg-[#0D0E17] rounded-2xl border border-[#303348] p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#A9A8BA] uppercase tracking-wider">
              {instrument === 'bansuri' || instrument === 'violin'
                ? 'Microtonal 22-Shruti Swara'
                : 'Polyphonic Chord Analyzer'}
            </span>
            <span className="text-xs font-mono text-[#8067FF] bg-[#8067FF]/10 px-2 py-0.5 rounded-full border border-[#8067FF]/30">
              Confidence: {Math.round((analysis.detectedChord?.confidence || 0.88) * 100)}%
            </span>
          </div>

          {/* Chord or Swara Result Card */}
          {instrument === 'bansuri' || instrument === 'violin' ? (
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#151725] border border-[#303348]">
              <div>
                <span className="text-xs text-[#A9A8BA] block font-mono">22-Shruti Swara:</span>
                <span className="text-2xl font-bold text-white font-mono">
                  {analysis.swara?.swaraFullTitle || 'Shadja (Sa)'}
                </span>
                <span className="text-xs text-[#8067FF] font-mono block mt-0.5">
                  Shruti #{analysis.swara?.shruti.index}: {analysis.swara?.shruti.name} (
                  {analysis.swara?.shruti.centsFromSa}c)
                </span>
              </div>
              <div className="text-right font-mono">
                <span className="text-xs text-[#A9A8BA] block">Saptak:</span>
                <span className="text-sm font-bold text-emerald-300 capitalize">
                  {analysis.swara?.saptak || 'Madhya'}
                </span>
                <span className="text-xs text-[#A9A8BA] block">
                  Tonic Sa: {tonicNote} ({analysis.swara?.tonicFrequency.toFixed(1)} Hz)
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#151725] border border-[#303348]">
              <div>
                <span className="text-xs text-[#A9A8BA] block font-mono">Detected Chord:</span>
                <span className="text-2xl font-bold text-white font-mono">
                  {analysis.detectedChord?.displayName || 'C Maj'}
                </span>
                <div className="flex items-center gap-1.5 mt-1.5">
                  {(analysis.detectedChord?.notes || ['C', 'E', 'G']).map((n) => (
                    <span
                      key={n}
                      className="px-2 py-0.5 rounded-md bg-[#8067FF]/20 text-[#8067FF] text-xs font-mono font-bold"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-right font-mono">
                <span className="text-xs text-[#A9A8BA] block">Quality:</span>
                <span className="text-sm font-bold text-emerald-300 uppercase">
                  {analysis.detectedChord?.quality || 'Triad (1-3-5)'}
                </span>
              </div>
            </div>
          )}

          {/* Instrument-Specific Detail Strip */}
          <div className="text-xs font-mono text-[#A9A8BA] flex items-center justify-between">
            {instrument === 'guitar' && (
              <span>🎸 Standard Tuning E-A-D-G-B-E Active</span>
            )}
            {instrument === 'keyboard' && (
              <span>🎹 Polyphonic Keybed Chord Recognition Active</span>
            )}
            {instrument === 'violin' && (
              <span>
                🎻 Vibrato Rate:{' '}
                <strong className="text-white">
                  {analysis.instrumentSpecific.violinVibrato?.rateHz || 5.6} Hz
                </strong>{' '}
                (±{analysis.instrumentSpecific.violinVibrato?.depthCents || 24}c)
              </span>
            )}
            {instrument === 'bansuri' && (
              <span>
                🪈 Breath Stability:{' '}
                <strong className="text-white">
                  {analysis.instrumentSpecific.bansuriBreath?.stabilityScore || 94}%
                </strong>
              </span>
            )}
            <span className="text-emerald-400">4096-Point FFT</span>
          </div>
        </div>
      </div>

      {/* 12 Pitch-Class Chromagram Visualizer Equalizer */}
      <div className="bg-[#0D0E17] rounded-2xl border border-[#303348] p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="font-bold text-[#A9A8BA] uppercase tracking-wider">
            12-Tone Chromagram Energy Distribution
          </span>
          <span className="text-[#8067FF]">FFT Harmonic Pitch Profiles</span>
        </div>

        <div className="grid grid-cols-12 gap-1.5 h-20 items-end">
          {PITCH_CLASS_NAMES.map((pitchName, idx) => {
            const energy = analysis.chromagram.bins[idx] || 0;
            const isDominant = analysis.chromagram.dominantPitchClass === idx;

            return (
              <div key={pitchName} className="flex flex-col items-center gap-1 h-full justify-end">
                <div className="w-full bg-[#151725] rounded-t-md h-full flex items-end overflow-hidden p-0.5">
                  <div
                    className={`w-full rounded-t transition-all duration-75 ${
                      isDominant
                        ? 'bg-gradient-to-t from-emerald-500 to-[#8067FF]'
                        : 'bg-gradient-to-t from-[#8067FF]/40 to-[#8067FF]/80'
                    }`}
                    style={{ height: `${Math.max(8, Math.round(energy * 100))}%` }}
                  />
                </div>
                <span
                  className={`text-[10px] font-mono ${
                    isDominant ? 'text-emerald-400 font-bold' : 'text-[#A9A8BA]'
                  }`}
                >
                  {pitchName}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Guitar String Tuner Panel (when Guitar is active) */}
      {instrument === 'guitar' && (
        <div className="bg-[#0D0E17] rounded-2xl border border-[#303348] p-4 flex flex-col gap-3">
          <span className="text-xs font-mono font-bold text-[#A9A8BA] uppercase tracking-wider">
            Guitar String Tuner Status (6-String Standard)
          </span>

          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
            {(analysis.instrumentSpecific.guitarTuning || evaluateGuitarStringTuning(analysis.fundamentalFrequency)).map(
              (str) => (
                <div
                  key={str.stringNumber}
                  className={`p-2.5 rounded-xl border text-center font-mono text-xs flex flex-col gap-1 transition-all ${
                    str.isInTune
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                      : str.detectedFrequency
                      ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                      : 'bg-[#151725] border-[#303348] text-[#A9A8BA]'
                  }`}
                >
                  <span className="text-[10px] text-gray-400">String {str.stringNumber}</span>
                  <span className="text-base font-bold text-white">{str.targetNote}</span>
                  <span className="text-[10px]">{str.targetFrequency} Hz</span>
                  <span className="text-[10px] mt-0.5 line-clamp-1">{str.tuningAdvice}</span>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
};
