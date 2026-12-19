/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  VIOLIN_CURRICULUM_40,
  VIOLIN_FINAL_ACHIEVEMENT,
  VIOLIN_STAGES,
  getViolinCurriculumLesson,
} from '../src/data/violinCurriculum40';
import { VIOLIN_VALLEY_CONFIG } from '../src/data/kingdoms/violinValleyData';
import { resolveContinuousWorldMap } from '../src/services/mapLessonResolver';
import {
  getDefaultAudition40State,
  getDefaultViolinLessonState,
  isAudition40ReadyForMasterAward,
} from '../src/services/violinLessonProgressStore';

const EXPECTED_40_TITLES = [
  'The Instrument and Posture',
  'Tuning and Open Strings',
  'Straight Bowing and Bow Control',
  'Reading the Staff and First Rhythms',
  'First Finger and A/D Pattern',
  'Fingers 2–3 and First Scale',
  'Detache and String Crossings',
  'Slurs and Legato',
  'Staccato and Rhythm Patterns',
  'First Complete Piece and Review',
  'Introduction to Third Position',
  'Shifting First to Third',
  'Vibrato Basics',
  'Double Stops',
  'Martele',
  'Spiccato',
  'Sautille',
  'Harmonics and Tone Color',
  'Two-Octave Scales and Arpeggios',
  'Intermediate Piece and Review',
  'Second Position',
  'Fourth and Fifth Positions',
  'Ricochet',
  'Colle',
  'Bariolage',
  'Advanced Double Stops',
  'Three-Octave Scales',
  'Trills and Ornamentation',
  'Tone, Dynamics and Phrasing',
  'Advanced Piece and Performance Review',
  'Up-Bow Staccato',
  'Flying Staccato',
  'Left-Hand Pizzicato',
  'Tenths and Extended Double Stops',
  'Sixth and Seventh Positions',
  'Advanced Harmonics',
  'Kreutzer and Sevcik Etudes',
  'Concerto Movement Study',
  'Orchestral Excerpts',
  'Performance and Audition Preparation',
];

describe('VIBEX Violin Valley — Complete 40-Lesson Curriculum', () => {
  it('contains all 40 lessons with exact titles from violin_lessons_1_40.pdf', () => {
    assert.strictEqual(VIOLIN_CURRICULUM_40.length, 40);
    assert.strictEqual(VIOLIN_VALLEY_CONFIG.lessons.length, 40);

    EXPECTED_40_TITLES.forEach((expectedTitle, idx) => {
      const num = idx + 1;
      const cur = getViolinCurriculumLesson(num);
      const mapLesson = VIOLIN_VALLEY_CONFIG.lessons[idx];
      assert.strictEqual(cur.lessonNumber, num);
      assert.strictEqual(cur.id, `vv_${String(num).padStart(2, '0')}`);
      assert.strictEqual(cur.title, expectedTitle);
      assert.strictEqual(mapLesson.title, expectedTitle);
      assert.ok(cur.goal.length > 10, `Lesson ${num} must define a goal`);
      assert.ok(cur.notationTrack.length > 10, `Lesson ${num} must define a notationTrack`);
      assert.ok(cur.earTrack.length > 10, `Lesson ${num} must define an earTrack`);
      assert.strictEqual(cur.exercises.length, 4, `Lesson ${num} must define 4 core exercises`);
      assert.ok(cur.passTest.length > 10, `Lesson ${num} must define a passTest`);
      assert.ok(cur.estimatedTime.length > 3, `Lesson ${num} must define estimatedTime`);
      assert.ok(cur.commonMistakes.length >= 1, `Lesson ${num} must define common mistakes`);
      assert.ok(cur.staffNotes.length >= 3, `Lesson ${num} must define playable staffNotes`);
    });
  });

  it('organizes the 40 lessons into 4 continuous stages with exact names and subtitles', () => {
    assert.strictEqual(VIOLIN_STAGES.length, 4);
    assert.strictEqual(VIOLIN_STAGES[0].title, 'STAGE 1 – BEGINNER FOUNDATIONS');
    assert.strictEqual(VIOLIN_STAGES[0].subtitle, 'Discover your violin and learn your first notes.');
    assert.deepStrictEqual([VIOLIN_STAGES[0].startLesson, VIOLIN_STAGES[0].endLesson], [1, 10]);

    assert.strictEqual(VIOLIN_STAGES[1].title, 'STAGE 2 – INTERMEDIATE TECHNIQUE');
    assert.strictEqual(VIOLIN_STAGES[1].subtitle, 'Build control, expression and confidence.');
    assert.deepStrictEqual([VIOLIN_STAGES[1].startLesson, VIOLIN_STAGES[1].endLesson], [11, 20]);

    assert.strictEqual(VIOLIN_STAGES[2].title, 'STAGE 3 – ADVANCED TECHNIQUE');
    assert.strictEqual(
      VIOLIN_STAGES[2].subtitle,
      'Develop advanced bowing, shifting and musical expression.'
    );
    assert.deepStrictEqual([VIOLIN_STAGES[2].startLesson, VIOLIN_STAGES[2].endLesson], [21, 30]);

    assert.strictEqual(VIOLIN_STAGES[3].title, 'STAGE 4 – PROFESSIONAL PREPARATION');
    assert.strictEqual(
      VIOLIN_STAGES[3].subtitle,
      'Prepare for advanced performance and auditions.'
    );
    assert.deepStrictEqual([VIOLIN_STAGES[3].startLesson, VIOLIN_STAGES[3].endLesson], [31, 40]);
  });

  it('resolves all 40 Violin Valley map nodes cleanly along the continuous adventure map', () => {
    const resolved = resolveContinuousWorldMap('violin');
    assert.strictEqual(resolved.nodes.length, 40);
    assert.strictEqual(resolved.nodes[0].lesson.id, 'vv_01');
    assert.strictEqual(resolved.nodes[39].lesson.id, 'vv_40');
    assert.strictEqual(resolved.nodes[39].lesson.isFinalPerformance, true);
  });

  it('strictly gates Lesson 40 VIBEX – VIOLIN PERFORMANCE MASTER award behind full audition completion', () => {
    assert.strictEqual(VIOLIN_FINAL_ACHIEVEMENT.title, 'VIBEX – VIOLIN PERFORMANCE MASTER');

    const freshLesson = getDefaultViolinLessonState('vv_40');
    const freshAudition = getDefaultAudition40State();
    const initialGate = isAudition40ReadyForMasterAward(freshLesson, freshAudition);
    assert.strictEqual(initialGate.ready, false, 'Opening Lesson 40 alone must NOT award master achievement');
    assert.strictEqual(initialGate.missing.length, 4);

    // Complete all 4 exercises + 4 programme items with bowings + mock audition + 4 review criteria
    const completedLesson = {
      ...freshLesson,
      checkedExercises: [true, true, true, true] as [boolean, boolean, boolean, boolean],
      passTestConfirmed: true,
    };
    const completedAudition = {
      ...freshAudition,
      programme: freshAudition.programme.map((p) => ({ ...p, ready: true })),
      mockAuditionRecorded: true,
      review: {
        intonation: { score: 5, note: 'Pure rings in 3rd-7th positions' },
        tone: { score: 5, note: 'Even Sound Highway contact point' },
        rhythm: { score: 5, note: 'Rock-solid metronome pulse' },
        stagePresence: { score: 5, note: 'Confident bow & poise' },
      },
    };
    const finalGate = isAudition40ReadyForMasterAward(completedLesson, completedAudition);
    assert.strictEqual(finalGate.ready, true);
    assert.strictEqual(finalGate.missing.length, 0);
  });

  it('removes Learn/Practice tabs and renders one continuous fingerboard-first Violin lesson with note info and honest mic check', () => {
    const viewSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/lessons/ViolinInteractiveLessonView.tsx'),
      'utf8'
    );
    assert.doesNotMatch(viewSrc, /violin-tab-learn|violin-tab-practice/, 'Learn/Practice tabs must be completely removed');
    assert.match(viewSrc, /violin-continuous-lesson/);
    assert.match(viewSrc, /violin-note-info/);
    assert.match(viewSrc, /violin-target-note-label/);
    assert.match(viewSrc, /violin-next-btn/);
    assert.match(viewSrc, /ViolinTeachingBoard/);
    assert.match(viewSrc, /ViolinMiniStaff/);
    assert.match(viewSrc, /getUserMedia/);
    assert.match(viewSrc, /detectPitchYIN/);
    assert.match(viewSrc, /violin-lesson40-audition-studio/);
    assert.match(viewSrc, /violin-master-award-card/);

    const boardSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/lessons/ViolinTeachingBoard.tsx'),
      'utf8'
    );
    assert.match(boardSrc, /Math\.pow\(2, -s \/ 12\)/, 'Finger positions must follow acoustic string length');
    assert.match(boardSrc, /#38BDF8/, 'Open string (0) uses blue marker');
    assert.match(boardSrc, /#8B5CF6/, 'Stopped finger (1-4) uses purple marker');
    assert.match(boardSrc, /#FACC15/, 'Selected string uses yellow/gold highlight');
  });
});
