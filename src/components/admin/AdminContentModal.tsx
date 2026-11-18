/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  BookOpen,
  Music,
  Film,
  CheckCircle2,
  AlertCircle,
  Lock,
  Loader2,
  LogIn,
} from 'lucide-react';
import {
  vibexApiClient,
  AdminCreateLessonPayload,
  AdminCreateSongPayload,
  AdminCreateMediaPayload,
} from '../../services/vibexApiClient';

export interface AdminContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  userRole?: 'admin' | 'learner';
  onContentCreated?: (kind: 'lesson' | 'song' | 'media') => void;
}

type AdminTab = 'lesson' | 'song' | 'media';

const INSTRUMENT_OPTIONS = [
  { value: 'piano', label: 'Piano' },
  { value: 'guitar', label: 'Guitar' },
  { value: 'violin', label: 'Violin' },
  { value: 'bansuri', label: 'Bansuri' },
];

const DIFFICULTY_OPTIONS = ['Easy', 'Medium', 'Advanced'];
const CATEGORY_OPTIONS = ['Classical', 'Popular', 'Kids', 'Practice', 'Folk'];

export const AdminContentModal: React.FC<AdminContentModalProps> = ({
  isOpen,
  onClose,
  userRole = 'learner',
  onContentCreated,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('lesson');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Optional inline backend admin sign-in when no JWT is stored yet
  const [hasToken, setHasToken] = useState<boolean>(() => Boolean(vibexApiClient.getAuthToken()));
  const [showAuthBox, setShowAuthBox] = useState<boolean>(false);
  const [adminEmail, setAdminEmail] = useState<string>('');
  const [adminPassword, setAdminPassword] = useState<string>('');
  const [authLoading, setAuthLoading] = useState<boolean>(false);

  // Lesson form state
  const [lessonForm, setLessonForm] = useState<AdminCreateLessonPayload>({
    instrument_slug: 'piano',
    title: '',
    subtitle: '',
    region_number: 1,
    lesson_number: 1,
    concept: '',
    video_url: '',
    target_bpm: 90,
    xp_reward: 60,
    is_boss: false,
  });

  // Song form state
  const [songForm, setSongForm] = useState<AdminCreateSongPayload>({
    title: '',
    artist: '',
    instrument_slug: 'piano',
    difficulty: 'Easy',
    category: 'Practice',
    tempo_bpm: 96,
    duration_seconds: 105,
    audio_url: '',
    artwork_url: '',
    description: '',
  });

  // Media form state
  const [mediaForm, setMediaForm] = useState<AdminCreateMediaPayload>({
    title: '',
    media_type: 'video',
    url: '',
    instrument_slug: 'piano',
    description: '',
  });

  if (!isOpen) return null;

  const handleBackendSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminEmail.trim() || !adminPassword) {
      setFeedback({ type: 'error', message: 'Enter both admin email and password.' });
      return;
    }
    setAuthLoading(true);
    setFeedback(null);
    const res = await vibexApiClient.loginBackendAccount({
      email: adminEmail.trim(),
      password: adminPassword,
    });
    setAuthLoading(false);

    if (res.ok) {
      setHasToken(true);
      setShowAuthBox(false);
      setAdminPassword('');
      setFeedback({
        type: 'success',
        message: 'Authenticated with VIBEX backend. Admin JWT stored for API requests.',
      });
    } else {
      setFeedback({
        type: 'error',
        message: res.offline
          ? 'Backend API is offline. Start FastAPI on port 8000 to sign in.'
          : res.error || 'Authentication failed.',
      });
    }
  };

  const handleCreateLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonForm.title.trim()) {
      setFeedback({ type: 'error', message: 'Lesson title is required.' });
      return;
    }
    setSubmitting(true);
    setFeedback(null);

    const res = await vibexApiClient.adminCreateLesson({
      ...lessonForm,
      title: lessonForm.title.trim(),
      subtitle: lessonForm.subtitle?.trim() || undefined,
      concept: lessonForm.concept?.trim() || undefined,
      video_url: lessonForm.video_url?.trim() || undefined,
    });
    setSubmitting(false);

    if (res.ok) {
      setFeedback({
        type: 'success',
        message: `Lesson "${lessonForm.title.trim()}" published to ${lessonForm.instrument_slug} curriculum.`,
      });
      setLessonForm((prev) => ({
        ...prev,
        title: '',
        subtitle: '',
        concept: '',
        video_url: '',
      }));
      onContentCreated?.('lesson');
    } else {
      setFeedback({
        type: 'error',
        message: res.offline
          ? 'Backend API is unreachable. Start the FastAPI server to publish admin lessons.'
          : res.status === 401
          ? '401 Unauthorized: Sign in with an admin JWT account above.'
          : res.status === 403
          ? '403 Forbidden: Your current account does not have admin privileges.'
          : res.error || 'Failed to create lesson.',
      });
    }
  };

  const handleCreateSong = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!songForm.title.trim() || !songForm.artist.trim()) {
      setFeedback({ type: 'error', message: 'Song title and artist/composer are required.' });
      return;
    }
    setSubmitting(true);
    setFeedback(null);

    const res = await vibexApiClient.adminCreateSong({
      ...songForm,
      title: songForm.title.trim(),
      artist: songForm.artist.trim(),
      audio_url: songForm.audio_url?.trim() || undefined,
      artwork_url: songForm.artwork_url?.trim() || undefined,
      description: songForm.description?.trim() || undefined,
    });
    setSubmitting(false);

    if (res.ok) {
      setFeedback({
        type: 'success',
        message: `Song "${songForm.title.trim()}" added to the VIBEX Songs catalog.`,
      });
      setSongForm((prev) => ({
        ...prev,
        title: '',
        artist: '',
        audio_url: '',
        artwork_url: '',
        description: '',
      }));
      onContentCreated?.('song');
    } else {
      setFeedback({
        type: 'error',
        message: res.offline
          ? 'Backend API is unreachable. Start the FastAPI server to publish songs.'
          : res.status === 401
          ? '401 Unauthorized: Sign in with an admin JWT account above.'
          : res.status === 403
          ? '403 Forbidden: Admin role is required to publish songs.'
          : res.error || 'Failed to create song.',
      });
    }
  };

  const handleCreateMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mediaForm.title.trim() || !mediaForm.url.trim()) {
      setFeedback({ type: 'error', message: 'Media title and asset URL are required.' });
      return;
    }
    setSubmitting(true);
    setFeedback(null);

    const res = await vibexApiClient.adminCreateMedia({
      ...mediaForm,
      title: mediaForm.title.trim(),
      url: mediaForm.url.trim(),
      description: mediaForm.description?.trim() || undefined,
    });
    setSubmitting(false);

    if (res.ok) {
      setFeedback({
        type: 'success',
        message: `Media asset "${mediaForm.title.trim()}" registered successfully.`,
      });
      setMediaForm((prev) => ({
        ...prev,
        title: '',
        url: '',
        description: '',
      }));
      onContentCreated?.('media');
    } else {
      setFeedback({
        type: 'error',
        message: res.offline
          ? 'Backend API is unreachable. Start the FastAPI server to register media.'
          : res.status === 401
          ? '401 Unauthorized: Sign in with an admin JWT account above.'
          : res.status === 403
          ? '403 Forbidden: Admin role is required to register media assets.'
          : res.error || 'Failed to register media asset.',
      });
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-2xl text-sm font-medium text-[#2D2654] bg-white border border-[#594EAD]/20 focus:outline-none focus:border-[#F4607B] focus:ring-2 focus:ring-[#F4607B]/20';
  const labelClass = 'block text-xs font-extrabold text-[#4B3F84] mb-1';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1548]/70 backdrop-blur-md animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-label="Admin Content Management"
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#FFF9FD] text-[#2D2654] shadow-2xl border border-white/80"
        style={{
          boxShadow:
            '0 24px 60px rgba(26, 17, 68, 0.45), inset 0 2px 0 rgba(255, 255, 255, 0.95)',
        }}
      >
        {/* Header */}
        <div
          className="px-6 py-5 flex items-center justify-between text-white rounded-t-[28px]"
          style={{
            background: 'linear-gradient(135deg, #594EAD 0%, #7C5EC2 65%, #F4607B 100%)',
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-[#F6D781]" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight">Admin Content Studio</h2>
              <p className="text-xs text-white/85">
                Publish lessons, songs, videos &amp; artwork via /api/admin/*
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Admin Studio"
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 text-white" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          {/* Role & Backend Token Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-[#F3EEFB] border border-[#594EAD]/15">
            <div className="flex items-center gap-2 text-xs font-bold text-[#3C3172]">
              <Lock className="w-4 h-4 text-[#594EAD]" />
              <span>
                Role:{' '}
                <strong className={userRole === 'admin' ? 'text-[#2E8540]' : 'text-[#D64563]'}>
                  {userRole.toUpperCase()}
                </strong>
                {' · '}
                JWT Token: <strong>{hasToken ? 'Connected' : 'Not signed in'}</strong>
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowAuthBox((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold text-white transition-all cursor-pointer"
              style={{ background: '#594EAD' }}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{hasToken ? 'Switch Admin Account' : 'Admin Sign-In'}</span>
            </button>
          </div>

          {showAuthBox && (
            <form
              onSubmit={handleBackendSignIn}
              className="p-4 rounded-2xl bg-white border border-[#594EAD]/20 flex flex-col gap-3"
            >
              <p className="text-xs font-bold text-[#4B3F84]">
                Authenticate against FastAPI (POST /api/auth/login) with an admin account:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="email"
                  placeholder="Admin email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className={inputClass}
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className={inputClass}
                  required
                />
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAuthBox(false)}
                  className="px-3.5 py-2 rounded-full text-xs font-bold text-[#594EAD] hover:bg-[#594EAD]/10 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold text-white cursor-pointer disabled:opacity-60"
                  style={{ background: '#F4607B' }}
                >
                  {authLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Sign In</span>
                </button>
              </div>
            </form>
          )}

          {/* Feedback Banner */}
          {feedback && (
            <div
              className={`px-4 py-3 rounded-2xl flex items-start gap-2.5 text-xs font-bold ${
                feedback.type === 'success'
                  ? 'bg-[#E9F8EC] text-[#1F6B33] border border-[#78C681]/60'
                  : 'bg-[#FFF0F3] text-[#B82848] border border-[#F4607B]/50'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#389E52]" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#F4607B]" />
              )}
              <span>{feedback.message}</span>
            </div>
          )}

          {/* 3 Content Type Tabs */}
          <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-[#EFEAF9]">
            {[
              { id: 'lesson' as AdminTab, label: 'Add Lesson', icon: BookOpen },
              { id: 'song' as AdminTab, label: 'Add Song', icon: Music },
              { id: 'media' as AdminTab, label: 'Add Media', icon: Film },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setFeedback(null);
                  }}
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer"
                  style={
                    isActive
                      ? {
                          background: '#F4607B',
                          color: '#FFFFFF',
                          boxShadow: '0 4px 12px rgba(244, 96, 123, 0.35)',
                        }
                      : {
                          background: 'transparent',
                          color: '#4B3F84',
                        }
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: ADD LESSON */}
          {activeTab === 'lesson' && (
            <form onSubmit={handleCreateLesson} className="flex flex-col gap-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className={labelClass}>Instrument Kingdom</label>
                  <select
                    value={lessonForm.instrument_slug}
                    onChange={(e) =>
                      setLessonForm({ ...lessonForm, instrument_slug: e.target.value })
                    }
                    className={inputClass}
                  >
                    {INSTRUMENT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Lesson Title *</label>
                  <input
                    type="text"
                    placeholder="e.g. Right-Hand C Major Triad Flow"
                    value={lessonForm.title}
                    onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })}
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className={labelClass}>Region (1–6)</label>
                  <input
                    type="number"
                    min={1}
                    max={6}
                    value={lessonForm.region_number}
                    onChange={(e) =>
                      setLessonForm({ ...lessonForm, region_number: Number(e.target.value) })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Target BPM</label>
                  <input
                    type="number"
                    min={40}
                    max={200}
                    value={lessonForm.target_bpm}
                    onChange={(e) =>
                      setLessonForm({ ...lessonForm, target_bpm: Number(e.target.value) })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>XP Reward</label>
                  <input
                    type="number"
                    min={10}
                    max={500}
                    value={lessonForm.xp_reward}
                    onChange={(e) =>
                      setLessonForm({ ...lessonForm, xp_reward: Number(e.target.value) })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Lesson Subtitle / Concept</label>
                <input
                  type="text"
                  placeholder="Core musical technique covered in this lesson"
                  value={lessonForm.concept || ''}
                  onChange={(e) =>
                    setLessonForm({
                      ...lessonForm,
                      concept: e.target.value,
                      subtitle: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Lesson Video URL (MP4 / CDN Link)</label>
                <input
                  type="url"
                  placeholder="https://cdn.example.com/lessons/piano-triad.mp4"
                  value={lessonForm.video_url || ''}
                  onChange={(e) => setLessonForm({ ...lessonForm, video_url: e.target.value })}
                  className={inputClass}
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-bold text-[#4B3F84] cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(lessonForm.is_boss)}
                  onChange={(e) => setLessonForm({ ...lessonForm, is_boss: e.target.checked })}
                  className="rounded accent-[#F4607B]"
                />
                <span>Mark as Region Boss Challenge Lesson</span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-2xl text-sm font-black text-white flex items-center justify-center gap-2 transition-all hover:opacity-95 cursor-pointer disabled:opacity-60"
                style={{
                  background: 'linear-gradient(135deg, #F4607B 0%, #E84B7A 100%)',
                  boxShadow: '0 8px 20px rgba(244, 96, 123, 0.35)',
                }}
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Publish Lesson</span>
              </button>
            </form>
          )}

          {/* TAB 2: ADD SONG */}
          {activeTab === 'song' && (
            <form onSubmit={handleCreateSong} className="flex flex-col gap-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className={labelClass}>Song Title *</label>
                  <input
                    type="text"
                    placeholder="e.g. Moonlight Etude"
                    value={songForm.title}
                    onChange={(e) => setSongForm({ ...songForm, title: e.target.value })}
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label className={labelClass}>Artist / Composer *</label>
                  <input
                    type="text"
                    placeholder="e.g. Traditional / Beethoven"
                    value={songForm.artist}
                    onChange={(e) => setSongForm({ ...songForm, artist: e.target.value })}
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className={labelClass}>Instrument</label>
                  <select
                    value={songForm.instrument_slug}
                    onChange={(e) =>
                      setSongForm({ ...songForm, instrument_slug: e.target.value })
                    }
                    className={inputClass}
                  >
                    {INSTRUMENT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Difficulty</label>
                  <select
                    value={songForm.difficulty}
                    onChange={(e) => setSongForm({ ...songForm, difficulty: e.target.value })}
                    className={inputClass}
                  >
                    {DIFFICULTY_OPTIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Category</label>
                  <select
                    value={songForm.category}
                    onChange={(e) => setSongForm({ ...songForm, category: e.target.value })}
                    className={inputClass}
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className={labelClass}>Tempo (BPM)</label>
                  <input
                    type="number"
                    min={40}
                    max={220}
                    value={songForm.tempo_bpm}
                    onChange={(e) =>
                      setSongForm({ ...songForm, tempo_bpm: Number(e.target.value) })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Duration (Seconds)</label>
                  <input
                    type="number"
                    min={10}
                    max={900}
                    value={songForm.duration_seconds}
                    onChange={(e) =>
                      setSongForm({ ...songForm, duration_seconds: Number(e.target.value) })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Studio Audio URL (optional — leave blank if not uploaded yet)
                </label>
                <input
                  type="url"
                  placeholder="https://cdn.example.com/songs/moonlight.mp3"
                  value={songForm.audio_url || ''}
                  onChange={(e) => setSongForm({ ...songForm, audio_url: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Cover Artwork URL (optional)</label>
                <input
                  type="url"
                  placeholder="https://cdn.example.com/artwork/moonlight.png"
                  value={songForm.artwork_url || ''}
                  onChange={(e) => setSongForm({ ...songForm, artwork_url: e.target.value })}
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-2xl text-sm font-black text-white flex items-center justify-center gap-2 transition-all hover:opacity-95 cursor-pointer disabled:opacity-60"
                style={{
                  background: 'linear-gradient(135deg, #F4607B 0%, #E84B7A 100%)',
                  boxShadow: '0 8px 20px rgba(244, 96, 123, 0.35)',
                }}
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Publish Song</span>
              </button>
            </form>
          )}

          {/* TAB 3: ADD MEDIA */}
          {activeTab === 'media' && (
            <form onSubmit={handleCreateMedia} className="flex flex-col gap-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className={labelClass}>Asset Title *</label>
                  <input
                    type="text"
                    placeholder="e.g. Bansuri Finger Chart HD"
                    value={mediaForm.title}
                    onChange={(e) => setMediaForm({ ...mediaForm, title: e.target.value })}
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label className={labelClass}>Media Type</label>
                  <select
                    value={mediaForm.media_type}
                    onChange={(e) =>
                      setMediaForm({
                        ...mediaForm,
                        media_type: e.target.value as AdminCreateMediaPayload['media_type'],
                      })
                    }
                    className={inputClass}
                  >
                    <option value="video">Video Lesson</option>
                    <option value="audio">Audio Recording</option>
                    <option value="image">Artwork / Diagram</option>
                    <option value="sheet">Sheet Music / Tabs</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>Target Instrument</label>
                <select
                  value={mediaForm.instrument_slug}
                  onChange={(e) =>
                    setMediaForm({ ...mediaForm, instrument_slug: e.target.value })
                  }
                  className={inputClass}
                >
                  {INSTRUMENT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Secure Storage / CDN URL *</label>
                <input
                  type="url"
                  placeholder="https://storage.example.com/vibex/media/asset.mp4"
                  value={mediaForm.url}
                  onChange={(e) => setMediaForm({ ...mediaForm, url: e.target.value })}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Notes / Description</label>
                <input
                  type="text"
                  placeholder="Optional usage notes for learners or instructors"
                  value={mediaForm.description || ''}
                  onChange={(e) =>
                    setMediaForm({ ...mediaForm, description: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-2xl text-sm font-black text-white flex items-center justify-center gap-2 transition-all hover:opacity-95 cursor-pointer disabled:opacity-60"
                style={{
                  background: 'linear-gradient(135deg, #594EAD 0%, #5A9AD6 100%)',
                  boxShadow: '0 8px 20px rgba(89, 78, 173, 0.35)',
                }}
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Register Media Asset</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
