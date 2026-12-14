/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Compact Interactive Creative Studios for Bansuri Bay Stage 7 (Lessons 74–80).
 * Keeps the 6-hole bamboo Bansuri centerpiece cleanly unobstructed while providing
 * real Web Audio composition playback, MediaRecorder + AnalyserNode waveform capture,
 * Tabla + Tanpura ensemble accompaniment, Teaching Practicum checklist, and Artist Portfolio.
 */

import React, { useEffect, useRef, useState } from 'react';
import { Mic, Play, Plus, RotateCcw, Save, Square, Trash2, Volume2 } from 'lucide-react';
import { BansuriSwaraStep, BANSURI_SWARA_STEPS } from '../../data/bansuriBeginnerLessons';
import { VibexAudioEngine } from '../../services/audioEngine';
import {
  BansuriCompositionRecord,
  BansuriPortfolioState,
  BansuriRecordingRecord,
  CREATIVE_RAGA_PALETTES,
  CreativeRagaKey,
  CreativeTaalKey,
  loadBansuriCompositions,
  loadBansuriPortfolio,
  loadBansuriRecordings,
  resolveSwarStep,
  saveBansuriComposition,
  saveBansuriPortfolio,
  saveBansuriRecording,
} from '../../services/bansuriCreativeStudioStorage';

const vibexAudio = VibexAudioEngine.getInstance();

interface BansuriCreativeMasteryStudiosProps {
  lessonNumber: number;
  onChangeSequence: (steps: BansuriSwaraStep[]) => void;
  onToast: (message: string, tone: 'success' | 'correction' | 'neutral') => void;
  onPlayCustomSequence: (steps: BansuriSwaraStep[], stepMs?: number) => void;
}

export const BansuriCreativeMasteryStudios: React.FC<BansuriCreativeMasteryStudiosProps> = ({
  lessonNumber,
  onChangeSequence,
  onToast,
  onPlayCustomSequence,
}) => {
  // Lesson 74: Composition Studio state
  const [compRaga, setCompRaga] = useState<CreativeRagaKey>('Yaman');
  const [compTaal, setCompTaal] = useState<CreativeTaalKey>('Teentaal (16)');
  const [compSection, setCompSection] = useState<'sthayi' | 'antara'>('sthayi');
  const [sthayiSwaras, setSthayiSwaras] = useState<string[]>(['Ni', 'Re', 'Ga', 'Ma♯', 'Pa', 'Ga', 'Re', 'Sa']);
  const [antaraSwaras, setAntaraSwaras] = useState<string[]>(['Pa', 'Dha', 'Ni', "Sa'", 'Ni', 'Dha', 'Pa']);
  const [savedCompositions, setSavedCompositions] = useState<BansuriCompositionRecord[]>(() =>
    loadBansuriCompositions()
  );

  // Lessons 75 & 76: Real MediaRecorder + Web Audio AnalyserNode state
  const [improvRaga, setImprovRaga] = useState<CreativeRagaKey>('Shahana');
  const [isRecording, setIsRecording] = useState(false);
  const [recordElapsedSec, setRecordElapsedSec] = useState(0);
  const [detectedNote, setDetectedNote] = useState<string | null>(null);
  const [recordedBlobUrl, setRecordedBlobUrl] = useState<string | null>(null);
  const [recordedAudioDataUrl, setRecordedAudioDataUrl] = useState<string | undefined>(undefined);
  const [trimStartSec, setTrimStartSec] = useState(0);
  const [playbackGain, setPlaybackGain] = useState(1.0);
  const [savedRecordings, setSavedRecordings] = useState<BansuriRecordingRecord[]>(() =>
    loadBansuriRecordings()
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recStreamRef = useRef<MediaStream | null>(null);
  const recChunksRef = useRef<Blob[]>([]);
  const recTimerRef = useRef<number | null>(null);
  const waveRafRef = useRef<number | null>(null);
  const audioElemRef = useRef<HTMLAudioElement | null>(null);

  // Lesson 77: Bansuri Care Checklist
  const [careChecked, setCareChecked] = useState<number[]>([0]);

  // Lesson 78: Ensemble Studio (Tabla + Tanpura)
  const [tanpuraOn, setTanpuraOn] = useState(false);
  const [tablaRunning, setTablaRunning] = useState(false);
  const [tablaBpm, setTablaBpm] = useState(84);
  const [tablaTaal, setTablaTaal] = useState<CreativeTaalKey>('Teentaal (16)');
  const [currentBeat, setCurrentBeat] = useState(1);
  const tablaIntervalRef = useRef<number | null>(null);

  // Lesson 79: Teaching Practicum checklist
  const [teachChecked, setTeachChecked] = useState<number[]>([0]);

  // Lesson 80: Artist Portfolio state
  const [portfolio, setPortfolio] = useState<BansuriPortfolioState>(() => loadBansuriPortfolio());
  const [newItemRaga, setNewItemRaga] = useState('');
  const [newItemDesc, setNewItemDesc] = useState('');

  // Clean up audio hardware, timers, and animations on unmount or lesson switch
  const stopActiveRecording = () => {
    if (recTimerRef.current) {
      window.clearInterval(recTimerRef.current);
      recTimerRef.current = null;
    }
    if (waveRafRef.current) {
      window.cancelAnimationFrame(waveRafRef.current);
      waveRafRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    if (recStreamRef.current) {
      recStreamRef.current.getTracks().forEach((t) => t.stop());
      recStreamRef.current = null;
    }
    vibexAudio.stopPitchTracking();
    setIsRecording(false);
  };

  useEffect(() => {
    if (lessonNumber === 74) {
      const steps = [...sthayiSwaras, ...antaraSwaras].map(resolveSwarStep);
      if (steps.length > 0) onChangeSequence(steps);
    }
  }, [lessonNumber, sthayiSwaras, antaraSwaras, onChangeSequence]);

  useEffect(() => {
    return () => {
      stopActiveRecording();
      if (tablaIntervalRef.current) window.clearInterval(tablaIntervalRef.current);
      vibexAudio.stopTanpuraDrone();
    };
  }, [lessonNumber]);

  const startLiveRecording = async () => {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      onToast('Microphone recording is unavailable in this browser environment.', 'neutral');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recStreamRef.current = stream;
      recChunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) recChunksRef.current.push(ev.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(recChunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        if (recordedBlobUrl) URL.revokeObjectURL(recordedBlobUrl);
        const url = URL.createObjectURL(blob);
        setRecordedBlobUrl(url);
        const reader = new FileReader();
        reader.onloadend = () => {
          if (typeof reader.result === 'string') {
            setRecordedAudioDataUrl(reader.result);
          }
        };
        reader.readAsDataURL(blob);
      };

      recorder.start();
      setIsRecording(true);
      setRecordElapsedSec(0);
      setTrimStartSec(0);

      // Attach AnalyserNode waveform & real YIN pitch detection
      const ctx = vibexAudio.getAudioContext();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);
      const timeBuf = new Float32Array(analyser.fftSize);

      const drawWave = () => {
        if (!canvasRef.current) return;
        const cvs = canvasRef.current;
        const g = cvs.getContext('2d');
        if (!g) return;
        analyser.getFloatTimeDomainData(timeBuf);
        const pitch = vibexAudio.detectPitchYIN(timeBuf, ctx.sampleRate || 44100);
        if (pitch.frequency && pitch.clarity > 0.65) {
          const info = vibexAudio.frequencyToNote(pitch.frequency);
          setDetectedNote(`${info.noteName} (${Math.round(pitch.frequency)} Hz)`);
        }

        g.clearRect(0, 0, cvs.width, cvs.height);
        g.fillStyle = 'rgba(21, 12, 56, 0.9)';
        g.fillRect(0, 0, cvs.width, cvs.height);
        g.lineWidth = 2;
        g.strokeStyle = '#2DD4BF';
        g.beginPath();
        const slice = cvs.width / timeBuf.length;
        for (let i = 0; i < timeBuf.length; i++) {
          const y = (0.5 + timeBuf[i] * 0.45) * cvs.height;
          if (i === 0) g.moveTo(0, y);
          else g.lineTo(i * slice, y);
        }
        g.stroke();
        waveRafRef.current = window.requestAnimationFrame(drawWave);
      };
      waveRafRef.current = window.requestAnimationFrame(drawWave);

      recTimerRef.current = window.setInterval(() => {
        setRecordElapsedSec((s) => s + 1);
      }, 1000);

      onToast('Recording live bansuri audio. Keep breath smooth and dynamic.', 'neutral');
    } catch {
      onToast('Microphone permission denied or unavailable — recording was not started.', 'neutral');
      setIsRecording(false);
    }
  };

  const playRecordedTake = () => {
    if (!recordedBlobUrl) return;
    if (audioElemRef.current) {
      audioElemRef.current.pause();
    }
    const audio = new Audio(recordedBlobUrl);
    audio.volume = Math.min(1, Math.max(0.1, playbackGain));
    if (trimStartSec > 0 && Number.isFinite(trimStartSec)) {
      audio.currentTime = trimStartSec;
    }
    audioElemRef.current = audio;
    void audio.play().catch(() => {
      onToast('Unable to play recorded audio.', 'neutral');
    });
  };

  // Web Audio synthesized Tabla stroke synced to BPM and taal beats
  const playTablaStroke = (isSam: boolean, isKhali: boolean) => {
    try {
      const ctx = vibexAudio.getAudioContext();
      if (ctx.state === 'suspended') void ctx.resume();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = isSam ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(isSam ? 145 : isKhali ? 340 : 210, now);
      osc.frequency.exponentialRampToValueAtTime(isSam ? 72 : 110, now + 0.09);
      gain.gain.setValueAtTime(isSam ? 0.34 : 0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } catch {
      // ignore audio context errors in headless tests
    }
  };

  useEffect(() => {
    if (lessonNumber !== 78 || !tablaRunning) {
      if (tablaIntervalRef.current) {
        window.clearInterval(tablaIntervalRef.current);
        tablaIntervalRef.current = null;
      }
      return;
    }
    const maxBeats = tablaTaal === 'Dadra (6)' ? 6 : tablaTaal === 'Keherwa (8)' ? 8 : 16;
    const msPerBeat = Math.round(60000 / Math.max(50, Math.min(160, tablaBpm)));
    let beatCursor = 1;
    setCurrentBeat(1);
    playTablaStroke(true, false);

    tablaIntervalRef.current = window.setInterval(() => {
      beatCursor = beatCursor >= maxBeats ? 1 : beatCursor + 1;
      setCurrentBeat(beatCursor);
      const isSam = beatCursor === 1;
      const isKhali = maxBeats === 16 ? beatCursor === 9 : beatCursor === Math.floor(maxBeats / 2) + 1;
      playTablaStroke(isSam, isKhali);
    }, msPerBeat);

    return () => {
      if (tablaIntervalRef.current) {
        window.clearInterval(tablaIntervalRef.current);
        tablaIntervalRef.current = null;
      }
    };
  }, [lessonNumber, tablaRunning, tablaBpm, tablaTaal]);

  /* ─── LESSON 74: COMPOSITION STUDIO ─── */
  if (lessonNumber === 74) {
    const palette = CREATIVE_RAGA_PALETTES[compRaga];
    const activeLine = compSection === 'sthayi' ? sthayiSwaras : antaraSwaras;
    const setActiveLine = compSection === 'sthayi' ? setSthayiSwaras : setAntaraSwaras;

    return (
      <div
        data-testid="bansuri-composition-studio"
        className="rounded-2xl bg-[#1E104E]/80 border border-[#2DD4BF]/40 p-2.5 flex flex-col gap-2 text-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <select
              aria-label="Select Raga"
              value={compRaga}
              onChange={(e) => {
                const nextRaga = e.target.value as CreativeRagaKey;
                setCompRaga(nextRaga);
                const defaults = CREATIVE_RAGA_PALETTES[nextRaga];
                setSthayiSwaras(defaults.slice(0, 6));
              }}
              className="px-2.5 py-1 rounded-xl bg-[#2E1065] text-white border border-white/25 font-bold"
            >
              {(Object.keys(CREATIVE_RAGA_PALETTES) as CreativeRagaKey[]).map((r) => (
                <option key={r} value={r}>
                  Raga {r}
                </option>
              ))}
            </select>
            <select
              aria-label="Select Taal"
              value={compTaal}
              onChange={(e) => setCompTaal(e.target.value as CreativeTaalKey)}
              className="px-2.5 py-1 rounded-xl bg-[#2E1065] text-white border border-white/25 font-bold"
            >
              <option value="Teentaal (16)">Teentaal (16)</option>
              <option value="Dadra (6)">Dadra (6)</option>
              <option value="Keherwa (8)">Keherwa (8)</option>
            </select>
            <div className="inline-flex rounded-xl overflow-hidden border border-white/25">
              <button
                type="button"
                onClick={() => setCompSection('sthayi')}
                className={`px-2.5 py-1 font-black cursor-pointer ${
                  compSection === 'sthayi' ? 'bg-[#2DD4BF] text-[#0B2F2B]' : 'bg-white/10 text-white'
                }`}
              >
                Sthayi
              </button>
              <button
                type="button"
                onClick={() => setCompSection('antara')}
                className={`px-2.5 py-1 font-black cursor-pointer ${
                  compSection === 'antara' ? 'bg-[#F4607B] text-white' : 'bg-white/10 text-white'
                }`}
              >
                Antara
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                onPlayCustomSequence([...sthayiSwaras, ...antaraSwaras].map(resolveSwarStep), 560)
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#38BDF8] text-white font-black cursor-pointer"
            >
              <Play className="w-3 h-3" /> Play Piece
            </button>
            <button
              type="button"
              onClick={() => {
                const nextList = saveBansuriComposition({
                  id: `comp_${compRaga}_${Date.now()}`,
                  title: `${compRaga} in ${compTaal}`,
                  raga: compRaga,
                  taal: compTaal,
                  sthayi: sthayiSwaras,
                  antara: antaraSwaras,
                  createdAt: new Date().toISOString(),
                });
                setSavedCompositions(nextList);
                onToast(`Saved original Raga ${compRaga} composition (${compTaal})!`, 'success');
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#78C681] text-white font-black cursor-pointer"
            >
              <Save className="w-3 h-3" /> Save ({savedCompositions.length})
            </button>
          </div>
        </div>

        {/* Raga Swar Palette Builder */}
        <div className="flex flex-wrap items-center gap-1">
          {palette.map((sw) => {
            const step = resolveSwarStep(sw);
            return (
              <button
                key={sw}
                type="button"
                onClick={() => {
                  setActiveLine((prev) => [...prev, step.swara].slice(0, 16));
                  vibexAudio.playInstrumentNote('bansuri', step.freq, 450);
                }}
                className="px-2 py-0.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-black border border-white/20 cursor-pointer"
              >
                +{step.swara}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setActiveLine((prev) => prev.slice(0, -1))}
            className="px-2 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-purple-200 font-bold cursor-pointer inline-flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" /> Undo
          </button>
          <button
            type="button"
            onClick={() => setActiveLine([])}
            className="px-2 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-pink-200 font-bold cursor-pointer inline-flex items-center gap-1"
          >
            <Trash2 className="w-3 h-3" /> Clear
          </button>
        </div>

        <div className="text-[11px] text-purple-100 truncate">
          <span className="font-black text-[#2DD4BF]">Sthayi:</span> {sthayiSwaras.join(' ') || '—'} ·{' '}
          <span className="font-black text-[#FDA4AF]">Antara:</span> {antaraSwaras.join(' ') || '—'}
        </div>
      </div>
    );
  }

  /* ─── LESSON 75: IMPROVISATION STUDIO ─── */
  if (lessonNumber === 75) {
    const corePhrases = CREATIVE_RAGA_PALETTES[improvRaga];
    return (
      <div
        data-testid="bansuri-improvisation-studio"
        className="rounded-2xl bg-[#1E104E]/80 border border-[#A855F7]/45 p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <select
            aria-label="Improvisation Raga"
            value={improvRaga}
            onChange={(e) => {
              const r = e.target.value as CreativeRagaKey;
              setImprovRaga(r);
              onChangeSequence(CREATIVE_RAGA_PALETTES[r].map(resolveSwarStep));
            }}
            className="px-2.5 py-1 rounded-xl bg-[#2E1065] text-white border border-white/25 font-bold"
          >
            {(Object.keys(CREATIVE_RAGA_PALETTES) as CreativeRagaKey[]).map((r) => (
              <option key={r} value={r}>
                Raga {r}
              </option>
            ))}
          </select>
          <span className="text-[11px] text-purple-100 font-bold">
            Core: {corePhrases.map((p) => resolveSwarStep(p).swara).join(' – ')}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {detectedNote && isRecording && (
            <span className="px-2.5 py-1 rounded-full bg-[#2DD4BF]/25 border border-[#2DD4BF] text-[#99F6E4] font-black">
              {detectedNote}
            </span>
          )}
          <button
            type="button"
            onClick={() => (isRecording ? stopActiveRecording() : void startLiveRecording())}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-xl font-black cursor-pointer ${
              isRecording ? 'bg-[#F4607B] text-white' : 'bg-[#78C681] text-white'
            }`}
          >
            {isRecording ? <Square className="w-3 h-3" /> : <Mic className="w-3 h-3" />}
            <span>{isRecording ? `Stop (${recordElapsedSec}s)` : 'Record Improvisation'}</span>
          </button>
          {recordedBlobUrl && (
            <button
              type="button"
              onClick={playRecordedTake}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#38BDF8] text-white font-black cursor-pointer"
            >
              <Volume2 className="w-3 h-3" /> Review Take
            </button>
          )}
        </div>
      </div>
    );
  }

  /* ─── LESSON 76: STUDIO RECORDING ─── */
  if (lessonNumber === 76) {
    return (
      <div
        data-testid="bansuri-recording-studio"
        className="rounded-2xl bg-[#1E104E]/85 border border-[#38BDF8]/45 p-2.5 flex flex-col gap-2 text-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => (isRecording ? stopActiveRecording() : void startLiveRecording())}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-black cursor-pointer ${
                isRecording ? 'bg-[#F4607B] text-white animate-pulse' : 'bg-[#38BDF8] text-white'
              }`}
            >
              {isRecording ? <Square className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              <span>{isRecording ? `Stop Take (${recordElapsedSec}s)` : 'Record Take'}</span>
            </button>
            {recordedBlobUrl && (
              <>
                <button
                  type="button"
                  onClick={playRecordedTake}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-black cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" /> Play
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = saveBansuriRecording({
                      id: `rec_${Date.now()}`,
                      title: `Studio Take #${savedRecordings.length + 1}`,
                      raga: 'Complete Raga Take',
                      sourceLesson: 76,
                      durationSec: Math.max(1, recordElapsedSec),
                      trimStartSec,
                      gain: playbackGain,
                      audioDataUrl: recordedAudioDataUrl,
                      createdAt: new Date().toISOString(),
                    });
                    setSavedRecordings(next);
                    onToast(`Saved studio recording (${savedRecordings.length + 1} saved)!`, 'success');
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#78C681] text-white font-black cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" /> Save ({savedRecordings.length})
                </button>
              </>
            )}
          </div>
          <span className="text-[11px] font-bold text-purple-100">
            Mic cue: ~30 cm angled off-axis · {detectedNote || 'Ready'}
          </span>
        </div>

        <canvas
          ref={canvasRef}
          width={560}
          height={44}
          className="w-full h-11 rounded-xl border border-white/15 bg-[#150C38]"
        />

        {recordedBlobUrl && (
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-bold text-purple-100">
            <label className="inline-flex items-center gap-1.5">
              <span>Trim Start: {trimStartSec.toFixed(1)}s</span>
              <input
                type="range"
                min={0}
                max={Math.max(0, recordElapsedSec - 1)}
                step={0.5}
                value={trimStartSec}
                onChange={(e) => setTrimStartSec(Number(e.target.value))}
                className="w-24 accent-[#2DD4BF]"
              />
            </label>
            <label className="inline-flex items-center gap-1.5">
              <span>Gain: {Math.round(playbackGain * 100)}%</span>
              <input
                type="range"
                min={0.2}
                max={1.0}
                step={0.1}
                value={playbackGain}
                onChange={(e) => setPlaybackGain(Number(e.target.value))}
                className="w-24 accent-[#F6D781]"
              />
            </label>
          </div>
        )}
      </div>
    );
  }

  /* ─── LESSON 77: BANSURI CARE CHECKLIST ─── */
  if (lessonNumber === 77) {
    return (
      <div data-testid="bansuri-care-checklist" className="flex flex-wrap items-center gap-1.5 px-1">
        {[
          { idx: 0, label: '1. Swab & Dry', tip: 'Wipe internal moisture gently after playing.' },
          { idx: 1, label: '2. Shade Storage', tip: 'Avoid direct heat, sun, or damp cases.' },
          { idx: 2, label: '3. Crack Check', tip: 'Inspect bamboo nodes & oil lightly in dry seasons.' },
          { idx: 3, label: '4. Cork Seal', tip: 'Ensure the head-joint cork remains airtight and aligned.' },
          { idx: 4, label: '5. Thread Bindings', tip: 'Verify silk bindings are snug to prevent splitting.' },
        ].map((item) => {
          const checked = careChecked.includes(item.idx);
          return (
            <button
              key={item.idx}
              type="button"
              onClick={() => {
                setCareChecked((p) => (p.includes(item.idx) ? p : [...p, item.idx]));
                onToast(item.tip, 'neutral');
              }}
              className={`px-2.5 py-1 rounded-full text-xs font-extrabold border cursor-pointer ${
                checked ? 'bg-[#78C681] text-white border-white/80' : 'bg-white/10 text-purple-100 border-white/20'
              }`}
            >
              {checked ? '✓ ' : ''}{item.label}
            </button>
          );
        })}
      </div>
    );
  }

  /* ─── LESSON 78: ENSEMBLE STUDIO ─── */
  if (lessonNumber === 78) {
    const maxBeats = tablaTaal === 'Dadra (6)' ? 6 : tablaTaal === 'Keherwa (8)' ? 8 : 16;
    return (
      <div
        data-testid="bansuri-ensemble-studio"
        className="rounded-2xl bg-[#1E104E]/80 border border-[#F6D781]/45 p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
      >
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Ensemble Taal"
            value={tablaTaal}
            onChange={(e) => {
              setTablaTaal(e.target.value as CreativeTaalKey);
              setCurrentBeat(1);
            }}
            className="px-2.5 py-1 rounded-xl bg-[#2E1065] text-white border border-white/25 font-bold"
          >
            <option value="Teentaal (16)">Teentaal (16)</option>
            <option value="Dadra (6)">Dadra (6)</option>
            <option value="Keherwa (8)">Keherwa (8)</option>
          </select>
          <label className="inline-flex items-center gap-1.5 text-purple-100 font-bold">
            <span>{tablaBpm} BPM</span>
            <input
              type="range"
              min={60}
              max={120}
              step={4}
              value={tablaBpm}
              onChange={(e) => setTablaBpm(Number(e.target.value))}
              className="w-24 accent-[#F6D781]"
            />
          </label>
          <span
            className={`px-2.5 py-1 rounded-full font-black border ${
              currentBeat === 1
                ? 'bg-[#F6D781] text-[#2E1065] border-white'
                : 'bg-white/10 text-white border-white/20'
            }`}
          >
            {currentBeat === 1 ? 'SAM · Beat 1' : `Beat ${currentBeat}/${maxBeats}`}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTablaRunning((r) => !r)}
            className={`px-3 py-1 rounded-xl font-black cursor-pointer ${
              tablaRunning ? 'bg-[#F4607B] text-white' : 'bg-[#38BDF8] text-white'
            }`}
          >
            {tablaRunning ? 'Stop Tabla' : 'Start Tabla'}
          </button>
          <button
            type="button"
            onClick={() => {
              if (tanpuraOn) {
                vibexAudio.stopTanpuraDrone();
                setTanpuraOn(false);
              } else {
                vibexAudio.startTanpuraDrone('C4');
                setTanpuraOn(true);
              }
            }}
            className={`px-3 py-1 rounded-xl font-black cursor-pointer ${
              tanpuraOn ? 'bg-[#78C681] text-white' : 'bg-white/15 text-purple-100'
            }`}
          >
            {tanpuraOn ? 'Tanpura On' : 'Tanpura'}
          </button>
        </div>
      </div>
    );
  }

  /* ─── LESSON 79: TEACHING PRACTICUM ─── */
  if (lessonNumber === 79) {
    const items = [
      { idx: 0, label: '1. Holding & Posture', seq: [BANSURI_SWARA_STEPS.Sa], tip: 'Check erect spine, relaxed shoulders & flat finger pads.' },
      { idx: 1, label: '2. Embouchure & First Sa', seq: [BANSURI_SWARA_STEPS.Open, BANSURI_SWARA_STEPS.Sa], tip: 'Guide a focused 45° air stream across the blowing edge.' },
      { idx: 2, label: '3. Diagnose Leaks', seq: [BANSURI_SWARA_STEPS.Sa, BANSURI_SWARA_STEPS.Re, BANSURI_SWARA_STEPS.Ga], tip: 'Listen for airy hisses indicating uncovered rim edges.' },
      { idx: 3, label: '4. Practice Plan', seq: [BANSURI_SWARA_STEPS.Sa, BANSURI_SWARA_STEPS.Re, BANSURI_SWARA_STEPS.Ga, BANSURI_SWARA_STEPS.Ma], tip: 'Give 1 clear goal: 4-second steady Sa before moving to Ma.' },
    ];
    return (
      <div data-testid="bansuri-teaching-practicum" className="flex flex-wrap items-center gap-1.5 px-1">
        {items.map((item) => {
          const checked = teachChecked.includes(item.idx);
          return (
            <button
              key={item.idx}
              type="button"
              onClick={() => {
                setTeachChecked((p) => (p.includes(item.idx) ? p : [...p, item.idx]));
                onChangeSequence(item.seq);
                onToast(item.tip, 'neutral');
              }}
              className={`px-2.5 py-1 rounded-full text-xs font-extrabold border cursor-pointer ${
                checked ? 'bg-[#78C681] text-white border-white/80' : 'bg-white/10 text-purple-100 border-white/20'
              }`}
            >
              {checked ? '✓ ' : ''}{item.label}
            </button>
          );
        })}
      </div>
    );
  }

  /* ─── LESSON 80: ARTIST PORTFOLIO ─── */
  if (lessonNumber === 80) {
    return (
      <div
        data-testid="bansuri-artist-portfolio"
        className="rounded-2xl bg-[#1E104E]/85 border border-[#F6D781]/50 p-2.5 flex flex-col gap-2 text-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-black text-[#FEF08A]">
            Artist Portfolio · {portfolio.recitalItems.length} Programme Pieces ·{' '}
            {savedCompositions.length} Saved Compositions · {savedRecordings.length} Studio Takes
          </span>
          <button
            type="button"
            onClick={() => {
              saveBansuriPortfolio(portfolio);
              onToast('Portfolio & programme notes saved!', 'success');
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#78C681] text-white font-black cursor-pointer"
          >
            <Save className="w-3 h-3" /> Save Portfolio
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          <input
            type="text"
            aria-label="Programme Title"
            placeholder="Concert Programme Title"
            value={portfolio.programmeTitle}
            onChange={(e) => setPortfolio((p) => ({ ...p, programmeTitle: e.target.value }))}
            className="px-2.5 py-1 rounded-xl bg-white/10 text-white border border-white/20 font-bold"
          />
          <input
            type="text"
            aria-label="Artist Biography"
            placeholder="Short Artist Biography"
            value={portfolio.artistBio}
            onChange={(e) => setPortfolio((p) => ({ ...p, artistBio: e.target.value }))}
            className="px-2.5 py-1 rounded-xl bg-white/10 text-white border border-white/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {portfolio.recitalItems.map((it) => (
            <span
              key={it.id}
              className="px-2.5 py-1 rounded-full bg-white/12 border border-white/20 text-[11px] font-bold text-purple-100"
            >
              {it.raga}: {it.description}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <input
            type="text"
            placeholder="Add Raga (e.g. Raga Shahana)"
            value={newItemRaga}
            onChange={(e) => setNewItemRaga(e.target.value)}
            className="px-2.5 py-1 rounded-xl bg-white/10 text-white border border-white/20 w-44"
          />
          <input
            type="text"
            placeholder="Programme note / style"
            value={newItemDesc}
            onChange={(e) => setNewItemDesc(e.target.value)}
            className="px-2.5 py-1 rounded-xl bg-white/10 text-white border border-white/20 flex-1 min-w-[160px]"
          />
          <button
            type="button"
            onClick={() => {
              if (!newItemRaga.trim()) return;
              const updated: BansuriPortfolioState = {
                ...portfolio,
                recitalItems: [
                  ...portfolio.recitalItems,
                  {
                    id: `item_${Date.now()}`,
                    raga: newItemRaga.trim(),
                    description: newItemDesc.trim() || 'Concert Presentation',
                  },
                ].slice(0, 6),
              };
              setPortfolio(updated);
              saveBansuriPortfolio(updated);
              setNewItemRaga('');
              setNewItemDesc('');
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#F6D781] text-[#2E1065] font-black cursor-pointer"
          >
            <Plus className="w-3 h-3" /> Add Piece
          </button>
        </div>
      </div>
    );
  }

  return null;
};
