import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import test from 'node:test';

import { PianoInteractiveLessonView } from '../src/components/lessons/PianoInteractiveLessonView';
import { PIANO_KINGDOM_CONFIG } from '../src/data/kingdoms/pianoKingdomData';
import { PIANO_BEGINNER_LESSONS, getPianoBeginnerLesson } from '../src/data/pianoBeginnerLessons';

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
];

test('Acoustic Piano course defines all 90 sequential lessons synced with Piano Kingdom', () => {
  assert.equal(PIANO_BEGINNER_LESSONS.length, 90);
  assert.equal(PIANO_KINGDOM_CONFIG.lessons.length, 90);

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
  const combined = `${curriculumSrc}\n${viewSrc}\n${helperSrc}`;

  assert.doesNotMatch(
    combined,
    /Registration Memory|Strings|Organ|Flute|Clavinet|Electric Piano|Synthesizer|Auto Accompaniment|Split Mode|Syncro Start|Drum Pattern|Backing Track|Fill-In|weeklyGuidance|Mary Had a Little Lamb|Twinkle|Ode to Joy|Jingle Bells|When the Saints|I Got Rhythm|Gershwin/i
  );
  assert.doesNotMatch(viewSrc, /getUserMedia|MediaPipe|<video|Knowledge Check/i);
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
  assert.equal(l40.hasDynamicsToggle, true);
  assert.equal(l40.hasPedalToggle, true);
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
  assert.equal(l49.hasDynamicsToggle, true);
  assert.equal(l49.hasPedalToggle, true);

  const l50 = getPianoBeginnerLesson(50);
  assert.equal(l50.visualFocus, 'advanced_performance');
  assert.equal(l50.hasDynamicsToggle, true);
  assert.equal(l50.hasPedalToggle, true);
  assert.equal(l50.hasMetronomeToggle, true);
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
  assert.equal(l54.hasMetronomeToggle, true);
  assert.equal(l54.variants?.length, 3);

  const l55 = getPianoBeginnerLesson(55);
  assert.equal(l55.visualFocus, 'solo_piano_arranging');
  assert.equal(l55.hasDynamicsToggle, true);
  assert.equal(l55.hasPedalToggle, true);

  const l56 = getPianoBeginnerLesson(56);
  assert.equal(l56.visualFocus, 'jazz_ballad');
  assert.equal(l56.hasDynamicsToggle, true);
  assert.equal(l56.hasPedalToggle, true);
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
  assert.equal(l60.hasDynamicsToggle, true);
  assert.equal(l60.hasPedalToggle, true);
  assert.equal(l60.hasMetronomeToggle, true);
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
  assert.equal(l63.hasPedalToggle, true);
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
  assert.equal(l66.hasDynamicsToggle, true);
  assert.equal(l66.hasPedalToggle, true);

  const l67 = getPianoBeginnerLesson(67);
  assert.equal(l67.visualFocus, 'motif_development');
  assert.ok(l67.variants?.some((v) => (v.requiredTapCount ?? 0) >= 12));

  const l68 = getPianoBeginnerLesson(68);
  assert.equal(l68.visualFocus, 'composition_form');
  assert.equal(l68.hasDynamicsToggle, true);
  assert.equal(l68.hasPedalToggle, true);

  const l69 = getPianoBeginnerLesson(69);
  assert.equal(l69.visualFocus, 'ensemble_arranging');
  assert.equal(l69.hasDynamicsToggle, true);
  assert.equal(l69.hasPedalToggle, true);

  const l70 = getPianoBeginnerLesson(70);
  assert.equal(l70.visualFocus, 'performance_mastery');
  assert.equal(l70.hasDynamicsToggle, true);
  assert.equal(l70.hasPedalToggle, true);
  assert.equal(l70.hasMetronomeToggle, true);
  assert.ok(l70.variants?.some((v) => (v.requiredTapCount ?? 0) >= 16));
});

test('Lessons 71–80 implement professional musicianship, transposition, score reduction, recording review & finale without electronic features', () => {
  const l71 = getPianoBeginnerLesson(71);
  assert.equal(l71.visualFocus, 'advanced_sight_reading');
  assert.equal(l71.hasMetronomeToggle, true);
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
  assert.equal(l75.hasDynamicsToggle, true);
  assert.equal(l75.hasPedalToggle, true);

  const l76 = getPianoBeginnerLesson(76);
  assert.equal(l76.visualFocus, 'conducting_keyboard');
  assert.equal(l76.hasMetronomeToggle, true);

  const l77 = getPianoBeginnerLesson(77);
  assert.equal(l77.visualFocus, 'session_rehearsal');
  assert.equal(l77.hasMetronomeToggle, true);

  const l78 = getPianoBeginnerLesson(78);
  assert.equal(l78.visualFocus, 'performance_preparation');
  assert.equal(l78.hasRecordingReview, true);

  const l79 = getPianoBeginnerLesson(79);
  assert.equal(l79.visualFocus, 'recital_preparation');
  assert.equal(l79.hasRecordingReview, true);

  const l80 = getPianoBeginnerLesson(80);
  assert.equal(l80.visualFocus, 'working_musician');
  assert.equal(l80.hasRecordingReview, true);
  assert.equal(l80.hasDynamicsToggle, true);
  assert.equal(l80.hasPedalToggle, true);
  assert.equal(l80.hasMetronomeToggle, true);
});

test('Lessons 81–90 implement artistry, pedaling, ornaments, studio takes, teaching & portfolio without electronic features', () => {
  const l81 = getPianoBeginnerLesson(81);
  assert.equal(l81.visualFocus, 'score_interpretation');
  assert.equal(l81.hasDynamicsToggle, true);
  assert.equal(l81.hasPedalToggle, true);

  const l82 = getPianoBeginnerLesson(82);
  assert.equal(l82.visualFocus, 'voicing_balance');
  assert.equal(l82.hasDynamicsToggle, true);

  const l83 = getPianoBeginnerLesson(83);
  assert.equal(l83.visualFocus, 'phrasing_rubato');
  assert.equal(l83.hasMetronomeToggle, true);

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
  assert.equal(l89.hasRecordingReview, true);

  const l90 = getPianoBeginnerLesson(90);
  assert.equal(l90.visualFocus, 'sustaining_career');
  assert.equal(l90.hasRecordingReview, true);
  assert.equal(l90.hasDynamicsToggle, true);
  assert.equal(l90.hasPedalToggle, true);
  assert.equal(l90.hasMetronomeToggle, true);
});

test('PianoInteractiveLessonView renders clean acoustic UI across L31–L90', () => {
  const cases: Array<{ lessonNumber: number; expectedMatch: RegExp }> = [
    { lessonNumber: 31, expectedMatch: /piano-visual-diminished/ },
    { lessonNumber: 32, expectedMatch: /piano-visual-augmented/ },
    { lessonNumber: 33, expectedMatch: /piano-visual-suspended/ },
    { lessonNumber: 34, expectedMatch: /piano-visual-extensions/ },
    { lessonNumber: 35, expectedMatch: /piano-visual-minor-scales/ },
    { lessonNumber: 36, expectedMatch: /piano-visual-modes/ },
    { lessonNumber: 37, expectedMatch: /piano-visual-blues/ },
    { lessonNumber: 38, expectedMatch: /piano-visual-chord-tones/ },
    { lessonNumber: 39, expectedMatch: /piano-visual-shells/ },
    { lessonNumber: 40, expectedMatch: /piano-visual-advanced/ },
    { lessonNumber: 41, expectedMatch: /piano-visual-tritone/ },
    { lessonNumber: 42, expectedMatch: /piano-visual-modal-interchange/ },
    { lessonNumber: 43, expectedMatch: /piano-visual-upper-structure/ },
    { lessonNumber: 44, expectedMatch: /piano-visual-quartal/ },
    { lessonNumber: 45, expectedMatch: /piano-visual-stride/ },
    { lessonNumber: 46, expectedMatch: /piano-visual-gospel/ },
    { lessonNumber: 47, expectedMatch: /piano-visual-walking-bass/ },
    { lessonNumber: 48, expectedMatch: /piano-visual-transcription/ },
    { lessonNumber: 49, expectedMatch: /piano-visual-arranging/ },
    { lessonNumber: 50, expectedMatch: /piano-visual-performance/ },
    { lessonNumber: 51, expectedMatch: /piano-visual-guide-tones/ },
    { lessonNumber: 52, expectedMatch: /piano-visual-drop-voicings/ },
    { lessonNumber: 53, expectedMatch: /piano-visual-rhythm-changes/ },
    { lessonNumber: 54, expectedMatch: /piano-visual-comping/ },
    { lessonNumber: 55, expectedMatch: /piano-visual-solo-arranging/ },
    { lessonNumber: 56, expectedMatch: /piano-visual-jazz-ballad/ },
    { lessonNumber: 57, expectedMatch: /piano-visual-odd-meters/ },
    { lessonNumber: 58, expectedMatch: /piano-visual-latin/ },
    { lessonNumber: 59, expectedMatch: /piano-visual-funk/ },
    { lessonNumber: 60, expectedMatch: /piano-visual-personal-style/ },
    { lessonNumber: 61, expectedMatch: /piano-visual-reharmonization/ },
    { lessonNumber: 62, expectedMatch: /piano-visual-backdoor/ },
    { lessonNumber: 63, expectedMatch: /piano-visual-pedal-point/ },
    { lessonNumber: 64, expectedMatch: /piano-visual-polychords/ },
    { lessonNumber: 65, expectedMatch: /piano-visual-two-hand-improv/ },
    { lessonNumber: 66, expectedMatch: /piano-visual-solo-architecture/ },
    { lessonNumber: 67, expectedMatch: /piano-visual-motif/ },
    { lessonNumber: 68, expectedMatch: /piano-visual-composition/ },
    { lessonNumber: 69, expectedMatch: /piano-visual-ensemble/ },
    { lessonNumber: 70, expectedMatch: /piano-visual-mastery/ },
    { lessonNumber: 71, expectedMatch: /piano-visual-sight-reading/ },
    { lessonNumber: 72, expectedMatch: /piano-visual-score-reduction/ },
    { lessonNumber: 73, expectedMatch: /piano-visual-transposition/ },
    { lessonNumber: 74, expectedMatch: /piano-visual-memorization/ },
    { lessonNumber: 75, expectedMatch: /piano-visual-accompaniment/ },
    { lessonNumber: 76, expectedMatch: /piano-visual-conducting/ },
    { lessonNumber: 77, expectedMatch: /piano-visual-session/ },
    { lessonNumber: 78, expectedMatch: /piano-visual-stage-prep/ },
    { lessonNumber: 79, expectedMatch: /piano-visual-recital/ },
    { lessonNumber: 80, expectedMatch: /piano-visual-working-musician/ },
    { lessonNumber: 81, expectedMatch: /piano-visual-interpretation/ },
    { lessonNumber: 82, expectedMatch: /piano-visual-voicing-balance/ },
    { lessonNumber: 83, expectedMatch: /piano-visual-phrasing-rubato/ },
    { lessonNumber: 84, expectedMatch: /piano-visual-pedaling/ },
    { lessonNumber: 85, expectedMatch: /piano-visual-historical/ },
    { lessonNumber: 86, expectedMatch: /piano-visual-ornamentation/ },
    { lessonNumber: 87, expectedMatch: /piano-visual-studio/ },
    { lessonNumber: 88, expectedMatch: /piano-visual-teaching/ },
    { lessonNumber: 89, expectedMatch: /piano-visual-portfolio/ },
    { lessonNumber: 90, expectedMatch: /piano-visual-career/ },
  ];

  for (const c of cases) {
    const html = renderToStaticMarkup(
      React.createElement(PianoInteractiveLessonView, {
        lessonNumber: c.lessonNumber,
        lessonId: `pk_${String(c.lessonNumber).padStart(2, '0')}`,
        isAlreadyCompleted: true,
        onBackToMap: () => {},
        onCompleteLesson: () => {},
        onSelectLessonNumber: () => {},
      })
    );

    assert.match(html, c.expectedMatch, `Lesson ${c.lessonNumber} missing expected element`);
    assert.match(html, /piano-lesson-keyboard/);
    assert.match(html, /Lesson \d+ of 90/);
    if (c.lessonNumber >= 78 && c.lessonNumber <= 80) {
      assert.match(html, /piano-record-take-btn/);
    }
    if (c.lessonNumber === 87 || c.lessonNumber === 89 || c.lessonNumber === 90) {
      assert.match(html, /piano-record-take-btn/);
    }
    if (c.lessonNumber === 90) {
      assert.match(html, /piano-90-progress-summary/);
    }
    assert.doesNotMatch(html, /piano-lesson-completed-banner|Revisit or advance|min\/day/i);
    assert.doesNotMatch(html, /<video/i);
  }
});
