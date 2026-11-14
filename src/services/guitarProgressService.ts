/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  LessonStatus,
  CompletedSkillRecord,
  SpeedLabRecord,
  PracticeSessionRecord,
  AchievementItem,
  PracticeSkillItem,
  PracticeSkillStatus,
} from '../types/guitarLessons';

const STORAGE_KEY_LESSON_PROGRESS = 'vibex_guitar_lesson_progress';
const STORAGE_KEY_ACTIVE_LESSON_STATE = 'vibex_guitar_active_lesson_state';
const STORAGE_KEY_ACTIVE_PRACTICE_STATE = 'vibex_guitar_active_practice_state';
const STORAGE_KEY_COMPLETED_SKILLS = 'vibex_guitar_completed_skills';
const STORAGE_KEY_SPEED_LAB_RECORDS = 'vibex_guitar_speed_lab_records';
const STORAGE_KEY_CHORD_SPEED_BESTS = 'vibex_guitar_chord_speed_bests';
const STORAGE_KEY_PRACTICE_SESSIONS = 'vibex_guitar_practice_sessions';
const STORAGE_KEY_ACHIEVEMENTS = 'vibex_guitar_achievements';
const STORAGE_KEY_PRACTICE_SKILL_STATS = 'vibex_guitar_practice_skill_stats';

export interface PracticeSkillRegistryItem {
  id: string;
  skillName: string;
  category: 'Technique' | 'Chords' | 'Rhythm' | 'Chord Changes' | 'Scales';
  description: string;
  prerequisiteLessonId?: string;
  prerequisiteLessonIds?: string[];
  isSpeedBased: boolean;
  defaultBpm?: number;
}

export const PRACTICEABLE_SKILLS_REGISTRY: PracticeSkillRegistryItem[] = [
  // 1. OPEN STRING PICKING (Introduced in Guitar Basics: Six Strings & First Sound)
  {
    id: 'open_strings_picking',
    skillName: 'Open String Picking',
    category: 'Technique',
    description: 'Clean picking across 6=Low E, 5=A, 4=D, 3=G, 2=B, 1=High E and reverse without looking.',
    prerequisiteLessonId: 'lesson_1_1',
    isSpeedBased: false,
    defaultBpm: 60,
  },
  // 2. PICK CONTROL (Introduced in Guitar Basics: Pick Grip & Picking Motion)
  {
    id: 'pick_control',
    skillName: 'Pick Control',
    category: 'Technique',
    description: 'Controlled downstroke, upstroke, down-up, and continuous picking motion with relaxed wrist.',
    prerequisiteLessonId: 'lesson_1_1',
    isSpeedBased: true,
    defaultBpm: 60,
  },
  // 3. FINGER PLACEMENT (Introduced in Guitar Basics: Left-Hand Position)
  {
    id: 'finger_placement',
    skillName: 'Finger Placement',
    category: 'Technique',
    description: 'Fingertip placement right behind the fret wire, curved knuckle arch, and thumb support.',
    prerequisiteLessonId: 'lesson_1_1',
    isSpeedBased: false,
    defaultBpm: 50,
  },
  // 4. FIRST FRETTED NOTES (Introduced in Lesson 1.6: Your First Fretted Notes)
  {
    id: 'first_fretted_notes',
    skillName: 'First Fretted Notes',
    category: 'Technique',
    description: 'Simple individual fretted notes with correct string, fret, and finger targeting without buzzing.',
    prerequisiteLessonId: 'lesson_1_6',
    isSpeedBased: false,
    defaultBpm: 50,
  },
  // 5. SPIDER WALK (Introduced in Finger Independence Module 3)
  {
    id: 'spider_walk',
    skillName: 'Spider Walk (1-2-3-4)',
    category: 'Technique',
    description: 'Chromatic finger independence across strings 6 to 1 and reverse at controlled tempos.',
    prerequisiteLessonId: 'lesson_3_1',
    isSpeedBased: true,
    defaultBpm: 50,
  },
  // D. BASIC CHORDS
  {
    id: 'e_minor_chord',
    skillName: 'E Minor Chord (Em)',
    category: 'Chords',
    description: 'Two-finger foundation chord with all six strings resonating openly (0 2 2 0 0 0).',
    prerequisiteLessonId: 'lesson_4_1',
    isSpeedBased: false,
  },
  {
    id: 'c_major_chord',
    skillName: 'C Major Chord',
    category: 'Chords',
    description: 'Fingers 1, 2, 3 diagonal arch, muted 6th string, and individual string clarity (X 3 2 0 1 0).',
    prerequisiteLessonId: 'lesson_4_2',
    isSpeedBased: false,
  },
  {
    id: 'g_major_chord',
    skillName: 'G Major Chord',
    category: 'Chords',
    description: 'Three-finger wide acoustic arch with resonant open treble strings (3 2 0 0 0 3).',
    prerequisiteLessonId: 'lesson_4_3',
    isSpeedBased: false,
  },
  {
    id: 'd_major_chord',
    skillName: 'D Major Chord',
    category: 'Chords',
    description: 'Top-4 strings triangle shape with open string 4 (D) bass root (X X 0 2 3 2).',
    prerequisiteLessonId: 'lesson_4_4',
    isSpeedBased: false,
  },
  {
    id: 'a_minor_chord',
    skillName: 'A Minor Chord (Am)',
    category: 'Chords',
    description: 'Relative minor voicing sharing finger anchors with C Major (X 0 2 2 1 0).',
    prerequisiteLessonId: 'lesson_4_7',
    isSpeedBased: false,
  },
  // E. CHORD SWITCHING
  {
    id: 'c_g_switching',
    skillName: 'C → G Chord Switching',
    category: 'Chord Changes',
    description: 'Rhythmic transition between C Major and G Major at steady pulse without pausing.',
    prerequisiteLessonIds: ['lesson_4_2', 'lesson_4_3'],
    isSpeedBased: true,
    defaultBpm: 50,
  },
  {
    id: 'g_d_switching',
    skillName: 'G → D Chord Switching',
    category: 'Chord Changes',
    description: 'Acoustic standard progression transition with compact finger lift and pivot.',
    prerequisiteLessonIds: ['lesson_4_3', 'lesson_4_4'],
    isSpeedBased: true,
    defaultBpm: 50,
  },
  // F. BASIC STRUMMING
  {
    id: 'basic_strumming',
    skillName: 'Basic Downstrokes & Upstrokes',
    category: 'Rhythm',
    description: 'Loose wrist pendulum motion with steady 4/4 downstrokes and upstrokes.',
    prerequisiteLessonId: 'lesson_1_7',
    isSpeedBased: true,
    defaultBpm: 60,
  },
  {
    id: 'folk_strumming',
    skillName: 'Folk Strumming (D-D-U-U-D)',
    category: 'Rhythm',
    description: 'Syncopated acoustic pendulum rhythm: 1, 2, & of 2, & of 3, 4.',
    prerequisiteLessonId: 'lesson_3_1',
    isSpeedBased: true,
    defaultBpm: 65,
  },
  // G. STRING SKIPPING & H. ALTERNATE PICKING
  {
    id: 'alternate_picking',
    skillName: 'Alternate Picking (Down-Up)',
    category: 'Technique',
    description: 'Strict alternating pick attack (↓ ↑ ↓ ↑) for speed and economy of motion.',
    prerequisiteLessonId: 'lesson_2_1',
    isSpeedBased: true,
    defaultBpm: 60,
  },
  // J. BASIC RHYTHM & TIMING
  {
    id: 'rhythm_timing_pulse',
    skillName: 'Metronome Pulse & Beat Awareness',
    category: 'Rhythm',
    description: 'Developing internal clock and locking pick attack with steady quarter-note metronome pulse.',
    prerequisiteLessonId: 'lesson_1_1',
    isSpeedBased: true,
    defaultBpm: 60,
  },
];

const INITIAL_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'first_step',
    title: 'First Step',
    description: 'Completed Lesson 1.1: Guitar Basics',
    isUnlocked: false,
    icon: 'Sparkles',
  },
  {
    id: 'first_chord',
    title: 'First Complete Chord',
    description: 'Learned and played your first complete guitar chord cleanly.',
    isUnlocked: false,
    icon: 'Trophy',
  },
  {
    id: 'clean_switcher',
    title: 'Clean Switcher',
    description: 'Completed 20+ clean chord switches in the 30-second Speed Lab.',
    isUnlocked: false,
    icon: 'Zap',
  },
  {
    id: 'rhythm_keeper',
    title: 'Rhythm Keeper',
    description: 'Maintained steady metronome pulse for a full exercise duration.',
    isUnlocked: false,
    icon: 'Activity',
  },
  {
    id: 'first_song',
    title: 'First Song Jam',
    description: 'Completed your first song accompaniment practice in the Song Studio.',
    isUnlocked: false,
    icon: 'Music',
  },
  {
    id: '7_day_streak',
    title: '7-Day Streak',
    description: 'Maintained consistent daily guitar practice for 7 consecutive days.',
    isUnlocked: true,
    unlockedDate: new Date().toISOString(),
    icon: 'Flame',
  },
];

export class GuitarProgressService {
  private static instance: GuitarProgressService;

  private constructor() {}

  public static getInstance(): GuitarProgressService {
    if (!GuitarProgressService.instance) {
      GuitarProgressService.instance = new GuitarProgressService();
    }
    return GuitarProgressService.instance;
  }

  // ==========================================
  // LESSON STATUS PERSISTENCE
  // ==========================================
  public getActiveLessonState(): {
    lessonId: string;
    stepIndex: number;
    currentStepIndex: number;
    stepLabel: string;
    lessonStatus: LessonStatus;
    lastUpdated: string;
  } | null {
    if (typeof window === 'undefined') return null;
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ACTIVE_LESSON_STATE);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return null;
  }

  public saveActiveLessonState(lessonId: string, stepIndex: number, stepLabel: string): void {
    if (typeof window === 'undefined') return;
    try {
      const state = {
        lessonId,
        stepIndex,
        currentStepIndex: stepIndex,
        stepLabel,
        lessonStatus: this.getLessonStatus(lessonId),
        lastUpdated: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY_ACTIVE_LESSON_STATE, JSON.stringify(state));
      window.dispatchEvent(new Event('storage'));
    } catch {
      // ignore
    }
  }

  public clearActiveLessonState(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY_ACTIVE_LESSON_STATE);
    window.dispatchEvent(new Event('storage'));
  }

  // ==========================================
  // ACTIVE PRACTICE STATE
  // ==========================================
  public getActivePracticeState(): {
    title: string;
    duration: number;
    exercises: any[];
    currentExerciseIndex: number;
    currentRound: number;
    currentStage?: string;
    lastUpdated: string;
  } | null {
    if (typeof window === 'undefined') return null;
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ACTIVE_PRACTICE_STATE);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return null;
  }

  public saveActivePracticeState(
    title: string,
    duration: number,
    exercises: any[],
    currentExerciseIndex: number,
    currentRound: number,
    currentStage?: string
  ): void {
    if (typeof window === 'undefined') return;
    try {
      const state = {
        title,
        duration,
        exercises,
        currentExerciseIndex,
        currentRound,
        currentStage,
        lastUpdated: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY_ACTIVE_PRACTICE_STATE, JSON.stringify(state));
    } catch {
      // ignore
    }
  }

  public clearActivePracticeState(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY_ACTIVE_PRACTICE_STATE);
  }

  public getLessonStatus(lessonId: string): LessonStatus {
    if (typeof window === 'undefined') return 'not_started';
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LESSON_PROGRESS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed[lessonId]) return parsed[lessonId];
      }
    } catch {
      // fallback
    }
    return 'not_started';
  }

  public setLessonStatus(lessonId: string, status: LessonStatus): void {
    if (typeof window === 'undefined') return;
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LESSON_PROGRESS);
      const parsed = saved ? JSON.parse(saved) : {};
      parsed[lessonId] = status;
      localStorage.setItem(STORAGE_KEY_LESSON_PROGRESS, JSON.stringify(parsed));
      window.dispatchEvent(new Event('storage'));
    } catch {
      // ignore
    }
  }

  public markLessonStarted(lessonId: string): void {
    const current = this.getLessonStatus(lessonId);
    if (current === 'not_started') {
      this.setLessonStatus(lessonId, 'in_progress');
    }
  }

  public markLessonCompleted(
    lessonId: string,
    skillData?: {
      skillName: string;
      category: 'Chords' | 'Technique' | 'Scales' | 'Rhythm' | 'Chord Changes';
      defaultBpm: number;
    }
  ): void {
    this.setLessonStatus(lessonId, 'completed');

    if (lessonId === 'lesson_1_1') {
      this.unlockAchievement('first_step');
    }

    if (skillData) {
      const skills = this.getCompletedSkills();
      const existingIdx = skills.findIndex((s) => s.skillName === skillData.skillName);

      const now = new Date().toISOString();
      if (existingIdx >= 0) {
        skills[existingIdx].lastPracticedDate = now;
        skills[existingIdx].practiceCount += 1;
      } else {
        const newSkill: CompletedSkillRecord = {
          id: `skill_${Date.now()}`,
          skillName: skillData.skillName,
          category: skillData.category,
          completedDate: now,
          lastPracticedDate: now,
          practiceCount: 1,
          bestBpm: skillData.defaultBpm,
          accuracy: 90,
          isMastered: false,
        };
        skills.push(newSkill);
      }
      this.persistCompletedSkills(skills);

      // Unlock First Chord achievement if a chord was learned
      if (skillData.category === 'Chords') {
        this.unlockAchievement('first_chord');
      }
    }
  }

  public markLessonMastered(lessonId: string): void {
    this.setLessonStatus(lessonId, 'mastered');
  }

  public getCompletedLessonsCount(): number {
    if (typeof window === 'undefined') return 0;
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LESSON_PROGRESS);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Object.values(parsed).filter((s) => s === 'completed' || s === 'mastered').length;
      }
    } catch {
      // ignore
    }
    return 0;
  }

  // ==========================================
  // MY SKILLS (PRACTICEABLE SKILLS & HONEST STATUS)
  // ==========================================
  public getPracticeSkills(): PracticeSkillItem[] {
    const rawStatsStr = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY_PRACTICE_SKILL_STATS) : null;
    let statsMap: Record<string, { practiceCount: number; lastPracticedDate?: string; bestBpm?: number }> = {};
    try {
      if (rawStatsStr) statsMap = JSON.parse(rawStatsStr);
    } catch {
      statsMap = {};
    }

    return PRACTICEABLE_SKILLS_REGISTRY.map((reg) => {
      let isLessonComplete = false;
      if (reg.prerequisiteLessonIds && reg.prerequisiteLessonIds.length > 0) {
        isLessonComplete = reg.prerequisiteLessonIds.every((id) => {
          const s = this.getLessonStatus(id);
          return s === 'completed' || s === 'mastered';
        });
      } else if (reg.prerequisiteLessonId) {
        const lessonStatus = this.getLessonStatus(reg.prerequisiteLessonId);
        isLessonComplete = lessonStatus === 'completed' || lessonStatus === 'mastered';
      }

      const stat = statsMap[reg.id] || { practiceCount: 0 };

      let status: PracticeSkillStatus = 'NOT_LEARNED';
      if (isLessonComplete) {
        if (stat.practiceCount === 0) {
          status = 'LEARNED';
        } else if (stat.practiceCount < 4) {
          status = 'PRACTICING';
        } else if (stat.practiceCount < 8) {
          status = 'IMPROVING';
        } else {
          status = 'MASTERED';
        }
      }

      return {
        id: reg.id,
        skillName: reg.skillName,
        category: reg.category,
        description: reg.description,
        status,
        prerequisiteLessonId: reg.prerequisiteLessonId || reg.prerequisiteLessonIds?.[0] || '',
        learnedDate: isLessonComplete ? new Date().toISOString() : undefined,
        lastPracticedDate: stat.lastPracticedDate,
        practiceCount: stat.practiceCount,
        bestBpm: stat.bestBpm || reg.defaultBpm,
        isSpeedBased: reg.isSpeedBased,
      };
    });
  }

  public recordPracticeSkill(skillId: string, durationMinutes: number, bpm?: number, reps?: number): void {
    if (typeof window === 'undefined') return;
    try {
      const rawStatsStr = localStorage.getItem(STORAGE_KEY_PRACTICE_SKILL_STATS);
      let statsMap: Record<string, { practiceCount: number; lastPracticedDate?: string; bestBpm?: number }> = {};
      if (rawStatsStr) {
        statsMap = JSON.parse(rawStatsStr);
      }

      const current = statsMap[skillId] || { practiceCount: 0 };
      const reg = PRACTICEABLE_SKILLS_REGISTRY.find((r) => r.id === skillId);
      const newCount = current.practiceCount + 1;
      const newBestBpm = bpm ? Math.max(current.bestBpm || 0, bpm) : current.bestBpm;

      statsMap[skillId] = {
        practiceCount: newCount,
        lastPracticedDate: new Date().toISOString(),
        bestBpm: newBestBpm,
      };

      localStorage.setItem(STORAGE_KEY_PRACTICE_SKILL_STATS, JSON.stringify(statsMap));

      // Record to practice session log
      this.recordPracticeSession({
        exerciseName: reg?.skillName || skillId,
        category: (reg?.category as any) || 'Technique',
        durationMinutes,
        bpm: bpm || reg?.defaultBpm,
        cleanRepetitions: reps,
      });
    } catch {
      // ignore
    }
  }

  // ==========================================
  // COMPLETED SKILLS IN PRACTICE
  // ==========================================
  public getCompletedSkills(): CompletedSkillRecord[] {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem(STORAGE_KEY_COMPLETED_SKILLS);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return [];
  }

  private persistCompletedSkills(skills: CompletedSkillRecord[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY_COMPLETED_SKILLS, JSON.stringify(skills));
    } catch {
      // ignore
    }
  }

  public recordSkillPractice(skillName: string, bpm: number, accuracy: number): void {
    const skills = this.getCompletedSkills();
    const target = skills.find((s) => s.skillName === skillName);
    if (target) {
      target.lastPracticedDate = new Date().toISOString();
      target.practiceCount += 1;
      target.bestBpm = Math.max(target.bestBpm, bpm);
      target.accuracy = Math.round((target.accuracy + accuracy) / 2);
      if (target.practiceCount >= 8 && target.accuracy >= 90) {
        target.isMastered = true;
      }
      this.persistCompletedSkills(skills);
    }

    // Also record into real practice history
    this.recordPracticeSession({
      exerciseName: `${skillName} Practice`,
      category: target?.category === 'Chords' ? 'Chords' : 'Technique',
      durationMinutes: 5,
      bpm,
      cleanRepetitions: Math.round(bpm * 0.4),
    });
  }

  // ==========================================
  // REAL PRACTICE SESSIONS & HISTORY
  // ==========================================
  public getPracticeSessions(): PracticeSessionRecord[] {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PRACTICE_SESSIONS);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [];
  }

  public recordPracticeSession(
    session: Omit<PracticeSessionRecord, 'id' | 'timestamp'>
  ): PracticeSessionRecord {
    const list = this.getPracticeSessions();
    const newRecord: PracticeSessionRecord = {
      ...session,
      id: `ps_${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    list.unshift(newRecord);
    if (list.length > 50) list.pop();
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY_PRACTICE_SESSIONS, JSON.stringify(list));
      } catch {
        // ignore
      }
    }
    return newRecord;
  }

  public getPracticeMinutesToday(): number {
    const sessions = this.getPracticeSessions();
    const today = new Date().toDateString();
    return sessions
      .filter((s) => new Date(s.timestamp).toDateString() === today)
      .reduce((sum, s) => sum + s.durationMinutes, 0);
  }

  // ==========================================
  // ACHIEVEMENTS
  // ==========================================
  public getAchievements(): AchievementItem[] {
    if (typeof window === 'undefined') return INITIAL_ACHIEVEMENTS;
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ACHIEVEMENTS);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return INITIAL_ACHIEVEMENTS;
  }

  public unlockAchievement(id: string): void {
    const achievements = this.getAchievements();
    const target = achievements.find((a) => a.id === id);
    if (target && !target.isUnlocked) {
      target.isUnlocked = true;
      target.unlockedDate = new Date().toISOString();
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem(STORAGE_KEY_ACHIEVEMENTS, JSON.stringify(achievements));
        } catch {
          // ignore
        }
      }
    }
  }

  // ==========================================
  // SPEED LAB RECORDS
  // ==========================================
  public getSpeedLabHistory(): SpeedLabRecord[] {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SPEED_LAB_RECORDS);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [];
  }

  public recordSpeedLabAttempt(record: SpeedLabRecord): void {
    const list = this.getSpeedLabHistory();
    list.unshift(record);
    if (list.length > 30) list.pop();
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY_SPEED_LAB_RECORDS, JSON.stringify(list));
    }

    if (record.cleanRepetitions >= 20) {
      this.unlockAchievement('clean_switcher');
    }

    // Also record in practice sessions history
    this.recordPracticeSession({
      exerciseName: record.exerciseName,
      category: 'Speed Lab',
      durationMinutes: Math.max(1, Math.round(record.durationSeconds / 60)),
      bpm: record.bpm,
      cleanRepetitions: record.cleanRepetitions,
    });
  }

  public getChordSpeedBest(pair: string): number {
    if (typeof window === 'undefined') return 0;
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CHORD_SPEED_BESTS);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed[pair] || 0;
      }
    } catch {
      // fallback
    }
    return 0;
  }

  public recordChordSpeed(pair: string, count: number): void {
    if (typeof window === 'undefined') return;
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CHORD_SPEED_BESTS);
      const parsed = saved ? JSON.parse(saved) : {};
      const current = parsed[pair] || 0;
      if (count > current) {
        parsed[pair] = count;
        localStorage.setItem(STORAGE_KEY_CHORD_SPEED_BESTS, JSON.stringify(parsed));
      }
    } catch {
      // ignore
    }
  }
}

