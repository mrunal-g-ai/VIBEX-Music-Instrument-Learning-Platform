/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Complete Guitar Kingdom Curriculum:
 * - Stage 1 (Beginner): Lessons 1–10 in full detail
 * - Stage 2 (Intermediate): Lessons 11–20 in full detail + Intermediate Milestone Checklist
 * - Stage 3 (Advanced): Lessons 21–28 continuation
 */

import { NoteGuide } from '../types/vibex';

export interface GuitarExercise {
  id: string;
  title: string;
  instruction: string;
  tempoBpm?: number;
  tabLines?: string[];
  songChoices?: string[];
  notationNote?: string;
  notes: NoteGuide[];
}

export interface GuitarDetailedLesson {
  lessonNumber: number;
  id: string;
  stage: 'beginner' | 'intermediate' | 'advanced' | 'mastery' | 'artist';
  title: string;
  objective: string;
  teach: string[];
  commonMistakes: string[];
  exercises: GuitarExercise[];
  completionTest: string;
}

export interface GuitarStageRoadmap {
  stageNumber: 1 | 2 | 3 | 4 | 5;
  name: string;
  goal: string;
  topics: string[];
}

export const INTERMEDIATE_MILESTONE_CHECKLIST: string[] = [
  'Play all open chords and common seventh chords cleanly.',
  'Change chords in time at 70–80 BPM.',
  'Play major and minor barre chords across the neck.',
  'Use all five pentatonic positions.',
  'Play a one-octave major scale in several keys.',
  'Fingerpick a simple pattern with an independent thumb.',
  'Learn a short melody by ear.',
  'Improvise over a 12-bar blues without stopping.',
  'Perform at least three complete songs.',
];

export const ADVANCED_MILESTONE_CHECKLIST: string[] = [
  'Play all seven modes and use them musically.',
  'Outline chord changes with arpeggios.',
  'Bend in tune and sustain controlled vibrato.',
  'Play clean legato and basic sweep picking.',
  'Tap a simple phrase cleanly.',
  'Perform a chord melody arrangement.',
  'Reharmonise a melody.',
  'Transcribe a short solo by ear.',
  'Perform a complete programme from memory.',
  'Record and evaluate your own playing.',
];

export const MASTERY_MILESTONE_CHECKLIST: string[] = [
  'Improvise convincingly over diatonic and borrowed harmony.',
  'Use economy, alternate, sweep, and hybrid picking appropriately.',
  'Play comfortably in odd meters and polyrhythms.',
  'Shape a deliberate tone for different musical situations.',
  'Record, edit, and mix your own guitar parts.',
  'Perform and communicate effectively with other musicians.',
  'Transcribe complex music by ear.',
  'Compose and arrange complete pieces.',
  'Perform a polished programme from memory.',
  'Explain your musical choices clearly.',
];

export const FINAL_ARTIST_MILESTONE_CHECKLIST: string[] = [
  'Perform full solo guitar arrangements.',
  'Play string-skipping, legato, tapping, and sweep lines cleanly.',
  'Comp convincingly through jazz standards.',
  'Use outside playing with clear resolution.',
  'Navigate odd meters and metric shifts.',
  'Record professional-quality guitar parts.',
  'Teach and explain concepts clearly.',
  'Transcribe complex music by ear.',
  'Compose and arrange original work.',
  'Present a finished portfolio or performance.',
];

const GUITAR_STRING_BASE = [82.41, 110.0, 146.83, 196.0, 246.94, 329.63]; // 6=E2, 5=A2, 4=D3, 3=G3, 2=B3, 1=E4
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const OPEN_MIDI = [40, 45, 50, 55, 59, 64];

function noteAt(
  id: string,
  stringIndex: number,
  fret: number,
  finger: number,
  startTimeMs: number,
  durationMs = 650
): NoteGuide {
  const midi = OPEN_MIDI[stringIndex] + fret;
  const name = `${NOTE_NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`;
  const frequency = Number((GUITAR_STRING_BASE[stringIndex] * Math.pow(2, fret / 12)).toFixed(2));
  return { id, name, frequency, durationMs, stringIndex, fret, finger, startTimeMs };
}

export const GUITAR_STAGE_ROADMAPS: GuitarStageRoadmap[] = [
  {
    stageNumber: 1,
    name: 'Stage 1 – Beginner',
    goal: 'Build habits and basic control.',
    topics: [
      'Guitar parts, posture, hand positions',
      'Tuning and string names',
      'Finger numbers, fret numbers, tab reading',
      'Open chords: Em, Am, E, A, D, G, C',
      'Strumming: quarter notes, eighth notes, down-up patterns',
      'Chord changes with a metronome',
      'Rhythm: 4/4, 3/4, rests, dynamics',
      'Easy songs using 2–4 chords',
      'Simple riffs and single-note melodies',
      'Alternate picking and palm muting',
      'Intro to fingerpicking',
    ],
  },
  {
    stageNumber: 2,
    name: 'Stage 2 – Intermediate',
    goal: 'Play full songs and understand the neck.',
    topics: [
      'Rhythm development: sixteenth notes and syncopation',
      'Seventh chords and blues harmony',
      '12-bar blues and shuffle feel',
      'Major scale and musical keys',
      'Minor pentatonic scale in five positions',
      'CAGED and barre chord fluency',
      'Chord extensions: sus, add9, slash chords',
      'Fingerstyle independence and Travis picking',
      'Ear training and learning songs by ear',
      'Improvisation, phrasing, and intermediate milestone',
    ],
  },
  {
    stageNumber: 3,
    name: 'ADVANCED GUITAR – Master the Instrument',
    goal: 'Explore advanced techniques, musical expression, improvisation and performance.',
    topics: [
      'Modes and the major scale across the neck',
      'Arpeggios and chord-tone soloing',
      'Bending, vibrato, and legato',
      'Sweep picking',
      'Tapping',
      'Chord melody and advanced fingerstyle',
      'Advanced harmony and reharmonisation',
      'Arrangement and composition',
      'Transcription and style study',
      'Performance, recording, and final assessment',
    ],
  },
  {
    stageNumber: 4,
    name: "GUITAR MASTERY – The Artist's Journey",
    goal: 'Master your sound, create original music, collaborate and perform.',
    topics: [
      'Advanced improvisation and modal interchange',
      'Economy picking and advanced arpeggios',
      'Hybrid picking',
      'Odd meters, polyrhythms, and groove',
      'Tone, gear, and signal chain',
      'Home recording and production',
      'Playing in a band and collaboration',
      'Advanced transcription and style study',
      'Composition and EP project',
      'Final recital and master assessment',
    ],
  },
  {
    stageNumber: 5,
    name: 'PROFESSIONAL ARTIST – The Guitar Mastery Journey',
    goal: 'Develop your musical identity. Create, teach, record and perform.',
    topics: [
      'Advanced solo guitar and chord melody',
      'String skipping',
      'Advanced legato and two-hand tapping',
      'Advanced sweep and arpeggio sequences',
      'Jazz comping and advanced voicings',
      'Outside playing and altered harmony',
      'Metric modulation and advanced rhythm',
      'Session and studio musicianship',
      'Teaching, clinics, and content creation',
      'Capstone — Portfolio, album, or recital',
    ],
  },
];

export const GUITAR_DETAILED_LESSONS: GuitarDetailedLesson[] = [
  // ================= STAGE 1: BEGINNER (1–10) =================
  {
    lessonNumber: 1,
    id: 'gg_01',
    stage: 'beginner',
    title: 'Lesson 1: Guitar Foundations',
    objective: 'Hold the guitar correctly, tune all six strings, and play each open string cleanly.',
    teach: [
      'Parts: body, neck, headstock, tuning pegs, nut, frets, fretboard, bridge, soundhole or pickups.',
      'String numbers: 6th is the thickest low E; 1st is the thinnest high E.',
      'Standard tuning: E–A–D–G–B–E from thickest to thinnest.',
      'Posture: Sit on the front half of a firm chair, back straight, guitar on the right thigh, neck angled slightly upward.',
    ],
    commonMistakes: ['Slumping', 'Letting the neck point down', 'Turning tuning pegs too fast', 'Plucking too hard'],
    exercises: [
      {
        id: 'l1_ex1',
        title: 'Name Each Guitar Part',
        instruction: 'Name each part while pointing to it: body, neck, headstock, tuning pegs, nut, frets, fretboard, bridge, soundhole/pickups.',
        notes: [0, 1, 2, 3, 4, 5].map((s, i) => noteAt(`l1-1-${s}`, s, 0, 0, i * 650)),
      },
      {
        id: 'l1_ex2',
        title: 'Tune Each String Slowly',
        instruction: 'Tune each string with a tuner: pluck, check the display, turn the peg slowly until centred (E–A–D–G–B–E).',
        notes: [0, 1, 2, 3, 4, 5].map((s, i) => noteAt(`l1-2-${s}`, s, 0, 0, i * 750, 750)),
      },
      {
        id: 'l1_ex3',
        title: 'Open String Downstrokes (6–1 & 1–6)',
        instruction: 'Play each open string with a downstroke: 6–5–4–3–2–1, then 1–2–3–4–5–6. Let each string ring for four counts.',
        notes: [
          ...[0, 1, 2, 3, 4, 5].map((s, i) => noteAt(`l1-3a-${s}`, s, 0, 0, i * 700, 700)),
          ...[5, 4, 3, 2, 1, 0].map((s, i) => noteAt(`l1-3b-${s}`, s, 0, 0, (6 + i) * 700, 700)),
        ],
      },
    ],
    completionTest: 'Tune all strings in under three minutes and play each open string with a clear sound.',
  },
  {
    lessonNumber: 2,
    id: 'gg_02',
    stage: 'beginner',
    title: 'Lesson 2: Fretting and Your First Notes',
    objective: 'Press strings cleanly and play a simple single-note melody using tab.',
    teach: [
      'Fret numbers: Fret 1 is the space just after the nut.',
      'Finger numbers: 1 index, 2 middle, 3 ring, 4 little finger.',
      'Tab: Six lines represent six strings; top line is high E, bottom line is low E.',
      'Clean fretting: Press just behind the fret with a fingertip, not on the fret itself.',
    ],
    commonMistakes: ['Pressing on the fret', 'Pressing too softly', 'Flat fingers', 'Lifting the whole hand between notes'],
    exercises: [
      {
        id: 'l2_ex1',
        title: '1st Fret & 1–2–3–4 on High E & B',
        instruction: 'Press the 1st fret of the high E string with finger 1, then play frets 1–2–3–4 with fingers 1–2–3–4. Repeat on the B string.',
        notes: [
          noteAt('l2-1-1', 5, 1, 1, 0),
          noteAt('l2-1-2', 5, 2, 2, 650),
          noteAt('l2-1-3', 5, 3, 3, 1300),
          noteAt('l2-1-4', 5, 4, 4, 1950),
          noteAt('l2-1-5', 4, 1, 1, 2600),
          noteAt('l2-1-6', 4, 2, 2, 3250),
          noteAt('l2-1-7', 4, 3, 3, 3900),
          noteAt('l2-1-8', 4, 4, 4, 4550),
        ],
      },
      {
        id: 'l2_ex2',
        title: 'Read & Play Supplied Tab (High E & B)',
        instruction: 'Read and play this tab on the high E string, then play the same pattern on the B string pressing lightly.',
        tabLines: ['e|--0--1--3--1--0--|', 'B|-----------------|'],
        notes: [
          noteAt('l2-2-1', 5, 0, 0, 0),
          noteAt('l2-2-2', 5, 1, 1, 650),
          noteAt('l2-2-3', 5, 3, 3, 1300),
          noteAt('l2-2-4', 5, 1, 1, 1950),
          noteAt('l2-2-5', 5, 0, 0, 2600),
        ],
      },
    ],
    completionTest: 'Play the four-fret exercise on the high E and B strings with no buzzing.',
  },
  {
    lessonNumber: 3,
    id: 'gg_03',
    stage: 'beginner',
    title: 'Lesson 3: Your First Chords — Em and Am',
    objective: 'Play E minor and A minor cleanly and change between them slowly.',
    teach: [
      'Chord: Three or more notes played together. Open chord: A chord using open strings.',
      'Em fingering: Finger 2 on 2nd fret A; finger 3 on 2nd fret D. Strum all six strings.',
      'Am fingering: Finger 1 on 1st fret B; finger 2 on 2nd fret D; finger 3 on 2nd fret G. Strum from A string down.',
    ],
    commonMistakes: ['Accidentally muting a string', 'Pressing too hard', 'Lifting all fingers during the change', 'Strumming the low E string on Am'],
    exercises: [
      {
        id: 'l3_ex1',
        title: 'Form Em & Check Each String',
        instruction: 'Form Em, strum once, and check each string individually (all 6 strings).',
        tempoBpm: 60,
        notes: [
          noteAt('l3-em-6', 0, 0, 0, 0, 550),
          noteAt('l3-em-5', 1, 2, 2, 550, 550),
          noteAt('l3-em-4', 2, 2, 3, 1100, 550),
          noteAt('l3-em-3', 3, 0, 0, 1650, 550),
          noteAt('l3-em-2', 4, 0, 0, 2200, 550),
          noteAt('l3-em-1', 5, 0, 0, 2750, 550),
        ],
      },
      {
        id: 'l3_ex2',
        title: 'Form Am & Switch Em ↔ Am (60 BPM)',
        instruction: 'Form Am (A string down), strum Em 4 times then Am 4 times, and change Em to Am and back 10 times at 60 BPM.',
        tempoBpm: 60,
        notes: [
          noteAt('l3-am-5', 1, 0, 0, 0, 550),
          noteAt('l3-am-4', 2, 2, 2, 550, 550),
          noteAt('l3-am-3', 3, 2, 3, 1100, 550),
          noteAt('l3-am-2', 4, 1, 1, 1650, 550),
          noteAt('l3-am-1', 5, 0, 0, 2200, 550),
        ],
      },
    ],
    completionTest: 'Play Em and Am with all strings ringing, then make eight clean changes.',
  },
  {
    lessonNumber: 4,
    id: 'gg_04',
    stage: 'beginner',
    title: 'Lesson 4: E, A, and D Major',
    objective: 'Add three major chords and begin one-minute chord changes.',
    teach: [
      'E major: Finger 1 on 1st fret G; finger 2 on 2nd fret A; finger 3 on 2nd fret D.',
      'A major: Fingers 1, 2, and 3 on 2nd fret D, G, and B.',
      'D major: Finger 1 on 2nd fret G; finger 2 on 2nd fret high E; finger 3 on 3rd fret B. Strum from D string down.',
    ],
    commonMistakes: ['Rushing', 'Squeezing the neck', 'Forgetting which strings to avoid on D', 'Inconsistent finger placement'],
    exercises: [
      {
        id: 'l4_ex1',
        title: 'Form E, A, and D Major',
        instruction: 'Form each chord and check every string. Practise E to A, A to D, and D to E.',
        notes: [
          noteAt('l4-e-5', 1, 2, 2, 0),
          noteAt('l4-e-4', 2, 2, 3, 600),
          noteAt('l4-e-3', 3, 1, 1, 1200),
          noteAt('l4-a-4', 2, 2, 1, 1900),
          noteAt('l4-a-3', 3, 2, 2, 2500),
          noteAt('l4-a-2', 4, 2, 3, 3100),
          noteAt('l4-d-3', 3, 2, 1, 3800),
          noteAt('l4-d-2', 4, 3, 3, 4400),
          noteAt('l4-d-1', 5, 2, 2, 5000),
        ],
      },
      {
        id: 'l4_ex2',
        title: 'One-Minute Changes & Em–A–D–A Loop',
        instruction: 'Run one-minute changes (Em to Am, E to A), then play Em–A–D–A with four downstrokes each.',
        notes: [
          noteAt('l4-p-1', 0, 0, 0, 0),
          noteAt('l4-p-2', 1, 0, 0, 700),
          noteAt('l4-p-3', 2, 0, 0, 1400),
          noteAt('l4-p-4', 1, 0, 0, 2100),
        ],
      },
    ],
    completionTest: '20 clean changes between E and A in one minute; 15 between Em and Am.',
  },
  {
    lessonNumber: 5,
    id: 'gg_05',
    stage: 'beginner',
    title: 'Lesson 5: Rhythm and Strumming',
    objective: 'Strum steadily in 4/4 using quarter and eighth notes.',
    teach: [
      'Beat: The steady pulse. 4/4 time: Four beats per bar.',
      'Quarter note: One strum per beat. Eighth note: Two strums per beat, down-up.',
      'Down-up strumming: Move the hand down and up evenly, even when not hitting strings.',
    ],
    commonMistakes: ['Stiff wrist', 'Stopping the hand between strums', 'Speeding up', 'Gripping the pick too hard'],
    exercises: [
      {
        id: 'l5_ex1',
        title: 'Quarter & Eighth Note Strumming',
        instruction: 'Count 1–2–3–4 with downstrokes, then “1 and 2 and 3 and 4 and” with down-up on Em for two minutes.',
        tempoBpm: 65,
        notes: [
          noteAt('l5-1', 0, 0, 0, 0, 500),
          noteAt('l5-2', 1, 2, 2, 500, 500),
          noteAt('l5-3', 2, 2, 3, 1000, 500),
          noteAt('l5-4', 3, 0, 0, 1500, 500),
        ],
      },
      {
        id: 'l5_ex2',
        title: 'Down, Down-Up, Down, Down-Up on Em–Am–D–A',
        instruction: 'Play down, down-up, down, down-up and apply it to Em–Am–D–A.',
        tempoBpm: 65,
        notes: [
          noteAt('l5-p1', 0, 0, 0, 0, 600),
          noteAt('l5-p2', 1, 0, 0, 600, 600),
          noteAt('l5-p3', 2, 0, 0, 1200, 600),
          noteAt('l5-p4', 1, 0, 0, 1800, 600),
        ],
      },
    ],
    completionTest: 'Strum a four-chord loop for two minutes at 60–70 BPM without losing the beat.',
  },
  {
    lessonNumber: 6,
    id: 'gg_06',
    stage: 'beginner',
    title: 'Lesson 6: G and C — Four-Chord Songs',
    objective: 'Add G and C and play a complete four-chord song.',
    teach: [
      'G major: Finger 2 on 3rd fret low E; finger 1 on 2nd fret A; finger 3 on 3rd fret high E.',
      'C major: Finger 1 on 1st fret B; finger 2 on 2nd fret D; finger 3 on 3rd fret A.',
      'Common progression: G–D–Em–C.',
    ],
    commonMistakes: ['Muting the C chord', 'Lifting fingers too far off the strings', 'Losing the beat during G to C'],
    exercises: [
      {
        id: 'l6_ex1',
        title: 'Form G & C + One-Minute Changes',
        instruction: 'Form G (all 6 strings) and C (A through high E), then do one-minute changes: G to C, C to D, G to D.',
        notes: [
          noteAt('l6-g-6', 0, 3, 2, 0),
          noteAt('l6-g-5', 1, 2, 1, 600),
          noteAt('l6-g-1', 5, 3, 3, 1200),
          noteAt('l6-c-5', 1, 3, 3, 1900),
          noteAt('l6-c-4', 2, 2, 2, 2500),
          noteAt('l6-c-2', 4, 1, 1, 3100),
        ],
      },
      {
        id: 'l6_ex2',
        title: 'Play G–D–Em–C Four-Chord Songs',
        instruction: 'Play G–D–Em–C with four downstrokes each, then repeat with down-up strumming.',
        songChoices: [
          '“Knockin’ on Heaven’s Door” (G–D–Am)',
          '“Love Me Do” (G–C–D)',
          '“Three Little Birds” (A–D–E)',
        ],
        notes: [
          noteAt('l6-s1', 0, 3, 2, 0),
          noteAt('l6-s2', 2, 0, 0, 700),
          noteAt('l6-s3', 0, 0, 0, 1400),
          noteAt('l6-s4', 1, 3, 3, 2100),
        ],
      },
    ],
    completionTest: 'Play a four-chord song from start to finish at a slow tempo.',
  },
  {
    lessonNumber: 7,
    id: 'gg_07',
    stage: 'beginner',
    title: 'Lesson 7: Fingerpicking Basics',
    objective: 'Pluck individual strings with the thumb and fingers in a simple pattern.',
    teach: [
      'PIMA: p thumb, i index, m middle, a ring.',
      'Thumb plays the bass strings; fingers play the top three strings.',
      'Arpeggio: A chord played one note at a time.',
    ],
    commonMistakes: ['Pulling too hard', 'Uneven timing', 'Losing the bass note', 'Collapsing the hand'],
    exercises: [
      {
        id: 'l7_ex1',
        title: 'C Chord PIMA Pattern',
        instruction: 'With a C chord, thumb plays A; index plays G; middle plays B; ring plays high E. Pattern: thumb–index–middle–ring, slowly.',
        notes: [
          noteAt('l7-1', 1, 3, 3, 0),
          noteAt('l7-2', 3, 0, 0, 600),
          noteAt('l7-3', 4, 1, 1, 1200),
          noteAt('l7-4', 5, 0, 0, 1800),
        ],
      },
      {
        id: 'l7_ex2',
        title: 'Four-Chord Loop & Alternating Bass',
        instruction: 'Repeat on Am, G, and Em four times per chord, then add a bass change alternating between two bass strings.',
        notes: [
          noteAt('l7-2a', 1, 3, 3, 0),
          noteAt('l7-2b', 1, 0, 0, 700),
          noteAt('l7-2c', 0, 3, 2, 1400),
          noteAt('l7-2d', 0, 0, 0, 2100),
        ],
      },
    ],
    completionTest: 'Play a four-chord loop using a steady thumb–index–middle–ring pattern.',
  },
  {
    lessonNumber: 8,
    id: 'gg_08',
    stage: 'beginner',
    title: 'Lesson 8: Riffs, Power Chords, and Alternate Picking',
    objective: 'Play a simple riff and a power chord with clean alternate picking.',
    teach: [
      'Riff: A short repeated musical phrase.',
      'Power chord: Root plus fifth, usually played on the low E and A strings.',
      'Alternate picking: Strict down-up motion. Palm mute: Rest picking hand lightly near the bridge.',
    ],
    commonMistakes: ['Too much gain hiding mistakes', 'Uneven picking', 'Fretting hand muting the strings accidentally'],
    exercises: [
      {
        id: 'l8_ex1',
        title: 'Alternate Picking & Low E Riff (0–3–5)',
        instruction: 'Play the low E string open with down-up picking at 60 BPM, then play frets 0–3–5 on the low E string.',
        tempoBpm: 60,
        songChoices: ['“Smoke on the Water” main riff', '“Seven Nation Army” main riff', '“Iron Man” main riff'],
        notes: [
          noteAt('l8-1', 0, 0, 0, 0),
          noteAt('l8-2', 0, 3, 1, 650),
          noteAt('l8-3', 0, 5, 3, 1300),
        ],
      },
      {
        id: 'l8_ex2',
        title: 'E5, G5, and A5 Power Chords & Palm Muting',
        instruction: 'Form a power chord (1 on 3rd fret low E, 3 on 5th fret A), move to 5th fret, play E5–G5–A5, and practise palm muting.',
        notes: [
          noteAt('l8-e5', 0, 0, 0, 0),
          noteAt('l8-e5b', 1, 2, 1, 500),
          noteAt('l8-g5', 0, 3, 1, 1100),
          noteAt('l8-g5b', 1, 5, 3, 1600),
          noteAt('l8-a5', 0, 5, 1, 2200),
          noteAt('l8-a5b', 1, 7, 3, 2700),
        ],
      },
    ],
    completionTest: 'Play a 30-second riff with steady timing and clean muting.',
  },
  {
    lessonNumber: 9,
    id: 'gg_09',
    stage: 'beginner',
    title: 'Lesson 9: Barre Chords',
    objective: 'Play major and minor barre chords using movable shapes.',
    teach: [
      'Barre: Pressing several strings with the index finger.',
      'E-shape & A-shape major barres, plus minor barre adjustments.',
    ],
    commonMistakes: ['Barring with the flat, soft part of the finger', 'Thumb too high', 'Squeezing too hard', 'Practising too long'],
    exercises: [
      {
        id: 'l9_ex1',
        title: '5th-Fret Barre & E-Shape Major (A, G, F)',
        instruction: 'Barre at 5th fret, add E-shape major (A), move to 3rd fret (G), and practise F major at 1st fret for short periods.',
        notes: [
          noteAt('l9-1', 0, 5, 1, 0),
          noteAt('l9-2', 1, 7, 3, 600),
          noteAt('l9-3', 2, 7, 4, 1200),
          noteAt('l9-4', 3, 6, 2, 1800),
        ],
      },
      {
        id: 'l9_ex2',
        title: 'G–C–D Using Barre Shapes',
        instruction: 'Play G–C–D using barre shapes. Rest the hand whenever it fatigues.',
        notes: [
          noteAt('l9-g', 0, 3, 1, 0),
          noteAt('l9-c', 1, 3, 1, 700),
          noteAt('l9-d', 1, 5, 1, 1400),
        ],
      },
    ],
    completionTest: 'Play one major barre chord cleanly at the 3rd, 5th, and 7th frets.',
  },
  {
    lessonNumber: 10,
    id: 'gg_10',
    stage: 'beginner',
    title: 'Lesson 10: Minor Pentatonic and First Improvisation',
    objective: 'Play the first pentatonic position and improvise a short solo over a backing track.',
    teach: [
      'Minor pentatonic: Five-note scale widely used in rock, blues, and pop.',
      'Position 1: Two-note-per-string pattern starting on the low E string.',
      'Improvisation: Creating melodies spontaneously using a scale.',
    ],
    commonMistakes: ['Playing only fast', 'Ignoring rhythm', 'Bending the wrist', 'Gripping the neck', 'Using all six strings immediately'],
    exercises: [
      {
        id: 'l10_ex1',
        title: 'Position 1 Ascending & Descending',
        instruction: 'Learn position 1 using fingers 1 and 3/4, play ascending and descending with alternate picking, then repeat the first three notes rhythmically.',
        tempoBpm: 60,
        notes: [
          noteAt('l10-1', 0, 5, 1, 0),
          noteAt('l10-2', 0, 8, 4, 550),
          noteAt('l10-3', 1, 5, 1, 1100),
          noteAt('l10-4', 1, 7, 3, 1650),
          noteAt('l10-5', 2, 5, 1, 2200),
          noteAt('l10-6', 2, 7, 3, 2750),
        ],
      },
      {
        id: 'l10_ex2',
        title: '30-Second A Minor Improvisation',
        instruction: 'Improvise over a slow A minor backing track using 3–5 notes. Leave space; record 30 seconds and listen back.',
        tempoBpm: 60,
        notes: [
          noteAt('l10-i1', 3, 5, 1, 0),
          noteAt('l10-i2', 3, 7, 3, 650),
          noteAt('l10-i3', 4, 5, 1, 1300),
          noteAt('l10-i4', 4, 8, 4, 1950),
          noteAt('l10-i5', 5, 5, 1, 2600),
        ],
      },
    ],
    completionTest: 'Play position 1 cleanly at 60 BPM and improvise 30 seconds without stopping.',
  },

  // ================= STAGE 2: INTERMEDIATE (11–20) =================
  {
    lessonNumber: 11,
    id: 'gg_11',
    stage: 'intermediate',
    title: 'Lesson 11: Rhythm Development — Sixteenth Notes and Syncopation',
    objective: 'Strum sixteenth-note subdivisions and syncopated patterns while keeping the hand moving.',
    teach: [
      'Sixteenth note: Four subdivisions per beat: “1 e and a, 2 e and a.”',
      'Continuous hand motion: The strumming hand never stops moving; you choose which strokes contact the strings.',
      'Syncopation: Emphasis on a weak beat or the “and” between beats.',
      'Selective contact drill: Strum all sixteenths, then remove strokes while keeping the hand moving.',
    ],
    commonMistakes: ['Stopping the hand between strokes', 'Tightening the wrist', 'Accenting every note equally'],
    exercises: [
      {
        id: 'l11_ex1',
        title: 'Count & Muted Sixteenth-Note Motion (60 BPM)',
        instruction: 'At 60 BPM, say “1 e and a, 2 e and a, 3 e and a, 4 e and a” and strum all down-up strokes on a muted string.',
        tempoBpm: 60,
        notes: [0, 1, 2, 3].map((i) => noteAt(`l11-1-${i}`, 0, 0, 0, i * 400, 350)),
      },
      {
        id: 'l11_ex2',
        title: 'Selective Contact on Em (Remove “a”)',
        instruction: 'Play a full sixteenth pattern on Em for four bars, then remove the “a” stroke while keeping the hand moving.',
        tempoBpm: 70,
        notes: [
          noteAt('l11-2a', 0, 0, 0, 0, 400),
          noteAt('l11-2b', 1, 2, 2, 400, 400),
          noteAt('l11-2c', 2, 2, 3, 800, 400),
          noteAt('l11-2d', 3, 0, 0, 1200, 400),
        ],
      },
      {
        id: 'l11_ex3',
        title: 'Syncopated Change on “and” of Beat 4',
        instruction: 'Change chords on the “and” of beat 4 instead of beat 1, then apply to Am7–D9 or Em–C–G–D at 70 BPM.',
        tempoBpm: 70,
        notes: [
          noteAt('l11-3a', 0, 0, 0, 0),
          noteAt('l11-3b', 1, 3, 3, 600),
          noteAt('l11-3c', 0, 3, 2, 1200),
          noteAt('l11-3d', 2, 0, 0, 1800),
        ],
      },
    ],
    completionTest: 'Two minutes of sixteenth-note strumming at 70 BPM without losing hand motion.',
  },
  {
    lessonNumber: 12,
    id: 'gg_12',
    stage: 'intermediate',
    title: 'Lesson 12: Seventh Chords and Blues Harmony',
    objective: 'Play major, minor, and dominant seventh chords and hear their different colours.',
    teach: [
      'Seventh chord: A triad plus a seventh note.',
      'Major 7: Dreamy, smooth sound. Minor 7: Softer minor sound. Dominant 7: Bluesy, tense sound that wants to resolve.',
      'Open dominant shapes: E7, A7, D7, G7, C7, B7.',
    ],
    commonMistakes: ['Barring accidentally', 'Muting the seventh note', 'Confusing major 7 with dominant 7'],
    exercises: [
      {
        id: 'l12_ex1',
        title: 'E7, A7, and D7 Shapes',
        instruction: 'Play E7 (open E, lift finger 3), A7 (common open A7), and D7 (D major with finger 1 on 1st fret B, 2 on 2nd fret G, 3 on 2nd fret high E).',
        notationNote: 'Source note preserved: A7 mentions lifting finger 3 vs keeping fingers 1, 2, 3 on 2nd fret D/G/B (standard open A7 uses 2nd fret D and B with open G). Flagged for verification.',
        notes: [
          noteAt('l12-e7-1', 1, 2, 2, 0),
          noteAt('l12-e7-2', 3, 1, 1, 550),
          noteAt('l12-a7-1', 2, 2, 1, 1200),
          noteAt('l12-a7-2', 4, 2, 2, 1750),
          noteAt('l12-d7-1', 3, 2, 2, 2400),
          noteAt('l12-d7-2', 4, 1, 1, 2950),
          noteAt('l12-d7-3', 5, 2, 3, 3500),
        ],
      },
      {
        id: 'l12_ex2',
        title: 'Compare Em, Em7, E, E7 & Play A7–D7–E7',
        instruction: 'Compare Em, Em7, E, and E7 by sound, then play a I–IV–V in A using A7–D7–E7.',
        notes: [
          noteAt('l12-p1', 1, 0, 0, 0),
          noteAt('l12-p2', 2, 0, 0, 700),
          noteAt('l12-p3', 0, 0, 0, 1400),
        ],
      },
    ],
    completionTest: 'Play A7–D7–E7 in time and identify major, minor, and dominant sevenths by ear with 8/10 accuracy.',
  },
  {
    lessonNumber: 13,
    id: 'gg_13',
    stage: 'intermediate',
    title: 'Lesson 13: The 12-Bar Blues and Shuffle Feel',
    objective: 'Play a 12-bar blues in A with a shuffle rhythm.',
    teach: [
      '12-bar form: 4 bars I, 2 bars IV, 2 bars I, 1 bar V, 1 bar IV, 2 bars I.',
      'In A: A7 (4 bars), D7 (2 bars), A7 (2 bars), E7 (1 bar), D7 (1 bar), A7 (2 bars).',
      'Shuffle: Eighth notes played long-short, as if the first lasts twice as long as the second.',
    ],
    commonMistakes: ['Losing count after bar four', 'Playing straight eighths instead of shuffle', 'Rushing the V chord'],
    exercises: [
      {
        id: 'l13_ex1',
        title: '12-Bar Form & Shuffle Strum (60–70 BPM)',
        instruction: 'Count the 12-bar form aloud, play one downstroke per chord change, then add a long-short shuffle strum at 60–70 BPM.',
        tempoBpm: 65,
        notes: [
          noteAt('l13-1', 1, 0, 0, 0),
          noteAt('l13-2', 2, 0, 0, 700),
          noteAt('l13-3', 1, 0, 0, 1400),
          noteAt('l13-4', 0, 0, 0, 2100),
          noteAt('l13-5', 2, 0, 0, 2800),
          noteAt('l13-6', 1, 0, 0, 3500),
        ],
      },
      {
        id: 'l13_ex2',
        title: '12-Bar Chorus with Turnaround',
        instruction: 'Play the full A7–D7–E7 progression and add a simple turnaround in bar 12.',
        tempoBpm: 65,
        notes: [
          noteAt('l13-t1', 0, 0, 0, 0),
          noteAt('l13-t2', 1, 2, 2, 600),
          noteAt('l13-t3', 3, 1, 1, 1200),
        ],
      },
    ],
    completionTest: 'Play one full 12-bar chorus with the shuffle feel and no lost bars.',
  },
  {
    lessonNumber: 14,
    id: 'gg_14',
    stage: 'intermediate',
    title: 'Lesson 14: The Major Scale and Musical Keys',
    objective: 'Play a one-octave major scale and understand keys and intervals.',
    teach: [
      'Major scale pattern: Whole–whole–half–whole–whole–whole–half.',
      'Key: The home note and the set of notes that belong to it. C major: C D E F G A B C.',
      'Intervals: Distances between notes—seconds, thirds, fourths, fifths.',
    ],
    commonMistakes: ['Skipping the half steps between E–F and B–C', 'Uneven timing', 'Not knowing the root note'],
    exercises: [
      {
        id: 'l14_ex1',
        title: 'C Major Scale (Open Position)',
        instruction: 'Play C major (C D E F G A B C) in open position ascending and descending while saying interval numbers 1–2–3–4–5–6–7–8.',
        notes: [
          noteAt('l14-c1', 1, 3, 3, 0),
          noteAt('l14-c2', 2, 0, 0, 500),
          noteAt('l14-c3', 2, 2, 2, 1000),
          noteAt('l14-c4', 2, 3, 3, 1500),
          noteAt('l14-c5', 3, 0, 0, 2000),
          noteAt('l14-c6', 3, 2, 2, 2500),
          noteAt('l14-c7', 4, 0, 0, 3000),
          noteAt('l14-c8', 4, 1, 1, 3500),
        ],
      },
      {
        id: 'l14_ex2',
        title: 'G Major Scale (Low E, 3rd Fret) & Root Notes',
        instruction: 'Play G major starting on the low E string 3rd fret, sing the first three notes, and locate roots C, G, D, A on low E and A strings.',
        notes: [
          noteAt('l14-g1', 0, 3, 2, 0),
          noteAt('l14-g2', 0, 5, 4, 500),
          noteAt('l14-g3', 1, 2, 1, 1000),
          noteAt('l14-g4', 1, 3, 2, 1500),
          noteAt('l14-g5', 1, 5, 4, 2000),
          noteAt('l14-g6', 2, 2, 1, 2500),
          noteAt('l14-g7', 2, 4, 3, 3000),
          noteAt('l14-g8', 2, 5, 4, 3500),
        ],
      },
    ],
    completionTest: 'Play C and G major scales one octave with correct fingering and name the root of each.',
  },
  {
    lessonNumber: 15,
    id: 'gg_15',
    stage: 'intermediate',
    title: 'Lesson 15: Minor Pentatonic — All Five Positions',
    objective: 'Connect the five pentatonic positions across the neck.',
    teach: [
      'Minor pentatonic formula: 1, flat 3, 4, 5, flat 7.',
      'Five positions overlap to map the entire neck; always track the root notes.',
    ],
    commonMistakes: ['Memorising shapes without roots', 'Bending the wrist', 'Playing only descending or ascending'],
    exercises: [
      {
        id: 'l15_ex1',
        title: 'Connect Position 1 (Fret 5) & Position 2',
        instruction: 'Review position 1 in A minor at the 5th fret, learn position 2 starting on the A string, and connect them without a gap.',
        notes: [
          noteAt('l15-1', 0, 5, 1, 0),
          noteAt('l15-2', 0, 8, 4, 500),
          noteAt('l15-3', 1, 5, 1, 1000),
          noteAt('l15-4', 1, 7, 3, 1500),
          noteAt('l15-5', 1, 10, 4, 2000),
          noteAt('l15-6', 2, 7, 1, 2500),
        ],
      },
      {
        id: 'l15_ex2',
        title: 'Positions 3, 4, 5 & Improvisation',
        instruction: 'Learn positions 3, 4, and 5 one at a time, play across the neck, and improvise using positions 1 and 2.',
        notes: [
          noteAt('l15-p3', 0, 10, 1, 0),
          noteAt('l15-p4', 0, 12, 3, 600),
          noteAt('l15-p5', 1, 10, 1, 1200),
        ],
      },
    ],
    completionTest: 'Play all five positions slowly and connect two adjacent positions smoothly.',
  },
  {
    lessonNumber: 16,
    id: 'gg_16',
    stage: 'intermediate',
    title: 'Lesson 16: CAGED and Barre Chord Fluency',
    objective: 'Use the five CAGED shapes to play any major chord in five places.',
    teach: [
      'CAGED: Five movable major shapes—C, A, G, E, D—that repeat up the neck.',
      'Root tracking: Know which string carries the root in each shape (E-shape and A-shape families).',
    ],
    commonMistakes: ['Losing the root', 'Squeezing the barre', 'Forgetting which strings to mute'],
    exercises: [
      {
        id: 'l16_ex1',
        title: 'C Major Across CAGED Shapes',
        instruction: 'Play C major using the open C shape, A shape at 3rd fret, then G, E (8th fret), and D shapes for C. Repeat for G.',
        notes: [
          noteAt('l16-c1', 1, 3, 3, 0),
          noteAt('l16-c2', 0, 8, 1, 700),
          noteAt('l16-c3', 2, 10, 1, 1400),
        ],
      },
      {
        id: 'l16_ex2',
        title: 'E-Shape & A-Shape Barre Families',
        instruction: 'Play E-shape major barre at frets 3, 5, 7, 8 and A-shape minor barre at frets 3, 5, 7, moving between shapes smoothly.',
        notes: [
          noteAt('l16-b1', 0, 3, 1, 0),
          noteAt('l16-b2', 0, 5, 1, 650),
          noteAt('l16-b3', 0, 7, 1, 1300),
          noteAt('l16-b4', 0, 8, 1, 1950),
        ],
      },
    ],
    completionTest: 'Play one chord in all five CAGED positions and name each root.',
  },
  {
    lessonNumber: 17,
    id: 'gg_17',
    stage: 'intermediate',
    title: 'Lesson 17: Chord Extensions and Embellishments',
    objective: 'Add colour to basic chords using sus, add9, and slash chords.',
    teach: [
      'Sus chord: The third is replaced by the second (sus2) or fourth (sus4).',
      'Add9: A major or minor chord with an added ninth.',
      'Slash chord: A chord with a different bass note, such as C/G.',
    ],
    commonMistakes: ['Adding extensions randomly', 'Losing the basic chord sound', 'Muting the added note'],
    exercises: [
      {
        id: 'l17_ex1',
        title: 'D–Dsus2–Dsus4 & C–Cadd9–C/G',
        instruction: 'Play D, Dsus2, and Dsus4 (plus a hammer-on from Dsus4 to D), then play C, Cadd9, and C/G.',
        notes: [
          noteAt('l17-d', 5, 2, 2, 0),
          noteAt('l17-ds2', 5, 0, 0, 650),
          noteAt('l17-ds4', 5, 3, 4, 1300),
          noteAt('l17-cadd9', 4, 3, 4, 2000),
        ],
      },
      {
        id: 'l17_ex2',
        title: 'G–Dsus4–Em–Cadd9 Progression',
        instruction: 'Play G–Dsus4–Em–Cadd9 and use a slash chord for a smoother bass line.',
        notes: [
          noteAt('l17-p1', 0, 3, 2, 0),
          noteAt('l17-p2', 5, 3, 4, 650),
          noteAt('l17-p3', 0, 0, 0, 1300),
          noteAt('l17-p4', 1, 3, 2, 1950),
        ],
      },
    ],
    completionTest: 'Play a four-chord progression using at least two embellished chords.',
  },
  {
    lessonNumber: 18,
    id: 'gg_18',
    stage: 'intermediate',
    title: 'Lesson 18: Fingerstyle Independence',
    objective: 'Play a steady bass with the thumb while the fingers play a melody or pattern.',
    teach: [
      'Independent thumb: Keeps a steady bass pulse on beats 1 and 3 while fingers move separately.',
      'Travis picking: Alternating bass with a repeated finger pattern and clear melody dynamics.',
    ],
    commonMistakes: ['Thumb speeding up', 'Fingers pulling too hard', 'Losing the bass when the chord changes'],
    exercises: [
      {
        id: 'l18_ex1',
        title: 'Steady Thumb Bass & PIMA on C, G, Am, Em',
        instruction: 'Hold C: thumb plays A string on beats 1 & 3, index plays G on beat 2, middle plays B on beat 4. Repeat on G, Am, Em.',
        notes: [
          noteAt('l18-1', 1, 3, 3, 0),
          noteAt('l18-2', 3, 0, 0, 600),
          noteAt('l18-3', 4, 1, 1, 1200),
        ],
      },
      {
        id: 'l18_ex2',
        title: 'One-Minute Thumb Pulse & Bass–3–2–1 Arpeggio',
        instruction: 'Practise thumb-only bass for one minute, add fingers without stopping the thumb, then play bass–3–2–1.',
        notes: [
          noteAt('l18-a1', 1, 3, 3, 0),
          noteAt('l18-a2', 3, 0, 0, 500),
          noteAt('l18-a3', 4, 1, 1, 1000),
          noteAt('l18-a4', 5, 0, 0, 1500),
        ],
      },
    ],
    completionTest: 'One minute of steady thumb bass with a finger pattern over it.',
  },
  {
    lessonNumber: 19,
    id: 'gg_19',
    stage: 'intermediate',
    title: 'Lesson 19: Ear Training and Learning by Ear',
    objective: 'Identify common intervals and chord changes, and learn a short melody by ear.',
    teach: [
      'Relative pitch & interval recognition: Major third, perfect fourth, perfect fifth, octave.',
      'Chord quality: Major, minor, dominant seventh. Transcription: Working out music by listening.',
    ],
    commonMistakes: ['Guessing from shapes instead of listening', 'Skipping the bass note', 'Trying complex songs too early'],
    exercises: [
      {
        id: 'l19_ex1',
        title: 'Pitch Direction & Interval Listening',
        instruction: 'Listen to two notes and decide higher/lower, then identify octaves, fifths, and thirds by sound.',
        notes: [
          noteAt('l19-1', 1, 0, 0, 0),
          noteAt('l19-2', 2, 2, 1, 700),
          noteAt('l19-3', 3, 2, 2, 1400),
        ],
      },
      {
        id: 'l19_ex2',
        title: 'Find Bass Notes & Play Melody on One String',
        instruction: 'Find the bass note of a four-chord song, hum a simple melody, find it on one string, and learn an 8-bar melody by ear.',
        notes: [
          noteAt('l19-m1', 5, 0, 0, 0),
          noteAt('l19-m2', 5, 2, 1, 600),
          noteAt('l19-m3', 5, 3, 2, 1200),
          noteAt('l19-m4', 5, 5, 4, 1800),
        ],
      },
    ],
    completionTest: 'Identify five intervals with 4/5 accuracy and play back a short melody by ear.',
  },
  {
    lessonNumber: 20,
    id: 'gg_20',
    stage: 'intermediate',
    title: 'Lesson 20: Improvisation, Phrasing, and Intermediate Milestone',
    objective: 'Improvise a musical solo over a 12-bar blues using pentatonic positions and chord tones.',
    teach: [
      'Phrasing & space: Think in short musical sentences; silence is part of the solo.',
      'Chord tones & motifs: Land on notes of the current chord, repeat and vary short ideas with dynamics.',
    ],
    commonMistakes: ['Playing constantly', 'Ignoring the chord changes', 'Rushing', 'Relying only on fast licks'],
    exercises: [
      {
        id: 'l20_ex1',
        title: 'Two-Bar Phrase & Motif Variation',
        instruction: 'Play a two-bar phrase, leave two bars of space, repeat it three times changing the last note, and target chord roots.',
        tempoBpm: 70,
        notes: [
          noteAt('l20-1', 3, 5, 1, 0),
          noteAt('l20-2', 3, 7, 3, 550),
          noteAt('l20-3', 4, 5, 1, 1100),
          noteAt('l20-4', 4, 8, 4, 1650),
        ],
      },
      {
        id: 'l20_ex2',
        title: 'Intermediate Milestone: 12-Bar Solo & Full Song',
        instruction: 'Improvise using 5 notes for two minutes, record a 12-bar solo and review timing, then play a full song arrangement (intro, chords, solo, ending).',
        tempoBpm: 75,
        notes: [
          noteAt('l20-s1', 0, 5, 1, 0),
          noteAt('l20-s2', 2, 7, 3, 600),
          noteAt('l20-s3', 4, 5, 1, 1200),
          noteAt('l20-s4', 5, 5, 1, 1800),
        ],
      },
    ],
    completionTest: 'Improvise one 12-bar chorus with a clear beginning, middle, and ending, staying in time.',
  },

  // ================= STAGE 3: ADVANCED (21–30) =================
  {
    lessonNumber: 21,
    id: 'gg_21',
    stage: 'advanced',
    title: 'Lesson 21: Modes and the Major Scale Across the Neck',
    objective: 'Play the seven modes from their parent major scale and hear their distinct character.',
    teach: [
      'Mode: A major scale started from a different note.',
      'The seven modes: Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, Locrian.',
      'Parent scale: All seven modes share the notes of one major scale (C Major).',
      'Characteristic note: The note that gives each mode its sound.',
    ],
    commonMistakes: [
      'Treating modes as unrelated shapes',
      'Ignoring the characteristic note',
      'Playing only up and down without musical phrasing',
    ],
    exercises: [
      {
        id: 'l21_ex1',
        title: 'Seven Modes from C Major',
        instruction: 'Play C Ionian, D Dorian, E Phrygian, F Lydian, G Mixolydian, A Aeolian, and B Locrian over a static bass note and hear each mode’s mood.',
        tempoBpm: 72,
        notes: [
          noteAt('l21-1', 1, 3, 2, 0),
          noteAt('l21-2', 1, 5, 4, 500),
          noteAt('l21-3', 2, 2, 1, 1000),
          noteAt('l21-4', 2, 3, 2, 1500),
          noteAt('l21-5', 2, 5, 4, 2000),
          noteAt('l21-6', 3, 2, 1, 2500),
          noteAt('l21-7', 3, 4, 3, 3000),
          noteAt('l21-8', 3, 5, 4, 3500),
        ],
      },
      {
        id: 'l21_ex2',
        title: 'D Dorian & G Mixolydian Two-Octave Shapes',
        instruction: 'Play Dorian over a D minor groove, Mixolydian over a G7 groove, and connect two octave shapes of the same mode.',
        tempoBpm: 76,
        notes: [
          noteAt('l21-2-1', 1, 5, 1, 0),
          noteAt('l21-2-2', 1, 7, 3, 500),
          noteAt('l21-2-3', 1, 8, 4, 1000),
          noteAt('l21-2-4', 2, 5, 1, 1500),
          noteAt('l21-2-5', 2, 7, 3, 2000),
          noteAt('l21-2-6', 3, 4, 1, 2500),
          noteAt('l21-2-7', 3, 5, 2, 3000),
          noteAt('l21-2-8', 3, 7, 4, 3500),
        ],
      },
    ],
    completionTest: 'Play all seven modes from one parent scale and identify Dorian, Mixolydian, and Aeolian by sound.',
  },
  {
    lessonNumber: 22,
    id: 'gg_22',
    stage: 'advanced',
    title: 'Lesson 22: Arpeggios and Chord-Tone Soloing',
    objective: 'Outline chord changes using arpeggios instead of relying only on scales.',
    teach: [
      'Arpeggio: The notes of a chord played one at a time.',
      'Chord tones: Root, third, fifth, and seventh.',
      'Playing the changes: Targeting the notes of each chord as it arrives.',
      'Passing tones: Scale notes that connect chord tones.',
    ],
    commonMistakes: [
      'Running scales without targeting chords',
      'Starting every phrase on the root',
      'Ignoring the seventh',
    ],
    exercises: [
      {
        id: 'l22_ex1',
        title: 'A Minor & G Major Arpeggios',
        instruction: 'Play A minor arpeggio (A–C–E) across two octaves, then G major arpeggio (G–B–D).',
        tempoBpm: 72,
        notes: [
          noteAt('l22-1', 0, 5, 1, 0),
          noteAt('l22-2', 0, 8, 4, 550),
          noteAt('l22-3', 1, 7, 3, 1100),
          noteAt('l22-4', 2, 7, 3, 1650),
          noteAt('l22-5', 3, 5, 1, 2200),
          noteAt('l22-6', 4, 5, 1, 2750),
        ],
      },
      {
        id: 'l22_ex2',
        title: 'Playing the Changes (Am–G–F–E & 12-Bar Blues)',
        instruction: 'Over Am–G–F–E, target chord tones on beat 1 of each bar, add a passing tone, then improvise over a 12-bar blues with chord tones + pentatonic notes.',
        tempoBpm: 76,
        notes: [
          noteAt('l22-2-1', 3, 5, 1, 0),
          noteAt('l22-2-2', 3, 4, 1, 600),
          noteAt('l22-2-3', 3, 2, 2, 1200),
          noteAt('l22-2-4', 3, 1, 1, 1800),
        ],
      },
    ],
    completionTest: 'Improvise one chorus over a four-chord progression while landing on a chord tone at each change.',
  },
  {
    lessonNumber: 23,
    id: 'gg_23',
    stage: 'advanced',
    title: 'Lesson 23: Bending, Vibrato, and Legato',
    objective: 'Play expressive bends, controlled vibrato, and smooth hammer-ons and pull-offs.',
    teach: [
      'Bend: Pushing a string to raise its pitch.',
      'Vibrato: Repeated small pitch fluctuations produced by quick wrist micro-bends.',
      'Legato: Smooth connection using hammer-ons and pull-offs.',
      'Phrasing: Treating notes like sung words, with attack and release.',
    ],
    commonMistakes: [
      'Bending with fingers only instead of the wrist',
      'Inconsistent vibrato',
      'Pulling off too softly',
      'Losing pitch accuracy',
    ],
    exercises: [
      {
        id: 'l23_ex1',
        title: 'Whole-Step G-String Bend & Wrist Vibrato',
        instruction: 'Bend the G string at the 7th fret up a whole step to match the 9th fret (E4), check pitch, and add slow wrist vibrato.',
        tempoBpm: 64,
        notes: [
          noteAt('l23-1', 3, 7, 3, 0, 800),
          noteAt('l23-2', 3, 9, 4, 800, 800),
        ],
      },
      {
        id: 'l23_ex2',
        title: 'Hammer-Ons (5–7), Pull-Offs (7–5) & Legato',
        instruction: 'Practise hammer-ons 5–7, pull-offs 7–5, and a three-note legato phrase with no pick attack on notes 2 and 3. Record and review pitch accuracy.',
        tabLines: ['e|-------------------|', 'G|--5h7p5--5h7--7p5--|'],
        notes: [
          noteAt('l23-l1', 3, 5, 1, 0),
          noteAt('l23-l2', 3, 7, 3, 550),
          noteAt('l23-l3', 3, 5, 1, 1100),
        ],
      },
    ],
    completionTest: 'Bend a whole step in tune, sustain vibrato for two beats, and play a clean legato phrase.',
  },
  {
    lessonNumber: 24,
    id: 'gg_24',
    stage: 'advanced',
    title: 'Lesson 24: Sweep Picking',
    objective: 'Sweep across two to three strings cleanly, one note at a time.',
    teach: [
      'Sweep: One continuous pick motion across adjacent strings.',
      'Rolling: Fretting fingers roll across strings so notes do not overlap.',
      'Muting: Idle strings are muted with both hands to prevent ringing.',
      'Synchronisation: Pick and fret must arrive together.',
    ],
    commonMistakes: [
      'Sweeping like a strum',
      'Letting notes ring together',
      'Too much pick depth',
      'Ignoring muting',
    ],
    exercises: [
      {
        id: 'l24_ex1',
        title: 'Two-String & Three-String Am Sweep (50–60 BPM)',
        instruction: 'Sweep down two strings slowly then up, and play a three-string A minor arpeggio (A, C, E) using finger rolling and two-hand muting at 50–60 BPM.',
        tempoBpm: 60,
        notes: [
          noteAt('l24-1', 3, 5, 1, 0, 500),
          noteAt('l24-2', 4, 5, 1, 500, 500),
          noteAt('l24-3', 5, 5, 1, 1000, 500),
          noteAt('l24-4', 5, 8, 4, 1500, 500),
          noteAt('l24-5', 4, 5, 1, 2000, 500),
          noteAt('l24-6', 3, 5, 1, 2500, 500),
        ],
      },
      {
        id: 'l24_ex2',
        title: 'Triplet Sweep Control',
        instruction: 'Increase from eighth notes to triplets at 60 BPM only when every note sounds separate with zero ringing overlap.',
        tempoBpm: 60,
        notes: [
          noteAt('l24-t1', 3, 5, 1, 0, 400),
          noteAt('l24-t2', 4, 5, 1, 400, 400),
          noteAt('l24-t3', 5, 8, 4, 800, 400),
        ],
      },
    ],
    completionTest: 'Play a three-string minor arpeggio sweep cleanly at 60 BPM, ascending and descending.',
  },
  {
    lessonNumber: 25,
    id: 'gg_25',
    stage: 'advanced',
    title: 'Lesson 25: Tapping',
    objective: 'Produce clear tapped notes and combine them with pull-offs.',
    teach: [
      'Tap: Striking a string with a fingertip of the picking hand to sound a note.',
      'Hammer-on: The tap itself acts like a hammer-on.',
      'Pull-off: Removing the tapping finger sounds a lower fretted note.',
      'Two-hand independence: Both hands produce notes.',
    ],
    commonMistakes: [
      'Tapping too lightly',
      'Tapping far from the fret',
      'Unwanted string noise',
      'Rushing',
    ],
    exercises: [
      {
        id: 'l25_ex1',
        title: 'Tap 12th Fret & Pull-Off to 5th Fret',
        instruction: 'Fret the 5th fret with the left hand, tap the 12th fret with the right index finger, pull off back to 5, and repeat on each string.',
        tempoBpm: 68,
        notes: [
          noteAt('l25-1', 5, 12, 4, 0, 550),
          noteAt('l25-2', 5, 5, 1, 550, 550),
          noteAt('l25-3', 4, 12, 4, 1100, 550),
          noteAt('l25-4', 4, 5, 1, 1650, 550),
        ],
      },
      {
        id: 'l25_ex2',
        title: 'Three-Note Pattern (Tap 12 – Pull 5 – Hammer 7)',
        instruction: 'Play tap 12, pull to 5, hammer to 7, then add a second string and alternate cleanly across three strings.',
        tabLines: ['e|--12t--5p--7h--12t--5p--7h--|', 'B|--12t--5p--7h--12t--5p--7h--|'],
        tempoBpm: 72,
        notes: [
          noteAt('l25-t1', 5, 12, 4, 0, 450),
          noteAt('l25-t2', 5, 5, 1, 450, 450),
          noteAt('l25-t3', 5, 7, 3, 900, 450),
          noteAt('l25-t4', 4, 12, 4, 1350, 450),
          noteAt('l25-t5', 4, 5, 1, 1800, 450),
          noteAt('l25-t6', 4, 7, 3, 2250, 450),
        ],
      },
    ],
    completionTest: 'Play a clean tapped triplet on three different strings.',
  },
  {
    lessonNumber: 26,
    id: 'gg_26',
    stage: 'advanced',
    title: 'Lesson 26: Chord Melody and Advanced Fingerstyle',
    objective: 'Combine melody and harmony in a solo guitar arrangement.',
    teach: [
      'Chord melody: Playing melody and chords simultaneously.',
      'Voice leading: Moving smoothly from one chord tone to the next.',
      'Inversions: Chords with a note other than the root in the bass.',
      'Open triads: Spread-out three-note voicings that leave room for melody.',
    ],
    commonMistakes: [
      'Melody buried under chords',
      'Too many notes',
      'Awkward voice leading',
      'No separation between melody and accompaniment',
    ],
    exercises: [
      {
        id: 'l26_ex1',
        title: 'Harmonise Melody on Top Two Strings',
        instruction: 'Play a simple melody on the top two strings, harmonise each note with a chord tone below it, and use inversions to keep the melody on top.',
        tempoBpm: 68,
        notes: [
          noteAt('l26-1', 1, 3, 1, 0),
          noteAt('l26-2', 3, 4, 2, 550),
          noteAt('l26-3', 4, 5, 3, 1100),
          noteAt('l26-4', 5, 3, 1, 1650),
        ],
      },
      {
        id: 'l26_ex2',
        title: '8-Bar Standard Tune Chord Melody',
        instruction: 'Arrange eight bars of a standard tune, add a bass note on beat 1, and play slowly with balanced melody and accompaniment.',
        tempoBpm: 68,
        notes: [
          noteAt('l26-2-1', 0, 5, 1, 0),
          noteAt('l26-2-2', 2, 5, 2, 600),
          noteAt('l26-2-3', 3, 5, 3, 1200),
          noteAt('l26-2-4', 4, 5, 4, 1800),
        ],
      },
    ],
    completionTest: 'Perform an eight-bar chord melody with a clear melody line and smooth chord changes.',
  },
  {
    lessonNumber: 27,
    id: 'gg_27',
    stage: 'advanced',
    title: 'Lesson 27: Advanced Harmony and Reharmonisation',
    objective: 'Substitute chords and add colour while keeping the original melody recognisable.',
    teach: [
      'Diatonic harmony: Chords built from one scale.',
      'Secondary dominant: A dominant chord that resolves to a chord other than the tonic.',
      'Tritone substitution: Replacing a dominant chord with the dominant chord a tritone away.',
      'Reharmonisation: Changing the chords under an existing melody.',
    ],
    commonMistakes: [
      'Substituting without listening',
      'Clashing with the melody',
      'Overcomplicating a simple song',
    ],
    exercises: [
      {
        id: 'l27_ex1',
        title: 'Harmonise Scale & Upgrade I–vi–IV–V with Sevenths',
        instruction: 'Harmonise a major scale with triads, add seventh chords to I–vi–IV–V, and test relative minor/major and secondary dominant substitutions.',
        notes: [
          noteAt('l27-1', 1, 3, 2, 0),
          noteAt('l27-2', 2, 2, 1, 600),
          noteAt('l27-3', 3, 0, 0, 1200),
          noteAt('l27-4', 4, 0, 0, 1800),
        ],
      },
      {
        id: 'l27_ex2',
        title: 'Reharmonise an 8-Bar Melody Two Ways',
        instruction: 'Reharmonise a simple melody two different ways (including tritone or secondary dominant chords) and compare original vs reharmonised versions.',
        notes: [
          noteAt('l27-r1', 1, 4, 2, 0),
          noteAt('l27-r2', 2, 3, 1, 600),
          noteAt('l27-r3', 3, 4, 3, 1200),
          noteAt('l27-r4', 4, 2, 1, 1800),
        ],
      },
    ],
    completionTest: 'Reharmonise an eight-bar melody with at least three chord substitutions that still support the tune.',
  },
  {
    lessonNumber: 28,
    id: 'gg_28',
    stage: 'advanced',
    title: 'Lesson 28: Arrangement and Composition',
    objective: 'Build a complete solo guitar arrangement or original piece.',
    teach: [
      'Form: Intro, verse, chorus, bridge, solo, outro.',
      'Texture: How many notes or layers are active.',
      'Dynamics: Volume and intensity across sections.',
      'Motif development: Repeating and varying a musical idea.',
    ],
    commonMistakes: [
      'No contrast between sections',
      'Constant density',
      'Weak endings',
      'Ignoring the melody',
    ],
    exercises: [
      {
        id: 'l28_ex1',
        title: 'Map Song Form, Texture & Dynamic Plan',
        instruction: 'Choose a song, map its form, decide chord-only vs melody-only vs combined sections, write a motif intro, and plan soft verse to fuller chorus.',
        notes: [
          noteAt('l28-1', 1, 3, 1, 0),
          noteAt('l28-2', 2, 5, 3, 600),
          noteAt('l28-3', 3, 4, 2, 1200),
          noteAt('l28-4', 4, 5, 4, 1800),
        ],
      },
      {
        id: 'l28_ex2',
        title: 'Compose Original 8-Bar Two-Section Piece',
        instruction: 'Compose an original eight-bar piece with two contrasting sections, record a rough version, and revise.',
        notes: [
          noteAt('l28-c1', 0, 0, 0, 0),
          noteAt('l28-c2', 3, 7, 3, 600),
          noteAt('l28-c3', 5, 12, 4, 1200),
        ],
      },
    ],
    completionTest: 'Perform a complete arrangement with a clear beginning, development, and ending.',
  },
  {
    lessonNumber: 29,
    id: 'gg_29',
    stage: 'advanced',
    title: 'Lesson 29: Transcription and Style Study',
    objective: 'Learn a solo or passage by ear and identify the style’s core traits.',
    teach: [
      'Transcription: Writing out or learning music by listening.',
      'Stylistic vocabulary: Bends, vibrato, phrasing, articulation, and rhythm typical of a genre.',
      'Active listening & slow-down tools: Hearing individual layers and reducing tempo without changing pitch.',
    ],
    commonMistakes: [
      'Using tab instead of listening',
      'Choosing something too difficult',
      'Ignoring rhythm',
      'Copying notes without style',
    ],
    exercises: [
      {
        id: 'l29_ex1',
        title: '4–8 Bar Phrase Loop & Single-String Ear Mapping',
        instruction: 'Choose a short 4–8 bar solo, loop one phrase at a time, sing the phrase, find the notes on one string first, and write the rhythm in counts.',
        tempoBpm: 76,
        notes: [
          noteAt('l29-1', 4, 5, 1, 0),
          noteAt('l29-2', 4, 7, 3, 550),
          noteAt('l29-3', 4, 8, 4, 1100),
          noteAt('l29-4', 4, 10, 4, 1650),
        ],
      },
      {
        id: 'l29_ex2',
        title: 'Full-Speed Play-Along & Style Analysis',
        instruction: 'Play along at full speed and identify three stylistic features of the player (bends, vibrato, phrasing, or rhythm).',
        tempoBpm: 92,
        notes: [
          noteAt('l29-s1', 3, 7, 3, 0),
          noteAt('l29-s2', 4, 8, 4, 550),
          noteAt('l29-s3', 5, 5, 1, 1100),
        ],
      },
    ],
    completionTest: 'Transcribe eight bars accurately and perform them with the recording.',
  },
  {
    lessonNumber: 30,
    id: 'gg_30',
    stage: 'advanced',
    title: 'Lesson 30: Performance, Recording, and Final Assessment',
    objective: 'Perform a complete piece with control and evaluate your playing objectively.',
    teach: [
      'Performance anxiety: Managing nerves through preparation and repetition.',
      'Recording: Capturing a clean performance with good levels.',
      'Self-assessment: Listening for timing, tone, dynamics, and accuracy.',
      'Setlist: Building a short programme of prepared pieces.',
    ],
    commonMistakes: [
      'Stopping at mistakes',
      'Playing too fast',
      'Neglecting dynamics',
      'Never recording yourself',
    ],
    exercises: [
      {
        id: 'l30_ex1',
        title: '5-Minute Warm-Up & 3-Piece Unedited Take',
        instruction: 'Warm up for five minutes, perform three pieces without stopping, and record one take with no edits.',
        notes: [
          noteAt('l30-1', 0, 0, 0, 0),
          noteAt('l30-2', 3, 7, 3, 600),
          noteAt('l30-3', 5, 12, 4, 1200),
        ],
      },
      {
        id: 'l30_ex2',
        title: 'Self-Assessment & Final Programme Recording',
        instruction: 'Listen back, write three strengths and three improvements, then perform again targeting one improvement for your final recording.',
        notes: [
          noteAt('l30-f1', 1, 3, 1, 0),
          noteAt('l30-f2', 3, 5, 2, 600),
          noteAt('l30-f3', 5, 8, 4, 1200),
        ],
      },
    ],
    completionTest: 'Perform a 10–15 minute programme containing at least three pieces, including one arrangement and one improvised section.',
  },

  // ================= STAGE 4: GUITAR MASTERY (31–40) =================
  {
    lessonNumber: 31,
    id: 'gg_31',
    stage: 'mastery',
    title: 'Lesson 31: Advanced Improvisation and Modal Interchange',
    objective: 'Improvise over chords borrowed from parallel modes and resolve them convincingly.',
    teach: [
      'Modal interchange: Borrowing chords from a parallel mode—for example, using chords from C minor in a C major progression.',
      'Parallel modes: Modes that share the same root but have different notes.',
      'Tension and release: Borrowed chords create colour and expectation.',
      'Voice leading: Moving smoothly between borrowed and diatonic chords.',
    ],
    commonMistakes: [
      'Using borrowed chords without preparation',
      'Ignoring the melody',
      'Soloing with the wrong scale',
    ],
    exercises: [
      {
        id: 'l31_ex1',
        title: 'Diatonic C–Am–F–G vs Borrowed C–Am–Fm–G',
        instruction: 'Play C–Am–F–G, then replace F with Fm (C–Am–Fm–G). Solo over both versions and notice how the Ab in Fm changes your note choices.',
        tempoBpm: 76,
        notes: [
          noteAt('l31-1', 1, 3, 2, 0),
          noteAt('l31-2', 2, 2, 1, 500),
          noteAt('l31-3', 3, 1, 1, 1000),
          noteAt('l31-4', 4, 1, 1, 1500),
        ],
      },
      {
        id: 'l31_ex2',
        title: 'Borrowed bVI & bVII (C–Ab–Bb–C) Solo Resolution',
        instruction: 'Borrow Ab (bVI) and Bb (bVII) from C minor, improvise over C–Ab–Bb–C using C minor pentatonic, and resolve deliberately to C or E.',
        tempoBpm: 80,
        notes: [
          noteAt('l31-b1', 0, 4, 1, 0),
          noteAt('l31-b2', 0, 6, 3, 500),
          noteAt('l31-b3', 3, 5, 1, 1000),
          noteAt('l31-b4', 4, 5, 2, 1500),
        ],
      },
    ],
    completionTest: 'Improvise over a progression containing at least two borrowed chords, resolving each to a stable tone.',
  },
  {
    lessonNumber: 32,
    id: 'gg_32',
    stage: 'mastery',
    title: 'Lesson 32: Economy Picking and Advanced Arpeggios',
    objective: 'Connect arpeggios across the neck using efficient pick motion.',
    teach: [
      'Economy picking: Using a downstroke or upstroke to move smoothly to the next string instead of strict alternation.',
      'Sweep-economy hybrid: Combining sweeping across strings with alternate picking within a string.',
      'Arpeggio inversions: The same chord starting from different chord tones (root, 3rd, 5th).',
      'String crossing: Efficient movement between adjacent and skipped strings.',
    ],
    commonMistakes: [
      'Economy picking becoming an uncontrolled sweep',
      'Uneven note volume',
      'Losing time at string changes',
    ],
    exercises: [
      {
        id: 'l32_ex1',
        title: '3NPS Arpeggios & C Major Three Inversions',
        instruction: 'Play a three-note-per-string major arpeggio with alternate picking, repeat with economy picking on string crossings, then play C major arpeggio in three inversions.',
        tempoBpm: 72,
        notes: [
          noteAt('l32-1', 1, 3, 1, 0),
          noteAt('l32-2', 1, 7, 4, 450),
          noteAt('l32-3', 2, 5, 2, 900),
          noteAt('l32-4', 3, 5, 2, 1350),
          noteAt('l32-5', 4, 5, 1, 1800),
          noteAt('l32-6', 5, 8, 4, 2250),
        ],
      },
      {
        id: 'l32_ex2',
        title: 'Connected C–Am–F–G Arpeggios at 80 BPM',
        instruction: 'Connect C, Am, F, and G arpeggios across one position, improvise with arpeggio tones for one chorus, then add scalar passing notes.',
        tempoBpm: 80,
        notes: [
          noteAt('l32-c1', 1, 3, 1, 0),
          noteAt('l32-c2', 1, 0, 0, 500),
          noteAt('l32-c3', 0, 1, 1, 1000),
          noteAt('l32-c4', 0, 3, 3, 1500),
        ],
      },
    ],
    completionTest: 'Play four connected arpeggios at 80 BPM with clean string changes.',
  },
  {
    lessonNumber: 33,
    id: 'gg_33',
    stage: 'mastery',
    title: 'Lesson 33: Hybrid Picking',
    objective: 'Combine pick and fingers for wider intervals and sharper articulation.',
    teach: [
      'Hybrid picking: Using a flatpick and the picking-hand fingers together.',
      'Pick: Usually handles the lower bass strings.',
      'Middle and ring fingers: Pluck higher strings either alternately or simultaneously.',
      'String assignment: Assigning each picking-hand finger to a specific string builds accuracy.',
    ],
    commonMistakes: [
      'Fingers held too far from the strings',
      'Uneven pick-to-finger volume',
      'Collapsing the picking hand',
    ],
    exercises: [
      {
        id: 'l33_ex1',
        title: 'Pick + Middle & Ring String Assignments',
        instruction: '1) Pick D string downstroke + pluck G with middle finger. 2) Alternate pick & middle on adjacent strings. 3) Play C major arpeggio with pick, middle, and ring.',
        tempoBpm: 70,
        notes: [
          noteAt('l33-1', 2, 0, 0, 0),
          noteAt('l33-2', 3, 0, 0, 450),
          noteAt('l33-3', 1, 3, 3, 900),
          noteAt('l33-4', 3, 0, 0, 1350),
          noteAt('l33-5', 4, 1, 1, 1800),
        ],
      },
      {
        id: 'l33_ex2',
        title: 'Country Bass-Chord & Finger Pull-Offs (Slow/Med/Fast)',
        instruction: '4) Practise a country-style bass-and-chord pattern. 5) Add pull-offs after finger plucks. 6) Play the same lick at slow, medium, and fast tempos.',
        tempoBpm: 70,
        notes: [
          noteAt('l33-c1', 0, 3, 2, 0),
          noteAt('l33-c2', 3, 4, 3, 450),
          noteAt('l33-c3', 4, 3, 1, 900),
          noteAt('l33-c4', 4, 0, 0, 1350),
        ],
      },
    ],
    completionTest: 'Play a hybrid-picked arpeggio cleanly at 70 BPM.',
  },
  {
    lessonNumber: 34,
    id: 'gg_34',
    stage: 'mastery',
    title: 'Lesson 34: Odd Meters, Polyrhythms, and Groove',
    objective: 'Play comfortably in 5/4, 7/8, and 3-against-2 polyrhythms.',
    teach: [
      'Odd meter: A bar with an unusual number of beats, such as 5 or 7.',
      'Grouping: Dividing 5 as 3+2 or 2+3; dividing 7 as 4+3 or 3+4.',
      'Polyrhythm: Two different rhythmic groupings at once, such as 3 against 2.',
      'Groove: Making an unusual meter feel natural rather than mechanically counted.',
    ],
    commonMistakes: [
      'Counting too loudly',
      'Losing the beat grouping',
      'Speeding up in odd bars',
    ],
    exercises: [
      {
        id: 'l34_ex1',
        title: '5/4 Groupings & 7/8 Riff with Drone',
        instruction: 'Clap 5/4 as 3+2 then 2+3, play one chord in 5/4, count 7/8 as 4+3 playing eighth notes, then play a 7/8 riff over a steady E drone.',
        tempoBpm: 90,
        notes: [
          noteAt('l34-1', 0, 0, 0, 0),
          noteAt('l34-2', 0, 3, 1, 350),
          noteAt('l34-3', 0, 5, 3, 700),
          noteAt('l34-4', 0, 7, 4, 1050),
        ],
      },
      {
        id: 'l34_ex2',
        title: '3-Against-2 Polyrhythm & 5/4 to 4/4 Transitions',
        instruction: 'Clap 3 even beats against 2 beats, then improvise one bar in 5/4 and return smoothly to 4/4.',
        tempoBpm: 80,
        notes: [
          noteAt('l34-p1', 1, 5, 1, 0),
          noteAt('l34-p2', 2, 7, 3, 450),
          noteAt('l34-p3', 3, 5, 1, 900),
        ],
      },
    ],
    completionTest: 'Maintain a 7/8 riff for one minute and clap a 3-against-2 polyrhythm accurately.',
  },
  {
    lessonNumber: 35,
    id: 'gg_35',
    stage: 'mastery',
    title: 'Lesson 35: Tone, Gear, and Signal Chain',
    objective: 'Shape a musical tone using guitar controls, amp settings, and effects.',
    teach: [
      'Signal chain: Guitar → effects → amplifier → speaker.',
      'Guitar controls: Volume and tone knobs plus the pickup selector shape your source sound.',
      'Amp EQ: Bass, middle, treble, and presence balance the guitar in a mix.',
      'Gain & effects order: Tuner, filter, drive, modulation, delay, reverb.',
    ],
    commonMistakes: [
      'Too much gain',
      'Scooping all the mids',
      'Stacking effects without purpose',
      'Loud volumes that mask mistakes',
    ],
    exercises: [
      {
        id: 'l35_ex1',
        title: 'EQ Sweep, Pickups & Tone Knob Exploration',
        instruction: 'Set amp clean and sweep Bass/Middle/Treble one at a time, compare Neck vs Bridge pickups, and roll the guitar tone knob from bright to dark.',
        notes: [
          noteAt('l35-1', 0, 5, 1, 0),
          noteAt('l35-2', 2, 7, 3, 500),
          noteAt('l35-3', 3, 5, 1, 1000),
        ],
      },
      {
        id: 'l35_ex2',
        title: 'Drive, Delay Order & Clean/Crunch/Lead Presets',
        instruction: 'Test overdrive at low vs higher gain, place delay after drive, and record or audition the same riff across Clean, Crunch, and Lead presets.',
        notes: [
          noteAt('l35-t1', 3, 7, 3, 0),
          noteAt('l35-t2', 4, 5, 1, 500),
          noteAt('l35-t3', 4, 8, 4, 1000),
        ],
      },
    ],
    completionTest: 'Create and name three usable tones: clean, crunch, and lead.',
  },
  {
    lessonNumber: 36,
    id: 'gg_36',
    stage: 'mastery',
    title: 'Lesson 36: Home Recording and Production',
    objective: 'Record a clean guitar track and mix it with basic balance.',
    teach: [
      'Audio interface & DAW: Converts guitar signal to digital audio for recording and editing.',
      'Levels: Peaks should stay below clipping, usually around −6 dB for headroom.',
      'Double tracking: Recording the same part twice and panning left/right creates stereo width.',
      'Editing: Comping, trimming, and fading clean up transitions.',
    ],
    commonMistakes: [
      'Recording too loud (clipping)',
      'Ignoring the click track',
      'Excessive editing',
      'Leaving no headroom',
    ],
    exercises: [
      {
        id: 'l36_ex1',
        title: 'Headroom Check & Two-Take Recording Comparison',
        instruction: 'Set a clean input level below −6 dB, record a 30-second chord progression, then record a second take and compare timing and tone.',
        tempoBpm: 84,
        notes: [
          noteAt('l36-1', 0, 3, 2, 0),
          noteAt('l36-2', 1, 3, 3, 600),
          noteAt('l36-3', 2, 0, 0, 1200),
        ],
      },
      {
        id: 'l36_ex2',
        title: 'L/R Double Tracking, Drum & Bass Mix Export',
        instruction: 'Double-track the part panned left and right, add a drum loop and bass groove, and export a balanced stereo mix free of clipping.',
        tempoBpm: 84,
        notes: [
          noteAt('l36-m1', 1, 5, 1, 0),
          noteAt('l36-m2', 2, 7, 3, 600),
          noteAt('l36-m3', 3, 5, 1, 1200),
        ],
      },
    ],
    completionTest: 'Produce a one-minute track with guitar, bass, and drums, balanced and free of clipping.',
  },
  {
    lessonNumber: 37,
    id: 'gg_37',
    stage: 'mastery',
    title: 'Lesson 37: Playing in a Band and Collaboration',
    objective: 'Lock in with a drummer and bassist and communicate musically.',
    teach: [
      'Role: Rhythm guitar supports the song; lead guitar creates focal lines.',
      'Locking in: Aligning tightly with the kick drum and bass.',
      'Dynamics: Leaving space for vocals and other band instruments.',
      'Count-in and cues: Clear four-beat starts, stops, and restarts.',
    ],
    commonMistakes: [
      'Playing too loudly',
      'Ignoring the drummer',
      'Soloing over the vocal',
      'Missing stops and cues',
    ],
    exercises: [
      {
        id: 'l37_ex1',
        title: '4-Beat Count-In & Rhythm Under Lead',
        instruction: 'Play a 12-bar blues with a drummer/bass track, practise crisp 4-beat count-ins, and play supportive rhythm only while a melody plays.',
        tempoBpm: 92,
        notes: [
          noteAt('l37-1', 1, 0, 0, 0),
          noteAt('l37-2', 2, 2, 2, 500),
          noteAt('l37-3', 3, 0, 0, 1000),
        ],
      },
      {
        id: 'l37_ex2',
        title: 'Trading 4-Bar Solos, Stop Cues & Full Band Take',
        instruction: 'Trade four-bar solos with the backing band, rehearse clean stops and restarts, and record a full arrangement checking band balance.',
        tempoBpm: 92,
        notes: [
          noteAt('l37-s1', 3, 5, 1, 0),
          noteAt('l37-s2', 4, 8, 4, 500),
          noteAt('l37-s3', 5, 5, 1, 1000),
        ],
      },
    ],
    completionTest: 'Perform one song with a group or backing track without losing form or timing.',
  },
  {
    lessonNumber: 38,
    id: 'gg_38',
    stage: 'mastery',
    title: 'Lesson 38: Advanced Transcription and Style Study',
    objective: 'Transcribe a complete solo and reproduce its phrasing, tone, and articulation.',
    teach: [
      'Transcription: Learning music by ear without tab and writing it down.',
      'Articulation: Capturing exact bends, slides, vibrato, and picking attack.',
      'Phrasing: Studying where phrases start, peak, and resolve.',
      'Stylistic analysis: Identifying three characteristic choices of the player.',
    ],
    commonMistakes: [
      'Relying on tab instead of your ears',
      'Ignoring bends and vibrato articulation',
      'Learning too many bars at once',
      'Not singing the phrases first',
    ],
    exercises: [
      {
        id: 'l38_ex1',
        title: '12–24 Bar Solo: Rhythm & Ear Phrase Looping',
        instruction: 'Choose a 12–24 bar solo, transcribe the rhythm counts first, sing each phrase, learn the notes by ear phrase by phrase, and match bends/vibrato at reduced speed.',
        tempoBpm: 72,
        notes: [
          noteAt('l38-1', 3, 7, 3, 0),
          noteAt('l38-2', 4, 8, 4, 500),
          noteAt('l38-3', 5, 5, 1, 1000),
          noteAt('l38-4', 5, 8, 4, 1500),
        ],
      },
      {
        id: 'l38_ex2',
        title: 'Full-Speed Performance & 3 Style Observations',
        instruction: 'Perform the transcribed solo at full speed alongside the reference and write three observations about the player’s phrasing, tone, and articulation.',
        tempoBpm: 96,
        notes: [
          noteAt('l38-f1', 4, 5, 1, 0),
          noteAt('l38-f2', 4, 8, 4, 500),
          noteAt('l38-f3', 5, 10, 4, 1000),
        ],
      },
    ],
    completionTest: 'Perform a complete transcribed solo with accurate notes, rhythm, and articulation.',
  },
  {
    lessonNumber: 39,
    id: 'gg_39',
    stage: 'mastery',
    title: 'Lesson 39: Composition and EP Project',
    objective: 'Write and produce a short collection of original music.',
    teach: [
      'Motif & development: Use a short melodic idea and repeat, vary, and combine it.',
      'Section contrast: Build a second section with a different groove or harmonic feel.',
      'Arrangement: Decide roles for guitar, bass, and drums.',
      'Production: Record demos, revise from listening notes, and sequence a 3-track EP.',
    ],
    commonMistakes: [
      'Too many unrelated ideas in one piece',
      'Weak transitions between sections',
      'Neglecting a singable melody',
      'Endless revision without finishing',
    ],
    exercises: [
      {
        id: 'l39_ex1',
        title: 'Four-Bar Progression, Chord-Tone Melody & Contrasting Section',
        instruction: 'Write a 4-bar chord progression, build a chord-tone melody motif, develop a contrasting Section B, and arrange for guitar, bass, and drums.',
        tempoBpm: 88,
        notes: [
          noteAt('l39-1', 1, 3, 2, 0),
          noteAt('l39-2', 3, 5, 1, 600),
          noteAt('l39-3', 4, 5, 2, 1200),
        ],
      },
      {
        id: 'l39_ex2',
        title: 'Demo Recording, Revision Notes & 3-Piece EP Sequence',
        instruction: 'Record a demo of each piece, revise from listening notes, and sequence three original pieces into a cohesive short EP.',
        tempoBpm: 88,
        notes: [
          noteAt('l39-e1', 0, 5, 1, 0),
          noteAt('l39-e2', 2, 7, 3, 600),
          noteAt('l39-e3', 5, 8, 4, 1200),
        ],
      },
    ],
    completionTest: 'Complete three original pieces, each with a clear structure and recorded demo.',
  },
  {
    lessonNumber: 40,
    id: 'gg_40',
    stage: 'mastery',
    title: 'Lesson 40: Final Recital and Master Assessment',
    objective: 'Perform a polished programme demonstrating technical, harmonic, and creative control.',
    teach: [
      'Programme building: Balance styles, tempos, and difficulty across a 20–30 minute set.',
      'Performance preparation: Daily warm-up, set pacing, and recovering smoothly.',
      'Self-evaluation: Review unedited recordings objectively to refine transitions.',
      'Musical identity: Recognise your strengths and explain your musical choices.',
    ],
    commonMistakes: [
      'Programming pieces that are too difficult',
      'Neglecting stage pacing',
      'Stopping at mistakes',
      'Skipping warm-up',
    ],
    exercises: [
      {
        id: 'l40_ex1',
        title: 'Four-Piece Recital Setlist & Full Unedited Run-Through',
        instruction: 'Prepare four pieces (one arrangement, one original composition, one improvised piece, one transcribed solo) for a 20–30 minute programme and record a full run-through without stopping.',
        notes: [
          noteAt('l40-1', 0, 0, 0, 0),
          noteAt('l40-2', 3, 5, 1, 600),
          noteAt('l40-3', 5, 8, 4, 1200),
        ],
      },
      {
        id: 'l40_ex2',
        title: 'Weakest Transition Fix & Final Recital Recording',
        instruction: 'Review your recording, fix the weakest transition, perform the final 4-piece recital, and verify all 10 Mastery Checklist skills.',
        notes: [
          noteAt('l40-f1', 1, 3, 1, 0),
          noteAt('l40-f2', 3, 5, 2, 600),
          noteAt('l40-f3', 5, 12, 4, 1200),
        ],
      },
    ],
    completionTest: 'Perform a 20–30 minute programme with at least four pieces, including improvisation, arrangement, and original material.',
  },

  // ================= STAGE 5: PROFESSIONAL ARTIST (41–50) =================
  {
    lessonNumber: 41,
    id: 'gg_41',
    stage: 'artist',
    title: 'Lesson 41: Advanced Solo Guitar and Chord Melody',
    objective: 'Perform a complete solo arrangement with independent bass, harmony, and melody.',
    teach: [
      'Three-layer playing: Independent bass, inner chord harmony, and top melody played together.',
      'Drop 2 and Drop 3 voicings: Spread chord shapes leaving acoustic space for the melody.',
      'Voice leading: Moving the smoothest available inner note between chords.',
      'Melodic path: Keeping the melody brighter and louder on top while accompaniment moves gently beneath.',
    ],
    commonMistakes: [
      'Too many notes cluttering the harmony',
      'Melody lost inside the chord voicing',
      'Weak bass line on beat 1',
      'No dynamic separation between melody and accompaniment',
    ],
    exercises: [
      {
        id: 'l41_ex1',
        title: 'Melody on Top Two Strings + Beat-1 Bass & Middle Harmony',
        instruction: 'Play the melody cleanly on strings 1–2, add root bass notes on beat 1 of each bar, then fill the middle strings with one chord tone per melody note.',
        tempoBpm: 72,
        notes: [
          noteAt('l41-1', 1, 5, 1, 0),
          noteAt('l41-2', 3, 5, 1, 500),
          noteAt('l41-3', 4, 6, 2, 1000),
          noteAt('l41-4', 5, 8, 4, 1500),
        ],
      },
      {
        id: 'l41_ex2',
        title: 'Drop 2 ii–V–I (Dm7–G7–Cmaj7) 8-Bar Solo Arrangement',
        instruction: 'Use Drop 2 voicings across Dm7–G7–Cmaj7, project the melody louder than the accompaniment, and perform all eight bars without stopping.',
        tempoBpm: 76,
        notes: [
          noteAt('l41-d1', 1, 5, 1, 0),
          noteAt('l41-d2', 0, 3, 2, 600),
          noteAt('l41-d3', 1, 3, 1, 1200),
        ],
      },
    ],
    completionTest: 'Perform a 16-bar solo arrangement with a clear melody, bass, and harmony.',
  },
  {
    lessonNumber: 42,
    id: 'gg_42',
    stage: 'artist',
    title: 'Lesson 42: String Skipping',
    objective: 'Play accurately across non-adjacent strings.',
    teach: [
      'String skipping: Sounding a note, skipping one or more strings cleanly, then plucking the target string.',
      'Inside and outside skipping: Skipping from lower to higher strings or reversing back.',
      'Pick accuracy: Controlled pick depth to pass cleanly over the skipped string.',
      'Wide-interval lines: Creating open, modern intervallic phrasing across the neck.',
    ],
    commonMistakes: [
      'Accidentally hitting the skipped string',
      'Inconsistent pick depth',
      'Tension in the picking hand',
    ],
    exercises: [
      {
        id: 'l42_ex1',
        title: 'D → B (Skip G) & 6–4–2 Alternate Picking Patterns',
        instruction: 'Play D string skipping G to B string, reverse B → D, then run three-note alternate-picking patterns across strings 6–4–2.',
        tempoBpm: 68,
        notes: [
          noteAt('l42-1', 2, 5, 1, 0),
          noteAt('l42-2', 4, 5, 1, 450),
          noteAt('l42-3', 0, 5, 1, 900),
          noteAt('l42-4', 2, 7, 3, 1350),
          noteAt('l42-5', 4, 8, 4, 1800),
        ],
      },
      {
        id: 'l42_ex2',
        title: 'Two-Octave Pentatonic String-Skipping Lines at 80 BPM',
        instruction: 'Play a pentatonic line with at least one skipped string per phrase, increasing tempo gradually only when clean.',
        tempoBpm: 80,
        notes: [
          noteAt('l42-p1', 0, 5, 1, 0),
          noteAt('l42-p2', 2, 5, 1, 400),
          noteAt('l42-p3', 4, 8, 4, 800),
          noteAt('l42-p4', 5, 8, 4, 1200),
        ],
      },
    ],
    completionTest: 'Play a two-octave string-skipping pattern at 80 BPM without hitting the skipped string.',
  },
  {
    lessonNumber: 43,
    id: 'gg_43',
    stage: 'artist',
    title: 'Lesson 43: Advanced Legato and Two-Hand Tapping',
    objective: 'Play fluid legato lines and extended two-hand tapping patterns.',
    teach: [
      'Legato: Connected notes driven mainly by left-hand hammer-ons and pull-offs.',
      'Two-hand tapping: Both hands sound fretboard notes cleanly with equal dynamic attack.',
      'Hand independence: Each hand contributes a distinct rhythmic or melodic role.',
      'Articulation: Matching volume across picked, hammered, pulled-off, and tapped notes.',
    ],
    commonMistakes: [
      'Weak tapping finger strike',
      'Uneven pull-off volume',
      'Unwanted open-string noise',
      'Rushing tempo',
    ],
    exercises: [
      {
        id: 'l43_ex1',
        title: 'Three-Note-Per-String Legato & Even Volume',
        instruction: 'Practise three-note-per-string hammer-on and pull-off loops focusing on identical volume between every note.',
        tempoBpm: 76,
        notes: [
          noteAt('l43-1', 4, 5, 1, 0),
          noteAt('l43-2', 4, 7, 2, 350),
          noteAt('l43-3', 4, 8, 4, 700),
        ],
      },
      {
        id: 'l43_ex2',
        title: 'Two-Hand Tap → Pull-Off → LH Hammer & Tapped Arpeggio',
        instruction: 'Tap 12th fret with RH, pull off to 5th fret LH, hammer to 8th fret LH, repeat across 3 strings, and record to check volume consistency.',
        tempoBpm: 80,
        notes: [
          noteAt('l43-t1', 5, 12, 4, 0),
          noteAt('l43-t2', 5, 5, 1, 400),
          noteAt('l43-t3', 5, 8, 4, 800),
        ],
      },
    ],
    completionTest: 'Play a clean two-hand tapping phrase with even note volume.',
  },
  {
    lessonNumber: 44,
    id: 'gg_44',
    stage: 'artist',
    title: 'Lesson 44: Advanced Sweep and Arpeggio Sequences',
    objective: 'Connect sweep arpeggios across multiple positions and inversions.',
    teach: [
      'Sweep arpeggio: Playing one note per string with a continuous smooth pick motion.',
      'Inversions: Starting sweeps on the root, third, fifth, or seventh across the neck.',
      'Position shifting: Connecting three inversions seamlessly up the fretboard.',
      'Muting: Coordinating left- and right-hand muting so notes never bleed together.',
    ],
    commonMistakes: [
      'Sweeping like a chord strum',
      'Notes ringing together',
      'Uneven tempo at turnaround notes',
      'Too much gain hiding sloppy muting',
    ],
    exercises: [
      {
        id: 'l44_ex1',
        title: '3-String Minor Sweep Inversions (Root, 1st, 2nd)',
        instruction: 'Play the 3-string minor sweep in Root Position, 1st Inversion, and 2nd Inversion, then shift smoothly across all three.',
        tempoBpm: 65,
        notes: [
          noteAt('l44-1', 3, 5, 2, 0),
          noteAt('l44-2', 4, 5, 2, 400),
          noteAt('l44-3', 5, 5, 1, 800),
          noteAt('l44-4', 5, 8, 4, 1200),
        ],
      },
      {
        id: 'l44_ex2',
        title: 'ii–V–I Multi-Position Sweep Sequence (60–80 BPM)',
        instruction: 'Connect sweep inversions through a Dm7–G7–Cmaj7 progression with a metronome between 60 and 80 BPM.',
        tempoBpm: 76,
        notes: [
          noteAt('l44-p1', 3, 7, 2, 0),
          noteAt('l44-p2', 4, 6, 1, 400),
          noteAt('l44-p3', 5, 8, 4, 800),
        ],
      },
    ],
    completionTest: 'Play a three-octave arpeggio sequence with clean separation between notes.',
  },
  {
    lessonNumber: 45,
    id: 'gg_45',
    stage: 'artist',
    title: 'Lesson 45: Jazz Comping and Advanced Voicings',
    objective: 'Accompany a soloist using rootless and drop voicings with good voice leading.',
    teach: [
      'Comping: Supporting a soloist with sparse, responsive rhythmic chords.',
      'Rootless & Drop 2 voicings: Lean shapes that stay out of the bassist’s range.',
      'Guide tones: The 3rd and 7th define chord quality and resolve smoothly by half step.',
      'Rhythmic comping: Syncopated chord stabs and generous space for the soloist.',
    ],
    commonMistakes: [
      'Playing too many dense chords',
      'Clashing with the soloist',
      'Ignoring the bass register',
      'Constant four-on-the-floor strumming',
    ],
    exercises: [
      {
        id: 'l45_ex1',
        title: 'ii–V–I Guide Tones, Extensions & Drop 2 Voicings',
        instruction: 'Play Dm7–G7–Cmaj7 using only 3rds and 7ths, add one extension (9th or 13th) per chord, then switch to Drop 2 voicings.',
        tempoBpm: 108,
        notes: [
          noteAt('l45-1', 2, 3, 1, 0),
          noteAt('l45-2', 3, 5, 3, 500),
          noteAt('l45-3', 4, 6, 4, 1000),
        ],
      },
      {
        id: 'l45_ex2',
        title: '12-Bar Jazz Blues & 3 Voicings per Chord Comping',
        instruction: 'Comp through a 12-bar blues leaving space for a soloist, then navigate a 32-bar standard using three distinct voicings per chord.',
        tempoBpm: 116,
        notes: [
          noteAt('l45-b1', 2, 5, 2, 0),
          noteAt('l45-b2', 3, 4, 1, 500),
          noteAt('l45-b3', 4, 5, 3, 1000),
        ],
      },
    ],
    completionTest: 'Comp through a 32-bar standard with smooth voice leading and varied rhythm.',
  },
  {
    lessonNumber: 46,
    id: 'gg_46',
    stage: 'artist',
    title: 'Lesson 46: Outside Playing and Altered Harmony',
    objective: 'Add tension outside the key and resolve it musically.',
    teach: [
      'Outside playing: Deliberately stepping beyond diatonic notes to create harmonic tension.',
      'Altered scale: Dominant 7th sound with b9, #9, b5, and #5 tensions.',
      'Side-slipping: Shifting an inside motif up or down one semitone before resolving home.',
      'Resolution: Landing intentionally on a strong chord tone (3rd, 5th, or root) at the change.',
    ],
    commonMistakes: [
      'Playing outside without resolving',
      'Staying outside constantly',
      'Losing track of the bar form',
    ],
    exercises: [
      {
        id: 'l46_ex1',
        title: 'Side-Slipping (+1 Semitone) & Clear Resolution',
        instruction: 'Play a clean motif inside C major, shift the exact shape up one semitone (Db major / C# minor), then resolve back onto E or G.',
        tempoBpm: 92,
        notes: [
          noteAt('l46-1', 4, 5, 1, 0),
          noteAt('l46-2', 4, 6, 2, 450),
          noteAt('l46-3', 4, 5, 1, 900),
        ],
      },
      {
        id: 'l46_ex2',
        title: 'G7alt Altered Dominant Licks → Cmaj7',
        instruction: 'Play an altered dominant lick over G7 (targeting Ab, Bb, Db, Eb) and resolve smoothly to B or E over Cmaj7.',
        tempoBpm: 96,
        notes: [
          noteAt('l46-a1', 3, 7, 3, 0),
          noteAt('l46-a2', 4, 6, 2, 450),
          noteAt('l46-a3', 5, 7, 3, 900),
        ],
      },
    ],
    completionTest: 'Improvise one chorus with at least two outside phrases that resolve clearly.',
  },
  {
    lessonNumber: 47,
    id: 'gg_47',
    stage: 'artist',
    title: 'Lesson 47: Metric Modulation and Advanced Rhythm',
    objective: 'Shift between rhythmic feels without losing the pulse.',
    teach: [
      'Metric modulation: Moving between tempos or meters while preserving an exact subdivision link.',
      'Subdivision shift: Transitioning smoothly between straight eighths, triplets, and sixteenths.',
      'Odd groupings: Playing 5- or 7-note rhythmic groupings across a steady 4/4 groove.',
      'Groove preservation: Keeping the pocket relaxed and musical through complex shifts.',
    ],
    commonMistakes: [
      'Tempo drifting during shifts',
      'Mechanical overcounting',
      'Losing the backbeat',
      'Complexity at the expense of groove',
    ],
    exercises: [
      {
        id: 'l47_ex1',
        title: '4/4 Groove ↔ Half-Time Feel & Return',
        instruction: 'Lock a 4/4 groove for two bars, shift cleanly into half-time feel for two bars, and return to standard 4/4 without breaking pulse.',
        tempoBpm: 96,
        notes: [
          noteAt('l47-1', 0, 0, 0, 0),
          noteAt('l47-2', 0, 3, 1, 500),
          noteAt('l47-3', 1, 5, 3, 1000),
        ],
      },
      {
        id: 'l47_ex2',
        title: '3-Over-4 Groupings & Straight Eighths to Shuffle',
        instruction: 'Play a 3-over-4 rhythmic grouping, shift from straight eighths to shuffle feel, and record to verify pulse consistency.',
        tempoBpm: 96,
        notes: [
          noteAt('l47-s1', 2, 5, 1, 0),
          noteAt('l47-s2', 3, 7, 3, 500),
          noteAt('l47-s3', 4, 5, 1, 1000),
        ],
      },
    ],
    completionTest: 'Move between straight, half-time, and shuffle feels without losing the beat.',
  },
  {
    lessonNumber: 48,
    id: 'gg_48',
    stage: 'artist',
    title: 'Lesson 48: Session and Studio Musicianship',
    objective: 'Deliver clean, usable guitar parts under time pressure.',
    teach: [
      'Session work: Delivering dependable, mix-ready parts quickly in a studio setting.',
      'Lead sheets & Nashville numbers: Reading chords as scale degrees (1 – 6m – 4 – 5) to transpose instantly.',
      'Tone & layering: Recording non-overlapping rhythm, pad, and lead layers that serve the song.',
      'Punch-ins & file discipline: Comping tight takes, tracking to a click, and exporting clearly named stems.',
    ],
    commonMistakes: [
      'Overplaying when space is needed',
      'Loose timing against the click',
      'Wrong tone crowding vocals',
      'Disorganised track naming and clipping levels',
    ],
    exercises: [
      {
        id: 'l48_ex1',
        title: '10-Minute Lead Sheet Read & 3-Layer Tracking (Rhythm/Pad/Lead)',
        instruction: 'Learn the progression from the Nashville chart within 10 minutes and record Rhythm, Pad, and Lead guitar layers tightly to the click.',
        tempoBpm: 92,
        notes: [
          noteAt('l48-1', 1, 3, 2, 0),
          noteAt('l48-2', 3, 5, 1, 550),
          noteAt('l48-3', 5, 8, 4, 1100),
        ],
      },
      {
        id: 'l48_ex2',
        title: 'Alternate Parts, Punch-Ins & Clean Stem Export',
        instruction: 'Record two contrasting alternate parts for the chorus, punch in to fix any loose transient, and export cleanly named stems below clipping.',
        tempoBpm: 92,
        notes: [
          noteAt('l48-a1', 2, 5, 1, 0),
          noteAt('l48-a2', 4, 5, 2, 550),
        ],
      },
    ],
    completionTest: 'Record a complete song part in one session with clean timing and appropriate tone.',
  },
  {
    lessonNumber: 49,
    id: 'gg_49',
    stage: 'artist',
    title: 'Lesson 49: Teaching, Clinics, and Content Creation',
    objective: 'Explain guitar concepts clearly and create useful educational content.',
    teach: [
      'Task analysis: Breaking a guitar skill into small, sequential beginner-friendly steps.',
      'Demonstration first: Show the sound and hand position clearly before giving long theory explanations.',
      'Diagnosis: Spot root causes of buzz, mute, or timing errors and prescribe targeted fixes.',
      'Content structure: Hook → Explanation → Close-up Demonstration → Guided Practice → Recap.',
    ],
    commonMistakes: [
      'Talking too much before playing a sound',
      'Missing close-up hand demonstration',
      'Jumping over foundational steps',
      'No check to confirm the learner can perform the skill independently',
    ],
    exercises: [
      {
        id: 'l49_ex1',
        title: '5-Minute Em Lesson Plan & 3 Beginner Mistake Diagnoses',
        instruction: 'Build a structured lesson plan to teach Em in five minutes, diagnose three common beginner mistakes, and verify independent learner repetition.',
        notes: [
          noteAt('l49-1', 0, 0, 0, 0),
          noteAt('l49-2', 1, 2, 2, 550),
          noteAt('l49-3', 2, 2, 3, 1100),
        ],
      },
      {
        id: 'l49_ex2',
        title: '3-Minute Chord-Change Clinic & Close-Up Demo Recording',
        instruction: 'Outline a hook-to-recap educational video on chord changes and record a clear, concise audio/demo explanation with a measurable outcome.',
        notes: [
          noteAt('l49-c1', 1, 0, 0, 0),
          noteAt('l49-c2', 4, 1, 1, 550),
        ],
      },
    ],
    completionTest: 'Deliver a clear 10-minute lesson with a measurable learner outcome.',
  },
  {
    lessonNumber: 50,
    id: 'gg_50',
    stage: 'artist',
    title: 'Lesson 50: Capstone — Portfolio, Album, or Recital',
    objective: 'Produce a finished body of work that demonstrates your level.',
    teach: [
      'Portfolio curation: Assemble 4–6 cohesive pieces representing your technique, composition, and voice.',
      'Production timeline: Move decisively from rehearsal to recording, mixing/editing, and release.',
      'Artistic identity: Commit to the tones, repertoire, and phrasing that define your own sound.',
      'Programme notes & presentation: Document musical inspiration and present a finished 20–30 minute work.',
    ],
    commonMistakes: [
      'Choosing an unrealistic scope',
      'Leaving mixes or edits unfinished',
      'Missing a clear release deadline',
      'Copying another guitarist instead of shaping your own voice',
    ],
    exercises: [
      {
        id: 'l50_ex1',
        title: 'Capstone Format Selection & 4–6 Piece Portfolio Rehearsal',
        instruction: 'Choose EP, Recital, Video Series, or Portfolio, select 4–6 pieces totalling 20–30 minutes, rehearse to performance standard, and draft programme notes.',
        notes: [
          noteAt('l50-1', 0, 0, 0, 0),
          noteAt('l50-2', 3, 5, 1, 600),
          noteAt('l50-3', 5, 12, 4, 1200),
        ],
      },
      {
        id: 'l50_ex2',
        title: 'Final Recording, Mix & Artist Showcase Presentation',
        instruction: 'Record or film every piece, complete mixing/editing, verify all 10 Final Mastery Checklist items, and present your finished Capstone Portfolio.',
        notes: [
          noteAt('l50-f1', 1, 3, 1, 0),
          noteAt('l50-f2', 3, 7, 3, 600),
          noteAt('l50-f3', 5, 15, 4, 1200),
        ],
      },
    ],
    completionTest: 'Deliver a finished 20–30 minute body of work with consistent performance quality.',
  },
];

export const ALL_GUITAR_CURRICULUM_LESSONS: GuitarDetailedLesson[] = GUITAR_DETAILED_LESSONS;
