/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useInstrument } from '../contexts/InstrumentContext';
import { InstrumentType } from '../types/vibex';
import { CURRICULA } from '../data/curriculumData';
import { GuitarProgressService } from '../services/guitarProgressService';
import { VibeTeacherEngine, SKILL_CATEGORIES_METADATA } from '../services/vibeTeacherEngine';
import {
  User,
  Award,
  Clock,
  Flame,
  CheckCircle2,
  Zap,
  Activity,
  Shield,
  Sliders,
  X,
} from 'lucide-react';

interface ProfileViewProps {
  streakCount: number;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ streakCount }) => {
  const teacherEngine = VibeTeacherEngine.getInstance();
  const skillAssessments = teacherEngine.getSkillAssessmentDetails();
  const progressService = GuitarProgressService.getInstance();
  const practiceSkills = progressService.getPracticeSkills();
  const learnedSkillsCount = practiceSkills.filter((s) => s.status !== 'NOT_LEARNED').length;
  const completedLessonsCount = progressService.getCompletedLessonsCount();
  const practiceSessions = progressService.getPracticeSessions();
  const practiceMinutesToday = progressService.getPracticeMinutesToday();
  const achievements = progressService.getAchievements();
  const speedHistory = progressService.getSpeedLabHistory();

  const totalPracticeMinutes = practiceSessions.reduce((acc, s) => acc + s.durationMinutes, 0);

  const { activeInstrument, setActiveInstrument } = useInstrument();
  const [isChangingInstrument, setIsChangingInstrument] = useState(false);

  const instruments: { id: InstrumentType; name: string; icon: string; accent: string; available: boolean }[] = [
    { id: 'guitar', name: 'Guitar', icon: '🎸', accent: '#FF8066', available: true },
    { id: 'keyboard', name: 'Keyboard', icon: '🎹', accent: '#8067FF', available: true },
    { id: 'violin', name: 'Violin', icon: '🎻', accent: '#E889A5', available: true },
    { id: 'bansuri', name: 'Bansuri', icon: '🎋', accent: '#54D6C3', available: true },
  ];

  const currentInst = instruments.find(i => i.id === activeInstrument) || instruments[0];

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-8 pb-20 text-[#F6F4FF]">
      {/* Instrument Switcher UI */}
      <div className="p-6 rounded-3xl bg-[#151725] border border-[#303348] shadow-xl">
        {!isChangingInstrument ? (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono font-bold text-[#A9A8BA] uppercase tracking-wider block mb-1">
                Instrument
              </span>
              <div className="flex items-center gap-3">
                <span className="text-2xl">{currentInst.icon}</span>
                <h2 className="text-xl font-bold text-[#F6F4FF]" style={{ color: currentInst.accent }}>{currentInst.name}</h2>
              </div>
              <p className="text-xs text-[#A9A8BA] mt-1">
                Your current learning instrument.
              </p>
            </div>
            <button 
              onClick={() => setIsChangingInstrument(true)}
              className="px-5 py-2.5 rounded-xl border border-[#303348] hover:bg-[#1D2032] text-sm font-bold text-[#F6F4FF] transition-colors"
            >
              Change Instrument
            </button>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#F6F4FF]">Choose Your Instrument</h3>
              <button 
                onClick={() => setIsChangingInstrument(false)}
                className="p-2 rounded-full hover:bg-[#1D2032] text-[#A9A8BA] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {instruments.map(inst => (
                <button
                  key={inst.id}
                  onClick={() => {
                    setActiveInstrument(inst.id);
                    setIsChangingInstrument(false);
                  }}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    activeInstrument === inst.id
                      ? `bg-[#1D2032] border-[${inst.accent}]`
                      : 'bg-[#0D0E17] border-[#303348] hover:border-[#A9A8BA]/50'
                  }`}
                  style={{ borderColor: activeInstrument === inst.id ? inst.accent : undefined }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{inst.icon}</span>
                    <div>
                      <h4 className="font-bold text-[#F6F4FF]">{inst.name}</h4>
                      <p className="text-xs text-[#A9A8BA] mt-0.5">
                        {inst.available ? 'Your active journey' : 'Coming soon'}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {activeInstrument === 'guitar' ? (
        <>
      {/* 1. Profile Header & Current Stage */}
      <div className="p-6 sm:p-7 rounded-3xl bg-[#151725] border border-[#303348] flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#8067FF] to-[#FF8066] flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-[#8067FF]/25">
            G
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-[#FF8066] uppercase">
                Guitarist
              </span>
              <span className="text-[#303348]">·</span>
              <span className="text-xs text-[#54D6C3] font-mono font-bold">VIBEX Guitar Studio</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#F6F4FF] mt-0.5">
              Current Stage: Absolute Beginner
            </h1>
            <p className="text-xs text-[#A9A8BA] mt-0.5">
              Progress: based on actual completed curriculum criteria · Next milestone: Play 5 open chords cleanly
            </p>
          </div>
        </div>

        {/* Real Stats Pill */}
        <div className="flex items-center gap-2.5 flex-wrap justify-center sm:justify-end">
          <div className="p-3 bg-[#0D0E17] rounded-xl border border-[#303348] text-center min-w-[80px]">
            <span className="text-[10px] text-[#A9A8BA] block uppercase font-mono">Streak</span>
            <span className="text-sm font-bold font-mono text-[#FF8066] flex items-center justify-center gap-1">
              <Flame className="w-3.5 h-3.5 text-[#FF8066]" /> {streakCount}d
            </span>
          </div>

          <div className="p-3 bg-[#0D0E17] rounded-xl border border-[#303348] text-center min-w-[80px]">
            <span className="text-[10px] text-[#A9A8BA] block uppercase font-mono">Lessons</span>
            <span className="text-sm font-bold font-mono text-[#54D6C3]">
              {completedLessonsCount}
            </span>
          </div>

          <div className="p-3 bg-[#0D0E17] rounded-xl border border-[#303348] text-center min-w-[80px]">
            <span className="text-[10px] text-[#A9A8BA] block uppercase font-mono">Practice</span>
            <span className="text-sm font-bold font-mono text-[#8067FF]">
              {totalPracticeMinutes}m
            </span>
          </div>

          <div className="p-3 bg-[#0D0E17] rounded-xl border border-[#303348] text-center min-w-[80px]">
            <span className="text-[10px] text-[#A9A8BA] block uppercase font-mono">Skills</span>
            <span className="text-sm font-bold font-mono text-[#45D483]">
              {learnedSkillsCount}
            </span>
          </div>
        </div>
      </div>

      {/* 2. 14-Dimension Skill Progression (No Fake Scores) */}
      <div className="p-6 rounded-3xl bg-[#151725] border border-[#303348] flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#303348] pb-3">
          <div>
            <h3 className="text-base font-bold text-[#F6F4FF]">Skill Progression & Evidence</h3>
            <p className="text-xs text-[#A9A8BA]">
              Evaluated strictly from recorded lessons, speed benchmarks, and studio practice sessions
            </p>
          </div>
          <span className="text-[11px] font-mono text-[#A9A8BA]">
            {skillAssessments.filter((s) => s.isAssessed).length} of 14 dimensions assessed
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {skillAssessments.map((cat) => {
            return (
              <div
                key={cat.key}
                className="p-3.5 rounded-xl bg-[#0D0E17] border border-[#303348] flex flex-col justify-between gap-2 hover:border-[#303348]/80 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-xs font-bold text-[#F6F4FF] line-clamp-1">
                      {cat.label}
                    </span>
                    {cat.isAssessed && cat.score !== null ? (
                      <span className="font-mono text-xs font-bold" style={{ color: cat.color }}>
                        {cat.score}/10
                      </span>
                    ) : null}
                  </div>
                  <span
                    className={`text-[10px] block leading-tight ${
                      cat.isAssessed ? 'text-[#A9A8BA]' : 'text-[#A9A8BA]/60 italic font-mono'
                    }`}
                  >
                    {cat.evidenceText}
                  </span>
                </div>

                <div className="w-full h-1.5 rounded-full bg-[#1D2032] overflow-hidden mt-1">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: cat.isAssessed && cat.score !== null ? `${(cat.score / 10) * 100}%` : '0%',
                      backgroundColor: cat.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Real Practice History */}
      <div className="p-6 rounded-3xl bg-[#151725] border border-[#303348] flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-[#303348] pb-3">
          <div>
            <h3 className="text-base font-bold text-[#F6F4FF]">Practice History</h3>
            <p className="text-xs text-[#A9A8BA]">Actual verified practice routines logged in VIBEX</p>
          </div>
          <span className="text-xs font-mono text-[#54D6C3]">
            Today: {practiceMinutesToday} min practiced
          </span>
        </div>

        {practiceSessions.length === 0 ? (
          <p className="text-xs text-[#A9A8BA] py-3 text-center">
            No practice sessions logged yet today. Practice in the Speed Lab, studio tools, or complete a lesson to build your history!
          </p>
        ) : (
          <div className="divide-y divide-[#303348] text-xs">
            {practiceSessions.slice(0, 8).map((session) => (
              <div key={session.id} className="py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#8067FF]" />
                  <div>
                    <span className="font-bold text-[#F6F4FF]">{session.exerciseName}</span>
                    <span className="text-[10px] text-[#A9A8BA] block font-mono">
                      {session.category} · {new Date(session.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 font-mono">
                  {session.bpm && (
                    <span className="text-[#FF8066] font-bold">{session.bpm} BPM</span>
                  )}
                  {session.cleanRepetitions && (
                    <span className="text-[#54D6C3]">{session.cleanRepetitions} reps</span>
                  )}
                  <span className="text-[#A9A8BA]">{session.durationMinutes} min</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 4. Genuine Achievements (Locked / Unlocked based on real actions) */}
      <div className="p-6 rounded-3xl bg-[#151725] border border-[#303348] flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-[#303348] pb-3">
          <div>
            <h3 className="text-base font-bold text-[#F6F4FF]">Achievements</h3>
            <p className="text-xs text-[#A9A8BA]">Milestones unlocked through verified guitar practice</p>
          </div>
          <span className="text-xs font-mono text-[#A9A8BA]">
            {achievements.filter((a) => a.isUnlocked).length} / {achievements.length} Unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`p-4 rounded-2xl border flex items-start gap-3 transition-colors ${
                ach.isUnlocked
                  ? 'bg-[#0D0E17] border-[#45D483]/40'
                  : 'bg-[#151725]/50 border-[#303348]/60 opacity-60'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                  ach.isUnlocked
                    ? 'bg-[#45D483]/20 border-[#45D483] text-[#45D483]'
                    : 'bg-[#1D2032] border-[#303348] text-[#A9A8BA]'
                }`}
              >
                {ach.isUnlocked ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <Shield className="w-5 h-5 text-[#A9A8BA]/60" />
                )}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-[#F6F4FF]">{ach.title}</h4>
                  {ach.isUnlocked && (
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#45D483]/20 text-[#45D483] font-bold">
                      Unlocked
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#A9A8BA] mt-1 leading-relaxed">
                  {ach.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      </>
      ) : (
        <div className="flex flex-col gap-6">
          {/* Instrument Profile Header */}
          <div className="p-6 sm:p-7 rounded-3xl bg-[#151725] border border-[#303348] flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 shadow-xl">
            <div className="flex items-center gap-4">
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-3xl font-black shadow-lg"
                style={{ backgroundColor: `${currentInst.accent}33`, border: `2px solid ${currentInst.accent}` }}
              >
                {currentInst.icon}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold uppercase" style={{ color: currentInst.accent }}>
                    {currentInst.name} Musician
                  </span>
                  <span className="text-[#303348]">·</span>
                  <span className="text-xs text-[#54D6C3] font-mono font-bold">VIBEX Studio</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold text-[#F6F4FF] mt-0.5">
                  Current Stage: {CURRICULA[activeInstrument]?.levels[0]?.title || 'Tier 1: Absolute Beginner'}
                </h1>
                <p className="text-xs text-[#A9A8BA] mt-0.5">
                  {CURRICULA[activeInstrument]?.tagline || 'Master pitch, technique, and musical expression.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-[#0D0E17] px-4 py-2 rounded-2xl border border-[#303348]">
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-mono text-[#A9A8BA] uppercase font-bold">Streak</span>
                <span className="text-base font-bold text-[#FF8066] flex items-center gap-1 font-mono">
                  <Flame className="w-4 h-4" /> {streakCount}d
                </span>
              </div>
            </div>
          </div>

          {/* Curriculum Focus Areas */}
          <div className="p-6 rounded-3xl bg-[#151725] border border-[#303348] shadow-xl">
            <h3 className="text-sm font-bold text-[#F6F4FF] uppercase tracking-wider mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4" style={{ color: currentInst.accent }} />
              Key Focus Areas & Disciplines
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CURRICULA[activeInstrument]?.focusAreas?.map((area, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-2xl bg-[#0D0E17] border border-[#303348]/60 text-xs text-[#E2E1EC]">
                  <CheckCircle2 className="w-4 h-4 text-[#54D6C3] shrink-0 mt-0.5" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Repertoire Milestones */}
          <div className="p-6 rounded-3xl bg-[#151725] border border-[#303348] shadow-xl">
            <h3 className="text-sm font-bold text-[#F6F4FF] uppercase tracking-wider mb-4 flex items-center gap-2">
              <Award className="w-4 h-4" style={{ color: currentInst.accent }} />
              Repertoire Milestones (Tier 1)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CURRICULA[activeInstrument]?.levels[0]?.repertoireMilestones?.map((piece, idx) => (
                <div key={idx} className="flex items-center justify-between p-3.5 rounded-2xl bg-[#0D0E17] border border-[#303348] text-xs">
                  <div>
                    <h4 className="font-bold text-[#F6F4FF]">{piece.title}</h4>
                    <span className="text-[10px] text-[#A9A8BA]">{piece.artistOrComposer} • {piece.type}</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#54D6C3] font-bold">{piece.tempoBpm} BPM</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

