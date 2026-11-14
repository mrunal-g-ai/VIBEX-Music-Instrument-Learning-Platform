import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { GUITAR_MODULES, GUITAR_SONG_LIBRARY } from '../src/data/guitarStructuredCurriculum';
import { CURRICULA, BANSURI_SCALES, PRACTICE_NODES_MAP, EAR_TRAINING_QUESTIONS } from '../src/data/curriculumData';
import { PRACTICEABLE_SKILLS_REGISTRY } from '../src/services/guitarProgressService';
import { InstrumentType } from '../src/types/vibex';

describe('Curriculum Data Integrity', () => {
  it('should have 11 structured guitar modules with valid lessons', () => {
    assert.strictEqual(GUITAR_MODULES.length, 11, 'Expected 11 guitar modules');
    
    const allLessonIds = new Set<string>();
    for (const mod of GUITAR_MODULES) {
      assert.ok(mod.id, 'Module must have an id');
      assert.ok(mod.title, 'Module must have a title');
      assert.ok(mod.moduleNumber >= 1 && mod.moduleNumber <= 11, 'Module number in valid range');
      assert.ok(mod.lessons.length > 0, `Module ${mod.id} must have lessons`);

      for (const lesson of mod.lessons) {
        assert.ok(lesson.id, `Lesson must have an id in module ${mod.id}`);
        assert.ok(!allLessonIds.has(lesson.id), `Duplicate lesson id found: ${lesson.id}`);
        allLessonIds.add(lesson.id);
        assert.ok(lesson.title, `Lesson ${lesson.id} must have a title`);
        assert.ok(lesson.durationMinutes > 0, `Lesson ${lesson.id} must have positive duration`);
        if (lesson.isImplemented) {
          assert.ok(lesson.steps.length > 0, `Implemented lesson ${lesson.id} must have steps`);
        }
      }
    }
  });

  it('should have complete curricula for all 4 supported instruments', () => {
    const requiredInstruments = ['guitar', 'keyboard', 'violin', 'bansuri'];
    for (const inst of requiredInstruments) {
      const curr = CURRICULA[inst];
      assert.ok(curr, `Missing curriculum for instrument: ${inst}`);
      assert.strictEqual(curr.instrument, inst);
      assert.ok(curr.displayName, `Display name missing for ${inst}`);
      assert.ok(curr.accentColor.startsWith('#'), `Accent color must be hex for ${inst}`);
      assert.ok(curr.levels.length >= 1, `Must have at least 1 level defined for ${inst}`);
      assert.ok(curr.focusAreas.length > 0, `Must have focus areas for ${inst}`);
    }
  });

  it('should validate Bansuri scales tuning frequencies', () => {
    assert.ok(BANSURI_SCALES.length >= 6, 'Expected at least 6 Bansuri scales');
    for (const scale of BANSURI_SCALES) {
      assert.ok(scale.id, 'Scale must have id');
      assert.ok(scale.name, 'Scale must have name');
      assert.ok(scale.baseFrequency >= 100 && scale.baseFrequency <= 1000, `Frequency out of range: ${scale.baseFrequency}`);
      assert.ok(scale.lengthInches > 0, 'Length must be positive');
    }
  });

  it('should validate all practiceable skills prerequisites exist in curriculum', () => {
    const allLessonIds = new Set(GUITAR_MODULES.flatMap((m) => m.lessons.map((l) => l.id)));
    
    assert.ok(PRACTICEABLE_SKILLS_REGISTRY.length > 0, 'Practice skills registry is empty');
    for (const skill of PRACTICEABLE_SKILLS_REGISTRY) {
      assert.ok(skill.id, 'Skill must have an id');
      assert.ok(skill.skillName, 'Skill must have a name');
      
      const idsToCheck = skill.prerequisiteLessonIds || (skill.prerequisiteLessonId ? [skill.prerequisiteLessonId] : []);
      assert.ok(idsToCheck.length > 0, `Skill ${skill.id} has no prerequisites`);
      for (const prereqId of idsToCheck) {
        assert.ok(allLessonIds.has(prereqId), `Prerequisite ${prereqId} for skill ${skill.id} not found in curriculum`);
      }
    }
  });

  it('should validate practice nodes and ear gym questions', () => {
    const instruments: InstrumentType[] = ['guitar', 'keyboard', 'violin', 'bansuri'];
    for (const inst of instruments) {
      const nodes = PRACTICE_NODES_MAP[inst];
      assert.ok(Array.isArray(nodes), `Practice nodes missing for ${inst}`);
      assert.ok(nodes.length > 0, `Practice nodes empty for ${inst}`);
    }

    assert.ok(EAR_TRAINING_QUESTIONS.length >= 3, 'Must have at least 3 ear training questions');
    for (const q of EAR_TRAINING_QUESTIONS) {
      assert.ok(q.id, 'Question must have id');
      assert.ok(q.prompt, 'Question must have prompt');
      assert.ok(q.options.length >= 2, 'Question must have at least 2 options');
      assert.ok(q.options.some((o) => o.isCorrect), 'Options must have at least one correct answer');
      assert.ok(q.targetFrequencies.length > 0, 'Target frequencies must not be empty');
    }
  });

  it('should validate guitar song library', () => {
    assert.ok(GUITAR_SONG_LIBRARY.length > 0, 'Song library must not be empty');
    for (const song of GUITAR_SONG_LIBRARY) {
      assert.ok(song.id, 'Song must have id');
      assert.ok(song.title, 'Song must have title');
      assert.ok(song.artist, 'Song must have artist');
      assert.ok(song.tempoBpm > 0, 'Song tempo must be positive');
      assert.ok(song.chords.length > 0, 'Song must have chords');
    }
  });
});
