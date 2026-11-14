import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { GuitarProgressService } from '../src/services/guitarProgressService';

describe('GuitarProgressService Unit Tests', () => {
  // In-memory mock for localStorage and window.dispatchEvent
  const mockStorage = new Map<string, string>();

  beforeEach(() => {
    mockStorage.clear();
    (global as any).window = {
      dispatchEvent: () => true,
    };
    (global as any).localStorage = {
      getItem: (k: string) => mockStorage.get(k) || null,
      setItem: (k: string, v: string) => mockStorage.set(k, v),
      removeItem: (k: string) => mockStorage.delete(k),
      clear: () => mockStorage.clear(),
    };
  });

  it('should initialize as singleton instance', () => {
    const s1 = GuitarProgressService.getInstance();
    const s2 = GuitarProgressService.getInstance();
    assert.strictEqual(s1, s2);
  });

  it('should manage lesson status lifecycle', () => {
    const service = GuitarProgressService.getInstance();
    
    // Default status
    assert.strictEqual(service.getLessonStatus('lesson_1_1'), 'not_started');

    // Start lesson
    service.markLessonStarted('lesson_1_1');
    assert.strictEqual(service.getLessonStatus('lesson_1_1'), 'in_progress');

    // Complete lesson
    service.markLessonCompleted('lesson_1_1');
    assert.strictEqual(service.getLessonStatus('lesson_1_1'), 'completed');

    // Master lesson
    service.markLessonMastered('lesson_1_1');
    assert.strictEqual(service.getLessonStatus('lesson_1_1'), 'mastered');

    assert.strictEqual(service.getCompletedLessonsCount(), 1);
  });

  it('should save, read, and clear active lesson state', () => {
    const service = GuitarProgressService.getInstance();

    assert.strictEqual(service.getActiveLessonState(), null);

    service.saveActiveLessonState('lesson_1_1', 3, 'Step 4 of 8');
    const state = service.getActiveLessonState();
    assert.ok(state);
    assert.strictEqual(state.lessonId, 'lesson_1_1');
    assert.strictEqual(state.stepIndex, 3);
    assert.strictEqual(state.stepLabel, 'Step 4 of 8');

    service.clearActiveLessonState();
    assert.strictEqual(service.getActiveLessonState(), null);
  });

  it('should save, read, and clear active practice state', () => {
    const service = GuitarProgressService.getInstance();

    assert.strictEqual(service.getActivePracticeState(), null);

    const mockExercises = [{ id: 'ex-1', title: 'Open E Plucking' }];
    service.saveActivePracticeState('Technique Warmup', 15, mockExercises, 0, 1, 'demonstrate');

    const state = service.getActivePracticeState();
    assert.ok(state);
    assert.strictEqual(state.title, 'Technique Warmup');
    assert.strictEqual(state.duration, 15);
    assert.strictEqual(state.currentRound, 1);
    assert.strictEqual(state.currentStage, 'demonstrate');

    service.clearActivePracticeState();
    assert.strictEqual(service.getActivePracticeState(), null);
  });

  it('should correctly evaluate practice skills status based on prerequisites and practice stats', () => {
    const service = GuitarProgressService.getInstance();

    // Initially, when no lessons are completed, skills should be NOT_LEARNED
    const initialSkills = service.getPracticeSkills();
    const openPicking = initialSkills.find((s) => s.id === 'open_strings_picking');
    assert.ok(openPicking);
    assert.strictEqual(openPicking.status, 'NOT_LEARNED');

    // Complete lesson_1_1 (prerequisite for open_strings_picking)
    service.markLessonCompleted('lesson_1_1');

    const updatedSkills = service.getPracticeSkills();
    const learnedPicking = updatedSkills.find((s) => s.id === 'open_strings_picking');
    assert.ok(learnedPicking);
    assert.strictEqual(learnedPicking.status, 'LEARNED');

    // Practice skill 3 times -> should become PRACTICING
    service.recordPracticeSkill('open_strings_picking', 5, 60, 10);
    service.recordPracticeSkill('open_strings_picking', 5, 65, 12);
    service.recordPracticeSkill('open_strings_picking', 5, 70, 15);
    const practicingSkill = service.getPracticeSkills().find((s) => s.id === 'open_strings_picking');
    assert.ok(practicingSkill);
    assert.strictEqual(practicingSkill.status, 'PRACTICING');
    assert.strictEqual(practicingSkill.practiceCount, 3);
  });

  it('should unlock first_step achievement on completing lesson 1.1', () => {
    const service = GuitarProgressService.getInstance();
    service.markLessonCompleted('lesson_1_1');

    const achievements = service.getAchievements();
    const firstStep = achievements.find((a) => a.id === 'first_step');
    assert.ok(firstStep);
    assert.strictEqual(firstStep.isUnlocked, true);
    assert.ok(firstStep.unlockedDate);
  });

  it('should record speed lab tests and update personal bests', () => {
    const service = GuitarProgressService.getInstance();

    service.recordSpeedLabAttempt({
      exerciseId: 'spider_walk',
      exerciseName: 'Spider Walk 1-2-3-4',
      date: new Date().toISOString(),
      durationSeconds: 60,
      bpm: 65,
      cleanRepetitions: 22,
      accuracy: 92,
    });

    const history = service.getSpeedLabHistory();
    assert.strictEqual(history.length, 1);
    assert.strictEqual(history[0].exerciseName, 'Spider Walk 1-2-3-4');

    // Update chord switches
    service.recordChordSpeed('C-G', 28);
    assert.strictEqual(service.getChordSpeedBest('C-G'), 28);

    // Faster record should update
    service.recordChordSpeed('C-G', 34);
    assert.strictEqual(service.getChordSpeedBest('C-G'), 34);

    // Slower record should not overwrite personal best
    service.recordChordSpeed('C-G', 30);
    assert.strictEqual(service.getChordSpeedBest('C-G'), 34);
  });
});
