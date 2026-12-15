import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import test from 'node:test';

import { PianoInteractiveLessonView } from '../src/components/lessons/PianoInteractiveLessonView';
import { PIANO_KINGDOM_CONFIG } from '../src/data/kingdoms/pianoKingdomData';
import { PIANO_BEGINNER_LESSONS, getPianoBeginnerLesson } from '../src/data/pianoBeginnerLessons';
import { pitchToMidi, resolveStepNotes } from '../src/data/pianoFingering';
import {
  computeMonthlyBudgetTotals,
  getDefaultCapstoneWorkspaceState,
  loadCapstoneWorkspaceState,
  saveCapstoneWorkspaceState,
} from '../src/services/pianoCapstoneStorage';

const read = (relPath: string) => fs.readFileSync(path.resolve(relPath), 'utf8');

const EXPECTED_TITLES = [
  'The Keyboard and Finding C',
  'Middle C and Octaves',
  'Finger Numbers and Hand Position',
  'The Steady Beat and Note Values',
  'Your First Right-Hand Melody',
  'Left-Hand Basics',
  'Reading Music – Treble and Bass Clef',
  'Major Scales – C Major',
  'Your First Chords',
  'Both Hands Together',
  'Sharps, Flats and Touch Control',
  'The G Major Scale and F♯',
  'Piano Tone, Legato and Staccato',
  'Steady Rhythm and Tempo Control',
  'Left-Hand Chord Progressions',
  'Blocked Chords and Arpeggios',
  'Strong Downbeats and Lead-In Counting',
  'Two-Hand Balance: Harmony and Melody',
  'Musical Phrases and Clean Cadences',
  'Your First Acoustic Piano Piece',
  'Chord Inversions',
  'Smooth Chord Changes',
  'Arpeggios',
  'More Major Scales',
  'Seventh Chords',
  'The ii–V–I Progression',
  'Sustain Pedal Technique',
  'Playing Dynamics and Expression',
  'Playing by Ear and Improvising',
  'Intermediate Piano Technique',
  'Diminished Chords',
  'Augmented Chords',
  'Suspended Chords',
  'Sixth and Ninth Chords',
  'Minor Scales',
  'Modes of the Major Scale',
  'Pentatonic and Blues Scales',
  'Chord-Tone Soloing',
  'Shell Voicings and Rootless Chords',
  'Advanced Piano Technique and Expression',
  'Tritone Substitution',
  'Modal Interchange',
  'Upper-Structure Triads',
  'Quartal and Quintal Voicings',
  'Stride Piano',
  'Gospel Piano Harmony',
  'Walking Bass',
  'Transcription and Ear Training',
  'Arranging for Solo Piano',
  'Advanced Piano Performance',
  'Guide Tones and Linear Harmony',
  'Drop 2 and Drop 3 Voicings',
  'Rhythm Changes',
  'Piano Comping',
  'Solo Piano Arranging',
  'Jazz Ballad Playing',
  'Odd Meters and Polyrhythms',
  'Latin and Afro-Cuban Piano Rhythms',
  'Funk and R&B Piano Techniques',
  'Developing Your Personal Piano Style',
  'Reharmonization Fundamentals',
  'Backdoor and Extended Dominants',
  'Pedal Points and Harmonic Tension',
  'Polychords',
  'Two-Hand Improvisation',
  'Solo Architecture',
  'Motif Development',
  'Composition and Musical Form',
  'Arranging for Ensemble',
  'Performance Mastery and Artistic Identity',
  'Advanced Sight-Reading',
  'Score Reading and Reduction',
  'Transposition',
  'Memorization Techniques',
  'Collaborative Accompaniment',
  'Conducting from the Keyboard',
  'Session and Rehearsal Skills',
  'Performance Anxiety and Preparation',
  'Recital and Concert Preparation',
  'The Working Musician',
  'Score Interpretation',
  'Voicing and Balance',
  'Phrasing and Rubato',
  'Pedaling Refinement',
  'Historical Performance Practice',
  'Ornamentation',
  'Studio Recording',
  'Teaching Fundamentals',
  'Building a Professional Portfolio',
  'Sustaining a Musical Career',
  'Extended Piano Techniques',
  'Complex Rhythm and Contemporary Notation',
  'Cross-Arts Collaboration',
  'Arranging for Media',
  'Music Production Basics',
  'The Music Business',
  'Building an Audience',
  'Specialization and Portfolio Career',
  'The Capstone Project',
  'Artistic Mastery and Lifelong Growth',
];

test('Acoustic Piano course defines all 100 sequential lessons synced with Piano Kingdom', () => {
  assert.equal(PIANO_BEGINNER_LESSONS.length, 100);
  assert.equal(PIANO_KINGDOM_CONFIG.lessons.length, 100);

  EXPECTED_TITLES.forEach((expectedTitle, idx) => {
    const lessonNumber = idx + 1;
    const lesson = getPianoBeginnerLesson(lessonNumber);
    assert.ok(lesson, `Missing Piano lesson ${lessonNumber}`);
    assert.equal(lesson.lessonNumber, lessonNumber);
    assert.equal(lesson.title, expectedTitle);
    assert.ok(lesson.practiceSequence.length >= 3, `Lesson ${lessonNumber} must define playable keys`);

    const kingdomNode = PIANO_KINGDOM_CONFIG.lessons.find((item) => item.id === lesson.lessonId);
    assert.ok(kingdomNode, `Missing Piano Kingdom lesson ${lesson.lessonId}`);
    assert.equal(kingdomNode.title, expectedTitle);
  });
});

test('Lessons 31–40 implement early advanced harmony & improvisation without electronic features', () => {
  const curriculumSrc = read('src/data/pianoBeginnerLessons.ts');
  const viewSrc = read('src/components/lessons/PianoInteractiveLessonView.tsx');
  const helperSrc = read('src/components/lessons/PianoLessonVisualHelpers.tsx');
  const capstoneSrc = read('src/components/lessons/PianoCapstoneActivities.tsx');
  const combined = `${curriculumSrc}\n${viewSrc}\n${helperSrc}\n${capstoneSrc}`;

  assert.doesNotMatch(
    combined,
    /\b(Registration Memory|Synth Strings|Strings Voice|Organ|Flute|Clavinet|Electric Piano|Synthesizer|Auto Accompaniment|Split Mode|Syncro Start|Drum Pattern|Backing Track|Fill-In|weeklyGuidance|Mary Had a Little Lamb|Twinkle|Ode to Joy|Jingle Bells|When the Saints|I Got Rhythm|Gershwin)\b/i
  );
  assert.doesNotMatch(viewSrc, /getUserMedia|MediaPipe|<video|Knowledge Check/i);
  assert.doesNotMatch(capstoneSrc, /getUserMedia|MediaPipe|<video|Auto-Publish/i);
  assert.doesNotMatch(viewSrc, /Great playing!|Correct! Play the next key\./);
  assert.match(viewSrc, /aiFeedbackMessage=\{null\}/);
  assert.match(viewSrc, /piano-inline-feedback/);
  assert.match(viewSrc, /playInstrumentNote\(\s*'keyboard'/);
  assert.match(viewSrc, /SharedPianoKeyboard/);
  assert.match(viewSrc, /Listening clearly — play one note cleanly/);

  const l31 = getPianoBeginnerLesson(31);
  assert.ok(l31.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'C4-D#4-F#4')));
  assert.ok(l31.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'C4-D#4-F#4-A4')));

  const l32 = getPianoBeginnerLesson(32);
  assert.ok(l32.practiceSequence.some((s) => s.chordNotes?.join('-') === 'C4-E4-G#4'));

  const l33 = getPianoBeginnerLesson(33);
  assert.ok(l33.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'C4-D4-G4')));
  assert.ok(l33.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'C4-F4-G4')));

  const l34 = getPianoBeginnerLesson(34);
  assert.ok(l34.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'C4-E4-G4-A4')));
  assert.ok(l34.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'C4-E4-G4-B4-D5')));
  assert.ok(l34.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'C4-E4-G4-A#4-D5')));

  const l35 = getPianoBeginnerLesson(35);
  assert.equal(l35.variants?.length, 4);

  const l36 = getPianoBeginnerLesson(36);
  assert.equal(l36.visualFocus, 'major_modes');
  assert.equal(l36.variants?.length, 4);

  const l37 = getPianoBeginnerLesson(37);
  assert.ok(l37.variants?.some((v) => Array.isArray(v.freeNotes) && v.freeNotes.includes('F#4')));

  const l38 = getPianoBeginnerLesson(38);
  assert.equal(l38.visualFocus, 'chord_tone_soloing');

  const l39 = getPianoBeginnerLesson(39);
  assert.ok(l39.practiceSequence.some((s) => s.chordNotes?.join('-') === 'C3-B3'));
  assert.ok(l39.practiceSequence.some((s) => s.chordNotes?.join('-') === 'G3-F4'));
  assert.ok(l39.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'F3-A3-C4-E4')));

  const l40 = getPianoBeginnerLesson(40);
  assert.equal(l40.visualFocus, 'advanced_technique');
  assert.equal(l40.hasDynamicsToggle, undefined);
  assert.equal(l40.hasPedalToggle, undefined);
  assert.ok(l40.variants?.some((v) => (v.requiredTapCount ?? 0) >= 8));
});

test('Lessons 41–50 implement advanced harmony & style playing without electronic features', () => {
  const l41 = getPianoBeginnerLesson(41);
  assert.equal(l41.visualFocus, 'tritone_substitution');
  assert.ok(l41.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'C#3-F4-G#4-B4')));

  const l42 = getPianoBeginnerLesson(42);
  assert.equal(l42.visualFocus, 'modal_interchange');
  assert.ok(l42.variants?.some((v) => v.steps.length === 6));

  const l43 = getPianoBeginnerLesson(43);
  assert.equal(l43.visualFocus, 'upper_structure_triads');
  assert.ok(
    l43.variants?.some((v) =>
      v.steps.some((s) => s.chordNotes?.join('-') === 'C3-E3-A#3-D4-F#4-A4')
    )
  );

  const l44 = getPianoBeginnerLesson(44);
  assert.equal(l44.visualFocus, 'quartal_quintal_voicings');
  assert.ok(l44.practiceSequence.some((s) => s.chordNotes?.join('-') === 'D3-G3-C4-F4'));
  assert.ok(l44.practiceSequence.some((s) => s.chordNotes?.join('-') === 'C3-G3-D4-A4'));

  const l45 = getPianoBeginnerLesson(45);
  assert.equal(l45.visualFocus, 'stride_piano');
  assert.equal(l45.hasMetronomeToggle, true);
  assert.equal(l45.variants?.length, 3);

  const l46 = getPianoBeginnerLesson(46);
  assert.equal(l46.visualFocus, 'gospel_harmony');
  assert.ok(l46.practiceSequence.some((s) => s.chordNotes?.join('-') === 'C#3-E4-G4-A#4'));

  const l47 = getPianoBeginnerLesson(47);
  assert.equal(l47.visualFocus, 'walking_bass');
  assert.equal(l47.hasMetronomeToggle, true);
  assert.equal(l47.variants?.length, 3);

  const l48 = getPianoBeginnerLesson(48);
  assert.equal(l48.visualFocus, 'transcription_ear_training');
  assert.equal(l48.variants?.length, 3);

  const l49 = getPianoBeginnerLesson(49);
  assert.equal(l49.visualFocus, 'solo_arranging');
  assert.equal(l49.hasDynamicsToggle, undefined);
  assert.equal(l49.hasPedalToggle, undefined);

  const l50 = getPianoBeginnerLesson(50);
  assert.equal(l50.visualFocus, 'advanced_performance');
  assert.equal(l50.hasDynamicsToggle, undefined);
  assert.equal(l50.hasPedalToggle, undefined);
  assert.equal(l50.hasMetronomeToggle, undefined);
  assert.ok(l50.variants?.some((v) => (v.requiredTapCount ?? 0) >= 12));
});

test('Lessons 51–60 implement professional piano voicings, styles & performance without electronic features', () => {
  const l51 = getPianoBeginnerLesson(51);
  assert.equal(l51.visualFocus, 'guide_tones_linear');
  assert.ok(l51.practiceSequence.some((s) => s.chordNotes?.join('-') === 'F4-C5'));
  assert.ok(l51.practiceSequence.some((s) => s.chordNotes?.join('-') === 'F4-B4'));
  assert.ok(l51.practiceSequence.some((s) => s.chordNotes?.join('-') === 'E4-B4'));

  const l52 = getPianoBeginnerLesson(52);
  assert.equal(l52.visualFocus, 'drop_voicings');
  assert.ok(l52.practiceSequence.some((s) => s.chordNotes?.join('-') === 'G3-C4-E4-B4'));
  assert.ok(l52.practiceSequence.some((s) => s.chordNotes?.join('-') === 'E3-C4-G4-B4'));
  assert.equal(l52.variants?.length, 3);

  const l53 = getPianoBeginnerLesson(53);
  assert.equal(l53.visualFocus, 'rhythm_changes');
  assert.ok(l53.variants?.some((v) => Array.isArray(v.freeNotes) && (v.requiredTapCount ?? 0) >= 8));

  const l54 = getPianoBeginnerLesson(54);
  assert.equal(l54.visualFocus, 'piano_comping');
  assert.equal(l54.hasMetronomeToggle, undefined);
  assert.equal(l54.variants?.length, 3);

  const l55 = getPianoBeginnerLesson(55);
  assert.equal(l55.visualFocus, 'solo_piano_arranging');
  assert.equal(l55.hasDynamicsToggle, undefined);
  assert.equal(l55.hasPedalToggle, undefined);

  const l56 = getPianoBeginnerLesson(56);
  assert.equal(l56.visualFocus, 'jazz_ballad');
  assert.equal(l56.hasDynamicsToggle, undefined);
  assert.equal(l56.hasPedalToggle, undefined);
  assert.ok(l56.variants?.some((v) => (v.requiredTapCount ?? 0) >= 10));

  const l57 = getPianoBeginnerLesson(57);
  assert.equal(l57.visualFocus, 'odd_meters_polyrhythms');
  assert.equal(l57.hasMetronomeToggle, true);
  assert.equal(l57.variants?.length, 3);

  const l58 = getPianoBeginnerLesson(58);
  assert.equal(l58.visualFocus, 'latin_afrocuban');
  assert.equal(l58.hasMetronomeToggle, true);

  const l59 = getPianoBeginnerLesson(59);
  assert.equal(l59.visualFocus, 'funk_rb_piano');
  assert.equal(l59.hasMetronomeToggle, true);
  assert.equal(l59.variants?.length, 3);

  const l60 = getPianoBeginnerLesson(60);
  assert.equal(l60.visualFocus, 'personal_piano_style');
  assert.equal(l60.hasDynamicsToggle, undefined);
  assert.equal(l60.hasPedalToggle, undefined);
  assert.equal(l60.hasMetronomeToggle, undefined);
  assert.ok(l60.variants?.some((v) => (v.requiredTapCount ?? 0) >= 12));
});

test('Lessons 61–70 implement mastery reharmonization, polychords, composition & artistic performance without electronic features', () => {
  const l61 = getPianoBeginnerLesson(61);
  assert.equal(l61.visualFocus, 'reharmonization');
  assert.equal(l61.variants?.length, 3);

  const l62 = getPianoBeginnerLesson(62);
  assert.equal(l62.visualFocus, 'backdoor_extended_dominants');
  assert.ok(l62.variants?.some((v) => v.steps.some((s) => s.chordNotes?.join('-') === 'A#3-D4-G#4-C5')));

  const l63 = getPianoBeginnerLesson(63);
  assert.equal(l63.visualFocus, 'pedal_points');
  assert.equal(l63.hasPedalToggle, undefined);
  assert.ok(l63.variants?.some((v) => (v.requiredTapCount ?? 0) >= 12));

  const l64 = getPianoBeginnerLesson(64);
  assert.equal(l64.visualFocus, 'polychords');
  assert.ok(
    l64.practiceSequence.some((s) => s.chordNotes?.join('-') === 'C3-E3-G3-D4-F#4-A4')
  );

  const l65 = getPianoBeginnerLesson(65);
  assert.equal(l65.visualFocus, 'two_hand_improvisation');
  assert.equal(l65.variants?.length, 3);

  const l66 = getPianoBeginnerLesson(66);
  assert.equal(l66.visualFocus, 'solo_architecture');
  assert.equal(l66.hasDynamicsToggle, undefined);
  assert.equal(l66.hasPedalToggle, undefined);

  const l67 = getPianoBeginnerLesson(67);
  assert.equal(l67.visualFocus, 'motif_development');
  assert.ok(l67.variants?.some((v) => (v.requiredTapCount ?? 0) >= 12));

  const l68 = getPianoBeginnerLesson(68);
  assert.equal(l68.visualFocus, 'composition_form');
  assert.equal(l68.hasDynamicsToggle, undefined);
  assert.equal(l68.hasPedalToggle, undefined);

  const l69 = getPianoBeginnerLesson(69);
  assert.equal(l69.visualFocus, 'ensemble_arranging');
  assert.equal(l69.hasDynamicsToggle, undefined);
  assert.equal(l69.hasPedalToggle, undefined);

  const l70 = getPianoBeginnerLesson(70);
  assert.equal(l70.visualFocus, 'performance_mastery');
  assert.equal(l70.hasDynamicsToggle, undefined);
  assert.equal(l70.hasPedalToggle, undefined);
  assert.equal(l70.hasMetronomeToggle, undefined);
  assert.ok(l70.variants?.some((v) => (v.requiredTapCount ?? 0) >= 16));
});

test('Lessons 71–80 implement professional musicianship, transposition, score reduction & finale without extraneous controls', () => {
  const l71 = getPianoBeginnerLesson(71);
  assert.equal(l71.visualFocus, 'advanced_sight_reading');
  assert.equal(l71.hasMetronomeToggle, undefined);
  assert.equal(l71.variants?.length, 3);

  const l72 = getPianoBeginnerLesson(72);
  assert.equal(l72.visualFocus, 'score_reduction');
  assert.equal(l72.variants?.length, 3);

  const l73 = getPianoBeginnerLesson(73);
  assert.equal(l73.visualFocus, 'transposition');
  assert.equal(l73.variants?.length, 4);
  assert.ok(l73.variants?.some((v) => v.id === 'l73_key_g' && v.steps.some((s) => s.chordNotes?.includes('F#4'))));
  assert.ok(l73.variants?.some((v) => v.id === 'l73_key_f' && v.steps.some((s) => s.chordNotes?.includes('A#4'))));
  assert.ok(l73.variants?.some((v) => v.id === 'l73_key_d' && v.steps.some((s) => s.chordNotes?.includes('C#5'))));

  const l74 = getPianoBeginnerLesson(74);
  assert.equal(l74.visualFocus, 'memorization_techniques');
  assert.equal(l74.variants?.length, 4);

  const l75 = getPianoBeginnerLesson(75);
  assert.equal(l75.visualFocus, 'collaborative_accompaniment');
  assert.equal(l75.hasDynamicsToggle, undefined);
  assert.equal(l75.hasPedalToggle, undefined);

  const l76 = getPianoBeginnerLesson(76);
  assert.equal(l76.visualFocus, 'conducting_keyboard');
  assert.equal(l76.hasMetronomeToggle, true);

  const l77 = getPianoBeginnerLesson(77);
  assert.equal(l77.visualFocus, 'session_rehearsal');
  assert.equal(l77.hasMetronomeToggle, undefined);

  const l78 = getPianoBeginnerLesson(78);
  assert.equal(l78.visualFocus, 'performance_preparation');
  assert.equal(l78.hasRecordingReview, undefined);

  const l79 = getPianoBeginnerLesson(79);
  assert.equal(l79.visualFocus, 'recital_preparation');
  assert.equal(l79.hasRecordingReview, undefined);

  const l80 = getPianoBeginnerLesson(80);
  assert.equal(l80.visualFocus, 'working_musician');
  assert.equal(l80.hasRecordingReview, undefined);
  assert.equal(l80.hasDynamicsToggle, undefined);
  assert.equal(l80.hasPedalToggle, undefined);
  assert.equal(l80.hasMetronomeToggle, undefined);
  assert.equal(l80.variants, undefined);
});

test('Lessons 81–90 implement artistry, pedaling, ornaments & studio takes without extraneous controls', () => {
  const l81 = getPianoBeginnerLesson(81);
  assert.equal(l81.visualFocus, 'score_interpretation');
  assert.equal(l81.hasDynamicsToggle, undefined);
  assert.equal(l81.hasPedalToggle, undefined);

  const l82 = getPianoBeginnerLesson(82);
  assert.equal(l82.visualFocus, 'voicing_balance');
  assert.equal(l82.hasDynamicsToggle, true);

  const l83 = getPianoBeginnerLesson(83);
  assert.equal(l83.visualFocus, 'phrasing_rubato');
  assert.equal(l83.hasMetronomeToggle, undefined);

  const l84 = getPianoBeginnerLesson(84);
  assert.equal(l84.visualFocus, 'pedaling_refinement');
  assert.equal(l84.hasPedalToggle, true);

  const l85 = getPianoBeginnerLesson(85);
  assert.equal(l85.visualFocus, 'historical_performance');
  assert.equal(l85.variants?.length, 3);

  const l86 = getPianoBeginnerLesson(86);
  assert.equal(l86.visualFocus, 'ornamentation');
  assert.equal(l86.variants?.length, 3);

  const l87 = getPianoBeginnerLesson(87);
  assert.equal(l87.visualFocus, 'studio_recording');
  assert.equal(l87.hasRecordingReview, true);

  const l88 = getPianoBeginnerLesson(88);
  assert.equal(l88.visualFocus, 'teaching_fundamentals');
  assert.equal(l88.variants?.length, 3);

  const l89 = getPianoBeginnerLesson(89);
  assert.equal(l89.visualFocus, 'professional_portfolio');
  assert.equal(l89.hasRecordingReview, undefined);

  const l90 = getPianoBeginnerLesson(90);
  assert.equal(l90.visualFocus, 'sustaining_career');
  assert.equal(l90.hasRecordingReview, undefined);
  assert.equal(l90.hasDynamicsToggle, undefined);
  assert.equal(l90.hasPedalToggle, undefined);
  assert.equal(l90.hasMetronomeToggle, undefined);
  assert.equal(l90.variants, undefined);
});

test('Lessons 91–100 implement Capstone Stage (contemporary, production, business, capstone & mastery) with persistence', () => {
  const l91 = getPianoBeginnerLesson(91);
  assert.equal(l91.visualFocus, 'extended_techniques');
  assert.ok(l91.practiceSequence.some((s) => s.chordNotes?.join('-') === 'C4-D4-E4'));

  const l92 = getPianoBeginnerLesson(92);
  assert.equal(l92.visualFocus, 'complex_rhythm_notation');
  assert.equal(l92.hasMetronomeToggle, true);
  assert.ok(l92.practiceSequence.some((s) => s.beats === 0.5));
  assert.ok(l92.practiceSequence.some((s) => Math.abs(s.beats - 0.67) < 0.02));

  const l93 = getPianoBeginnerLesson(93);
  assert.equal(l93.visualFocus, 'cross_arts_collaboration');
  const l94 = getPianoBeginnerLesson(94);
  assert.equal(l94.visualFocus, 'media_arranging');
  const l95 = getPianoBeginnerLesson(95);
  assert.equal(l95.visualFocus, 'music_production');
  assert.equal(l95.hasRecordingReview, true);

  const l96 = getPianoBeginnerLesson(96);
  const l97 = getPianoBeginnerLesson(97);
  const l98 = getPianoBeginnerLesson(98);
  assert.equal(l96.isWorkspaceLesson, true);
  assert.equal(l97.isWorkspaceLesson, true);
  assert.equal(l98.isWorkspaceLesson, true);

  const l99 = getPianoBeginnerLesson(99);
  assert.equal(l99.visualFocus, 'capstone_project');
  assert.equal(l99.hasRecordingReview, true);

  const l100 = getPianoBeginnerLesson(100);
  assert.equal(l100.visualFocus, 'artistic_mastery');
  assert.equal(l100.hasRecordingReview, true);

  // Verify budget calculations & workspace persistence helpers
  const defaults = getDefaultCapstoneWorkspaceState();
  const budgetSummary = computeMonthlyBudgetTotals(defaults.budget);
  assert.equal(budgetSummary.totalIncome, 1450);
  assert.equal(budgetSummary.totalExpenses, 270);
  assert.equal(budgetSummary.netBalance, 1180);

  const memStore = new Map<string, string>();
  const origWindow = (globalThis as { window?: unknown }).window;
  (globalThis as { window?: unknown }).window = {
    localStorage: {
      getItem: (k: string) => memStore.get(k) ?? null,
      setItem: (k: string, v: string) => memStore.set(k, v),
    },
  };
  try {
    const edited = {
      ...defaults,
      primaryRole: 'Teacher' as const,
      supportingRoles: ['Accompanist', 'Composer/Arranger'],
      oneYearPlan: 'Build 2 contrasting classical & original programmes',
      fiveYearVision: 'Sustain community studio teaching & recording',
    };
    saveCapstoneWorkspaceState(edited);
    const loaded = loadCapstoneWorkspaceState();
    assert.equal(loaded.primaryRole, 'Teacher');
    assert.deepEqual(loaded.supportingRoles, ['Accompanist', 'Composer/Arranger']);
    assert.equal(loaded.oneYearPlan, edited.oneYearPlan);
    assert.equal(loaded.fiveYearVision, edited.fiveYearVision);
  } finally {
    (globalThis as { window?: unknown }).window = origWindow;
  }

  // Verify Lesson 100 completion screen renders when completed
  const l100CompletedHtml = renderToStaticMarkup(
    React.createElement(PianoInteractiveLessonView, {
      lessonNumber: 100,
      lessonId: 'pk_100',
      isAlreadyCompleted: true,
      onBackToMap: () => {},
      onCompleteLesson: () => {},
      onSelectLessonNumber: () => {},
    })
  );
  assert.match(l100CompletedHtml, /piano-visual-artistic-mastery/);
  assert.match(l100CompletedHtml, /piano-record-take-btn/);
});

test('PianoInteractiveLessonView renders clean acoustic UI across all 100 lessons without clutter, formula strips, or capstone walls', () => {
  const expectedVisualHelpers: Record<number, RegExp> = {
    1: /piano-visual-black-groups/,
    4: /piano-visual-rhythm/,
    7: /piano-visual-staff/,
    11: /piano-visual-sharps-touch/,
    14: /piano-visual-tempo-pulse/,
    17: /piano-visual-downbeat/,
    91: /piano-l91-safety-note/,
    92: /piano-visual-complex-rhythm/,
    93: /piano-visual-cross-arts/,
    94: /piano-visual-media-arranging/,
    95: /piano-visual-music-production/,
    96: /piano-visual-music-business/,
    97: /piano-visual-building-audience/,
    98: /piano-visual-specialization-portfolio/,
    99: /piano-visual-capstone-project/,
    100: /piano-visual-artistic-mastery/,
  };
  const dynamicsLessons = new Set([11, 28, 82]);
  const pedalLessons = new Set([27, 84]);
  const metronomeLessons = new Set([14, 17, 45, 47, 57, 58, 59, 76, 92]);
  const recordingLessons = new Set([87, 95, 99, 100]);
  const workspaceLessons = new Set([96, 97, 98]);

  for (let lessonNumber = 1; lessonNumber <= 100; lessonNumber++) {
    const html = renderToStaticMarkup(
      React.createElement(PianoInteractiveLessonView, {
        lessonNumber,
        lessonId: `pk_${String(lessonNumber).padStart(2, '0')}`,
        isAlreadyCompleted: true,
        onBackToMap: () => {},
        onCompleteLesson: () => {},
        onSelectLessonNumber: () => {},
      })
    );

    if (workspaceLessons.has(lessonNumber)) {
      assert.match(html, /piano-workspace-complete-btn/, `Lesson ${lessonNumber} missing workspace action`);
    } else {
      assert.match(html, /piano-lesson-keyboard/, `Lesson ${lessonNumber} missing keyboard`);
      assert.match(html, /piano-required-keys/, `Lesson ${lessonNumber} missing active readout`);
    }
    assert.match(html, new RegExp(`Lesson ${lessonNumber} of 100`), `Lesson ${lessonNumber} wrong header`);

    if (expectedVisualHelpers[lessonNumber]) {
      assert.match(
        html,
        expectedVisualHelpers[lessonNumber],
        `Lesson ${lessonNumber} missing kept diagram/interactive widget`
      );
    }

    if (dynamicsLessons.has(lessonNumber)) {
      assert.match(html, /Soft \(p\)/);
      assert.match(html, /Loud \(f\)/);
    } else {
      assert.doesNotMatch(html, /Soft \(p\)/, `Lesson ${lessonNumber} should not show Soft/Loud toggle`);
    }

    if (pedalLessons.has(lessonNumber)) {
      assert.match(html, /Sustain Pedal (Up|On)/);
    } else {
      assert.doesNotMatch(html, /Sustain Pedal (Up|On)/, `Lesson ${lessonNumber} should not show Sustain Pedal toggle`);
    }

    if (metronomeLessons.has(lessonNumber)) {
      assert.match(html, />Metronome</);
    } else {
      assert.doesNotMatch(html, />Metronome</, `Lesson ${lessonNumber} should not show Metronome toggle`);
    }

    if (recordingLessons.has(lessonNumber)) {
      assert.match(html, /piano-record-take-btn/);
    } else {
      assert.doesNotMatch(html, /piano-record-take-btn/, `Lesson ${lessonNumber} should not show Record Take`);
    }

    // No capstone/career summary walls, duplicate mentor avatars, or floating feedback popups
    assert.doesNotMatch(
      html,
      /piano-90-progress-summary|piano-vibe-mentor|Journey Progress|90-Lesson Journey|6-Month Focus|12-Month Plan|Part I: 80-Lesson Capstone|Part II: Collaborative Lead|Part III: Personal Acoustic Statement/
    );
    assert.doesNotMatch(html, /adventure-ai-feedback/);
    assert.doesNotMatch(html, /Great playing!|Correct! Play the next key\./);
    assert.doesNotMatch(html, /bg-\[#1D124B\]\/80/);

    // No unwanted scale formula / finger-pattern reminder overlays or decorative dashes
    assert.doesNotMatch(
      html,
      /W – W – H – W|LH: 5–4–3–2–1|RH: 1–2–3 · thumb under|LH: 5–3–2–1|1–2–3–1–2–3–4–5|5–4–3–2–1–3–2–1|1–2–3–4–5–4–3–2–1|···/
    );
    assert.doesNotMatch(
      html,
      /data-testid="piano-required-keys"[^>]*>.*?font-bold">–<\/span>/
    );
    assert.doesNotMatch(html, /piano-lesson-completed-banner|Revisit or advance|min\/day/i);
    assert.doesNotMatch(html, /<video/i);
  }
});

test('All 100 Piano lessons satisfy strict piano fingering biomechanics and pedagogical accuracy', () => {
  for (const lesson of PIANO_BEGINNER_LESSONS) {
    const sequences = [
      { name: 'MAIN', steps: lesson.practiceSequence },
      ...(lesson.variants ?? []).map((v) => ({ name: v.id, steps: v.steps })),
    ];

    for (const seq of sequences) {
      seq.steps.forEach((stepItem, idx) => {
        const resolved = resolveStepNotes(stepItem);
        if (stepItem.chordNotes && stepItem.chordNotes.length > 0) {
          assert.ok(
            stepItem.chordNotes.includes(stepItem.pitch),
            `L${lesson.lessonNumber} [${seq.name}] step ${idx + 1}: pitch ${stepItem.pitch} missing from chordNotes`
          );
          for (let i = 1; i < stepItem.chordNotes.length; i++) {
            assert.ok(
              pitchToMidi(stepItem.chordNotes[i]) >= pitchToMidi(stepItem.chordNotes[i - 1]),
              `L${lesson.lessonNumber} [${seq.name}] step ${idx + 1}: chordNotes must be ordered low-to-high`
            );
          }
        }

        for (const n of resolved) {
          assert.ok(
            Number.isInteger(n.finger) && n.finger >= 1 && n.finger <= 5,
            `L${lesson.lessonNumber} [${seq.name}] step ${idx + 1}: invalid finger ${n.finger}`
          );
        }

        const rh = resolved
          .filter((n) => n.hand === 'RH')
          .sort((a, b) => pitchToMidi(a.pitch) - pitchToMidi(b.pitch));
        for (let i = 1; i < rh.length; i++) {
          assert.ok(
            rh[i].finger > rh[i - 1].finger,
            `L${lesson.lessonNumber} [${seq.name}] step ${idx + 1}: RH chord fingers must increase (${rh.map((x) => `${x.pitch}:${x.finger}`).join(',')})`
          );
        }
        if (rh.length >= 2) {
          assert.ok(
            pitchToMidi(rh[rh.length - 1].pitch) - pitchToMidi(rh[0].pitch) <= 14,
            `L${lesson.lessonNumber} [${seq.name}] step ${idx + 1}: RH span exceeds playable range`
          );
        }

        const lh = resolved
          .filter((n) => n.hand === 'LH')
          .sort((a, b) => pitchToMidi(a.pitch) - pitchToMidi(b.pitch));
        for (let i = 1; i < lh.length; i++) {
          assert.ok(
            lh[i].finger < lh[i - 1].finger,
            `L${lesson.lessonNumber} [${seq.name}] step ${idx + 1}: LH chord fingers must decrease (${lh.map((x) => `${x.pitch}:${x.finger}`).join(',')})`
          );
        }
        if (lh.length >= 2) {
          assert.ok(
            pitchToMidi(lh[lh.length - 1].pitch) - pitchToMidi(lh[0].pitch) <= 14,
            `L${lesson.lessonNumber} [${seq.name}] step ${idx + 1}: LH span exceeds playable range`
          );
        }
      });
    }
  }

  // Exact C Major Scale standard fingering (Section 4)
  const l8 = getPianoBeginnerLesson(8);
  const rhAsc = l8.variants?.find((v) => v.id === 'l8_rh');
  const rhDesc = l8.variants?.find((v) => v.id === 'l8_rh_desc');
  const lhAsc = l8.variants?.find((v) => v.id === 'l8_lh');
  const lhDesc = l8.variants?.find((v) => v.id === 'l8_lh_desc');
  assert.deepEqual(rhAsc?.steps.map((s) => s.finger), [1, 2, 3, 1, 2, 3, 4, 5]);
  assert.deepEqual(rhDesc?.steps.map((s) => s.finger), [5, 4, 3, 2, 1, 3, 2, 1]);
  assert.deepEqual(lhAsc?.steps.map((s) => s.finger), [5, 4, 3, 2, 1, 3, 2, 1]);
  assert.deepEqual(lhDesc?.steps.map((s) => s.finger), [1, 2, 3, 1, 2, 3, 4, 5]);

  // Standard LH root triad 5-3-1 (never 5-3-2)
  const l9 = getPianoBeginnerLesson(9);
  const l9Lh = l9.variants?.find((v) => v.id === 'l9_lh')!;
  assert.deepEqual(resolveStepNotes(l9Lh.steps[0]).map((n) => n.finger), [5, 3, 1]);

  // Chord inversions & voice leading (2nd inv LH 5-2-1, 1st inv RH 1-2-5)
  const l21 = getPianoBeginnerLesson(21);
  assert.deepEqual(resolveStepNotes(l21.practiceSequence[2]).map((n) => n.finger), [5, 2, 1]);
  const l22 = getPianoBeginnerLesson(22);
  const l22Rh = l22.variants?.find((v) => v.id === 'l22_rh')!;
  assert.deepEqual(resolveStepNotes(l22Rh.steps[2]).map((n) => n.finger), [1, 2, 5]);

  // Two-hand octave arpeggio independent LH (5-3-2-1) and RH (1-2-3-5)
  const l23 = getPianoBeginnerLesson(23);
  const l23Both = l23.variants?.find((v) => v.id === 'l23_both')!;
  assert.deepEqual(
    l23Both.steps.map((st) => resolveStepNotes(st).map((n) => `${n.hand}:${n.finger}`)),
    [
      ['LH:5', 'RH:1'],
      ['LH:3', 'RH:2'],
      ['LH:2', 'RH:3'],
      ['LH:1', 'RH:5'],
    ]
  );

  // Black-key finger badges render directly on black keys (e.g. G major F#4)
  const l12Html = renderToStaticMarkup(
    React.createElement(PianoInteractiveLessonView, {
      lessonNumber: 12,
      lessonId: 'pk_12',
      isAlreadyCompleted: false,
      onBackToMap: () => {},
      onCompleteLesson: () => {},
      onSelectLessonNumber: () => {},
    })
  );
  assert.match(l12Html, /piano-finger-rh-F#4[^>]*>R4</);
});
