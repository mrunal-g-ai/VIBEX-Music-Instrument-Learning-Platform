import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useInstrument } from '../contexts/InstrumentContext';
import { InstrumentType } from '../types/vibex';
import { Play, ArrowRight, User, Mail, Lock, Activity, Goal, Clock, Sparkles } from 'lucide-react';

const INSTRUMENTS: { id: InstrumentType; name: string; icon: string; accent: string; description: string }[] = [
  { id: 'guitar', name: 'Guitar', icon: '🎸', accent: '#FF8066', description: 'Master chords, rhythm, and solos.' },
  { id: 'keyboard', name: 'Keyboard', icon: '🎹', accent: '#8067FF', description: 'Learn keys, harmony, and melodies.' },
  { id: 'violin', name: 'Violin', icon: '🎻', accent: '#E889A5', description: 'Develop bowing, pitch, and phrasing.' },
  { id: 'bansuri', name: 'Bansuri', icon: '🎋', accent: '#54D6C3', description: 'Explore breath, tone, and ragas.' },
];

export const OnboardingView: React.FC = () => {
  const { login } = useAuth();
  const { activeInstrument, setActiveInstrument } = useInstrument();
  const [step, setStep] = useState<'instrument' | 'auth'>('instrument');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    experienceLevel: '',
    primaryGoal: '',
    practiceDuration: '',
  });

  const handleNext = () => {
    setStep('auth');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      name: formData.name || 'Musician',
      experienceLevel: formData.experienceLevel || 'Beginner',
      primaryGoal: formData.primaryGoal || 'Learn from scratch',
      practiceDuration: formData.practiceDuration || '20 minutes/day',
    });
  };

  if (step === 'instrument') {
    return (
      <div className="min-h-screen bg-[#0D0E17] text-[#F6F4FF] flex flex-col items-center justify-center p-6 selection:bg-[#FF8066]/30">
        <div className="w-full max-w-4xl flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="w-4 h-4 rounded-full bg-[#8067FF] animate-pulse" />
              <span className="text-2xl font-black tracking-widest text-[#F6F4FF]">VIBEX</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-[#F6F4FF]">
              Choose Your Instrument
            </h1>
            <p className="text-lg text-[#A9A8BA]">
              What would you like to learn today?
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {INSTRUMENTS.map((inst) => {
              const isSelected = activeInstrument === inst.id;
              return (
                <button
                  key={inst.id}
                  onClick={() => setActiveInstrument(inst.id)}
                  className={`relative p-8 rounded-[32px] border-2 text-left transition-all duration-300 group overflow-hidden ${
                    isSelected 
                      ? 'bg-[#1D2032]' 
                      : 'bg-[#151725] border-[#303348] hover:border-[#A9A8BA]/50'
                  }`}
                  style={{ borderColor: isSelected ? inst.accent : undefined }}
                >
                  <div 
                    className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                    style={{ backgroundColor: inst.accent }}
                  />
                  {isSelected && (
                    <div 
                      className="absolute inset-0 opacity-10"
                      style={{ backgroundColor: inst.accent }}
                    />
                  )}
                  
                  <div className="relative z-10 flex items-start gap-6">
                    <div className="text-6xl drop-shadow-lg">{inst.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-black mb-2" style={{ color: isSelected ? inst.accent : '#F6F4FF' }}>
                        {inst.name}
                      </h3>
                      <p className="text-sm text-[#A9A8BA] font-medium leading-relaxed">
                        {inst.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex justify-center mt-8">
            <button
              onClick={handleNext}
              className="px-10 py-4 rounded-2xl font-bold text-white flex items-center gap-3 transition-transform hover:scale-105 shadow-xl shadow-[#8067FF]/25"
              style={{ backgroundColor: INSTRUMENTS.find(i => i.id === activeInstrument)?.accent || '#8067FF' }}
            >
              Continue <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const selectedInst = INSTRUMENTS.find(i => i.id === activeInstrument)!;

  return (
    <div className="min-h-screen bg-[#0D0E17] text-[#F6F4FF] flex flex-col items-center justify-center p-6 selection:bg-[#FF8066]/30">
      <div className="w-full max-w-xl bg-[#151725] border border-[#303348] rounded-[32px] shadow-2xl p-8 sm:p-10 animate-in fade-in slide-in-from-right-8 duration-500">
        
        <div className="flex justify-between items-center mb-10">
          <button 
            onClick={() => setStep('instrument')}
            className="text-sm font-medium text-[#A9A8BA] hover:text-[#F6F4FF] transition-colors"
          >
            ← Back
          </button>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{selectedInst.icon}</span>
            <span className="font-bold text-sm tracking-wide" style={{ color: selectedInst.accent }}>{selectedInst.name}</span>
          </div>
        </div>

        <div className="mb-10 text-center">
          <h2 className="text-3xl font-black mb-3">Create your account</h2>
          <p className="text-[#A9A8BA] text-sm">Join VIBEX to save your {selectedInst.name} progress.</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A9A8BA]" />
              <input
                type="text"
                required
                placeholder="What should we call you?"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#0D0E17] border border-[#303348] rounded-2xl py-4 pl-12 pr-4 text-[#F6F4FF] placeholder-[#A9A8BA]/50 focus:outline-none focus:border-[#8067FF] transition-colors"
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A9A8BA]" />
              <input
                type="email"
                required
                placeholder="Email address"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#0D0E17] border border-[#303348] rounded-2xl py-4 pl-12 pr-4 text-[#F6F4FF] placeholder-[#A9A8BA]/50 focus:outline-none focus:border-[#8067FF] transition-colors"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A9A8BA]" />
              <input
                type="password"
                required
                placeholder="Password"
                value={formData.password}
                onChange={e => setFormData({ ...formData, password: e.target.value })}
                className="w-full bg-[#0D0E17] border border-[#303348] rounded-2xl py-4 pl-12 pr-4 text-[#F6F4FF] placeholder-[#A9A8BA]/50 focus:outline-none focus:border-[#8067FF] transition-colors"
              />
            </div>
          </div>

          <div className="h-px w-full bg-[#303348] my-2" />

          {/* Onboarding Questions */}
          <div className="flex flex-col gap-5">
            <div>
              <label className="block text-sm font-bold text-[#F6F4FF] mb-3 flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#8067FF]" /> Current experience?
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['Complete Beginner', 'Beginner', 'Intermediate', 'Advanced'].map(lvl => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setFormData({ ...formData, experienceLevel: lvl })}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-colors ${
                      formData.experienceLevel === lvl
                        ? `bg-[${selectedInst.accent}]/10 border-[${selectedInst.accent}] text-[${selectedInst.accent}]`
                        : 'bg-[#0D0E17] border-[#303348] text-[#A9A8BA] hover:border-[#A9A8BA]'
                    }`}
                    style={formData.experienceLevel === lvl ? { borderColor: selectedInst.accent, color: selectedInst.accent, backgroundColor: `${selectedInst.accent}15` } : undefined}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-[#F6F4FF] mb-3 flex items-center gap-2">
                <Goal className="w-4 h-4 text-[#8067FF]" /> What is your main goal?
              </label>
              <select
                required
                value={formData.primaryGoal}
                onChange={e => setFormData({ ...formData, primaryGoal: e.target.value })}
                className="w-full bg-[#0D0E17] border border-[#303348] rounded-2xl py-4 px-4 text-[#F6F4FF] focus:outline-none focus:border-[#8067FF] transition-colors appearance-none"
              >
                <option value="" disabled>Select a goal...</option>
                <option value="Learn from scratch">Learn from scratch</option>
                <option value="Play songs">Play songs</option>
                <option value="Improve technique">Improve technique</option>
                <option value="Improve rhythm">Improve rhythm</option>
                <option value="Learn music theory">Learn music theory</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-[#F6F4FF] mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#8067FF]" /> Daily practice goal?
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['10m', '20m', '30m', '45m+'].map(dur => (
                  <button
                    key={dur}
                    type="button"
                    onClick={() => setFormData({ ...formData, practiceDuration: dur })}
                    className={`py-2.5 rounded-xl border text-xs font-bold transition-colors text-center ${
                      formData.practiceDuration === dur
                        ? `bg-[${selectedInst.accent}]/10 border-[${selectedInst.accent}] text-[${selectedInst.accent}]`
                        : 'bg-[#0D0E17] border-[#303348] text-[#A9A8BA] hover:border-[#A9A8BA]'
                    }`}
                    style={formData.practiceDuration === dur ? { borderColor: selectedInst.accent, color: selectedInst.accent, backgroundColor: `${selectedInst.accent}15` } : undefined}
                  >
                    {dur}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={!formData.name || !formData.email || !formData.password || !formData.experienceLevel || !formData.primaryGoal || !formData.practiceDuration}
            className="w-full py-4 mt-6 rounded-2xl font-black text-white text-lg transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-xl"
            style={{ backgroundColor: selectedInst.accent }}
          >
            Start Learning
          </button>
        </form>
      </div>
    </div>
  );
};
