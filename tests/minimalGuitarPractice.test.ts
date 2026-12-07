import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

import {
  getFretPosition,
  GUITAR_STRINGS_STANDARD,
} from '../src/data/guitarFretboardMasteryCurriculum';
import {
  getActiveChordPositions,
  GUITAR_CHORD_EXERCISES,
  GUITAR_FINGER_EXERCISES,
  GUITAR_SCALE_EXERCISES,
} from '../src/data/guitarMinimalPracticeExercises';
import {
  computeRmsAmplitude,
  evaluateBeatTiming,
  evaluateDetectedChordFromBins,
  evaluateDetectedPitchForStep,
} from '../src/services/guitarPitchDetector';

test('Scale exercises map every note to accurate guitar fret coordinates and 12-TET pitches', () => {
  assert.ok(GUITAR_SCALE_EXERCISES.length >= 4);
  for (const scale of GUITAR_SCALE_EXERCISES) {
    assert.ok(scale.steps.length >= 8);
    for (const step of scale.steps) {
      const actual = getFretPosition(step.stringIndex, step.fret, scale.spellingMode);
      assert.equal(step.noteName, actual.displayNote);
      assert.equal(step.midi, actual.midi);
      assert.ok(Math.abs(step.frequency - actual.frequency) < 1e-6);
      assert.ok(step.finger >= 0 && step.finger <= 4);
    }
  }

  // Verify E minor pentatonic pitch classes strictly belong to {E, G, A, B, D}
  const emPent = GUITAR_SCALE_EXERCISES.find((s) => s.id === 'scale-em-pentatonic-open')!;
  const notes = new Set(emPent.steps.map((s) => s.noteName));
  assert.deepEqual(Array.from(notes).sort(), ['A', 'B', 'D', 'E', 'G']);
});

test('Chord exercises match real triad / 7th pitches & preserve open/muted string rules', () => {
  const expectedNotesByChord: Record<string, string[]> = {
    'chord-em-open': ['B', 'E', 'G'],
    'chord-am-open': ['A', 'C', 'E'],
    'chord-c-major-open': ['C', 'E', 'G'],
    'chord-g-major-open': ['B', 'D', 'G'],
    'chord-d-major-open': ['A', 'D', 'F#'],
    'chord-f-barre-eshape': ['A', 'C', 'F'],
    'chord-bm-barre-ashape': ['B', 'D', 'F#'],
    'chord-g7-open': ['B', 'D', 'F', 'G'],
  };

  for (const chord of GUITAR_CHORD_EXERCISES) {
    const active = getActiveChordPositions(chord);
    assert.ok(active.length >= 4);
    const activeNotes = new Set(active.map((p) => p.noteName));
    assert.deepEqual(
      Array.from(activeNotes).sort(),
      expectedNotesByChord[chord.id],
      `Chord tones mismatch for ${chord.name}`
    );

    // Every non-muted string must match its declared finger assignment (0 for open, 1..4 fretted)
    chord.frets.forEach((fret, sIdx) => {
      if (fret === -1) {
        assert.equal(chord.fingers[sIdx], -1);
      } else if (fret === 0) {
        assert.equal(chord.fingers[sIdx], 0);
      } else {
        assert.ok(chord.fingers[sIdx] >= 1 && chord.fingers[sIdx] <= 4);
      }
    });
  }
});

test('Finger exercises validate coordinate-pitch correspondence and finger numbers', () => {
  assert.ok(GUITAR_FINGER_EXERCISES.length >= 4);
  for (const ex of GUITAR_FINGER_EXERCISES) {
    assert.ok(ex.steps.length >= 6);
    for (const step of ex.steps) {
      const actual = getFretPosition(step.stringIndex, step.fret, ex.spellingMode);
      assert.equal(step.noteName, actual.displayNote);
      assert.equal(step.midi, actual.midi);
      assert.ok(step.finger >= 0 && step.finger <= 4);
    }
  }
});

test('Pitch & chord detector advances ONLY on accurate detections and rejects wrong notes / noise', () => {
  const lowGStep = GUITAR_SCALE_EXERCISES[0].steps[1]; // 6th string Fret 3 = G2 (98.0 Hz)
  assert.equal(lowGStep.noteName, 'G');

  // Exact frequency + high clarity + voiced RMS => match!
  const good = evaluateDetectedPitchForStep(lowGStep.frequency * 1.005, 0.94, 0.08, lowGStep);
  assert.equal(good.matched, true);
  assert.equal(good.detectedNote, 'G2');

  // Wrong semitone (G#2) => MUST reject
  const sharpStep = evaluateDetectedPitchForStep(lowGStep.frequency * Math.pow(2, 1 / 12), 0.95, 0.09, lowGStep);
  assert.equal(sharpStep.matched, false);
  assert.equal(sharpStep.detectedNote, 'G#2');

  // Wrong octave (G3 instead of G2) => MUST reject
  const wrongOct = evaluateDetectedPitchForStep(lowGStep.frequency * 2, 0.95, 0.09, lowGStep);
  assert.equal(wrongOct.matched, false);

  // Silent background noise => MUST reject
  const quiet = evaluateDetectedPitchForStep(lowGStep.frequency, 0.96, 0.004, lowGStep);
  assert.equal(quiet.matched, false);
  assert.ok(Math.abs(computeRmsAmplitude(new Float32Array([0.1, -0.1])) - 0.1) < 1e-6);

  // Polyphonic chord verification via synthetic FFT magnitude bins (8192-point resolution for accurate guitar bass notes)
  const sampleRate = 48000;
  const fftSize = 8192;
  const bins = new Float32Array(fftSize / 2);
  const binHz = sampleRate / fftSize;
  for (const f of [98.0, 123.47, 146.83, 196.0]) {
    bins[Math.round(f / binHz)] = 1.0;
  }
  const gChord = GUITAR_CHORD_EXERCISES.find((c) => c.id === 'chord-g-major-open')!;
  const cChord = GUITAR_CHORD_EXERCISES.find((c) => c.id === 'chord-c-major-open')!;
  assert.equal(evaluateDetectedChordFromBins(bins, sampleRate, gChord).matched, true);
  assert.equal(evaluateDetectedChordFromBins(bins, sampleRate, cChord).matched, false);

  // Timing evaluation around 750ms beat interval
  assert.equal(evaluateBeatTiming(1050, 1000, 750), 'on_time');
  assert.equal(evaluateBeatTiming(1350, 1000, 750), 'late');
});

test('Minimal Guitar Practice contains zero clutter cards and strictly 3 categories', () => {
  const uiSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/practice/MinimalGuitarPractice.tsx'),
    'utf8'
  );
  assert.ok(uiSrc.includes('Scale Exercises'));
  assert.ok(uiSrc.includes('Chord Exercises'));
  assert.ok(uiSrc.includes('Finger Exercises'));
  assert.ok(!uiSrc.includes('Achievements'));
  assert.ok(!uiSrc.includes('Daily 10-Minute'));
  assert.ok(!uiSrc.includes('Guitar Mentor'));
  assert.equal(GUITAR_STRINGS_STANDARD.length, 6);
});
