/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { InstrumentType, NoteGuide, BansuriScale } from '../../types/vibex';
import { CURRICULA, BANSURI_SCALES } from '../../data/curriculumData';
import { VibexAudioEngine } from '../../services/audioEngine';
import { PianoVisualizer } from '../instruments/PianoVisualizer';
import { BansuriVisualizer } from '../instruments/BansuriVisualizer';
import { ViolinVisualizer } from '../instruments/ViolinVisualizer';
import { TunerTool } from './TunerTool';
import { MetronomeTool } from './MetronomeTool';
import { BansuriTunerModal } from '../tuner/BansuriTunerModal';
import { VisionMonitor } from './VisionMonitor';
import { AIMentorPanel } from './AIMentorPanel';
import { AudioIntelligenceStudio } from '../audio/AudioIntelligenceStudio';
import { useInstrument } from '../../contexts/InstrumentContext';
import {
  Play,
  RotateCcw,
  Sparkles,
  Zap,
  Volume2,
  Sliders,
  CheckCircle2,
  Clock,
  Music,
  Compass,
  ArrowRight,
  Disc,
  Camera,
  Bot,
  Activity,
} from 'lucide-react';

interface MultiInstrumentPracticeStudioProps {
  activeInstrument: InstrumentType;
  onNavigateToLearn?: () => void;
  onNavigateToSongs?: () => void;
}

export const MultiInstrumentPracticeStudio: React.FC<MultiInstrumentPracticeStudioProps> = ({
  activeInstrument,
  onNavigateToLearn,
  onNavigateToSongs,
}) => {
  const { theme } = useInstrument();
  const p = theme.palette;
  const curriculum = CURRICULA[activeInstrument] || CURRICULA.keyboard;
  const tier1 = curriculum.levels[0];
  const exercises = tier1?.exercises || [];

  const [selectedExerciseIndex, setSelectedExerciseIndex] = useState<number>(0);
  const [activeNote, setActiveNote] = useState<NoteGuide | null>(null);
  const [isPlayingSequence, setIsPlayingSequence] = useState<boolean>(false);
  const [isDroneActive, setIsDroneActive] = useState<boolean>(false);
  const [selectedBansuriScale, setSelectedBansuriScale] = useState<BansuriScale>(BANSURI_SCALES[0]);
  const [isBansuriTunerOpen, setIsBansuriTunerOpen] = useState<boolean>(false);
  const [activeUtility, setActiveUtility] = useState<'none' | 'tuner' | 'metronome'>('none');
  const [rightPanelTab, setRightPanelTab] = useState<'mentor' | 'vision' | 'audio' | 'rules'>('mentor');

  const audioEngine = VibexAudioEngine.getInstance();
  const currentExercise = exercises[selectedExerciseIndex] || exercises[0];

  // Stop drone & audio on unmount
  useEffect(() => {
    return () => {
      audioEngine.stopTanpuraDrone();
      audioEngine.stopMetronome();
    };
  }, []);

  const toggleTanpuraDrone = () => {
    if (isDroneActive) {
      audioEngine.stopTanpuraDrone();
      setIsDroneActive(false);
    } else {
      audioEngine.startTanpuraDrone('C4');
      setIsDroneActive(true);
    }
  };

  const handlePlaySequence = () => {
    if (!currentExercise || currentExercise.notes.length === 0 || isPlayingSequence) return;
    setIsPlayingSequence(true);

    currentExercise.notes.forEach((note, idx) => {
      const delay = idx * (note.durationMs + 200);
      setTimeout(() => {
        setActiveNote(note);
        audioEngine.playInstrumentNote(activeInstrument, note.frequency, note.durationMs);

        // If this is the last note, clear after duration
        if (idx === currentExercise.notes.length - 1) {
          setTimeout(() => {
            setActiveNote(null);
            setIsPlayingSequence(false);
          }, note.durationMs);
        }
      }, delay);
    });
  };

  return (
    <div className="w-full flex flex-col gap-8 pb-24 text-[#F6F4FF] selection:bg-[#FF8066]/30">
      {/* 1. Header with Title & Quick Tool Triggers */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-6" style={{ borderColor: p.borderSubtle }}>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.primary }} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest" style={{ color: p.primary }}>
              {theme.name} Practice Studio • {theme.kingdomName}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F6F4FF] tracking-tight">
            Interactive Instrument Lab
          </h1>
          <p className="text-xs text-[#A9A8BA] mt-0.5">
            Test notes, play acoustic scales, track pitch accuracy, and refine posture in real time.
          </p>
        </div>

        {/* Action utility buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          {activeInstrument === 'bansuri' && (
            <>
              <button
                onClick={toggleTanpuraDrone}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all ${
                  isDroneActive
                    ? 'bg-[#54D6C3] text-[#0D0E17] shadow-lg shadow-[#54D6C3]/20 animate-pulse'
                    : 'bg-[#151725] text-[#F6F4FF] border border-[#303348] hover:border-[#54D6C3]'
                }`}
                title="Toggle Pa-Sa-Sa-Sa acoustic Tanpura drone"
              >
                <Disc className={`w-3.5 h-3.5 ${isDroneActive ? 'animate-spin' : ''}`} />
                <span>Tanpura Drone</span>
              </button>

              <button
                onClick={() => setIsBansuriTunerOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-[#151725] text-[#F6F4FF] border border-[#303348] hover:border-[#54D6C3] text-xs font-mono font-bold flex items-center gap-2 transition-all"
              >
                <Sliders className="w-3.5 h-3.5 text-[#54D6C3]" />
                <span>Scale Tuner</span>
              </button>
            </>
          )}

          <button
            onClick={() => setActiveUtility(activeUtility === 'tuner' ? 'none' : 'tuner')}
            className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all ${
              activeUtility === 'tuner'
                ? 'bg-[#8067FF] text-white shadow-lg'
                : 'bg-[#151725] text-[#F6F4FF] border border-[#303348] hover:border-[#8067FF]'
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-[#8067FF]" />
            <span>Pitch Tuner</span>
          </button>

          <button
            onClick={() => setActiveUtility(activeUtility === 'metronome' ? 'none' : 'metronome')}
            className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all ${
              activeUtility === 'metronome'
                ? 'bg-[#FF8066] text-white shadow-lg'
                : 'bg-[#151725] text-[#F6F4FF] border border-[#303348] hover:border-[#FF8066]'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-[#FF8066]" />
            <span>Metronome</span>
          </button>
        </div>
      </div>

      {/* Utility Drawers / Modals */}
      {activeUtility === 'tuner' && (
        <div className="w-full bg-[#151725] border border-[#8067FF]/50 rounded-3xl p-6 shadow-2xl animate-in zoom-in-95 duration-200">
          <TunerTool onClose={() => setActiveUtility('none')} />
        </div>
      )}

      {activeUtility === 'metronome' && (
        <div className="w-full bg-[#151725] border border-[#FF8066]/50 rounded-3xl p-6 shadow-2xl animate-in zoom-in-95 duration-200">
          <MetronomeTool onClose={() => setActiveUtility('none')} />
        </div>
      )}

      {isBansuriTunerOpen && (
        <BansuriTunerModal
          isOpen={isBansuriTunerOpen}
          onClose={() => setIsBansuriTunerOpen(false)}
          selectedScale={selectedBansuriScale}
          onSelectScale={(scale) => setSelectedBansuriScale(scale)}
        />
      )}

      {/* 2. Primary Instrument Visualizer Card */}
      <div
        className="p-6 sm:p-8 rounded-3xl border shadow-2xl flex flex-col gap-6 relative overflow-hidden"
        style={{
          backgroundColor: p.bgCard,
          borderColor: p.borderSubtle,
        }}
      >
        <div
          className="absolute -right-16 -top-16 w-64 h-64 rounded-full blur-3xl pointer-events-none opacity-20"
          style={{ backgroundColor: p.primary }}
        />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider block mb-1" style={{ color: p.primary }}>
              Acoustic Visualizer & Physical Model
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#F6F4FF]">
              {activeInstrument === 'keyboard' && '88-Key Grand Piano Roll'}
              {activeInstrument === 'bansuri' && `6-Hole Bamboo Flute (${selectedBansuriScale.name})`}
              {activeInstrument === 'violin' && '4-String Violin Fingerboard (G-D-A-E)'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePlaySequence}
              disabled={isPlayingSequence}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all shadow-md ${
                isPlayingSequence
                  ? 'opacity-50 cursor-not-allowed text-[#A9A8BA]'
                  : 'hover:scale-105'
              }`}
              style={{
                backgroundColor: isPlayingSequence ? p.borderSubtle : theme.buttons.primaryBg,
                color: isPlayingSequence ? undefined : theme.buttons.primaryText,
                boxShadow: isPlayingSequence ? undefined : theme.buttons.primaryShadow,
              }}
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{isPlayingSequence ? 'Playing Target...' : 'Play Target Notes'}</span>
            </button>
          </div>
        </div>

        {/* Visualizer Mounting */}
        <div className="w-full flex justify-center py-4 bg-[#0D0E17]/60 rounded-2xl border border-[#303348]/60 p-4 overflow-x-auto">
          {activeInstrument === 'keyboard' && (
            <PianoVisualizer
              activeNote={activeNote}
              onKeyPlay={(name, freq) => {
                setActiveNote({ id: 'live', name, frequency: freq, durationMs: 800, startTimeMs: 0 });
              }}
            />
          )}

          {activeInstrument === 'bansuri' && (
            <BansuriVisualizer
              activeNote={activeNote}
              activeScale={selectedBansuriScale}
              onSwaraPlay={(swara, freq) => {
                setActiveNote({ id: 'live', name: swara, frequency: freq, durationMs: 1600, startTimeMs: 0 });
              }}
            />
          )}

          {activeInstrument === 'violin' && (
            <ViolinVisualizer
              activeNote={activeNote}
              onNotePlay={(stringIdx, finger, freq) => {
                setActiveNote({ id: 'live', name: `String ${stringIdx + 1} F${finger}`, frequency: freq, durationMs: 1200, startTimeMs: 0 });
              }}
            />
          )}
        </div>
      </div>

      {/* 3. Targeted Practice Exercises & Posture Rules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Exercise Selector & Note Breakdown */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-[#F6F4FF] flex items-center gap-2">
              <Zap className="w-4 h-4" style={{ color: curriculum.accentColor }} />
              Tier 1 Practice Exercises
            </h3>
            <span className="text-xs font-mono text-[#A9A8BA]">
              {exercises.length} Exercises Available
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {exercises.map((ex, idx) => {
              const isSelected = idx === selectedExerciseIndex;
              return (
                <div
                  key={ex.id}
                  onClick={() => {
                    setSelectedExerciseIndex(idx);
                    setActiveNote(null);
                  }}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#151725] shadow-lg'
                      : 'bg-[#11131E] border-[#303348] hover:border-[#4B4F6D]'
                  }`}
                  style={{ borderColor: isSelected ? curriculum.accentColor : undefined }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono font-bold uppercase" style={{ color: curriculum.accentColor }}>
                          Exercise {idx + 1}
                        </span>
                        <span className="text-[#303348]">·</span>
                        <span className="text-[10px] font-mono text-[#A9A8BA]">{ex.category}</span>
                      </div>
                      <h4 className="font-bold text-base text-[#F6F4FF]">{ex.title}</h4>
                      <p className="text-xs text-[#A9A8BA] mt-1 leading-relaxed">{ex.subtitle}</p>
                    </div>

                    <div className="flex flex-col items-end shrink-0">
                      <span className="text-[11px] font-mono font-bold text-[#54D6C3] flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {ex.durationMinutes} min
                      </span>
                      <span className="text-[10px] font-mono text-[#A9A8BA] mt-1">
                        {ex.tempoBpm} BPM • {ex.timeSignature}
                      </span>
                    </div>
                  </div>

                  {/* Target Notes Chips */}
                  {ex.notes && ex.notes.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-[#303348]/60 flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-mono uppercase text-[#7A7E9F]">Notes:</span>
                      {ex.notes.map((n, nIdx) => (
                        <span
                          key={nIdx}
                          className="px-2.5 py-1 rounded-md bg-[#0D0E17] border border-[#303348] text-xs font-mono font-bold text-[#F6F4FF]"
                        >
                          {n.name} ({Math.round(n.frequency)}Hz)
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 1 Col: AI Mentor, Vision Monitor & Posture Guidance */}
        <div className="flex flex-col gap-4">
          {/* Tab Selector */}
          <div className="flex items-center justify-between bg-[#151725] rounded-2xl border border-[#303348] p-1">
            <button
              onClick={() => setRightPanelTab('mentor')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold font-mono flex items-center justify-center gap-1.5 transition-all ${
                rightPanelTab === 'mentor'
                  ? 'bg-[#8067FF] text-white shadow-md shadow-[#8067FF]/30'
                  : 'text-[#A9A8BA] hover:text-white'
              }`}
            >
              <Bot className="w-3.5 h-3.5" />
              <span>AI Mentor</span>
            </button>

            <button
              onClick={() => setRightPanelTab('vision')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold font-mono flex items-center justify-center gap-1.5 transition-all ${
                rightPanelTab === 'vision'
                  ? 'bg-[#54D6C3] text-[#0D0E17] shadow-md shadow-[#54D6C3]/30'
                  : 'text-[#A9A8BA] hover:text-white'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Vision</span>
            </button>

            <button
              onClick={() => setRightPanelTab('audio')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold font-mono flex items-center justify-center gap-1.5 transition-all ${
                rightPanelTab === 'audio'
                  ? 'bg-[#8067FF] text-white shadow-md shadow-[#8067FF]/30'
                  : 'text-[#A9A8BA] hover:text-white'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Audio DSP</span>
            </button>

            <button
              onClick={() => setRightPanelTab('rules')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold font-mono flex items-center justify-center gap-1.5 transition-all ${
                rightPanelTab === 'rules'
                  ? 'bg-[#1D2032] text-white border border-[#303348]'
                  : 'text-[#A9A8BA] hover:text-white'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Posture</span>
            </button>
          </div>

          {/* Dynamic Tab Content */}
          {rightPanelTab === 'mentor' && (
            <AIMentorPanel
              instrument={activeInstrument}
              currentLessonTitle={currentExercise?.title}
            />
          )}

          {rightPanelTab === 'vision' && (
            <VisionMonitor
              instrument={activeInstrument}
              isActive={true}
            />
          )}

          {rightPanelTab === 'audio' && (
            <AudioIntelligenceStudio
              instrument={activeInstrument}
            />
          )}

          {rightPanelTab === 'rules' && (
            <div className="p-6 rounded-3xl bg-[#151725] border border-[#303348] flex flex-col gap-5 shadow-xl">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-[#54D6C3] block mb-1">
                  Ideal Ergonomics
                </span>
                <p className="text-xs text-[#E2E1EC] leading-relaxed">
                  {currentExercise?.postureGuidance?.ideal || 'Maintain balanced spine and relaxed extremities.'}
                </p>
              </div>

              {currentExercise?.postureGuidance?.commonMistakes && (
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-[#FF8066] block mb-1">
                    Common Pitfalls
                  </span>
                  <ul className="space-y-1.5 text-xs text-[#A9A8BA]">
                    {currentExercise.postureGuidance.commonMistakes.map((m, mIdx) => (
                      <li key={mIdx} className="flex items-start gap-2">
                        <span className="text-[#FF8066] font-bold">•</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {currentExercise?.postureGuidance?.correctiveTip && (
                <div className="p-3.5 rounded-2xl bg-[#0D0E17] border border-[#303348] text-xs">
                  <span className="text-[10px] font-mono uppercase font-bold text-[#8067FF] block mb-0.5">
                    Pro Instructor Tip
                  </span>
                  <p className="text-[#E2E1EC] italic">
                    "{currentExercise.postureGuidance.correctiveTip}"
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
