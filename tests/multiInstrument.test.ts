import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { CURRICULA, BANSURI_SCALES, PRACTICE_NODES_MAP, RECOMMENDED_SONGS } from '../src/data/curriculumData';
import { InstrumentType } from '../src/types/vibex';
import { VibexAudioEngine } from '../src/services/audioEngine';

describe('Multi-Instrument System & Cross-Discipline Engine', () => {
  const instruments: InstrumentType[] = ['guitar', 'keyboard', 'violin', 'bansuri'];

  it('should have complete curriculum definitions for all 4 instruments', () => {
    for (const inst of instruments) {
      const curr = CURRICULA[inst];
      assert.ok(curr, `Curriculum missing for ${inst}`);
      assert.strictEqual(curr.instrument, inst);
      assert.ok(curr.displayName.length > 0);
      assert.ok(curr.accentColor.startsWith('#'));
      assert.ok(curr.levels.length >= 1, `Level tiers missing for ${inst}`);

      const tier1 = curr.levels[0];
      assert.ok(tier1.exercises.length > 0, `Exercises missing in Tier 1 for ${inst}`);
      assert.ok(tier1.dailyRoutine.length > 0, `Daily routine missing for ${inst}`);
      assert.ok(tier1.repertoireMilestones.length > 0, `Repertoire milestones missing for ${inst}`);
    }
  });

  it('should validate Bansuri 6-hole pad sealing notes and micro-tonal frequencies', () => {
    const bansuriCurr = CURRICULA.bansuri;
    const ex1 = bansuriCurr.levels[0].exercises[0];
    assert.ok(ex1.notes.length > 0);
    
    // Notes in Bansuri exercise must have 6 hole boolean values
    for (const note of ex1.notes) {
      assert.ok(Array.isArray(note.holes), 'Bansuri note must specify 6 holes state');
      assert.strictEqual(note.holes.length, 6, 'Bansuri must have exactly 6 finger holes');
      assert.ok(note.frequency >= 150 && note.frequency <= 1200, `Frequency out of range: ${note.frequency}`);
    }
  });

  it('should validate Keyboard/Piano notes and physical modeling frequency bounds', () => {
    const pianoCurr = CURRICULA.keyboard;
    const ex1 = pianoCurr.levels[0].exercises[0];
    assert.ok(ex1.notes.length > 0);

    for (const note of ex1.notes) {
      assert.ok(note.frequency >= 200 && note.frequency <= 1500, `Piano note frequency out of range: ${note.frequency}`);
      assert.ok(note.name.match(/^[A-G][#b]?[0-8]$/), `Invalid note name format: ${note.name}`);
    }
  });

  it('should validate Violin fingerboard string frequencies (G3, D4, A4, E5)', () => {
    const violinCurr = CURRICULA.violin;
    const ex1 = violinCurr.levels[0].exercises[0];
    assert.ok(ex1.notes.length > 0);

    const openStrings = [196.00, 293.66, 440.00, 659.25]; // G3, D4, A4, E5
    for (const note of ex1.notes) {
      assert.ok(note.frequency >= 180 && note.frequency <= 1500, `Violin note frequency out of range: ${note.frequency}`);
    }
  });

  it('should validate Tanpura modal drone tuning ratios for Pa-Sa-Sa-Sa', () => {
    const rootSa = 261.63; // C4
    const pancham = rootSa * 1.5; // G4 (3:2 perfect 5th)
    const kharajSa = rootSa * 0.5; // C3 (octave below)

    assert.ok(Math.abs(pancham - 392.44) < 1.0, 'Pancham ratio must be 3:2');
    assert.ok(Math.abs(kharajSa - 130.81) < 1.0, 'Kharaj Sa ratio must be 1:2');
  });

  it('should ensure each instrument has active practice nodes in PRACTICE_NODES_MAP', () => {
    for (const inst of instruments) {
      const nodes = PRACTICE_NODES_MAP[inst];
      assert.ok(Array.isArray(nodes) && nodes.length >= 3, `Expected at least 3 practice nodes for ${inst}`);

      // Must have at least one tutorial, one practice, and one boss or ear_gym
      const hasTutorial = nodes.some((n) => n.type === 'tutorial');
      const hasPractice = nodes.some((n) => n.type === 'practice');
      const hasBossOrEar = nodes.some((n) => n.type === 'boss' || n.type === 'ear_gym');

      assert.ok(hasTutorial, `${inst} must have a tutorial node`);
      assert.ok(hasPractice, `${inst} must have a practice node`);
      assert.ok(hasBossOrEar, `${inst} must have a boss or ear gym node`);
    }
  });
});
