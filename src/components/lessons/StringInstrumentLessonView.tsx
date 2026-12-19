/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive Guitar & Violin Lesson View
 *
 * Reuses existing MasterGuitarFretboard and ViolinVisualizer inside AdventureLessonShell.
 * Provides:
 * - Colorful compact note/finger chips relevant to the active lesson
 * - Listen / Replay animated demonstration with real Web Audio timbre
 * - Start Practice (live microphone YIN pitch detection)
 * - Optional Check Posture camera (honest permission check, never faked)
 * - Previous / Next navigation across the instrument's kingdom lessons
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Camera, Mic, MicOff, Play, Volume2 } from 'lucide-react';
import { getKingdomByInstrument } from '../../data/kingdoms/kingdomRegistry';
import {
  ADVANCED_MILESTONE_CHECKLIST,
  ALL_GUITAR_CURRICULUM_LESSONS,
  FINAL_ARTIST_MILESTONE_CHECKLIST,
  INTERMEDIATE_MILESTONE_CHECKLIST,
  MASTERY_MILESTONE_CHECKLIST,
} from '../../data/guitarKingdomCurriculum';
import { VibexAudioEngine } from '../../services/audioEngine';
import { UnifiedKingdomProgressService } from '../../services/unifiedKingdomProgressService';
import { NoteGuide } from '../../types/vibex';
import { MasterGuitarFretboard } from '../instruments/MasterGuitarFretboard';
import { ViolinVisualizer } from '../instruments/ViolinVisualizer';
import { AdventureLessonShell } from './AdventureLessonShell';
import { GuitarAdvancedInteractivePanel } from './GuitarAdvancedInteractivePanel';
import { GuitarArtistInteractivePanel } from './GuitarArtistInteractivePanel';
import { GuitarMasteryInteractivePanel } from './GuitarMasteryInteractivePanel';
import {
  EXTENDED_GUITAR_CHORDS,
  GuitarConceptPanel,
  resolveChordsForLesson,
  shortChordSymbol,
} from './GuitarConceptPanel';
import { ChordShapeVoicing } from '../../types/guitarCurriculum';

const vibexAudio = VibexAudioEngine.getInstance();

interface StringInstrumentLessonViewProps {
  instrument: 'guitar' | 'violin';
  initialLessonNumber: number;
  initialLessonId: string;
  onBackToMap: () => void;
  onCompleteLesson: (lessonId: string, accuracyScore: number) => void;
}

interface LessonPlayStep extends NoteGuide {
  color: string;
}

const NOTE_CHIP_COLORS = ['#F6D781', '#38BDF8', '#F4607B', '#FB923C', '#2DD4BF', '#A855F7'];

const GUITAR_STRING_BASE = [82.41, 110.0, 146.83, 196.0, 246.94, 329.63]; // E2..E4
const VIOLIN_STRING_BASE = [196.0, 293.66, 440.0, 659.25]; // G3..E5

function buildGuitarSteps(title: string, target: string, lessonNum: number): LessonPlayStep[] {
  const combined = `${title} ${target}`.toLowerCase();
  if (combined.includes('em') || combined.includes('e minor')) {
    return [
      { id: 'g1', name: 'E2', frequency: 82.41, durationMs: 700, stringIndex: 0, fret: 0, finger: 0, startTimeMs: 0, color: NOTE_CHIP_COLORS[0] },
      { id: 'g2', name: 'B2', frequency: 123.47, durationMs: 700, stringIndex: 1, fret: 2, finger: 2, startTimeMs: 700, color: NOTE_CHIP_COLORS[1] },
      { id: 'g3', name: 'E3', frequency: 164.81, durationMs: 700, stringIndex: 2, fret: 2, finger: 3, startTimeMs: 1400, color: NOTE_CHIP_COLORS[2] },
      { id: 'g4', name: 'G3', frequency: 196.0, durationMs: 700, stringIndex: 3, fret: 0, finger: 0, startTimeMs: 2100, color: NOTE_CHIP_COLORS[3] },
    ];
  }
  if (combined.includes('c major') || combined.includes('c chord')) {
    return [
      { id: 'g1', name: 'C3', frequency: 130.81, durationMs: 700, stringIndex: 1, fret: 3, finger: 3, startTimeMs: 0, color: NOTE_CHIP_COLORS[0] },
      { id: 'g2', name: 'E3', frequency: 164.81, durationMs: 700, stringIndex: 2, fret: 2, finger: 2, startTimeMs: 700, color: NOTE_CHIP_COLORS[1] },
      { id: 'g3', name: 'G3', frequency: 196.0, durationMs: 700, stringIndex: 3, fret: 0, finger: 0, startTimeMs: 1400, color: NOTE_CHIP_COLORS[2] },
      { id: 'g4', name: 'C4', frequency: 261.63, durationMs: 700, stringIndex: 4, fret: 1, finger: 1, startTimeMs: 2100, color: NOTE_CHIP_COLORS[3] },
    ];
  }
  if (lessonNum <= 2) {
    // Open strings E2, A2, D3, G3, B3, E4
    const names = ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'];
    return names.map((name, idx) => ({
      id: `g-open-${idx}`,
      name,
      frequency: GUITAR_STRING_BASE[idx],
      durationMs: 700,
      stringIndex: idx,
      fret: 0,
      finger: 0,
      startTimeMs: idx * 700,
      color: NOTE_CHIP_COLORS[idx % NOTE_CHIP_COLORS.length],
    }));
  }
  // Chromatic / fretting exercise across frets 1-4 on high E / A strings
  const stringIdx = (lessonNum - 1) % 2 === 0 ? 5 : 4;
  const base = GUITAR_STRING_BASE[stringIdx];
  const noteSets = stringIdx === 5 ? ['F4', 'F#4', 'G4', 'G#4'] : ['C4', 'C#4', 'D4', 'D#4'];
  return [1, 2, 3, 4].map((fret, idx) => ({
    id: `g-fret-${fret}`,
    name: noteSets[idx],
    frequency: Number((base * Math.pow(2, fret / 12)).toFixed(2)),
    durationMs: 650,
    stringIndex: stringIdx,
    fret,
    finger: fret,
    startTimeMs: idx * 650,
    color: NOTE_CHIP_COLORS[idx % NOTE_CHIP_COLORS.length],
  }));
}

function buildViolinSteps(lessonNum: number): LessonPlayStep[] {
  if (lessonNum <= 2) {
    const names = ['G3', 'D4', 'A4', 'E5'];
    return names.map((name, idx) => ({
      id: `v-open-${idx}`,
      name,
      frequency: VIOLIN_STRING_BASE[idx],
      durationMs: 800,
      stringIndex: idx,
      finger: 0,
      bowDirection: idx % 2 === 0 ? 'down' : 'up',
      startTimeMs: idx * 800,
      color: NOTE_CHIP_COLORS[idx],
    }));
  }
  // 1st position fingers 0..3 on D or A string
  const stringIdx = lessonNum % 2 === 1 ? 2 : 1; // A4 or D4
  const base = VIOLIN_STRING_BASE[stringIdx];
  const labels = stringIdx === 2 ? ['A4', 'B4', 'C#5', 'D5'] : ['D4', 'E4', 'F#4', 'G4'];
  const semitones = [0, 2, 4, 5];
  return [0, 1, 2, 3].map((finger, idx) => ({
    id: `v-pos-${finger}`,
    name: labels[idx],
    frequency: Number((base * Math.pow(2, semitones[idx] / 12)).toFixed(2)),
    durationMs: 750,
    stringIndex: stringIdx,
    finger,
    bowDirection: idx % 2 === 0 ? 'down' : 'up',
    startTimeMs: idx * 750,
    color: NOTE_CHIP_COLORS[idx],
  }));
}

export const StringInstrumentLessonView: React.FC<StringInstrumentLessonViewProps> = ({
  instrument,
  initialLessonNumber,
  initialLessonId,
  onBackToMap,
  onCompleteLesson,
}) => {
  const kingdom = useMemo(() => getKingdomByInstrument(instrument), [instrument]);
  const [activeNum, setActiveNum] = useState(initialLessonNumber);

  useEffect(() => {
    setActiveNum(initialLessonNumber);
  }, [initialLessonNumber]);

  const currentLesson =
    kingdom.lessons[Math.max(0, Math.min(kingdom.lessons.length - 1, activeNum - 1))] ||
    kingdom.lessons[0];

  const guitarLesson =
    instrument === 'guitar' ? ALL_GUITAR_CURRICULUM_LESSONS[activeNum - 1] : undefined;
  const [exerciseIdx, setExerciseIdx] = useState(0);
  const activeExercise = guitarLesson?.exercises[exerciseIdx] ?? guitarLesson?.exercises[0];

  const steps = useMemo(() => {
    if (instrument === 'guitar' && activeExercise) {
      return activeExercise.notes.map((n, idx) => ({
        ...n,
        color: NOTE_CHIP_COLORS[idx % NOTE_CHIP_COLORS.length],
      }));
    }
    return instrument === 'guitar'
      ? buildGuitarSteps(currentLesson.title, currentLesson.practiceTarget || '', activeNum)
      : buildViolinSteps(activeNum);
  }, [instrument, activeExercise, currentLesson.title, currentLesson.practiceTarget, activeNum]);

  const [stepIdx, setStepIdx] = useState(0);
  const [guitarSection, setGuitarSection] = useState<'learn' | 'practice'>('learn');
  const [practiceMetronomeOn, setPracticeMetronomeOn] = useState(false);
  const [selectedChordName, setSelectedChordName] = useState<string | null>(null);
  const [viewedChords, setViewedChords] = useState<string[]>([]);
  const [allChordsReadyToPractice, setAllChordsReadyToPractice] = useState(false);
  const [practiceChordStepIdx, setPracticeChordStepIdx] = useState(0);
  const [practicedChordStrings, setPracticedChordStrings] = useState<number[]>([]);
  const [fretboardViewMode, setFretboardViewMode] = useState<'chord' | 'fretboard'>('chord');
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [isPracticing, setIsPracticing] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [practicePassed, setPracticePassed] = useState(false);
  const [showMilestoneChecklist, setShowMilestoneChecklist] = useState(false);
  const [showAdvancedMilestone, setShowAdvancedMilestone] = useState(false);
  const [showMasteryMilestone, setShowMasteryMilestone] = useState(false);
  const [recitalReady, setRecitalReady] = useState(false);
  const [showArtistCapstoneMilestone, setShowArtistCapstoneMilestone] = useState(false);
  const [capstoneReady, setCapstoneReady] = useState(false);
  const [advancedFretboardNotes, setAdvancedFretboardNotes] = useState<NoteGuide[] | null>(null);
  const [showAdvFretboardInPractice, setShowAdvFretboardInPractice] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone: 'success' | 'correction' | 'neutral' } | null>(
    null
  );

  const demoTimerRef = useRef<number | null>(null);
  const pitchTimerRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const completeNavTimerRef = useRef<number | null>(null);
  const completedFiredRef = useRef(false);

  const activeStep = steps[stepIdx] || steps[0];

  useEffect(() => {
    let restoredSection: 'learn' | 'practice' = 'learn';
    let restoredExIdx = 0;
    if (instrument === 'guitar' && typeof window !== 'undefined') {
      try {
        const raw = window.localStorage.getItem(`vibex_guitar_lesson_state_gg_${activeNum}`);
        if (raw) {
          const parsed = JSON.parse(raw) as { section?: string; exerciseIdx?: number };
          if (parsed.section === 'learn' || parsed.section === 'practice') {
            restoredSection = parsed.section;
          }
          if (typeof parsed.exerciseIdx === 'number' && parsed.exerciseIdx >= 0) {
            restoredExIdx = parsed.exerciseIdx;
          }
        }
      } catch {
        // Ignore storage read errors
      }
    }
    setStepIdx(0);
    setExerciseIdx(restoredExIdx);
    setGuitarSection(restoredSection);
    setPracticeMetronomeOn(false);
    vibexAudio.stopMetronome();
    setIsPlayingDemo(false);
    setIsPracticing(false);
    setPracticePassed(false);
    setShowMilestoneChecklist(false);
    setShowAdvancedMilestone(false);
    setShowMasteryMilestone(false);
    setRecitalReady(false);
    setShowArtistCapstoneMilestone(false);
    setCapstoneReady(false);
    setAdvancedFretboardNotes(null);
    setShowAdvFretboardInPractice(false);
    setToast(null);
    completedFiredRef.current = false;
  }, [activeNum, instrument]);

  useEffect(() => {
    if (instrument !== 'guitar' || typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(
        `vibex_guitar_lesson_state_gg_${activeNum}`,
        JSON.stringify({ section: guitarSection, exerciseIdx }),
      );
    } catch {
      // Ignore storage write errors
    }
  }, [instrument, activeNum, guitarSection, exerciseIdx]);

  useEffect(() => {
    if (instrument !== 'guitar' || !guitarLesson || !activeExercise) {
      setSelectedChordName(null);
      setViewedChords([]);
      setAllChordsReadyToPractice(false);
      setPracticeChordStepIdx(0);
      return;
    }
    const chords = resolveChordsForLesson(guitarLesson.lessonNumber, activeExercise.id);
    if (chords.length === 0) {
      setSelectedChordName(null);
      setViewedChords([]);
      setAllChordsReadyToPractice(false);
      setPracticeChordStepIdx(0);
      return;
    }
    let restoredChord: string | null = null;
    let restoredViewed: string[] = [];
    try {
      const raw = localStorage.getItem(`vibex_guitar_chord_nav_${guitarLesson.id}`);
      if (raw) {
        const parsed = JSON.parse(raw) as { chord?: string; viewed?: string[] };
        if (parsed.chord && chords.includes(parsed.chord)) restoredChord = parsed.chord;
        if (Array.isArray(parsed.viewed)) {
          restoredViewed = parsed.viewed.filter((c) => chords.includes(c));
        }
      }
    } catch {
      // ignore storage errors
    }
    const initial = restoredChord ?? chords[0];
    setSelectedChordName(initial);
    setViewedChords(restoredViewed);
    setAllChordsReadyToPractice(false);
    setPracticeChordStepIdx(0);
    setPracticedChordStrings([]);
  }, [instrument, guitarLesson, activeExercise]);

  useEffect(() => {
    setPracticedChordStrings([]);
  }, [practiceChordStepIdx, selectedChordName, guitarSection, activeNum]);

  useEffect(() => {
    if (instrument !== 'guitar' || !guitarLesson || !selectedChordName) return;
    try {
      localStorage.setItem(
        `vibex_guitar_chord_nav_${guitarLesson.id}`,
        JSON.stringify({ chord: selectedChordName, viewed: viewedChords })
      );
    } catch {
      // ignore storage errors
    }
  }, [instrument, guitarLesson, selectedChordName, viewedChords]);

  const lessonChords = useMemo(
    () =>
      instrument === 'guitar' && guitarLesson && activeExercise
        ? resolveChordsForLesson(guitarLesson.lessonNumber, activeExercise.id)
        : [],
    [instrument, guitarLesson, activeExercise]
  );

  // Reusable Section 2 practice sequence: individual chords -> adjacent transitions -> full progression
  const practiceChordSequence = useMemo(() => {
    if (lessonChords.length <= 1) return [];
    const items: Array<{ label: string; chordName: string; nextPreview?: string }> = [];
    lessonChords.forEach((c, idx) => {
      items.push({
        label: c,
        chordName: c,
        nextPreview: lessonChords[idx + 1],
      });
    });
    for (let i = 0; i < lessonChords.length - 1; i++) {
      const a = lessonChords[i];
      const b = lessonChords[i + 1];
      items.push({
        label: `${shortChordSymbol(a)} → ${shortChordSymbol(b)} Transition`,
        chordName: a,
        nextPreview: b,
      });
    }
    const progOrder =
      guitarLesson?.lessonNumber === 6
        ? ['G Major', 'D Major', 'E Minor', 'C Major']
        : lessonChords;
    progOrder.forEach((c, idx) => {
      items.push({
        label: `Progression: ${progOrder.map(shortChordSymbol).join(' → ')} (${shortChordSymbol(c)})`,
        chordName: c,
        nextPreview: progOrder[(idx + 1) % progOrder.length],
      });
    });
    return items;
  }, [lessonChords, guitarLesson?.lessonNumber]);

  const activePracticeChordItem =
    guitarSection === 'practice' && practiceChordSequence.length > 0
      ? practiceChordSequence[Math.min(practiceChordStepIdx, practiceChordSequence.length - 1)]
      : null;

  const activeChordVoicing: ChordShapeVoicing | null = useMemo(() => {
    if (instrument !== 'guitar') return null;
    const targetName = activePracticeChordItem?.chordName ?? selectedChordName;
    if (!targetName) return null;
    return EXTENDED_GUITAR_CHORDS[targetName] ?? null;
  }, [instrument, activePracticeChordItem, selectedChordName]);

  const handlePlayChordVoicing = (voicing: ChordShapeVoicing) => {
    voicing.strings.forEach((fret, sIdx) => {
      if (fret === 'X') return;
      const freq = GUITAR_STRING_BASE[sIdx] * Math.pow(2, fret / 12);
      window.setTimeout(() => {
        vibexAudio.playInstrumentNote('guitar', freq, 900);
      }, sIdx * 55);
    });
  };

  useEffect(() => {
    if (!practicePassed || completedFiredRef.current) return;
    completedFiredRef.current = true;
    if (instrument === 'guitar' && activeNum === 20) {
      setShowMilestoneChecklist(true);
      setToast({ msg: 'Intermediate Milestone Complete!', tone: 'success' });
      return;
    }
    if (instrument === 'guitar' && activeNum === 30) {
      setShowAdvancedMilestone(true);
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem('vibex_guitar_advanced_milestone_complete', 'true');
        } catch {
          // Ignore storage write errors
        }
      }
      setToast({ msg: 'VIBEX – ADVANCED GUITARIST Unlocked!', tone: 'success' });
      return;
    }
    if (instrument === 'guitar' && activeNum === 40) {
      setShowMasteryMilestone(true);
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem('vibex_guitar_mastery_complete', 'true');
        } catch {
          // Ignore storage write errors
        }
      }
      setToast({ msg: 'VIBEX – GUITAR MASTERY Unlocked!', tone: 'success' });
      return;
    }
    if (instrument === 'guitar' && activeNum === 50) {
      setShowArtistCapstoneMilestone(true);
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem('vibex_guitar_independent_artist_complete', 'true');
        } catch {
          // Ignore storage write errors
        }
      }
      setToast({ msg: 'VIBEX – INDEPENDENT GUITAR ARTIST Unlocked!', tone: 'success' });
      return;
    }
    setToast({ msg: 'Lesson completed! Returning to map...', tone: 'success' });
    completeNavTimerRef.current = window.setTimeout(() => {
      onCompleteLesson(initialLessonId, 95);
    }, 900);
  }, [practicePassed, instrument, activeNum, initialLessonId, onCompleteLesson]);

  useEffect(() => {
    return () => {
      if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
      if (pitchTimerRef.current) window.clearInterval(pitchTimerRef.current);
      if (completeNavTimerRef.current) window.clearTimeout(completeNavTimerRef.current);
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
      vibexAudio.stopPitchTracking();
    };
  }, []);

  const playNote = (st: LessonPlayStep) => {
    vibexAudio.playInstrumentNote(instrument, st.frequency, st.durationMs);
  };

  const handlePlayDemo = () => {
    if (demoTimerRef.current) window.clearTimeout(demoTimerRef.current);
    setIsPlayingDemo(true);
    let idx = 0;
    const playNext = () => {
      if (idx >= steps.length) {
        setIsPlayingDemo(false);
        setStepIdx(0);
        return;
      }
      const st = steps[idx];
      setStepIdx(idx);
      playNote(st);
      idx += 1;
      demoTimerRef.current = window.setTimeout(playNext, 850);
    };
    playNext();
  };

  const handleTogglePractice = async () => {
    if (isPracticing) {
      setIsPracticing(false);
      if (pitchTimerRef.current) {
        window.clearInterval(pitchTimerRef.current);
        pitchTimerRef.current = null;
      }
      vibexAudio.stopPitchTracking();
      return;
    }

    const ok = await vibexAudio.startPitchTracking();
    if (!ok) {
      setToast({
        msg: 'Microphone permission unavailable — allow mic access to verify played notes.',
        tone: 'neutral',
      });
      return;
    }

    setIsPracticing(true);
    const buf = new Float32Array(2048);
    pitchTimerRef.current = window.setInterval(() => {
      vibexAudio.getAudioTimeData(buf);
      const sr = vibexAudio.getAudioContext().sampleRate || 44100;
      const res = vibexAudio.detectPitchYIN(buf, sr);
      if (!res.frequency || res.clarity < 0.7) return;
      const cents = 1200 * Math.log2(res.frequency / activeStep.frequency);
      if (Math.abs(cents) <= 45) {
        setStepIdx((prev) => {
          const next = prev + 1;
          if (next >= steps.length) {
            setPracticePassed(true);
            setToast({ msg: 'Excellent! All lesson notes verified.', tone: 'success' });
            return prev;
          }
          setToast({ msg: `Great! Detected ${activeStep.name}`, tone: 'success' });
          return next;
        });
      } else {
        setToast({
          msg: `Heard another pitch — aim for ${activeStep.name} (Finger ${activeStep.finger ?? 0}).`,
          tone: 'correction',
        });
      }
    }, 220);
  };

  const handleToggleCamera = async () => {
    if (cameraActive) {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      setCameraActive(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      setCameraActive(true);
      if (videoRef.current) videoRef.current.srcObject = stream;
      setToast({ msg: 'Camera active — keep your fretting hand visible.', tone: 'neutral' });
    } catch {
      setToast({
        msg: 'Unable to check posture — camera permission denied.',
        tone: 'neutral',
      });
    }
  };

  const handleInteractiveInstrumentHit = (stringIdx: number, fingerOrFret: number) => {
    if (practicePassed) return;
    if (
      instrument === 'guitar' &&
      guitarSection === 'practice' &&
      fretboardViewMode === 'chord' &&
      activeChordVoicing
    ) {
      const expected = activeChordVoicing.strings[stringIdx];
      if (expected === 'X') {
        setToast({
          msg: `Avoid muted String ${6 - stringIdx} on ${activeChordVoicing.name}`,
          tone: 'correction',
        });
        return;
      }
      if (expected === fingerOrFret) {
        const nextHit = practicedChordStrings.includes(stringIdx)
          ? practicedChordStrings
          : [...practicedChordStrings, stringIdx];
        const playableIndices = activeChordVoicing.strings
          .map((v, idx) => (v !== 'X' ? idx : -1))
          .filter((idx) => idx >= 0);
        if (nextHit.length >= playableIndices.length) {
          setPracticedChordStrings([]);
          setToast({
            msg: `${activeChordVoicing.name} played cleanly!`,
            tone: 'success',
          });
          if (practiceChordSequence.length > 0 && practiceChordStepIdx < practiceChordSequence.length - 1) {
            setPracticeChordStepIdx((i) => i + 1);
          }
        } else {
          setPracticedChordStrings(nextHit);
          setToast({
            msg: `String ${6 - stringIdx} clean (${nextHit.length}/${playableIndices.length})`,
            tone: 'success',
          });
        }
      } else {
        setToast({
          msg: `Try Fret ${expected} on String ${6 - stringIdx} for ${activeChordVoicing.name}`,
          tone: 'correction',
        });
      }
      return;
    }

    const expectedPos = instrument === 'guitar' ? activeStep.fret ?? 0 : activeStep.finger ?? 0;
    if (stringIdx === activeStep.stringIndex && fingerOrFret === expectedPos) {
      const next = stepIdx + 1;
      if (next >= steps.length) {
        if (instrument === 'guitar' && guitarLesson && exerciseIdx < guitarLesson.exercises.length - 1) {
          setExerciseIdx((e) => e + 1);
          setStepIdx(0);
          setToast({ msg: 'Exercise complete — next exercise!', tone: 'success' });
        } else {
          setPracticePassed(true);
          setToast({ msg: 'Lesson completed!', tone: 'success' });
        }
      } else {
        setStepIdx(next);
        setToast(null);
      }
    } else {
      const stringLabel =
        instrument === 'guitar'
          ? `String ${6 - (activeStep.stringIndex ?? 0)} · Fret ${expectedPos}`
          : `String ${(activeStep.stringIndex ?? 0) + 1}`;
      setToast({
        msg: `Expected ${activeStep.name} (${stringLabel})`,
        tone: 'correction',
      });
    }
  };

  return (
    <AdventureLessonShell
      instrument={instrument}
      lessonNumber={activeNum}
      totalLessons={kingdom.lessons.length}
      lessonTitle={currentLesson.title}
      lessonIntro={currentLesson.subtitle || `Play ${currentLesson.practiceTarget || currentLesson.concept}.`}
      xpReward={currentLesson.xpReward}
      onBackToMap={onBackToMap}
      aiFeedbackMessage={instrument === 'guitar' ? null : toast?.msg || null}
      aiFeedbackTone={toast?.tone || 'neutral'}
      micActive={isPracticing}
    >
      <div data-testid={`${instrument}-interactive-lesson`} className="flex-1 flex flex-col gap-3 sm:gap-4">
        {instrument === 'guitar' && guitarLesson && activeExercise ? (
          <>
            {/* Top 2-Step Progress Indicator (mobile 2-col segmented; sm+ centered Cherry Blossom pills) */}
            <div
              data-testid="guitar-two-step-progress"
              className="grid grid-cols-2 sm:flex items-center justify-center gap-2 sm:gap-4 py-0.5"
            >
              <button
                type="button"
                data-testid="guitar-step-learn"
                onClick={() => setGuitarSection('learn')}
                className={`inline-flex items-center justify-center gap-2 min-h-[42px] px-3 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer ${
                  guitarSection === 'learn'
                    ? 'bg-[#A382F9] text-white shadow-[0_6px_20px_rgba(163,130,249,0.40)]'
                    : 'bg-[#F8F1F8] border border-[#C484C3]/70 text-[#690207] hover:bg-white shadow-sm'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 ${
                    guitarSection === 'learn'
                      ? 'bg-white text-[#A382F9]'
                      : 'bg-[#C484C3]/30 text-[#690207]'
                  }`}
                >
                  1
                </span>
                <span className="sm:hidden">Learn</span>
                <span className="hidden sm:inline">
                  {[5, 11].includes(guitarLesson.lessonNumber)
                    ? 'Learn Rhythm'
                    : [10, 14, 15, 20].includes(guitarLesson.lessonNumber)
                    ? 'Learn Scale'
                    : 'Learn Concept'}
                </span>
              </button>

              <div className="hidden sm:block w-12 lg:w-16 h-[2px] bg-[#C484C3]/55 rounded-full" />

              <button
                type="button"
                data-testid="guitar-step-practice"
                onClick={() => setGuitarSection('practice')}
                className={`inline-flex items-center justify-center gap-2 min-h-[42px] px-3 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer ${
                  guitarSection === 'practice'
                    ? 'bg-[#A382F9] text-white shadow-[0_6px_20px_rgba(163,130,249,0.40)]'
                    : 'bg-[#F8F1F8] border border-[#C484C3]/70 text-[#690207] hover:bg-white shadow-sm'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 ${
                    guitarSection === 'practice'
                      ? 'bg-white text-[#A382F9]'
                      : 'bg-[#C484C3]/30 text-[#690207]'
                  }`}
                >
                  2
                </span>
                <span className="sm:hidden">Practice</span>
                <span className="hidden sm:inline">Practice on Fretboard</span>
              </button>
            </div>

            {guitarSection === 'learn' ? (
              /* SECTION 1 – LEARN / UNDERSTAND (Clean spacious teaching view + Next CTA) */
              <div
                data-testid="guitar-section-learn"
                className="flex-1 flex flex-col justify-between gap-3 sm:gap-4"
              >
                <GuitarConceptPanel
                  lesson={guitarLesson}
                  exercise={activeExercise}
                  activeStep={activeStep}
                  activeChordName={selectedChordName}
                  viewedChords={viewedChords}
                  allChordsReadyToPractice={allChordsReadyToPractice}
                  onSelectChord={(cName) => {
                    setSelectedChordName(cName);
                    setAllChordsReadyToPractice(false);
                    setStepIdx(0);
                    setToast(null);
                  }}
                  onPrevChord={() => {
                    if (!selectedChordName || lessonChords.length <= 1) return;
                    const idx = lessonChords.indexOf(selectedChordName);
                    if (idx > 0) {
                      const prevName = lessonChords[idx - 1];
                      setSelectedChordName(prevName);
                      setAllChordsReadyToPractice(false);
                    }
                  }}
                  onNextChord={() => {
                    if (!selectedChordName || lessonChords.length <= 1) return;
                    const idx = lessonChords.indexOf(selectedChordName);
                    setViewedChords((prev) =>
                      prev.includes(selectedChordName) ? prev : [...prev, selectedChordName]
                    );
                    if (idx < lessonChords.length - 1) {
                      const nextName = lessonChords[idx + 1];
                      setSelectedChordName(nextName);
                    } else {
                      setAllChordsReadyToPractice(true);
                    }
                  }}
                  onProceedToPractice={() => {
                    setPracticeChordStepIdx(0);
                    setGuitarSection('practice');
                  }}
                  onSelectNoteSpot={(sIdx, fret) => {
                    const freq = GUITAR_STRING_BASE[sIdx] * Math.pow(2, fret / 12);
                    vibexAudio.playInstrumentNote('guitar', freq, 900);
                  }}
                  onPlayChord={handlePlayChordVoicing}
                  onPlayExerciseDemo={handlePlayDemo}
                  onFretboardOverride={setAdvancedFretboardNotes}
                  isPlayingDemo={isPlayingDemo}
                />

                {lessonChords.length <= 1 && (
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5">
                    <span className="text-xs font-bold text-[#7D3B62]">
                      {guitarLesson.exercises.length > 1
                        ? `Exercise ${exerciseIdx + 1} of ${guitarLesson.exercises.length}`
                        : ''}
                    </span>
                    <button
                      type="button"
                      data-testid="guitar-next-to-practice"
                      onClick={() => {
                        setPracticeChordStepIdx(0);
                        setGuitarSection('practice');
                      }}
                      className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-full text-white font-black text-xs sm:text-sm shadow-[0_8px_22px_rgba(163,130,249,0.38)] hover:brightness-105 transition cursor-pointer"
                      style={{ background: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)' }}
                    >
                      Next: Practice on Fretboard →
                    </button>
                  </div>
                )}

                {/* 2-step dot indicator */}
                <div className="flex items-center justify-center gap-2 pt-0.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#A382F9] shadow-[0_0_8px_rgba(163,130,249,0.65)]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C484C3]/45" />
                </div>
              </div>
            ) : (
              /* SECTION 2 – INTERACTIVE PRACTICE (Large interactive fretboard only) */
              <div data-testid="guitar-section-practice" className="flex-1 flex flex-col justify-between gap-3 sm:gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#FFFDFE] border border-[#C484C3]/55 px-4 py-2.5 text-xs text-[#690207] shadow-sm">
                  <div className="font-bold text-[#C068BA] flex flex-wrap items-center gap-2">
                    <span>
                      {[7, 18].includes(guitarLesson.lessonNumber)
                        ? `PIMA Picking Order: p (Thumb Bass) → i (G) → m (B) → a (High e) · Step ${stepIdx + 1}/${steps.length}`
                        : activePracticeChordItem
                        ? `${activePracticeChordItem.label} (${practiceChordStepIdx + 1}/${practiceChordSequence.length})`
                        : activeChordVoicing
                        ? `${activeChordVoicing.name} — Practice each string or strum cleanly`
                        : activeStep
                        ? `String ${6 - (activeStep.stringIndex ?? 0)} (${activeStep.name}) · Fret ${activeStep.fret ?? 0}${
                            activeStep.finger && activeStep.finger > 0 ? ` · Finger ${activeStep.finger}` : ' · Open'
                          }`
                        : activeExercise.instruction}
                    </span>
                    {activePracticeChordItem?.nextPreview && (
                      <span
                        data-testid="guitar-next-chord-preview"
                        className="px-2.5 py-0.5 rounded-full bg-[#F8F1F8] border border-[#C484C3]/50 text-[11px] text-[#690207]"
                      >
                        Next up: {activePracticeChordItem.nextPreview}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {practiceChordSequence.length > 1 && (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={practiceChordStepIdx === 0}
                          onClick={() => setPracticeChordStepIdx((i) => Math.max(0, i - 1))}
                          className="min-h-[36px] px-3 py-1 rounded-full bg-[#F8F1F8] hover:bg-white border border-[#A382F9]/55 text-[#690207] disabled:opacity-40 text-xs font-bold cursor-pointer"
                        >
                          ← Prev Chord
                        </button>
                        <button
                          type="button"
                          disabled={practiceChordStepIdx >= practiceChordSequence.length - 1}
                          onClick={() =>
                            setPracticeChordStepIdx((i) => Math.min(practiceChordSequence.length - 1, i + 1))
                          }
                          className="min-h-[36px] px-3 py-1 rounded-full text-white disabled:opacity-40 text-xs font-black cursor-pointer shadow-sm"
                          style={{ background: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)' }}
                        >
                          Next Chord →
                        </button>
                      </div>
                    )}
                    {toast && (
                      <span
                        data-testid="guitar-inline-feedback"
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          toast.tone === 'success'
                            ? 'bg-[#2E8B57]/15 text-[#1F6A40]'
                            : toast.tone === 'correction'
                            ? 'bg-[#AB0F14]/12 text-[#AB0F14]'
                            : 'bg-[#F8F1F8] text-[#690207]'
                        }`}
                      >
                        {toast.msg}
                      </span>
                    )}
                    {(activeExercise.tempoBpm || [5, 11, 13, 20].includes(guitarLesson.lessonNumber)) && (
                      <button
                        type="button"
                        onClick={() => {
                          if (practiceMetronomeOn) {
                            vibexAudio.stopMetronome();
                            setPracticeMetronomeOn(false);
                          } else {
                            const bpm = activeExercise.tempoBpm || 65;
                            vibexAudio.startMetronome(bpm, 'quarter', 'woodblock');
                            setPracticeMetronomeOn(true);
                          }
                        }}
                        className={`min-h-[36px] px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer ${
                          practiceMetronomeOn
                            ? 'bg-[#A382F9] text-white shadow-sm'
                            : 'bg-[#F8F1F8] border border-[#C484C3]/55 text-[#690207] hover:bg-white'
                        }`}
                      >
                        {practiceMetronomeOn ? 'Stop Metronome' : `Metronome ${activeExercise.tempoBpm || 65} BPM`}
                      </button>
                    )}
                  </div>
                </div>

                {guitarLesson && guitarLesson.lessonNumber >= 21 && (
                  <div className="space-y-3">
                    {guitarLesson.lessonNumber >= 41 ? (
                      <GuitarArtistInteractivePanel
                        lessonNumber={guitarLesson.lessonNumber}
                        mode="practice"
                        onFretboardOverride={setAdvancedFretboardNotes}
                        onCapstoneReadinessChange={setCapstoneReady}
                        onSelectNoteSpot={(sIdx, fret) => {
                          const freq = GUITAR_STRING_BASE[sIdx] * Math.pow(2, fret / 12);
                          vibexAudio.playInstrumentNote('guitar', freq, 900);
                          handleInteractiveInstrumentHit(sIdx, fret);
                        }}
                      />
                    ) : guitarLesson.lessonNumber >= 31 ? (
                      <GuitarMasteryInteractivePanel
                        lessonNumber={guitarLesson.lessonNumber}
                        mode="practice"
                        onFretboardOverride={setAdvancedFretboardNotes}
                        onRecitalReadinessChange={setRecitalReady}
                        onSelectNoteSpot={(sIdx, fret) => {
                          const freq = GUITAR_STRING_BASE[sIdx] * Math.pow(2, fret / 12);
                          vibexAudio.playInstrumentNote('guitar', freq, 900);
                          handleInteractiveInstrumentHit(sIdx, fret);
                        }}
                      />
                    ) : (
                      <GuitarAdvancedInteractivePanel
                        lessonNumber={guitarLesson.lessonNumber}
                        mode="practice"
                        onFretboardOverride={setAdvancedFretboardNotes}
                        onSelectNoteSpot={(sIdx, fret) => {
                          const freq = GUITAR_STRING_BASE[sIdx] * Math.pow(2, fret / 12);
                          vibexAudio.playInstrumentNote('guitar', freq, 900);
                          handleInteractiveInstrumentHit(sIdx, fret);
                        }}
                      />
                    )}
                    {((guitarLesson.lessonNumber >= 27 && guitarLesson.lessonNumber <= 30) ||
                      (guitarLesson.lessonNumber >= 34 && guitarLesson.lessonNumber <= 40) ||
                      guitarLesson.lessonNumber >= 47) && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => setShowAdvFretboardInPractice((v) => !v)}
                          className="min-h-[36px] px-3.5 py-1 rounded-full bg-[#F8F1F8] hover:bg-white border border-[#A382F9]/60 text-xs font-bold text-[#690207] shadow-sm cursor-pointer"
                        >
                          {showAdvFretboardInPractice ? 'Hide Fretboard' : 'Show Fretboard'}
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {(!guitarLesson ||
                  guitarLesson.lessonNumber <= 26 ||
                  (guitarLesson.lessonNumber >= 31 && guitarLesson.lessonNumber <= 33) ||
                  (guitarLesson.lessonNumber >= 41 && guitarLesson.lessonNumber <= 46) ||
                  showAdvFretboardInPractice) && (
                  <MasterGuitarFretboard
                    chordVoicing={fretboardViewMode === 'chord' ? activeChordVoicing : null}
                    viewMode={fretboardViewMode}
                    onViewModeChange={setFretboardViewMode}
                    badgeLabel={activeChordVoicing?.name || activeExercise.title}
                    highlightedFrets={
                      fretboardViewMode === 'chord' && activeChordVoicing
                        ? []
                        : (guitarLesson && guitarLesson.lessonNumber >= 21 && advancedFretboardNotes
                            ? advancedFretboardNotes
                            : steps
                          ).map((st) => ({
                            stringIndex: st.stringIndex ?? 0,
                            fret: st.fret ?? 0,
                            finger: st.finger,
                            label: st.name,
                          }))
                    }
                    activeFingerPlacement={
                      fretboardViewMode === 'chord' && activeChordVoicing
                        ? null
                        : activeStep
                        ? {
                            stringIndex: activeStep.stringIndex ?? 0,
                            fret: activeStep.fret ?? 0,
                            finger: (activeStep.finger ?? 0) as 0 | 1 | 2 | 3 | 4,
                            note: activeStep.name,
                            frequency: activeStep.frequency,
                          }
                        : null
                    }
                    onStringPluck={(sIdx, fret) => handleInteractiveInstrumentHit(sIdx, fret)}
                  />
                )}

                {showMilestoneChecklist && (
                  <div
                    data-testid="guitar-intermediate-milestone"
                    className="rounded-2xl bg-[#ECF9F1] border border-[#2E8B57]/45 p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#1F6A40]">
                        Intermediate Milestone Checklist
                      </span>
                      <button
                        type="button"
                        onClick={() => onCompleteLesson(initialLessonId, 95)}
                        className="px-3.5 py-1.5 rounded-full bg-[#2E8B57] text-white text-xs font-extrabold cursor-pointer shadow-sm"
                      >
                        Save & Return to Map
                      </button>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-[#1F6A40] font-semibold">
                      {INTERMEDIATE_MILESTONE_CHECKLIST.map((item) => (
                        <li key={item}>✓ {item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {showAdvancedMilestone && (
                  <div
                    data-testid="guitar-advanced-milestone"
                    className="rounded-2xl bg-gradient-to-br from-[#FFFDFE] to-[#F8F1F8] border-2 border-[#C068BA]/55 p-4 space-y-3 shadow-[0_10px_24px_rgba(192,104,186,0.18)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-black text-[#C068BA]">
                        VIBEX – ADVANCED GUITARIST
                      </span>
                      <button
                        type="button"
                        onClick={() => onCompleteLesson(initialLessonId, 95)}
                        className="min-h-[38px] px-4 py-1.5 rounded-full text-white text-xs font-black cursor-pointer shadow-sm"
                        style={{ background: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)' }}
                      >
                        Save Achievement &amp; Return to Map
                      </button>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#690207] font-semibold">
                      {ADVANCED_MILESTONE_CHECKLIST.map((item) => (
                        <li key={item}>✓ {item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {showMasteryMilestone && (
                  <div
                    data-testid="guitar-mastery-milestone"
                    className="rounded-2xl bg-gradient-to-br from-[#FFFDFE] to-[#F4E6F7] border-2 border-[#A382F9]/60 p-4 space-y-3 shadow-[0_10px_26px_rgba(163,130,249,0.20)]"
                  >
                    {(() => {
                      const gStats = UnifiedKingdomProgressService.getInstance().getInstrumentStats('guitar');
                      return (
                        <>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <div className="text-base font-black text-[#690207]">
                                VIBEX – GUITAR MASTERY
                              </div>
                              <div className="text-xs text-[#7D3B62] font-semibold">
                                From learner to independent artist · {gStats.completedCount} lessons · {gStats.totalXp} XP
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => onCompleteLesson(initialLessonId, 98)}
                              className="min-h-[40px] px-4 py-1.5 rounded-full text-white text-xs font-black cursor-pointer shadow-sm"
                              style={{ background: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)' }}
                            >
                              Claim Mastery &amp; Return to Map
                            </button>
                          </div>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#690207] font-semibold">
                            {MASTERY_MILESTONE_CHECKLIST.map((item) => (
                              <li key={item}>✓ {item}</li>
                            ))}
                          </ul>
                        </>
                      );
                    })()}
                  </div>
                )}

                {showArtistCapstoneMilestone && (
                  <div
                    data-testid="guitar-artist-milestone"
                    className="rounded-2xl bg-gradient-to-br from-[#FFFDFE] via-[#F8F1F8] to-[#EFE2FA] border-2 border-[#C068BA]/65 p-4 space-y-3 shadow-[0_12px_28px_rgba(192,104,186,0.22)]"
                  >
                    {(() => {
                      const gStats = UnifiedKingdomProgressService.getInstance().getInstrumentStats('guitar');
                      return (
                        <>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <div className="text-base font-black text-[#C068BA]">
                                VIBEX – INDEPENDENT GUITAR ARTIST
                              </div>
                              <div className="text-xs text-[#7D3B62] font-semibold">
                                50 Lessons. One Instrument. Your Own Musical Identity. ·{' '}
                                {gStats.completedCount} / 50 completed · {gStats.totalXp} XP · {gStats.bossBadges.length} milestone badges
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => onCompleteLesson(initialLessonId, 100)}
                              className="min-h-[40px] px-4 py-1.5 rounded-full text-white text-xs font-black cursor-pointer shadow-sm"
                              style={{ background: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)' }}
                            >
                              Claim Artist Achievement &amp; Return to Map
                            </button>
                          </div>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#690207] font-semibold">
                            {FINAL_ARTIST_MILESTONE_CHECKLIST.map((item) => (
                              <li key={item}>✓ {item}</li>
                            ))}
                          </ul>
                        </>
                      );
                    })()}
                  </div>
                )}

                <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-2.5">
                  <button
                    type="button"
                    data-testid="guitar-prev-to-learn"
                    onClick={() => {
                      vibexAudio.stopMetronome();
                      setPracticeMetronomeOn(false);
                      setGuitarSection('learn');
                    }}
                    className="min-h-[44px] px-4 py-2 rounded-full bg-[#F8F1F8] hover:bg-white border border-[#A382F9]/60 text-[#690207] font-bold text-xs sm:text-sm cursor-pointer shadow-sm"
                  >
                    ← Previous: Learn
                  </button>

                  <button
                    type="button"
                    data-testid="guitar-next-or-complete"
                    onClick={() => {
                      vibexAudio.stopMetronome();
                      setPracticeMetronomeOn(false);
                      if (exerciseIdx < guitarLesson.exercises.length - 1) {
                        setExerciseIdx((e) => e + 1);
                        setStepIdx(0);
                        setGuitarSection('learn');
                      } else if (activeNum === 40 && !recitalReady) {
                        setToast({
                          msg: 'Add all 4 recital pieces, check Full Run-Through, and save your reflection or recording to unlock Guitar Mastery.',
                          tone: 'neutral',
                        });
                      } else if (activeNum === 50 && !capstoneReady) {
                        setToast({
                          msg: 'Complete 4–6 portfolio pieces with programme notes, rehearsal/recording checks, and mix or recording to unlock VIBEX – INDEPENDENT GUITAR ARTIST.',
                          tone: 'neutral',
                        });
                      } else {
                        setPracticePassed(true);
                      }
                    }}
                    className="min-h-[44px] px-5 py-2 rounded-full text-white font-black text-xs sm:text-sm shadow-[0_8px_20px_rgba(163,130,249,0.36)] hover:brightness-105 cursor-pointer"
                    style={{ background: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)' }}
                  >
                    {exerciseIdx < guitarLesson.exercises.length - 1
                      ? 'Next Exercise →'
                      : 'Complete Practice →'}
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            {/* Top Bar: Colorful Note Guide + Optional Camera Posture Button (Violin) */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {steps.map((st, idx) => {
                  const isActive = idx === stepIdx;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => {
                        setStepIdx(idx);
                        playNote(st);
                      }}
                      style={{
                        backgroundColor: st.color,
                        color: '#1E104E',
                      }}
                      className={`px-3 py-1 rounded-full text-xs font-black transition-transform cursor-pointer ${
                        isActive ? 'scale-110 ring-2 ring-white shadow-md' : 'opacity-85 hover:opacity-100'
                      }`}
                    >
                      {st.name}
                      {st.finger !== undefined ? ` · F${st.finger}` : ''}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleToggleCamera}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                  cameraActive
                    ? 'bg-[#78C681] text-white border-[#DCFCE7]'
                    : 'bg-white/15 hover:bg-white/25 text-white border-white/25'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                <span>{cameraActive ? 'Camera On' : 'Check Posture'}</span>
              </button>
            </div>

            <ViolinVisualizer
              activeNote={activeStep}
              onNotePlay={(sIdx, finger) => handleInteractiveInstrumentHit(sIdx, finger)}
            />
          </>
        )}

        {/* Optional Camera Preview */}
        {cameraActive && (
          <div className="w-36 h-24 rounded-2xl overflow-hidden border-2 border-[#38BDF8]/60 bg-black self-end">
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
          </div>
        )}

        {/* Simple Lesson Action Bar (shown for Violin, or during Guitar Practice Section 2) */}
        {(instrument !== 'guitar' || guitarSection === 'practice') && (
          <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-2.5">
            <button
              type="button"
              onClick={handlePlayDemo}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-2xl bg-[#F8F1F8] hover:bg-white border border-[#A382F9]/60 text-[#690207] font-extrabold text-xs sm:text-sm shadow-sm cursor-pointer"
            >
              {isPlayingDemo ? (
                <Volume2 className="w-4 h-4 text-[#A382F9] animate-pulse" />
              ) : (
                <Play className="w-4 h-4 text-[#A382F9]" />
              )}
              <span>{isPlayingDemo ? 'Listening...' : 'Listen'}</span>
            </button>

            <button
              type="button"
              onClick={handleTogglePractice}
              className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-2xl font-black text-xs sm:text-sm shadow-[0_6px_16px_rgba(163,130,249,0.34)] transition-colors cursor-pointer ${
                isPracticing ? 'bg-[#2E8B57] text-white' : 'text-white'
              }`}
              style={
                !isPracticing
                  ? { background: 'linear-gradient(135deg, #A382F9 0%, #C068BA 100%)' }
                  : undefined
              }
            >
              {isPracticing ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{isPracticing ? 'Stop Practice' : 'Start Practice'}</span>
            </button>
          </div>
        )}
      </div>
    </AdventureLessonShell>
  );
};
