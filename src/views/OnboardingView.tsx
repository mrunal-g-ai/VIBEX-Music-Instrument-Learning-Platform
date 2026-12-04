/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useInstrument } from '../contexts/InstrumentContext';
import { InstrumentType } from '../types/vibex';
import { INSTRUMENT_PREFERENCE_LIST } from '../services/instrumentPreferenceService';
import { OfficialMentorSprite } from '../components/common/OfficialMentorSprite';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Goal,
  Lock,
  LogIn,
  Mail,
  User,
} from 'lucide-react';

interface OnboardingViewProps {
  /** Shown when an authenticated session lacks an explicit instrument selection */
  onlyInstrumentSelection?: boolean;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({
  onlyInstrumentSelection = false,
}) => {
  const { registerAccount, signInAccount } = useAuth();
  const { setOnboardingInstrument, changeInstrumentFromProfile } = useInstrument();

  const [mode, setMode] = useState<'signup' | 'signin'>('signup');
  const [step, setStep] = useState<'instrument' | 'auth'>('instrument');
  // Require explicit single-instrument choice before continuing
  const [chosenInstrument, setChosenInstrument] = useState<InstrumentType | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Signup Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    experienceLevel: '',
    primaryGoal: '',
    practiceDuration: '',
  });

  // Sign-In Form State
  const [signInData, setSignInData] = useState({
    email: '',
    password: '',
  });

  const handleConfirmInstrumentStep = async () => {
    if (!chosenInstrument) return;
    setErrorMsg(null);
    setOnboardingInstrument(chosenInstrument);

    if (onlyInstrumentSelection) {
      setSubmitting(true);
      const res = await changeInstrumentFromProfile(chosenInstrument);
      setSubmitting(false);
      if (!res.ok) {
        setErrorMsg(res.error || 'Could not save your instrument selection.');
      }
      return;
    }

    setStep('auth');
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chosenInstrument) {
      setStep('instrument');
      return;
    }
    setSubmitting(true);
    setErrorMsg(null);
    const res = await registerAccount({
      name: formData.name.trim() || 'Musician',
      email: formData.email.trim(),
      password: formData.password,
      selectedInstrument: chosenInstrument,
      experienceLevel: formData.experienceLevel || 'Beginner',
      primaryGoal: formData.primaryGoal || 'Play songs',
      practiceDuration: formData.practiceDuration || '20m',
    });
    setSubmitting(false);
    if (!res.ok) {
      setErrorMsg(res.error || 'Failed to create account.');
    }
  };

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    const res = await signInAccount({
      email: signInData.email.trim(),
      password: signInData.password,
    });
    setSubmitting(false);
    if (!res.ok) {
      setErrorMsg(res.error || 'Invalid email or password.');
    }
  };

  if (mode === 'signin' && !onlyInstrumentSelection) {
    return (
      <div className="min-h-screen bg-[#0D0E17] text-[#F6F4FF] flex flex-col items-center justify-center p-6 selection:bg-[#F4607B]/30">
        <div className="w-full max-w-md bg-[#151725] border border-[#303348] rounded-[32px] shadow-2xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <img
              src="/assets/brand/vibex-logo.png"
              alt="VIBEX"
              className="w-12 h-12 mx-auto object-contain"
            />
            <h1 className="text-2xl font-black">Welcome Back to VIBEX</h1>
            <p className="text-xs text-[#A9A8BA]">
              Sign in to resume your saved instrument journey &amp; progress.
            </p>
          </div>

          {errorMsg && (
            <div className="rounded-2xl bg-[#F4607B]/15 border border-[#F4607B]/40 p-3 flex items-center gap-2 text-xs text-[#FF99AD] font-semibold">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSignInSubmit} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A9A8BA]" />
              <input
                type="email"
                required
                data-testid="signin-email-input"
                placeholder="Email address"
                value={signInData.email}
                onChange={(e) => setSignInData({ ...signInData, email: e.target.value })}
                className="w-full bg-[#0D0E17] border border-[#303348] rounded-2xl py-3.5 pl-11 pr-4 text-sm text-[#F6F4FF] placeholder-[#A9A8BA]/50 focus:outline-none focus:border-[#F4607B]"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A9A8BA]" />
              <input
                type="password"
                required
                data-testid="signin-password-input"
                placeholder="Password"
                value={signInData.password}
                onChange={(e) => setSignInData({ ...signInData, password: e.target.value })}
                className="w-full bg-[#0D0E17] border border-[#303348] rounded-2xl py-3.5 pl-11 pr-4 text-sm text-[#F6F4FF] placeholder-[#A9A8BA]/50 focus:outline-none focus:border-[#F4607B]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              data-testid="signin-submit-btn"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#F4607B] to-[#594EAD] text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg hover:brightness-105 disabled:opacity-60 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>{submitting ? 'Signing in...' : 'Sign In'}</span>
            </button>
          </form>

          <div className="text-center pt-2 border-t border-[#303348]">
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMsg(null);
              }}
              className="text-xs font-bold text-[#F99E85] hover:underline cursor-pointer"
            >
              New learner? Pick your instrument &amp; create account
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'instrument' || onlyInstrumentSelection) {
    const selectedMeta = INSTRUMENT_PREFERENCE_LIST.find((i) => i.id === chosenInstrument);

    return (
      <div
        data-testid="onboarding-instrument-step"
        className="min-h-screen bg-[#0D0E17] text-[#F6F4FF] flex flex-col items-center justify-center p-6 selection:bg-[#F4607B]/30"
      >
        <div className="w-full max-w-4xl flex flex-col gap-7 animate-in fade-in slide-in-from-bottom-6 duration-500">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2.5 mb-5">
              <img
                src="/assets/brand/vibex-logo.png"
                alt="VIBEX"
                className="w-10 h-10 object-contain"
              />
              <span className="text-2xl font-black tracking-widest text-[#F6F4FF]">VIBEX</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3 text-[#F6F4FF]">
              Which instrument would you like to learn?
            </h1>
            <p className="text-sm sm:text-base text-[#A9A8BA] max-w-xl mx-auto">
              Select ONE primary instrument. Your entire VIBEX journey—lessons, map, practice, and songs—will be tailored exclusively for it. You can change this later in Profile.
            </p>
          </div>

          {errorMsg && (
            <div className="rounded-2xl bg-[#F4607B]/15 border border-[#F4607B]/40 p-3 flex items-center gap-2 text-xs text-[#FF99AD] font-semibold max-w-md mx-auto">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {INSTRUMENT_PREFERENCE_LIST.map((inst) => {
              const isSelected = chosenInstrument === inst.id;
              return (
                <button
                  key={inst.id}
                  type="button"
                  data-testid={`onboarding-card-${inst.id}`}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setChosenInstrument(inst.id);
                    setErrorMsg(null);
                  }}
                  className={`relative p-6 sm:p-7 rounded-[28px] border-2 text-left transition-all duration-200 group overflow-hidden cursor-pointer ${
                    isSelected
                      ? 'bg-[#1D2034] shadow-xl scale-[1.01]'
                      : 'bg-[#151725] border-[#303348] hover:border-[#A9A8BA]/60'
                  }`}
                  style={{ borderColor: isSelected ? inst.accentHex : undefined }}
                >
                  {isSelected && (
                    <span
                      className="absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black text-white"
                      style={{ backgroundColor: inst.accentHex }}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Selected
                    </span>
                  )}

                  <div className="relative z-10 flex items-start gap-5">
                    <div className="text-5xl drop-shadow-lg shrink-0">{inst.emoji}</div>
                    <div className="flex-1 min-w-0">
                      <h3
                        className="text-xl sm:text-2xl font-black mb-1"
                        style={{ color: isSelected ? inst.accentHex : '#F6F4FF' }}
                      >
                        {inst.label}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#A9A8BA] font-medium leading-relaxed">
                        {inst.description}
                      </p>
                      <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#D7D4EC]">
                        <OfficialMentorSprite
                          mentor={inst.mentorId}
                          variant="chibi"
                          expression="encouraging"
                          size={22}
                          shape="circle"
                        />
                        <span>Mentor: {inst.mentorName}</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col items-center gap-3 mt-2">
            <button
              type="button"
              disabled={!chosenInstrument || submitting}
              data-testid="onboarding-continue-btn"
              onClick={() => void handleConfirmInstrumentStep()}
              className="px-10 py-4 rounded-2xl font-black text-white flex items-center gap-3 transition-all hover:scale-105 disabled:opacity-45 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-xl cursor-pointer"
              style={{ backgroundColor: selectedMeta?.accentHex || '#594EAD' }}
            >
              <span>
                {submitting
                  ? 'Saving Preference...'
                  : onlyInstrumentSelection
                  ? `Start ${selectedMeta?.label || 'Selected Instrument'}`
                  : selectedMeta
                  ? `Continue with ${selectedMeta.label}`
                  : 'Select an Instrument to Continue'}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>

            {!onlyInstrumentSelection && (
              <button
                type="button"
                data-testid="onboarding-toggle-signin"
                onClick={() => {
                  setMode('signin');
                  setErrorMsg(null);
                }}
                className="text-xs font-bold text-[#A9A8BA] hover:text-white underline cursor-pointer mt-1"
              >
                Already have an account? Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const selectedInst =
    INSTRUMENT_PREFERENCE_LIST.find((i) => i.id === chosenInstrument) ||
    INSTRUMENT_PREFERENCE_LIST[0];

  return (
    <div className="min-h-screen bg-[#0D0E17] text-[#F6F4FF] flex flex-col items-center justify-center p-6 selection:bg-[#F4607B]/30">
      <div className="w-full max-w-xl bg-[#151725] border border-[#303348] rounded-[32px] shadow-2xl p-8 sm:p-10 animate-in fade-in slide-in-from-right-6 duration-300">
        <div className="flex justify-between items-center mb-8">
          <button
            type="button"
            onClick={() => setStep('instrument')}
            className="text-sm font-medium text-[#A9A8BA] hover:text-[#F6F4FF] transition-colors cursor-pointer"
          >
            ← Change selection
          </button>
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/8 border border-white/10">
            <span className="text-lg">{selectedInst.emoji}</span>
            <span className="font-bold text-xs tracking-wide" style={{ color: selectedInst.accentHex }}>
              {selectedInst.label} · Mentor {selectedInst.mentorName}
            </span>
          </div>
        </div>

        <div className="mb-6 text-center">
          <h2 className="text-3xl font-black mb-2">Create your account</h2>
          <p className="text-[#A9A8BA] text-sm">
            Join VIBEX to save your {selectedInst.label} learning preference &amp; progress.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-5 rounded-2xl bg-[#F4607B]/15 border border-[#F4607B]/40 p-3 flex items-center gap-2 text-xs text-[#FF99AD] font-semibold">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSignupSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-3.5">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A9A8BA]" />
              <input
                type="text"
                required
                data-testid="signup-name-input"
                placeholder="What should we call you?"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#0D0E17] border border-[#303348] rounded-2xl py-3.5 pl-12 pr-4 text-[#F6F4FF] placeholder-[#A9A8BA]/50 focus:outline-none focus:border-[#8067FF]"
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A9A8BA]" />
              <input
                type="email"
                required
                data-testid="signup-email-input"
                placeholder="Email address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#0D0E17] border border-[#303348] rounded-2xl py-3.5 pl-12 pr-4 text-[#F6F4FF] placeholder-[#A9A8BA]/50 focus:outline-none focus:border-[#8067FF]"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A9A8BA]" />
              <input
                type="password"
                required
                minLength={6}
                data-testid="signup-password-input"
                placeholder="Password (min 6 chars)"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full bg-[#0D0E17] border border-[#303348] rounded-2xl py-3.5 pl-12 pr-4 text-[#F6F4FF] placeholder-[#A9A8BA]/50 focus:outline-none focus:border-[#8067FF]"
              />
            </div>
          </div>

          <div className="h-px w-full bg-[#303348]" />

          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-bold text-[#F6F4FF] mb-2 flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#8067FF]" /> Current experience?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['Complete Beginner', 'Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setFormData({ ...formData, experienceLevel: lvl })}
                    className="py-2 px-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer"
                    style={
                      formData.experienceLevel === lvl
                        ? {
                            borderColor: selectedInst.accentHex,
                            color: selectedInst.accentHex,
                            backgroundColor: `${selectedInst.accentHex}18`,
                          }
                        : {
                            backgroundColor: '#0D0E17',
                            borderColor: '#303348',
                            color: '#A9A8BA',
                          }
                    }
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-[#F6F4FF] mb-2 flex items-center gap-2">
                <Goal className="w-4 h-4 text-[#8067FF]" /> What is your main goal?
              </label>
              <select
                required
                value={formData.primaryGoal}
                onChange={(e) => setFormData({ ...formData, primaryGoal: e.target.value })}
                className="w-full bg-[#0D0E17] border border-[#303348] rounded-2xl py-3.5 px-4 text-sm text-[#F6F4FF] focus:outline-none focus:border-[#8067FF]"
              >
                <option value="" disabled>
                  Select a goal...
                </option>
                <option value="Learn from scratch">Learn from scratch</option>
                <option value="Play songs">Play songs</option>
                <option value="Improve technique">Improve technique</option>
                <option value="Improve rhythm">Improve rhythm</option>
                <option value="Learn music theory">Learn music theory</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-[#F6F4FF] mb-2 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#8067FF]" /> Daily practice goal?
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['10m', '20m', '30m', '45m+'].map((dur) => (
                  <button
                    key={dur}
                    type="button"
                    onClick={() => setFormData({ ...formData, practiceDuration: dur })}
                    className="py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer"
                    style={
                      formData.practiceDuration === dur
                        ? {
                            borderColor: selectedInst.accentHex,
                            color: selectedInst.accentHex,
                            backgroundColor: `${selectedInst.accentHex}18`,
                          }
                        : {
                            backgroundColor: '#0D0E17',
                            borderColor: '#303348',
                            color: '#A9A8BA',
                          }
                    }
                  >
                    {dur}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={
              submitting ||
              !formData.name ||
              !formData.email ||
              !formData.password ||
              !formData.experienceLevel ||
              !formData.primaryGoal ||
              !formData.practiceDuration
            }
            data-testid="signup-submit-btn"
            className="w-full py-4 mt-2 rounded-2xl font-black text-white text-base transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-xl cursor-pointer"
            style={{ backgroundColor: selectedInst.accentHex }}
          >
            {submitting ? 'Creating Account...' : `Start Learning ${selectedInst.label}`}
          </button>
        </form>
      </div>
    </div>
  );
};
