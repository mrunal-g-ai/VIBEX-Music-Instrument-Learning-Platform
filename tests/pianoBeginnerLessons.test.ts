import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import test from 'node:test';

import { PianoInteractiveLessonView } from '../src/components/lessons/PianoInteractiveLessonView';
import { PIANO_PASTEL_KEY_COLORS, getWhiteKeyPastelTheme } from '../src/components/piano/SharedPianoKeyboard';
import { PIANO_KINGDOM_CONFIG } from '../src/data/kingdoms/pianoKingdomData';
import {
  PIANO_BEGINNER_LESSONS,
  PIANO_FINAL_ACHIEVEMENT,
  PIANO_NOTE_FREQ,
  PIANO_STAGES,
  getPianoBeginnerLesson,
  getPianoStageForLesson,
} from '../src/data/pianoBeginnerLessons';
import { resolveStepNotes } from '../src/data/pianoFingering';

const read = (relPath: string) => fs.readFileSync(path.resolve(relPath), 'utf8');

const EXPECTED_STAGE_NAMES = [
  'Stage 1 – First Notes and the Staff',
  'Stage 2 – Reading Fluency',
  'Stage 3 – Scales and Chords',
  'Stage 4 – Rhythm and Expression',
  'Stage 5 – Harmony and Accompaniment',
  'Stage 6 – Intermediate Repertoire and Independence',
  'Stage 7 – Jazz, Harmony and Advanced Chords',
  'Stage 8 – Advanced Technique and Repertoire',
  'Stage 9 – Professional Skills and Collaboration',
  'Stage 10 – Interpretation and Professional Launch',
];

const EXPECTED_TITLES: string[] = [
  // Stage 1 (1–10)
  'Sitting and the Keyboard',
  'Finger Numbers and Hand Position',
  'The Beat and First Rhythms',
  'Middle C and the First Three Notes',
  'Completing the Five-Finger Position',
  'Reading Treble Lines and Spaces',
  'The Left Hand and Bass Clef',
  'Rest Values and Ties',
  'The Grand Staff',
  'First Two-Hand Piece & Stage 1 Assessment',
  // Stage 2 (11–20)
  'Steps, Skips, and Intervals (2nds and 3rds)',
  'Intervals of a 4th and 5th',
  'Eighth Notes and Subdivision',
  'Sharps, Flats, and Naturals',
  'Time Signatures (3/4 and 4/4)',
  'Dotted Notes and Syncopation Basics',
  'Moving Out of Five-Finger Position',
  'Dynamics and Articulation',
  'Ledger Lines',
  'Sight-Reading Routine & Stage 2 Assessment',
  // Stage 3 (21–30)
  'The C Major Scale (Hands Separately)',
  'The C Major Scale (Hands Together)',
  'The G Major Scale and Key Signatures',
  'The F Major Scale and Flat Key Signatures',
  'Major Triads and Primary Chords',
  'Chord Inversions (Root, 1st, 2nd)',
  'Minor Triads and the Relative Minor',
  'The A Minor Scales (Natural, Harmonic, Melodic)',
  'Arpeggios and Broken Chords',
  'Primary-Chord Accompaniment & Stage 3 Assessment',
  // Stage 4 (31–40)
  'Sixteenth Notes and Complex Subdivisions',
  'Compound Meter (6/8)',
  'Syncopation and Off-Beat Accents',
  'Triplets and Cross-Rhythms',
  'The Sustain Pedal — Legato Pedaling',
  'Touch and Tone Control',
  'Phrasing and Musical Sentences',
  'Tempo Changes and Rubato',
  'Ornamentation Basics',
  'Expressive Performance & Stage 4 Assessment',
  // Stage 5 (41–50)
  'Seventh Chords (Dominant 7th, Major 7th, Minor 7th)',
  'Voice Leading and Smooth Chord Connections',
  'Diatonic Chords in a Major Key',
  'Common Pop and Classical Progressions',
  'Diatonic Chords in Minor Keys',
  'Left-Hand Accompaniment Patterns',
  'Lead Sheets and Chord Symbols',
  'Secondary Dominants and Modulation',
  'Playing by Ear — Melody and Chords',
  'Arranging a Lead Sheet & Stage 5 Assessment',
  // Stage 6 (51–60)
  'All Major Scales — Complete Fingerings',
  'All Minor Scales and Relative Keys',
  'Two-Voice Polyphony and Baroque Style',
  'Classical Sonata Form and Style',
  'Romantic Style and Rubato',
  'Hand Independence and Balance',
  'Octaves and Double Notes',
  'Advanced Pedaling (Half-Pedal, Una Corda, Flutter)',
  'Memorization Strategies',
  'Intermediate Recital & Stage 6 Assessment',
  // Stage 7 (61–70)
  'Extended Chords (9ths, 11ths, 13ths)',
  'Altered Dominants and Tension',
  'Shell Voicings and Rootless Voicings',
  'The ii–V–I Progression in All Keys',
  'Modes of the Major Scale',
  'Blues Scale and Pentatonic Improvisation',
  'Tritone Substitution and Reharmonization',
  'Walking Bass and Comping',
  'Jazz Ballad and Solo Piano Voicings',
  'Jazz Standard Performance & Stage 7 Assessment',
  // Stage 8 (71–80)
  'Finger Independence and Velocity Studies',
  'Chromatic Scales, Double Thirds, and Sixths',
  'Arpeggios in All Keys and Inversions',
  'Polyrhythms (3 Against 2, 4 Against 3)',
  'Three- and Four-Voice Fugues',
  'Impressionist Harmony and Color',
  '20th-Century and Contemporary Repertoire',
  'Virtuosic Études and Large-Scale Technique',
  'Large-Scale Form and Structural Analysis',
  'Advanced Recital Program & Stage 8 Assessment',
  // Stage 9 (81–90)
  'Advanced Sight-Reading',
  'Score Reading and Reduction',
  'Transposition at Sight',
  'Collaborative Accompaniment (Voice & Instrumentalists)',
  'Chamber Music Playing',
  'Session and Studio Skills',
  'Improvisation Across Styles',
  'Arranging and Composition',
  'Performance Psychology and Stage Presence',
  'Collaborative Recital & Stage 9 Assessment',
  // Stage 10 (91–100)
  'Deep Score Interpretation',
  'Historical Performance Practice',
  'Sound Production and Acoustic Adaptation',
  'Building a Personal Artistic Voice',
  'Full-Length Recital Architecture',
  'Recording and Self-Production',
  'Pedagogy — Teaching Piano Effectively',
  'Music Business and Career Strategy',
  'Mock Concert and Jury',
  'Professional Launch & VIBEX – PIANO MASTERY',
];

test('Complete 100-lesson Piano curriculum defines 10 stages × 10 lessons synced with Piano Kingdom', () => {
  assert.equal(PIANO_STAGES.length, 10);
  assert.equal(PIANO_BEGINNER_LESSONS.length, 100);
  assert.equal(PIANO_KINGDOM_CONFIG.regions.length, 10);
  assert.equal(PIANO_KINGDOM_CONFIG.lessons.length, 100);
  assert.equal(Object.keys(PIANO_KINGDOM_CONFIG.nodeCoordinates).length, 100);

  PIANO_STAGES.forEach((stage, idx) => {
    assert.equal(stage.stageNumber, idx + 1);
    assert.equal(stage.name, EXPECTED_STAGE_NAMES[idx]);
    assert.equal(stage.lessonRange[0], idx * 10 + 1);
    assert.equal(stage.lessonRange[1], (idx + 1) * 10);
    assert.ok(stage.notationChecklist.length >= 3);
    assert.equal(PIANO_KINGDOM_CONFIG.regions[idx].name, EXPECTED_STAGE_NAMES[idx]);
    assert.equal(PIANO_KINGDOM_CONFIG.regions[idx].lessonIds.length, 10);
  });

  const uniqueTitles = new Set<string>();
  PIANO_BEGINNER_LESSONS.forEach((lesson, idx) => {
    const lessonNumber = idx + 1;
    assert.ok(lesson, `Missing Piano lesson ${lessonNumber}`);
    assert.equal(lesson.lessonNumber, lessonNumber);
    assert.equal(lesson.lessonId, `pk_${String(lessonNumber).padStart(2, '0')}`);
    assert.ok(lesson.title.length >= 4, `Lesson ${lessonNumber} needs a title`);
    assert.equal(uniqueTitles.has(lesson.title), false, `Duplicate title on lesson ${lessonNumber}: ${lesson.title}`);
    uniqueTitles.add(lesson.title);
    assert.ok(lesson.mainObjective.length > 8, `Lesson ${lessonNumber} needs a goal`);
    assert.ok(lesson.sessionPlan.length >= 3, `Lesson ${lessonNumber} needs a session plan`);
    assert.ok(lesson.notationTopic.length > 5, `Lesson ${lessonNumber} needs notationTopic`);
    assert.ok(lesson.homePractice.length > 8, `Lesson ${lessonNumber} needs homePractice`);
    assert.ok(lesson.passCriteria.length > 8, `Lesson ${lessonNumber} needs passCriteria`);
    assert.ok(lesson.practiceSequence.length >= 3, `Lesson ${lessonNumber} needs playable keys`);

    const stage = getPianoStageForLesson(lessonNumber);
    assert.equal(lesson.stageNumber, stage.stageNumber);
    assert.equal(lesson.stageName, stage.name);

    if (lessonNumber % 10 === 0) {
      assert.equal(lesson.isStageAssessment, true, `Lesson ${lessonNumber} must be a stage assessment`);
    }

    const kingdomNode = PIANO_KINGDOM_CONFIG.lessons.find((item) => item.id === lesson.lessonId);
    assert.ok(kingdomNode, `Missing Piano Kingdom lesson ${lesson.lessonId}`);
    assert.equal(kingdomNode.title, lesson.title);
    assert.ok(PIANO_KINGDOM_CONFIG.nodeCoordinates[lessonNumber], `Missing coordinate ${lessonNumber}`);
  });

  // Verify key milestone titles from the supplied 100-lesson curriculum
  assert.equal(getPianoBeginnerLesson(1).title, 'Sitting and the Keyboard');
  assert.equal(getPianoBeginnerLesson(4).title, 'Middle C and the First Three Notes');
  assert.equal(getPianoBeginnerLesson(9).title, 'The Grand Staff');
  assert.equal(getPianoBeginnerLesson(10).isStageAssessment, true);
  assert.equal(getPianoBeginnerLesson(100).isStageAssessment, true);
  assert.match(getPianoBeginnerLesson(100).title, /Professional Launch|Mastery/i);
});

test('All 100 Piano lessons use valid SharedPianoKeyboard pitches and standard 1–5 fingerings', () => {
  for (const lesson of PIANO_BEGINNER_LESSONS) {
    const allSteps = [
      ...lesson.practiceSequence,
      ...(lesson.variants ? lesson.variants.flatMap((v) => v.steps) : []),
    ];
    for (const step of allSteps) {
      assert.ok(
        PIANO_NOTE_FREQ[step.pitch],
        `Lesson ${lesson.lessonNumber} pitch ${step.pitch} must exist on SharedPianoKeyboard (C3–E5)`
      );
      const resolved = resolveStepNotes(step);
      assert.ok(resolved.length >= 1, `Lesson ${lesson.lessonNumber} step must resolve notes`);
      for (const entry of resolved) {
        assert.ok(
          PIANO_NOTE_FREQ[entry.pitch],
          `Lesson ${lesson.lessonNumber} chord pitch ${entry.pitch} must exist on SharedPianoKeyboard`
        );
        assert.ok(
          entry.finger >= 1 && entry.finger <= 5,
          `Lesson ${lesson.lessonNumber} finger ${entry.finger} must be 1..5`
        );
      }
    }
  }
});

test('Piano lessons remain strictly acoustic, audio-only (zero camera/MediaPipe), and reuse SharedPianoKeyboard', () => {
  const viewSrc = read('src/components/lessons/PianoInteractiveLessonView.tsx');
  const helperSrc = read('src/components/lessons/PianoLessonVisualHelpers.tsx');

  assert.doesNotMatch(viewSrc, /getUserMedia|MediaPipe|<video|Knowledge Check/i);
  assert.match(viewSrc, /SharedPianoKeyboard/);
  assert.match(viewSrc, /playInstrumentNote\(\s*'keyboard'/);
  assert.match(viewSrc, /piano-play-pause-btn/);
  assert.match(helperSrc, /piano-visual-staff/);
  assert.equal(PIANO_FINAL_ACHIEVEMENT.title, 'VIBEX – PIANO MASTERY');
});

test('PianoInteractiveLessonView renders only the 6 minimal elements across Lessons 1–100 with zero clutter panels', () => {
  for (const num of [1, 4, 7, 9, 10, 50, 64, 100]) {
    const lesson = getPianoBeginnerLesson(num);
    const html = renderToStaticMarkup(
      React.createElement(PianoInteractiveLessonView, {
        lessonNumber: num,
        lessonId: lesson.lessonId,
        onBackToMap: () => {},
        onCompleteLesson: () => {},
        onSelectLessonNumber: () => {},
      })
    );
    // Only the 6 essential elements present
    assert.match(html, /piano-prev-lesson-btn/);
    assert.match(html, /piano-next-lesson-btn/);
    assert.match(html, /piano-interactive-lesson/);
    assert.match(html, /piano-visual-staff/);
    assert.match(html, /piano-lesson-keyboard/);
    assert.match(html, /piano-play-pause-btn/);

    // Removed clutter must NEVER appear in Piano lesson screen
    assert.doesNotMatch(html, /piano-lesson-guide-toggle|piano-lesson-guide-panel/);
    assert.doesNotMatch(html, /piano-stage-badge|piano-stage-assessment-badge|piano-completed-pill/);
    assert.doesNotMatch(html, /piano-hand-indicator|piano-required-keys|piano-mastery-award-banner/);
    assert.doesNotMatch(html, /piano-metronome-btn|piano-demo-btn|piano-replay-btn|piano-mic-btn|piano-record-take-btn/);
    assert.doesNotMatch(html, /Session Plan|Daily Home Practice|Pass Criteria|Start Practice|Metronome/i);
  }
});

test('SharedPianoKeyboard applies consistent pastel key colours across all octaves with deep indigo black keys', () => {
  assert.equal(PIANO_PASTEL_KEY_COLORS.C.name, 'pastel-pink');
  assert.equal(PIANO_PASTEL_KEY_COLORS.D.name, 'soft-peach');
  assert.equal(PIANO_PASTEL_KEY_COLORS.E.name, 'warm-cream-yellow');
  assert.equal(PIANO_PASTEL_KEY_COLORS.F.name, 'soft-mint');
  assert.equal(PIANO_PASTEL_KEY_COLORS.G.name, 'pastel-blue');
  assert.equal(PIANO_PASTEL_KEY_COLORS.A.name, 'soft-lavender');
  assert.equal(PIANO_PASTEL_KEY_COLORS.B.name, 'light-violet');

  // Consistent across octaves
  assert.equal(getWhiteKeyPastelTheme('C3').name, getWhiteKeyPastelTheme('C4').name);
  assert.equal(getWhiteKeyPastelTheme('C4').name, getWhiteKeyPastelTheme('C5').name);
  assert.equal(getWhiteKeyPastelTheme('D3').name, getWhiteKeyPastelTheme('D5').name);
  assert.equal(getWhiteKeyPastelTheme('E3').name, getWhiteKeyPastelTheme('E5').name);

  const l4 = getPianoBeginnerLesson(4);
  const html = renderToStaticMarkup(
    React.createElement(PianoInteractiveLessonView, {
      lessonNumber: 4,
      lessonId: l4.lessonId,
      onBackToMap: () => {},
      onCompleteLesson: () => {},
      onSelectLessonNumber: () => {},
    })
  );
  assert.match(html, /data-key-color="pastel-pink"/);
  assert.match(html, /data-key-color="soft-peach"/);
  assert.match(html, /data-key-color="warm-cream-yellow"/);
  assert.match(html, /data-key-color="soft-mint"/);
  assert.match(html, /data-key-color="pastel-blue"/);
  assert.match(html, /data-key-color="soft-lavender"/);
  assert.match(html, /data-key-color="light-violet"/);
  assert.match(html, /data-key-color="deep-indigo"/);

  // Piano Kingdom map must render clean numbered bubbles without stage description banners/popups
  const mapSrc = read('src/components/worlds/VibexUnityWorldExplorer.tsx');
  assert.doesNotMatch(mapSrc, /piano-stage-.*-banner|piano-beginner-banner|piano-keyboard-stage-banner/);
});
