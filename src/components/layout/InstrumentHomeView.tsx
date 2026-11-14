import React from 'react';
import { InstrumentType } from '../../types/vibex';
import { BookOpen, Play, Lock, Sparkles, AlertCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface InstrumentHomeViewProps {
  activeInstrument: InstrumentType;
}

const INSTRUMENT_DETAILS = {
  keyboard: { name: 'Keyboard', accent: '#8067FF', icon: '🎹', modules: ['Module 1: Introduction to Keys', 'Module 2: Basic Chords', 'Module 3: Melodies'] },
  violin: { name: 'Violin', accent: '#E889A5', icon: '🎻', modules: ['Module 1: Holding the Bow', 'Module 2: Open Strings', 'Module 3: First Position'] },
  bansuri: { name: 'Bansuri', accent: '#54D6C3', icon: '🎋', modules: ['Module 1: Breath Control', 'Module 2: Basic Notes', 'Module 3: Simple Ragas'] },
  guitar: { name: 'Guitar', accent: '#FF8066', icon: '🎸', modules: [] }
};

export const InstrumentHomeView: React.FC<InstrumentHomeViewProps> = ({ activeInstrument }) => {
  const { onboardingData } = useAuth();
  const details = INSTRUMENT_DETAILS[activeInstrument] || INSTRUMENT_DETAILS.keyboard;

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-8 pb-20 text-[#F6F4FF] animate-in fade-in duration-500">
      {/* Header Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#303348] pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: details.accent }} />
            <span className="text-xs font-mono font-bold uppercase tracking-wider" style={{ color: details.accent }}>
              VIBEX {details.name}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F6F4FF] tracking-tight mt-1">
            Welcome, {onboardingData?.name || 'Musician'}
          </h1>
          <p className="text-xs text-[#A9A8BA] mt-0.5">
            Your {details.name} learning journey begins here.
          </p>
        </div>
        
        {/* Placeholder stats */}
        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap opacity-60">
          <div className="p-3 bg-[#151725] rounded-xl border border-[#303348] flex items-center gap-2 text-xs">
            <AlertCircle className="w-4 h-4 text-[#A9A8BA]" />
            <span className="font-bold font-mono text-[#F6F4FF]">Stats coming soon</span>
          </div>
        </div>
      </div>

      {/* Hero Area */}
      <div className="p-6 rounded-3xl bg-[#151725] border border-[#303348] flex flex-col justify-between gap-6 shadow-xl relative overflow-hidden group">
        <div 
          className="absolute right-0 top-0 w-64 h-64 opacity-5 blur-3xl pointer-events-none transition-all duration-700"
          style={{ backgroundColor: details.accent }}
        />
        
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4" style={{ color: details.accent }} />
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: details.accent }}>
              Next Up
            </span>
          </div>
          <h2 className="text-2xl font-black text-[#F6F4FF] mb-2">{details.modules[0]}</h2>
          <p className="text-sm text-[#A9A8BA] max-w-md">
            The interactive curriculum for {details.name} is currently being developed. Stay tuned for new lessons.
          </p>
        </div>

        <div className="flex items-center gap-3 mt-2">
          <button 
            disabled
            className="px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all opacity-50 cursor-not-allowed text-white"
            style={{ backgroundColor: details.accent }}
          >
            <Play className="w-4 h-4 fill-current" /> Start Lesson
          </button>
        </div>
      </div>

      {/* Lesson Boxes Scaffold */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-[#F6F4FF]">Curriculum Overview</h3>
          <button disabled className="text-xs font-bold text-[#A9A8BA] flex items-center gap-1 opacity-50">
            View Map
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {details.modules.map((modTitle, idx) => (
            <div key={idx} className="bg-[#151725] border border-[#303348] rounded-2xl p-5 relative overflow-hidden flex flex-col gap-3 h-40 opacity-80">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-[#A9A8BA] uppercase">Lesson {idx + 1}</span>
                <Lock className="w-4 h-4 text-[#303348]" />
              </div>
              <h4 className="font-bold text-[#F6F4FF] text-sm flex-1">{modTitle}</h4>
              <div className="flex items-center gap-2 text-[10px] font-bold text-[#A9A8BA] uppercase">
                <BookOpen className="w-3 h-3" /> Coming Soon
              </div>
            </div>
          ))}
          {/* Empty Placeholders */}
          {[1, 2, 3].map(i => (
            <div key={`empty-${i}`} className="bg-[#0D0E17] border border-dashed border-[#303348] rounded-2xl p-5 flex flex-col justify-center items-center h-40 opacity-50">
              <Lock className="w-5 h-5 text-[#303348] mb-2" />
              <span className="text-xs font-bold text-[#303348] uppercase">Locked</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
