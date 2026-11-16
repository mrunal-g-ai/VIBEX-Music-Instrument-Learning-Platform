/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { InstrumentType } from '../../types/vibex';
import { VibexApiClient } from '../../services/apiClient';
import { SpeechCoach } from '../../services/speechCoach';
import { CharacterMentorService } from '../../services/characterMentorService';
import {
  Sparkles,
  Send,
  Volume2,
  VolumeX,
  Bot,
  User,
  Activity,
  Lightbulb,
  ChevronRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface AIMentorPanelProps {
  instrument: InstrumentType;
  currentLessonTitle?: string;
  recentAccuracy?: number;
  className?: string;
  onSuggestionClick?: (action: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'mentor' | 'user';
  text: string;
  timestamp: string;
  exercises?: string[];
}

export const AIMentorPanel: React.FC<AIMentorPanelProps> = ({
  instrument,
  currentLessonTitle = 'Technique Practice',
  recentAccuracy = 88,
  className = '',
  onSuggestionClick,
}) => {
  const mentorProfile = CharacterMentorService.getInstance().getMentorForInstrument(instrument);

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome_1',
      sender: 'mentor',
      text: `Hello! I'm ${mentorProfile.name}, your official AI Music Mentor for ${instrument.toUpperCase()}. I'm monitoring your posture, rhythm, and intonation. What would you like to master today?`,
      timestamp: 'Just now',
      exercises: ['Check my posture', 'How to improve tone', 'Speed transition tips'],
    },
  ]);

  const [inputVal, setInputVal] = useState<string>('');
  const [isThinking, setIsThinking] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const apiClient = VibexApiClient.getInstance();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  // Offline expert pedagogical answers if backend server is offline
  const getOfflinePedagogicalAnswer = (query: string, inst: InstrumentType): { reply: string; drills: string[] } => {
    const q = query.toLowerCase();

    if (inst === 'guitar') {
      if (q.includes('chord') || q.includes('c chord') || q.includes('buzz')) {
        return {
          reply: 'Ensure your knuckles are arched high like holding a tennis ball. Place fingertips right behind the fret wires, not directly on top of them.',
          drills: ['Spider walk (1-2-3-4)', 'Finger arch check', 'Clean string-by-string test'],
        };
      }
      if (q.includes('speed') || q.includes('fast') || q.includes('transition')) {
        return {
          reply: 'Keep your fingers floating within 5mm of the fretboard rather than pulling them far away. Use a common pivot finger during switches.',
          drills: ['1-Minute chord transition lab', 'Metronome slow-down (60 BPM)'],
        };
      }
      return {
        reply: 'Maintain a straight wrist and keep your thumb centered behind the neck. Smooth repetitions build muscle memory faster than strained speed.',
        drills: ['Open string resonance test', 'Pick angle audit'],
      };
    } else if (inst === 'keyboard') {
      if (q.includes('chord') || q.includes('triad') || q.includes('hands')) {
        return {
          reply: 'Relax your wrists and drop arm weight into the keys instead of pressing from finger joints alone. Fingers 1, 3, and 5 should strike simultaneously.',
          drills: ['C Major triad drop', 'Finger numbering drill (1-5)'],
        };
      }
      return {
        reply: 'Curve your fingers naturally so only the firm pads make contact. Keep your shoulders down and elbows level with the keybed.',
        drills: ['Five-finger scale run', 'Metronome eighth-note grid'],
      };
    } else if (inst === 'violin') {
      if (q.includes('squeak') || q.includes('tone') || q.includes('bow')) {
        return {
          reply: 'Squeaks happen when the bow tilts or slides too close to the fingerboard. Draw the bow straight and perpendicular halfway between bridge and fingerboard.',
          drills: ['Open A and E string long-bows', 'Franco-Belgian bow grip check'],
        };
      }
      return {
        reply: 'Keep your pinky curved on top of the bow stick and thumb flexed against the frog. Let arm weight generate sound rather than muscle tension.',
        drills: ['Bow speed consistency', 'Collarbone balance posture check'],
      };
    } else {
      // Bansuri
      if (q.includes('breath') || q.includes('sound') || q.includes('tone') || q.includes('blow')) {
        return {
          reply: 'Shape your lips into a small, narrow aperture. Direct 70% of the air jet across the outer edge of the blowing hole and 30% inside.',
          drills: ['Sustained 5-second Sa swara', 'Diaphragmatic breath cycle'],
        };
      }
      return {
        reply: 'Seal holes 1, 2, and 3 completely with the fleshy middle pads of your fingers, not tips. Even microscopic leaks will prevent the note from sounding.',
        drills: ['Pad airtightness inspection', 'Alankar 1: Sa-Re-Ga-Ma'],
      };
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputVal.trim();
    if (!query || isThinking) return;

    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsThinking(true);

    try {
      const res = await apiClient.askMentor(query, {
        instrument,
        currentLesson: currentLessonTitle,
        recentAccuracy,
      });

      let replyText = '';
      let suggestedDrills: string[] = [];

      if (res.data && res.data.reply) {
        replyText = res.data.reply;
        suggestedDrills = res.data.suggested_exercises || [];
      } else {
        const offline = getOfflinePedagogicalAnswer(query, instrument);
        replyText = offline.reply;
        suggestedDrills = offline.drills;
      }

      const mentorMsg: ChatMessage = {
        id: `mnt_${Date.now()}`,
        sender: 'mentor',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        exercises: suggestedDrills,
      };

      setMessages((prev) => [...prev, mentorMsg]);

      if (!isMuted) {
        SpeechCoach.speak(replyText);
      }
    } catch {
      const offline = getOfflinePedagogicalAnswer(query, instrument);
      const mentorMsg: ChatMessage = {
        id: `mnt_${Date.now()}`,
        sender: 'mentor',
        text: offline.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        exercises: offline.drills,
      };
      setMessages((prev) => [...prev, mentorMsg]);
      if (!isMuted) {
        SpeechCoach.speak(offline.reply);
      }
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div
      className={`w-full bg-[#151725] rounded-3xl border border-[#303348] flex flex-col overflow-hidden shadow-2xl ${className}`}
    >
      {/* Header */}
      <div className="px-5 py-4 bg-[#0D0E17] border-b border-[#303348] flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-amber-500/40 bg-slate-900 flex items-center justify-center shrink-0">
            <img
              src={mentorProfile.assets.portrait}
              alt={mentorProfile.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback to initial
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-extrabold text-white">AI Mentor {mentorProfile.name}</h3>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <span className="text-[10px] font-mono text-[#A9A8BA]">
              {mentorProfile.roleTitle} • {instrument.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Speech audio mute toggle */}
        <button
          onClick={() => setIsMuted((m) => !m)}
          className={`p-2 rounded-xl border text-xs transition-all ${
            isMuted
              ? 'bg-[#151725] border-red-500/30 text-red-400'
              : 'bg-[#151725] border-[#303348] text-white hover:text-[#8067FF]'
          }`}
          title={isMuted ? 'Unmute voice' : 'Mute voice'}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Chat Conversation Thread */}
      <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 max-h-[380px] text-xs">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-3.5 shadow-md ${
                msg.sender === 'user'
                  ? 'bg-[#8067FF] text-white rounded-br-sm'
                  : 'bg-[#0D0E17] border border-[#303348] text-[#F6F4FF] rounded-bl-sm'
              }`}
            >
              <p className="leading-relaxed font-medium">{msg.text}</p>
            </div>

            {/* Exercise chips suggested by mentor */}
            {msg.exercises && msg.exercises.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2 max-w-[85%]">
                {msg.exercises.map((ex, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (onSuggestionClick) onSuggestionClick(ex);
                      handleSendMessage(ex);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#151725] hover:bg-[#8067FF]/20 border border-[#303348] hover:border-[#8067FF]/50 text-[#8067FF] hover:text-white font-mono text-[10px] transition-all flex items-center gap-1"
                  >
                    <Zap className="w-3 h-3 text-amber-400" />
                    <span>{ex}</span>
                  </button>
                ))}
              </div>
            )}

            <span className="text-[9px] font-mono text-[#A9A8BA] mt-1 px-1">
              {msg.timestamp}
            </span>
          </div>
        ))}

        {isThinking && (
          <div className="flex items-center gap-2 text-xs font-mono text-[#8067FF]">
            <Sparkles className="w-4 h-4 animate-spin text-amber-300" />
            <span>{mentorProfile.name} is analyzing technique...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input bar */}
      <div className="p-3 bg-[#0D0E17] border-t border-[#303348] flex items-center gap-2">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSendMessage();
          }}
          placeholder={`Ask ${mentorProfile.name} about ${instrument} technique or posture...`}
          className="flex-1 bg-[#151725] border border-[#303348] focus:border-[#8067FF] rounded-xl px-4 py-2.5 text-xs text-white placeholder-[#A9A8BA] outline-none transition-colors font-sans"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={!inputVal.trim() || isThinking}
          className="w-10 h-10 rounded-xl bg-[#8067FF] hover:bg-[#6D53F0] disabled:opacity-40 text-white flex items-center justify-center transition-all shadow-md shadow-[#8067FF]/30 shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
