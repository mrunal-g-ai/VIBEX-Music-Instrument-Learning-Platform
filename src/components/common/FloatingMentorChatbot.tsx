/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Floating AI Music Mentor Chatbot
 *
 * Shared application feature that follows the user's active instrument:
 *  - Piano / Guitar  -> Vibe
 *  - Violin / Bansuri -> Echo
 * Reads live screen & practice context non-invasively and uses the secure
 * backend Gemini endpoint (`/api/ai-mentor/chat`).
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Minimize2, RefreshCw, Send } from 'lucide-react';
import { useInstrument } from '../../contexts/InstrumentContext';
import { CharacterMentorService } from '../../services/characterMentorService';
import { vibexApiClient } from '../../services/vibexApiClient';
import { InstrumentType } from '../../types/vibex';

export interface FloatingMentorChatbotProps {
  currentTab: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mentorName?: string;
}

interface LiveScreenContext {
  screenName: string;
  practiceCategory?: string;
  selectedExercise?: string;
  selectedSong?: string;
  currentStep?: string;
}

const INSTRUMENT_LABELS: Record<InstrumentType, string> = {
  keyboard: 'Piano',
  guitar: 'Guitar',
  violin: 'Violin',
  bansuri: 'Bansuri',
};

function getMentorGreeting(mentorName: string, instrument: InstrumentType): string {
  const label = INSTRUMENT_LABELS[instrument] || 'Music';
  if (mentorName === 'Echo') {
    return instrument === 'bansuri'
      ? `Hi! I'm Echo, your ${label} mentor. Ask me about swaras, 6-hole fingerings, or breath control.`
      : `Hi! I'm Echo, your ${label} mentor. Ask me about strings, finger positions, scales, or bowing.`;
  }
  return instrument === 'guitar'
    ? `Hey! I'm Vibe, your ${label} mentor. Ask me about frets, chords, scales, or guitar tabs.`
    : `Hey! I'm Vibe, your ${label} mentor. Ask me about piano keys, finger numbers, scales, or chords.`;
}

function readLiveScreenContext(currentTab: string, instrument: InstrumentType): LiveScreenContext {
  const ctx: LiveScreenContext = { screenName: currentTab };
  if (typeof document === 'undefined') return ctx;

  if (currentTab === 'practice') {
    if (instrument === 'guitar') {
      const root = document.querySelector('[data-testid="minimal-guitar-practice"]');
      const activeCat = root?.querySelector('button.bg-\\[\\#F4607B\\]');
      const dropdown = root?.querySelector('[data-testid="guitar-exercise-dropdown"]');
      const activeCell = root?.querySelector('[data-guitar-cell][data-active="true"]');
      if (activeCat?.textContent) ctx.practiceCategory = activeCat.textContent.trim();
      if (dropdown?.textContent) ctx.selectedExercise = dropdown.textContent.trim();
      if (activeCell?.getAttribute('aria-label')) {
        ctx.currentStep = activeCell.getAttribute('aria-label') || undefined;
      }
    } else if (instrument === 'bansuri') {
      const root = document.querySelector('[data-testid="minimal-bansuri-practice"]');
      const activeCat = root?.querySelector('button.bg-\\[\\#F4607B\\]');
      const exName = root?.querySelector('[data-testid="bansuri-selected-exercise-name"]');
      const swaraBadge = root?.querySelector('[data-testid="bansuri-active-swara-badge"]');
      if (activeCat?.textContent) ctx.practiceCategory = activeCat.textContent.trim();
      if (exName?.textContent) ctx.selectedExercise = exName.textContent.trim();
      if (swaraBadge?.textContent) ctx.currentStep = swaraBadge.textContent.trim();
    } else if (instrument === 'keyboard') {
      const root = document.querySelector('[data-testid="minimal-piano-practice"]');
      const activeCat = root?.querySelector('button.bg-\\[\\#F4607B\\]');
      const exName = root?.querySelector('[data-testid="piano-selected-exercise-name"]');
      const nowBadge = root?.querySelector('[data-testid="piano-now-indicator"]');
      if (activeCat?.textContent) ctx.practiceCategory = activeCat.textContent.trim();
      if (exName?.textContent) ctx.selectedExercise = exName.textContent.trim();
      if (nowBadge?.textContent) ctx.currentStep = nowBadge.textContent.trim();
    } else if (instrument === 'violin') {
      const root = document.querySelector('[data-testid="minimal-violin-practice"]');
      const activeCat = root?.querySelector('button.bg-\\[\\#F4607B\\]');
      const exName = root?.querySelector('[data-testid="violin-selected-exercise-name"]');
      const noteBadge = root?.querySelector('[data-testid="violin-active-note-badge"]');
      const bowBadge = root?.querySelector('[data-testid="violin-bow-indicator"]');
      if (activeCat?.textContent) ctx.practiceCategory = activeCat.textContent.trim();
      if (exName?.textContent) ctx.selectedExercise = exName.textContent.trim();
      const stepParts = [noteBadge?.textContent?.trim(), bowBadge?.textContent?.trim()].filter(Boolean);
      if (stepParts.length > 0) ctx.currentStep = stepParts.join(' · ');
    }
  } else if (currentTab === 'songs') {
    const songShellTitle = document.querySelector('[data-testid="song-learning-title"]');
    if (songShellTitle?.textContent) {
      ctx.selectedSong = songShellTitle.textContent.trim();
    }
  }

  return ctx;
}

export const FloatingMentorChatbot: React.FC<FloatingMentorChatbotProps> = ({ currentTab }) => {
  const { activeInstrument } = useInstrument();
  const mentor = useMemo(
    () => CharacterMentorService.getInstance().getMentorForInstrument(activeInstrument),
    [activeInstrument]
  );
  const mentorDisplayName: 'Vibe' | 'Echo' = mentor.id === 'echo' ? 'Echo' : 'Vibe';

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [hasUnreadNotification, setHasUnreadNotification] = useState<boolean>(false);

  const isOpenRef = useRef<boolean>(isOpen);
  isOpenRef.current = isOpen;

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setHasUnreadNotification(false);
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages, isSending]);

  const sendPrompt = useCallback(
    async (rawText: string, appendUserMessage: boolean) => {
      const trimmed = rawText.trim();
      if (!trimmed || isSending) return;

      setErrorText(null);
      setLastFailedPrompt(null);

      const historyPayload = messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      if (appendUserMessage) {
        setMessages((prev) => [
          ...prev,
          { id: `user-${Date.now()}`, role: 'user', content: trimmed },
        ]);
        setInputValue('');
      }

      setIsSending(true);
      const liveCtx = readLiveScreenContext(currentTab, activeInstrument);

      const res = await vibexApiClient.sendMentorChat({
        instrument: activeInstrument,
        mentorName: mentorDisplayName,
        message: trimmed,
        screenName: liveCtx.screenName,
        practiceCategory: liveCtx.practiceCategory,
        selectedExercise: liveCtx.selectedExercise,
        selectedSong: liveCtx.selectedSong,
        currentStep: liveCtx.currentStep,
        history: historyPayload,
      });

      setIsSending(false);

      if (!res.ok || !res.data?.response?.trim()) {
        setErrorText(
          res.error ||
            'AI mentor is currently unavailable. Please check your connection or try again.'
        );
        setLastFailedPrompt(trimmed);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: res.data!.response.trim(),
          mentorName: mentorDisplayName,
        },
      ]);

      if (!isOpenRef.current) {
        setHasUnreadNotification(true);
      }
    },
    [activeInstrument, currentTab, isSending, mentorDisplayName, messages]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendPrompt(inputValue, true);
  };

  const handleRetry = () => {
    if (!lastFailedPrompt) return;
    void sendPrompt(lastFailedPrompt, false);
  };

  return (
    <div className="fixed bottom-24 right-4 sm:bottom-24 sm:right-6 xl:bottom-6 xl:right-6 z-50 flex flex-col items-end">
      {/* Compact Chat Window */}
      {isOpen && (
        <div
          data-testid="floating-mentor-chat-window"
          data-mentor={mentorDisplayName}
          data-instrument={activeInstrument}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[360px] max-h-[62vh] sm:max-h-[470px] rounded-[24px] overflow-hidden flex flex-col border border-white/25 shadow-[0_20px_50px_rgba(16,10,48,0.65)] backdrop-blur-xl"
          style={{
            background:
              'linear-gradient(160deg, rgba(45, 36, 98, 0.96) 0%, rgba(28, 21, 66, 0.97) 100%)',
          }}
        >
          {/* Header */}
          <div className="px-4 py-3 flex items-center justify-between gap-2 border-b border-white/15 bg-white/8">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={mentor.assets.portrait}
                alt={mentorDisplayName}
                data-testid="floating-mentor-window-avatar"
                className="w-9 h-9 rounded-full object-cover object-top border border-white/40 bg-[#1B1443] shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span
                    data-testid="floating-mentor-name"
                    className="text-sm font-black text-white truncate"
                  >
                    {mentorDisplayName}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#F4607B]/25 text-[#FFB4C2] border border-[#F4607B]/40">
                    {INSTRUMENT_LABELS[activeInstrument]}
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-white/70 truncate">
                  {mentorDisplayName === 'Echo' ? 'Violin & Bansuri Mentor' : 'Piano & Guitar Mentor'}
                </p>
              </div>
            </div>

            <button
              type="button"
              data-testid="floating-mentor-close-btn"
              aria-label="Close mentor chat"
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div
            data-testid="floating-mentor-messages"
            className="flex-1 min-h-[160px] overflow-y-auto px-3.5 py-3 flex flex-col gap-2.5 text-xs sm:text-[13px]"
          >
            {/* Greeting */}
            <div className="self-start max-w-[88%] rounded-2xl rounded-tl-sm px-3.5 py-2.5 bg-white/12 border border-white/15 text-white/95 leading-relaxed">
              {getMentorGreeting(mentorDisplayName, activeInstrument)}
            </div>

            {messages.map((msg) => (
              <div
                key={msg.id}
                data-testid={`floating-mentor-msg-${msg.role}`}
                className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'self-end rounded-tr-sm bg-[#0EA5E9] text-white font-medium'
                    : 'self-start rounded-tl-sm bg-white/14 border border-white/15 text-white/95'
                }`}
              >
                {msg.content}
              </div>
            ))}

            {isSending && (
              <div
                data-testid="floating-mentor-loading"
                className="self-start rounded-2xl rounded-tl-sm px-3.5 py-2 bg-white/10 border border-white/12 text-white/80 italic"
              >
                {mentorDisplayName} is thinking...
              </div>
            )}

            {errorText && (
              <div
                data-testid="floating-mentor-error"
                className="self-start max-w-[92%] rounded-2xl px-3.5 py-2.5 bg-[#F4607B]/20 border border-[#F4607B]/50 text-[#FFD4DC] flex flex-col gap-2"
              >
                <span>{errorText}</span>
                {lastFailedPrompt && (
                  <button
                    type="button"
                    data-testid="floating-mentor-retry-btn"
                    onClick={handleRetry}
                    className="self-start px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] font-black inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Retry</span>
                  </button>
                )}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-2.5 border-t border-white/15 bg-black/20 flex items-center gap-2"
          >
            <input
              type="text"
              data-testid="floating-mentor-input"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={`Ask ${mentorDisplayName} about ${INSTRUMENT_LABELS[activeInstrument]}...`}
              disabled={isSending}
              className="flex-1 min-w-0 px-3.5 py-2 rounded-full bg-white/12 border border-white/20 text-xs sm:text-sm text-white placeholder:text-white/55 focus:outline-none focus:border-[#0EA5E9]"
            />
            <button
              type="submit"
              data-testid="floating-mentor-send-btn"
              aria-label="Send message"
              disabled={isSending || !inputValue.trim()}
              className="w-9 h-9 rounded-full bg-[#F4607B] hover:bg-[#ff6d87] disabled:opacity-45 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Circular Floating Mentor Button */}
      <button
        type="button"
        data-testid="floating-mentor-fab"
        data-mentor={mentorDisplayName}
        data-instrument={activeInstrument}
        aria-label={`Open ${mentorDisplayName} AI Mentor chat`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((v) => !v)}
        className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full p-0.5 backdrop-blur-md bg-[#342A73]/80 border border-white/35 shadow-[0_8px_28px_rgba(110,94,240,0.6)] hover:scale-105 transition-transform cursor-pointer flex items-center justify-center"
      >
        <img
          src={mentor.assets.portrait}
          alt={mentorDisplayName}
          data-testid="floating-mentor-fab-avatar"
          className="w-full h-full rounded-full object-cover object-top"
        />
        {hasUnreadNotification && !isOpen && (
          <span
            data-testid="floating-mentor-notification-dot"
            aria-label="New mentor reply"
            className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#F4607B] border-2 border-[#231B57]"
          />
        )}
      </button>
    </div>
  );
};
