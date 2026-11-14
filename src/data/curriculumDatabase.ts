/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  CurriculumChapter,
  Complete19PointLesson,
} from '../types/curriculumMaster';
import { InstrumentType } from '../types/vibex';

// ============================================================================
// 1. MASTER CHAPTERS REGISTRY ACROSS ALL 4 INSTRUMENTS
// ============================================================================

export const CURRICULUM_CHAPTERS: CurriculumChapter[] = [
  // --------------------------------------------------------------------------
  // GUITAR CHAPTERS
  // --------------------------------------------------------------------------
  {
    id: 'g_ch_anatomy',
    instrument: 'guitar',
    level: 'level_1',
    title: 'Chapter 1: Anatomy, Posture & First Contact',
    subtitle: 'From headstock to bridge: building zero-effort balance',
    description: 'Master acoustic resonance, ergonomic seated balance, and string tuning without fretting hand tension.',
    estimatedMinutes: 45,
    prerequisites: [],
    lessonsCount: 5,
  },
  {
    id: 'g_ch_spider_em',
    instrument: 'guitar',
    level: 'level_1',
    title: 'Chapter 2: Dexterity, Spider Walk & First Chord',
    subtitle: 'Finger independence, 1mm fret wire rule, and E Minor',
    description: 'Eliminate buzzing with curved knuckles, train finger independence with the daily spider walk, and play E Minor.',
    estimatedMinutes: 50,
    prerequisites: ['g_ch_anatomy'],
    lessonsCount: 5,
  },
  {
    id: 'g_ch_c_g_d',
    instrument: 'guitar',
    level: 'level_1',
    title: 'Chapter 3: The 3 Core Chords (C, G, D)',
    subtitle: 'The foundational triad of acoustic songwriting',
    description: 'Learn C Major diagonal cascade, G Major resonance, D Major triangle shape, and pivot transitions.',
    estimatedMinutes: 60,
    prerequisites: ['g_ch_spider_em'],
    lessonsCount: 5,
  },
  {
    id: 'g_ch_open_strum',
    instrument: 'guitar',
    level: 'level_1',
    title: 'Chapter 4: Strumming Patterns & The Open Chord Family',
    subtitle: 'Folk D-D-U-U-D rhythm, A Major, E Major, Am & F mini-barre',
    description: 'Lock in rhythmic 4/4 pendulum strumming, expand your chord vocabulary, and play complete songs.',
    estimatedMinutes: 65,
    prerequisites: ['g_ch_c_g_d'],
    lessonsCount: 5,
  },
  {
    id: 'g_ch_bm_travis',
    instrument: 'guitar',
    level: 'level_2',
    title: 'Chapter 5: Barre Chords & Travis Fingerpicking',
    subtitle: 'B Minor full barre and P-I-M-A fingerpicking patterns',
    description: 'Develop index finger barre strength, master acoustic fingerpicking, and play classic ballad intros.',
    estimatedMinutes: 70,
    prerequisites: ['g_ch_open_strum'],
    lessonsCount: 4,
  },
  {
    id: 'g_ch_pentatonic_solos',
    instrument: 'guitar',
    level: 'level_2',
    title: 'Chapter 6: Pentatonic Scales & Soloing Articulation',
    subtitle: 'A Minor Pentatonic Box 1, hammer-ons, pull-offs, and slides',
    description: 'Navigate the fretboard scale patterns, expressive legato phrasing, and play famous melodic solos.',
    estimatedMinutes: 75,
    prerequisites: ['g_ch_bm_travis'],
    lessonsCount: 4,
  },
  {
    id: 'g_ch_reggae_arpeggio',
    instrument: 'guitar',
    level: 'level_2',
    title: 'Chapter 7: Advanced Rhythms & Rolling Arpeggios',
    subtitle: 'Reggae off-beat palm muting and 6-string sweeping arpeggios',
    description: 'Control groove dynamics, mute unwanted string vibration, and play rich fingerstyle accompaniments.',
    estimatedMinutes: 60,
    prerequisites: ['g_ch_pentatonic_solos'],
    lessonsCount: 3,
  },
  {
    id: 'g_ch_movable_barre',
    instrument: 'guitar',
    level: 'level_3',
    title: 'Chapter 8: Movable Barre Shapes & Chord Theory',
    subtitle: 'Movable E-Shape & A-Shape barres, triad formulas, and 5 boxes',
    description: 'Unlock every major and minor chord across the entire neck using movable root shapes and intervals.',
    estimatedMinutes: 80,
    prerequisites: ['g_ch_reggae_arpeggio'],
    lessonsCount: 5,
  },
  {
    id: 'g_ch_bending_blues',
    instrument: 'guitar',
    level: 'level_3',
    title: 'Chapter 9: Expressive Bending, Vibrato & 12-Bar Blues',
    subtitle: 'Reinforced pitch bends, vocal vibrato, and blues improvisation',
    description: 'Infuse your lead playing with human emotion, vocal vibrato sustain, and classic 12-bar blues progressions.',
    estimatedMinutes: 85,
    prerequisites: ['g_ch_movable_barre'],
    lessonsCount: 4,
  },
  {
    id: 'g_ch_modes_speed',
    instrument: 'guitar',
    level: 'level_4',
    title: 'Chapter 10: Modal Harmony & Speed Picking',
    subtitle: 'Dorian & Mixolydian modes, 120+ BPM alternate picking, chord extensions',
    description: 'Explore cinematic modes, build blistering alternate picking speed, and play complex chord voicings.',
    estimatedMinutes: 90,
    prerequisites: ['g_ch_bending_blues'],
    lessonsCount: 5,
  },
  {
    id: 'g_ch_virtuoso',
    instrument: 'guitar',
    level: 'level_5',
    title: 'Chapter 11: Virtuoso Techniques & Polyrhythms',
    subtitle: 'Sweep picking arpeggios, two-hand tapping, hybrid picking & polyrhythms',
    description: 'Master advanced physical techniques, cross-rhythms (3:4, 5:4), and chord melody arrangements.',
    estimatedMinutes: 100,
    prerequisites: ['g_ch_modes_speed'],
    lessonsCount: 5,
  },
  {
    id: 'g_ch_pro_mastery',
    instrument: 'guitar',
    level: 'level_6',
    title: 'Chapter 12: Professional Performance, Studio & Mastery',
    subtitle: 'DAW tracking, miking acoustics, master repertoire, and 2-hour endurance',
    description: 'Final professional graduation: recording engineering, stage presence, and full concert repertoire.',
    estimatedMinutes: 120,
    prerequisites: ['g_ch_virtuoso'],
    lessonsCount: 5,
  },

  // --------------------------------------------------------------------------
  // VIOLIN CHAPTERS
  // --------------------------------------------------------------------------
  {
    id: 'v_ch_setup_bow',
    instrument: 'violin',
    level: 'level_1',
    title: 'Chapter 1: Posture, Setup & The Classical Bow Hold',
    subtitle: 'Collarbone balance, straight left wrist, and curved bow hand',
    description: 'Support the instrument without left hand squeezing and develop a relaxed, flexible right hand bow grip.',
    estimatedMinutes: 45,
    prerequisites: [],
    lessonsCount: 4,
  },
  {
    id: 'v_ch_open_strings',
    instrument: 'violin',
    level: 'level_1',
    title: 'Chapter 2: Open-String Tone Production & Crossings',
    subtitle: 'Long bows at 50–60 BPM, contact point lanes, and string crossings',
    description: 'Draw clean, resonant sound parallel to the bridge and navigate string crossings without scraping adjacent strings.',
    estimatedMinutes: 50,
    prerequisites: ['v_ch_setup_bow'],
    lessonsCount: 4,
  },
  {
    id: 'v_ch_first_notes',
    instrument: 'violin',
    level: 'level_1',
    title: 'Chapter 3: First Position Notes on the A String',
    subtitle: 'Note B, C# high 2, D octave resonance, and first tunes',
    description: 'Form the natural hand frame, stop notes cleanly on the fingerboard, and play your first melodies.',
    estimatedMinutes: 55,
    prerequisites: ['v_ch_open_strings'],
    lessonsCount: 5,
  },
  {
    id: 'v_ch_finger_patterns',
    instrument: 'violin',
    level: 'level_2',
    title: 'Chapter 4: Left-Hand Finger Patterns & Scales',
    subtitle: 'High 2 vs Low 2 patterns, one-octave scales, and 4th-finger strength',
    description: 'Master major and minor finger spacings across all 4 strings and reinforce intonation with open strings.',
    estimatedMinutes: 60,
    prerequisites: ['v_ch_first_notes'],
    lessonsCount: 4,
  },
  {
    id: 'v_ch_bow_strokes',
    instrument: 'violin',
    level: 'level_2',
    title: 'Chapter 5: Bow Strokes & Articulation',
    subtitle: 'Detaché, legato slurring, martelé prep, and beginner repertoire',
    description: 'Control bow distribution, execute seamless string slurs, and perform Petzold Minuet No. 1 and Raag Bilawal.',
    estimatedMinutes: 65,
    prerequisites: ['v_ch_finger_patterns'],
    lessonsCount: 4,
  },
  {
    id: 'v_ch_shifting_3rd',
    instrument: 'violin',
    level: 'level_3',
    title: 'Chapter 6: Shifting into Third Position',
    subtitle: 'Thumb guide travel, same-finger shifts, and harmonic resonance',
    description: 'Expand your fingerboard range into third position with clean, confident slides and sympathetic resonance.',
    estimatedMinutes: 75,
    prerequisites: ['v_ch_bow_strokes'],
    lessonsCount: 3,
  },
  {
    id: 'v_ch_vibrato_prep',
    instrument: 'violin',
    level: 'level_3',
    title: 'Chapter 7: Vibrato Foundations & Intermediate Bowing',
    subtitle: 'Wall drills, tabletop exercises, pulse metronome, and dynamics',
    description: 'Develop relaxed wrist/arm vibrato oscillations and expressive dynamic contrast from pianissimo to fortissimo.',
    estimatedMinutes: 80,
    prerequisites: ['v_ch_shifting_3rd'],
    lessonsCount: 5,
  },
  {
    id: 'v_ch_positions_1_5',
    instrument: 'violin',
    level: 'level_4',
    title: 'Chapter 8: Positions 1–5 & Three-Octave Scales',
    subtitle: 'Fluid position shifts, double stops in thirds/sixths, and Seitz concertos',
    description: 'Command the full lower half of the fingerboard, play double stops cleanly, and master intermediate student concertos.',
    estimatedMinutes: 85,
    prerequisites: ['v_ch_vibrato_prep'],
    lessonsCount: 3,
  },
  {
    id: 'v_ch_spiccato_sautille',
    instrument: 'violin',
    level: 'level_4',
    title: 'Chapter 9: Off-String Bouncing Bow Strokes',
    subtitle: 'Spiccato at balance point, sautillé natural rebound, and rapid passages',
    description: 'Harness bow elasticity for sparkling, rapid off-string notes in classical and Indian classical fusion.',
    estimatedMinutes: 85,
    prerequisites: ['v_ch_positions_1_5'],
    lessonsCount: 3,
  },
  {
    id: 'v_ch_advanced_bowing',
    instrument: 'violin',
    level: 'level_5',
    title: 'Chapter 10: Virtuoso Bowing, High Positions & Harmonics',
    subtitle: 'Ricochet, collé, 6th/7th positions, artificial harmonics, and Bruch Concerto',
    description: 'Master complex concert bow strokes, high-register intonation, and romantic concert repertoire.',
    estimatedMinutes: 95,
    prerequisites: ['v_ch_spiccato_sautille'],
    lessonsCount: 5,
  },
  {
    id: 'v_ch_concert_mastery',
    instrument: 'violin',
    level: 'level_6',
    title: 'Chapter 11: Concert Mastery, Indian Tala & Studio',
    subtitle: 'Mendelssohn Concerto, Sarasate showpieces, gamaks, and studio miking',
    description: 'Full concert recital readiness, virtuosic showpieces, Indian tala improvisation, and professional recording.',
    estimatedMinutes: 120,
    prerequisites: ['v_ch_advanced_bowing'],
    lessonsCount: 5,
  },

  // --------------------------------------------------------------------------
  // KEYBOARD / PIANO CHAPTERS
  // --------------------------------------------------------------------------
  {
    id: 'k_ch_posture_reading',
    instrument: 'keyboard',
    level: 'level_1',
    title: 'Chapter 1: Posture, Hand Dome & Staff Reading',
    subtitle: 'Bench alignment, curved fingertips, finding Middle C, treble/bass clefs',
    description: 'Sit with ergonomic spinal alignment, shape a natural curved hand arch, and read fundamental musical notation.',
    estimatedMinutes: 45,
    prerequisites: [],
    lessonsCount: 4,
  },
  {
    id: 'k_ch_five_finger',
    instrument: 'keyboard',
    level: 'level_1',
    title: 'Chapter 2: Five-Finger Patterns & First Right-Hand Melodies',
    subtitle: '1-2-3-4-5 pattern in C, Ode to Joy, and Mary Had a Little Lamb',
    description: 'Train individual finger articulation at 60 BPM and play classic right-hand melodies.',
    estimatedMinutes: 50,
    prerequisites: ['k_ch_posture_reading'],
    lessonsCount: 5,
  },
  {
    id: 'k_ch_hands_together',
    instrument: 'keyboard',
    level: 'level_1',
    title: 'Chapter 3: Left-Hand Accompaniment & Hands Together',
    subtitle: 'Sustained bass roots, 5th shells, and two-hand coordination',
    description: 'Coordinate both hands playing independent musical lines: sustained bass roots with moving right-hand melodies.',
    estimatedMinutes: 55,
    prerequisites: ['k_ch_five_finger'],
    lessonsCount: 4,
  },
  {
    id: 'k_ch_scales_triads',
    instrument: 'keyboard',
    level: 'level_2',
    title: 'Chapter 4: One-Octave Scales, Thumb Crossings & Triads',
    subtitle: 'C/G/F major scales, major/minor triads, and I-IV-V progressions',
    description: 'Master smooth thumb-under transitions, construct triads across keys, and play standard chord progressions.',
    estimatedMinutes: 65,
    prerequisites: ['k_ch_hands_together'],
    lessonsCount: 4,
  },
  {
    id: 'k_ch_classical_foundation',
    instrument: 'keyboard',
    level: 'level_2',
    title: 'Chapter 5: Foundation Repertoire & Etudes',
    subtitle: 'Petzold Minuet in G, Clementi Sonatina Op. 36 No. 1, and Burgmüller',
    description: 'Develop musical phrasing, clean articulation, and perform classical sonatinas and contemporary ballads.',
    estimatedMinutes: 70,
    prerequisites: ['k_ch_scales_triads'],
    lessonsCount: 4,
  },
  {
    id: 'k_ch_two_octave_scales',
    instrument: 'keyboard',
    level: 'level_3',
    title: 'Chapter 6: Two-Octave Scales, Inversions & 7th Chords',
    subtitle: 'Contrary motion scales, 2-octave arpeggios, 7th chords, and voice leading',
    description: 'Expand across multiple octaves with smooth thumb crossings and master root/1st/2nd chord inversions.',
    estimatedMinutes: 75,
    prerequisites: ['k_ch_classical_foundation'],
    lessonsCount: 4,
  },
  {
    id: 'k_ch_hanon_inventions',
    instrument: 'keyboard',
    level: 'level_3',
    title: 'Chapter 7: Hanon Finger Independence & Bach Inventions',
    subtitle: 'Hanon 1–10, Bach Invention No. 1, Für Elise, and Mozart K. 545',
    description: 'Build equal finger strength, play polyphonic counterpoint, and master intermediate classical repertoire.',
    estimatedMinutes: 80,
    prerequisites: ['k_ch_two_octave_scales'],
    lessonsCount: 5,
  },
  {
    id: 'k_ch_three_octave_jazz',
    instrument: 'keyboard',
    level: 'level_4',
    title: 'Chapter 8: Three-Octave Velocity, Hanon 11–20 & Jazz 2-5-1',
    subtitle: 'Czerny Op. 299, jazz extended voicings (9ths/11ths), and lead projection',
    description: 'Develop rapid scale velocity, voice the melody cleanly above harmony, and comp over jazz progressions.',
    estimatedMinutes: 90,
    prerequisites: ['k_ch_hanon_inventions'],
    lessonsCount: 4,
  },
  {
    id: 'k_ch_romantic_impressionist',
    instrument: 'keyboard',
    level: 'level_4',
    title: 'Chapter 9: Romantic Phrasing & Impressionist Pedaling',
    subtitle: 'Chopin Nocturne in Eb, Beethoven Moonlight Sonata, Debussy Clair de Lune',
    description: 'Master expressive rubato, delicate pedal coloring, and lyrical cantabile touch in major classical masterpieces.',
    estimatedMinutes: 95,
    prerequisites: ['k_ch_three_octave_jazz'],
    lessonsCount: 4,
  },
  {
    id: 'k_ch_polyrhythms_etudes',
    instrument: 'keyboard',
    level: 'level_5',
    title: 'Chapter 10: Polyrhythms, Virtuoso Etudes & Pathétique',
    subtitle: '3:2 and 4:3 polyrhythms, double-note scales, and Beethoven Sonata Pathétique',
    description: 'Conquer complex independent rhythmic divisions and perform demanding concert etudes.',
    estimatedMinutes: 105,
    prerequisites: ['k_ch_romantic_impressionist'],
    lessonsCount: 5,
  },
  {
    id: 'k_ch_pro_recital',
    instrument: 'keyboard',
    level: 'level_6',
    title: 'Chapter 11: Professional Recital, Bach WTC & Production',
    subtitle: 'Bach fugues, Chopin Ballades, studio MIDI velocity sculpting, and recital',
    description: 'Final concert piano mastery: complex 4-voice polyphony, DAW orchestration, and recital examination.',
    estimatedMinutes: 120,
    prerequisites: ['k_ch_polyrhythms_etudes'],
    lessonsCount: 5,
  },

  // --------------------------------------------------------------------------
  // BANSURI CHAPTERS
  // --------------------------------------------------------------------------
  {
    id: 'b_ch_embouchure_sadhana',
    instrument: 'bansuri',
    level: 'level_1',
    title: 'Chapter 1: Posture, Embouchure & Swar Sadhana',
    subtitle: 'Bamboo anatomy, 45° air stream angle, diaphragmatic breath, long tone Sa',
    description: 'Produce a crystal-clear, non-airy tone by splitting the air stream across the blowhole and sustain Sa over Tanpura.',
    estimatedMinutes: 45,
    prerequisites: [],
    lessonsCount: 5,
  },
  {
    id: 'b_ch_middle_octave',
    instrument: 'bansuri',
    level: 'level_1',
    title: 'Chapter 2: Flat Finger Pads & Middle Octave Swaras',
    subtitle: 'Flat pad airtight sealing, Sa-Re-Ga-Ma-Pa-Dha-Ni, and Saral Sargam',
    description: 'Seal holes airtight with the soft fleshy middle pads of the fingers and play complete middle octave sargams.',
    estimatedMinutes: 50,
    prerequisites: ['b_ch_embouchure_sadhana'],
    lessonsCount: 5,
  },
  {
    id: 'b_ch_first_frameworks',
    instrument: 'bansuri',
    level: 'level_1',
    title: 'Chapter 3: Note Frameworks & First Devotional Melodies',
    subtitle: 'Bilawal & Yaman note frameworks, double-note sargam, and bhajans',
    description: 'Explore natural and sharp-fourth note frameworks and play your first stepwise devotional tunes.',
    estimatedMinutes: 55,
    prerequisites: ['b_ch_middle_octave'],
    lessonsCount: 3,
  },
  {
    id: 'b_ch_alankars_taar_sa',
    instrument: 'bansuri',
    level: 'level_2',
    title: 'Chapter 4: Alankars, Breath Swells & Taar Sa',
    subtitle: '3-note alankars, dynamic swells without pitch drift, and upper octave Sa',
    description: 'Build finger agility with structured alankar patterns and produce upper octave notes with focused air velocity.',
    estimatedMinutes: 60,
    prerequisites: ['b_ch_first_frameworks'],
    lessonsCount: 3,
  },
  {
    id: 'b_ch_first_ragas',
    instrument: 'bansuri',
    level: 'level_2',
    title: 'Chapter 5: Foundational Ragas (Bilawal, Yaman, Kafi)',
    subtitle: 'Slow alaap, Teentaal/Rupak bandishes, and Bollywood lyrical songs',
    description: 'Begin genuine classical raga practice with characteristic phrases, slow alaap, and rhythmic compositions.',
    estimatedMinutes: 70,
    prerequisites: ['b_ch_alankars_taar_sa'],
    lessonsCount: 4,
  },
  {
    id: 'b_ch_two_octaves_layas',
    instrument: 'bansuri',
    level: 'level_3',
    title: 'Chapter 6: Two Octaves & Alankars in 3 Layas',
    subtitle: 'Mandra Saptak (lower octave), skip patterns, and zig-zag alankars',
    description: 'Expand your flute range downward into the lower octave and play alankars in vilambit, madhya, and drut layas.',
    estimatedMinutes: 75,
    prerequisites: ['b_ch_first_ragas'],
    lessonsCount: 4,
  },
  {
    id: 'b_ch_meend_bhairavi',
    instrument: 'bansuri',
    level: 'level_3',
    title: 'Chapter 7: Meend Ornamentation, Raag Bhairavi & Durga',
    subtitle: 'Continuous finger-peel glides, kan swar, 4 komal swaras, and pentatonics',
    description: 'Master the vocal glide (meend) and explore the contrasting moods of Raag Bhairavi and pentatonic Raag Durga.',
    estimatedMinutes: 80,
    prerequisites: ['b_ch_two_octaves_layas'],
    lessonsCount: 5,
  },
  {
    id: 'b_ch_gamak_darbari',
    instrument: 'bansuri',
    level: 'level_4',
    title: 'Chapter 8: Gamak, Microtonal Andolan & Raag Darbari',
    subtitle: 'Diaphragmatic pulses, slow microtonal oscillations, and grave midnight raga',
    description: 'Execute powerful diaphragmatic gamaks and navigate the deep, serious mood of Raag Darbari Kanada.',
    estimatedMinutes: 90,
    prerequisites: ['b_ch_meend_bhairavi'],
    lessonsCount: 3,
  },
  {
    id: 'b_ch_taans_bageshri',
    instrument: 'bansuri',
    level: 'level_4',
    title: 'Chapter 9: Fast Taans, Khatka/Murki & Raag Bageshri',
    subtitle: 'Rapid finger clusters, Raag Todi, Raag Bageshri, and Raag Malkauns',
    description: 'Play rapid classical taans with sharp khatka/murki ornaments and perform full multi-movement classical ragas.',
    estimatedMinutes: 95,
    prerequisites: ['b_ch_gamak_darbari'],
    lessonsCount: 5,
  },
  {
    id: 'b_ch_three_octaves_puriya',
    instrument: 'bansuri',
    level: 'level_5',
    title: 'Chapter 10: Three-Octave Range & Raag Puriya Dhanashri',
    subtitle: 'Upper register Taar Ga/Ma/Pa, circular phrasing, and evening sunset raga',
    description: 'Extend into the extreme upper register with refined embouchure control and perform complex evening ragas.',
    estimatedMinutes: 105,
    prerequisites: ['b_ch_taans_bageshri'],
    lessonsCount: 5,
  },
  {
    id: 'b_ch_concert_raga_mastery',
    instrument: 'bansuri',
    level: 'level_6',
    title: 'Chapter 11: Concert Performance, Multi-Taal & Recording',
    subtitle: 'Time-of-day concert programming, Teentaal/Ektaal/Jhaptaal, studio miking',
    description: 'Final classical bansuri mastery: complete recital performance, multi-taal layakari, and studio recording.',
    estimatedMinutes: 120,
    prerequisites: ['b_ch_three_octaves_puriya'],
    lessonsCount: 5,
  },
];

// ============================================================================
// 2. MASTER 19-POINT COMPLETE LESSONS DATABASE
// ============================================================================

export const COMPLETE_LESSONS_DATABASE: Record<string, Complete19PointLesson> = {
  // --------------------------------------------------------------------------
  // GUITAR LESSON 1: Anatomy & First Contact
  // --------------------------------------------------------------------------
  'G1.1.1': {
    id: 'G1.1.1',
    instrument: 'guitar',
    level: 'level_1',
    chapterId: 'g_ch_anatomy',
    lessonNumber: '1.1',
    title: 'Guitar Anatomy: The Instrument Blueprint',
    subtitle: 'From headstock to bridge: understanding acoustic resonance',
    estimatedMinutes: 12,
    sourceReference: 'Guitar Curriculum Level 1 (Week 1, Day 1–2)',
    introduction: 'The acoustic guitar is a masterpiece of woodworking and acoustic physics. In this foundational lesson, you learn the name, function, and vibrational role of every component so you can handle, tune, and play your guitar with total confidence.',
    learningObjectives: [
      'Identify the 3 primary sections: Headstock, Neck, and Body',
      'Understand how the bridge transfers string vibration into the soundboard cavity',
      'Name the 6 tuning machine pegs and their respective strings',
      'Locate the Nut, Fret Wires, and Soundhole on your own instrument',
    ],
    prerequisites: ['No prior musical experience needed'],
    theoreticalExplanation: 'Sound begins when a plucked string vibrates at a specific frequency. That vibration travels over the bone Nut at fret zero and across the Saddle into the Bridge. The wooden Soundboard (top) acts as a natural mechanical diaphragm, displacing air inside the hollow resonant cavity and projecting rich acoustic sound outward through the Soundhole.',
    illustrations: {
      title: 'Acoustic Guitar Structural Anatomy',
      diagramType: 'schematic_diagram',
      description: 'Orthographic schematic showing Headstock, Neck with Fret Wires, Soundboard, Bridge, and 6 String Paths.',
      visualElements: ['Headstock & 6 Pegs', 'Bone Nut', 'Fret Wires 1–20', 'Soundhole Rosette', 'Bridge & Bridge Pins'],
    },
    animatedDemonstration: {
      mentorAction: 'explain',
      suggestedCameraAngle: 'front_full',
      durationSeconds: 15,
      movementVector: {
        type: 'strum_vector',
        label: 'Vibrational Energy Flow: Strings → Bridge → Soundhole',
        color: '#8067FF',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Rest the waist of the guitar body on your right thigh while seated upright.',
        mechanicalCue: 'Keep the back of the guitar flat against your lower chest without tipping backward.',
        visualFocus: 'Ensure the soundhole faces directly forward toward your listener.',
      },
      {
        stepNumber: 2,
        instruction: 'Trace the low 6th string with your index finger from bridge pin to peg 1 on the headstock.',
        mechanicalCue: 'Notice how the string sits cleanly in its dedicated nut slot without binding.',
        visualFocus: 'Inspect the winding post on the headstock.',
      },
      {
        stepNumber: 3,
        instruction: 'Gently pluck open string 6 and place your palm against the soundboard wood.',
        mechanicalCue: 'Feel the rapid mechanical oscillation spreading through the spruce or cedar top.',
        visualFocus: 'Observe how the vibration sustains naturally.',
      },
    ],
    musicalNotation: {
      type: 'tab',
      content: 'e|---X---|\nB|---X---|\nG|---X---|\nD|---X---|\nA|---X---|\nE|---0---| (Low E Open Pluck)',
      timeSignature: '4/4',
    },
    referenceAudio: {
      instrument: 'guitar',
      frequencies: [82.41],
      durationMs: 3000,
      description: 'Acoustic Guitar Open Low E (82.41 Hz) fundamental resonance',
    },
    guidedPractice: {
      prompt: 'Pluck each open string from 6 to 1 and recite the names aloud: E - A - D - G - B - E',
      tempoBpm: 60,
      repetitions: 4,
      visualGuidePrompt: 'Watch the animated string highlights as each tone rings.',
    },
    independentPractice: {
      dailyGoalMinutes: 5,
      targetRepetitions: 10,
      instructions: 'Name and touch each part of the guitar from memory: Headstock, Nut, Fret 5, Soundhole, Bridge.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Tilting the guitar face-up toward the ceiling to look at fingers',
        rootCause: 'Lack of spatial awareness, forcing the fretting wrist into a painful 90-degree bend',
        visualIndicator: 'Guitar soundhole pointing at ceiling rather than forward',
      },
    ],
    correctionInstructions: [
      {
        action: 'Keep guitar vertical against chest',
        tactileFix: 'Sit tall, look over the top edge of the fretboard, and rely on side dot markers rather than tilting.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'vision_posture',
      targetMetric: 'Spine inclination & guitar tilt angle',
      tolerance: 15,
      guidancePrompt: 'Ensure your camera sees your chest and guitar body; maintain upright 90° spine angle.',
    },
    knowledgeAssessment: [
      {
        id: 'g1_q1',
        prompt: 'Which component transfers string vibration directly into the guitar soundboard?',
        options: ['Tuning Peg', 'Bridge & Saddle', 'Pickguard', 'Headstock'],
        correctIndex: 1,
        explanation: 'The Bridge and Saddle anchor the strings to the top soundboard, transmitting physical kinetic energy directly into the wooden resonance chamber.',
      },
      {
        id: 'g1_q2',
        prompt: 'What are the names of the 6 open strings from thickest to thinnest?',
        options: ['E - B - G - D - A - E', 'E - A - D - G - B - E', 'C - D - E - F - G - A', 'D - G - B - E - A - D'],
        correctIndex: 1,
        explanation: 'Standard guitar tuning from 6th string (thickest) to 1st string (thinnest) is E - A - D - G - B - E.',
      },
    ],
    performanceAssessment: {
      prompt: 'Pluck open Low E string (82.4 Hz) with clear acoustic resonance',
      expectedResult: 'Clean fundamental pitch ringing at 82.4 Hz within ±35 cents',
      targetNoteOrChord: 'E2',
      targetFrequency: 82.41,
      passCriteria: 'Audio engine detects pitch E2 with confidence >= 0.85',
    },
    lessonSummary: {
      keyTakeaways: [
        'The guitar has 3 main parts: Headstock, Neck, and Body.',
        'Sound is created by string vibration amplified naturally by the wooden hollow body.',
        'Standard tuning is E - A - D - G - B - E from thickest (6th) to thinnest (1st).',
      ],
      muscleMemoryAnchor: 'Keep guitar resting vertically against your ribcage without tipping back.',
    },
    homeworkRevision: {
      dailyDrill: 'Pluck each open string 4 times in rhythm while naming the notes aloud.',
      targetRepetitions: 5,
      reviewFrequency: 'Daily before every practice session',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'G1.1.2',
    },
  },

  // --------------------------------------------------------------------------
  // GUITAR LESSON 2: Spider Walk & E Minor Chord
  // --------------------------------------------------------------------------
  'G1.2.3': {
    id: 'G1.2.3',
    instrument: 'guitar',
    level: 'level_1',
    chapterId: 'g_ch_spider_em',
    lessonNumber: '2.3',
    title: 'Master E Minor (Em): Your First 2-Finger Acoustic Chord',
    subtitle: 'Deep, resonant minor harmony with 2 fingers and 6 ringing strings',
    estimatedMinutes: 15,
    sourceReference: 'Guitar Curriculum Level 1 (Week 1, Day 5–7)',
    introduction: 'The E Minor (Em) chord is the most natural, rich acoustic chord on the guitar. Requiring only two fretting fingers on the 2nd fret while all other four strings vibrate openly, Em provides an immediate gateway into playing real songs.',
    learningObjectives: [
      'Position middle finger (2) on 5th string 2nd fret and ring finger (3) on 4th string 2nd fret',
      'Maintain arched knuckles to keep open strings 3, 2, and 1 ringing clearly',
      'Execute a smooth, unified 6-string down-strum in 4/4 time',
      'Perform chord formation, release, and reformation drills within 3 seconds',
    ],
    prerequisites: ['G1.1.1', 'G1.1.4'],
    theoreticalExplanation: 'An E Minor triad consists of the notes E (Root), G (Minor 3rd), and B (Perfect 5th). In standard guitar tuning, pressing the 5th string at fret 2 produces B, and pressing the 4th string at fret 2 produces E. Strumming all 6 strings sounds E2 - B2 - E3 - G3 - B3 - E4, providing massive acoustic depth.',
    illustrations: {
      title: 'E Minor (Em) Chord Box Diagram',
      diagramType: 'chord_box_diagram',
      description: 'Standard 6-string chord box showing frets 1, 2, 3 with dots on string 5 fret 2 (Finger 2) and string 4 fret 2 (Finger 3).',
      visualElements: ['String 6: Open (O)', 'String 5: Fret 2 (Finger 2)', 'String 4: Fret 2 (Finger 3)', 'Strings 3, 2, 1: Open (O)'],
    },
    animatedDemonstration: {
      mentorAction: 'strum_chord',
      suggestedCameraAngle: 'closeup_action',
      durationSeconds: 15,
      movementVector: {
        type: 'finger_press',
        label: 'Synchronized 2-Finger Drop on Fret 2',
        color: '#4ADE80',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Place middle finger (2) on string 5 at the 2nd fret, right behind the metal wire.',
        mechanicalCue: 'Curve the knuckle high so the underside of the finger does not drag on string 4.',
        visualFocus: 'Fingertip touching perpendicular to the rosewood fretboard.',
      },
      {
        stepNumber: 2,
        instruction: 'Tuck ring finger (3) directly underneath on string 4 at the 2nd fret.',
        mechanicalCue: 'Stack both fingers neatly inside the 2nd fret space right behind the fret wire.',
        visualFocus: 'Ensure ring finger does not lean against the open 3rd string.',
      },
      {
        stepNumber: 3,
        instruction: 'Pluck each string individually from 6 to 1 to test for zero buzz or dead damping.',
        mechanicalCue: 'Listen for: Low E (ring), B (ring), E (ring), G (ring), B (ring), High E (ring).',
        visualFocus: 'Clear daylight visible underneath your arched knuckles.',
      },
      {
        stepNumber: 4,
        instruction: 'Sweep your pick smoothly across all 6 strings in one steady downward stroke.',
        mechanicalCue: 'Keep the right wrist relaxed like brushing crumbs off a table.',
        visualFocus: 'All 6 strings vibrating in harmonic resonance.',
      },
    ],
    musicalNotation: {
      type: 'tab',
      content: 'e|---0---|\nB|---0---|\nG|---0---|\nD|---2---| ← Finger 3\nA|---2---| ← Finger 2\nE|---0---| (Strum all 6 strings)',
      timeSignature: '4/4',
    },
    referenceAudio: {
      instrument: 'guitar',
      frequencies: [82.41, 123.47, 164.81, 196.0, 246.94, 329.63],
      durationMs: 3500,
      description: 'Acoustic E Minor (Em) full 6-string open chord strum',
    },
    guidedPractice: {
      prompt: 'Strum E Minor on beat 1, hold for 4 counts, then strum again: 1-2-3-4',
      tempoBpm: 60,
      repetitions: 8,
      visualGuidePrompt: 'Watch the strumming pendulum sweep across all 6 highlighted strings.',
    },
    independentPractice: {
      dailyGoalMinutes: 10,
      targetRepetitions: 15,
      instructions: 'Chord Flash Drill: Form Em, strum, release hand, shake out fingers, reform within 3 seconds.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Ring finger collapsing flat and muting the open G (3rd) string into a dull thud',
        rootCause: 'Wrist dropped too low beneath the neck, flattening finger arches',
        visualIndicator: 'Ring finger belly physically touching the 3rd string',
      },
      {
        mistake: 'Fingers placed in the middle of fret 2 causing metallic buzzing',
        rootCause: 'Fingertips too far back from the metal fret wire',
        visualIndicator: 'Gap of more than 5mm between fingers and the 2nd fret wire',
      },
    ],
    correctionInstructions: [
      {
        action: 'Bring wrist slightly forward and curl knuckles high',
        tactileFix: 'Stand fingers straight on their tips like ballerina shoes on pointe.',
      },
      {
        action: 'Slide both fingers forward right behind fret wire 2',
        tactileFix: 'Feel the proximity of the metal wire crown against your fingertips.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'chord_recognition',
      targetMetric: 'E Minor polyphonic template match score',
      tolerance: 15,
      guidancePrompt: 'Strum full Em chord into microphone; AI chromagram verifies all 6 strings sounding cleanly.',
    },
    knowledgeAssessment: [
      {
        id: 'g_em_q1',
        prompt: 'Which two strings are pressed with fingers in the standard E Minor chord?',
        options: ['Strings 1 & 2', 'Strings 5 & 4', 'Strings 6 & 5', 'Strings 3 & 2'],
        correctIndex: 1,
        explanation: 'In the E Minor chord, finger 2 frets string 5 (A) at fret 2, and finger 3 frets string 4 (D) at fret 2.',
      },
      {
        id: 'g_em_q2',
        prompt: 'How many strings are strummed when playing open E Minor?',
        options: ['4 strings', '5 strings', 'All 6 strings', 'Only 2 strings'],
        correctIndex: 2,
        explanation: 'E Minor is a full 6-string chord; all six strings are strummed in unison.',
      },
    ],
    performanceAssessment: {
      prompt: 'Strum full E Minor chord and let all 6 strings ring into the audio engine',
      expectedResult: 'Polyphonic chord analyzer classifies chord as Em with root E2',
      targetNoteOrChord: 'Em',
      targetFrequency: 82.41,
      passCriteria: 'Audio analyzer detects Em chord with confidence >= 0.85 and 0 unvoiced strings',
    },
    lessonSummary: {
      keyTakeaways: [
        'E Minor uses 2 fingers on fret 2 of strings 5 and 4.',
        'Knuckles must be arched high to keep open strings 3, 2, and 1 ringing clearly.',
        'Strum smoothly across all 6 strings.',
      ],
      muscleMemoryAnchor: 'Form fingers 2 and 3 as a single synchronized pair landing together.',
    },
    homeworkRevision: {
      dailyDrill: '10 repetitions of the Chord Flash Drill: form Em, strum, release, reform.',
      targetRepetitions: 10,
      reviewFrequency: 'Daily for the first 2 weeks',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'G1.2.4',
    },
  },

  // --------------------------------------------------------------------------
  // VIOLIN LESSON 1: Posture & Bow Hold
  // --------------------------------------------------------------------------
  'V1.1.2': {
    id: 'V1.1.2',
    instrument: 'violin',
    level: 'level_1',
    chapterId: 'v_ch_setup_bow',
    lessonNumber: '1.2',
    title: 'Collarbone Balance: Squeeze-Free Violin Position',
    subtitle: 'Support the violin naturally between collarbone and jaw without left-hand gripping',
    estimatedMinutes: 12,
    sourceReference: 'Violin Curriculum Level 1 (Lesson 1: Holding the Violin)',
    introduction: 'The greatest obstacle in violin playing is tension. When a beginner clutches the neck with their left hand, finger dexterity is completely paralyzed. In this lesson, you master the 20-second hands-free collarbone balance drill.',
    learningObjectives: [
      'Rest the lower edge of the violin comfortably on the left collarbone shelf',
      'Anchor the chin/jaw lightly into the chinrest without clamping the neck',
      'Elevate the scroll slightly above horizontal (pointing 10 o’clock forward-left)',
      'Perform the 20-second hands-free balance drill with complete relaxation',
    ],
    prerequisites: ['V1.1.1'],
    theoreticalExplanation: 'The human head weighs approximately 4.5 to 5.5 kg. By resting the weight of the head through the jawbone onto the chinrest cushioned by the collarbone and shoulder rest, gravity provides 100% of the holding force. This completely liberates the left arm and hand to glide effortlessly along the fingerboard.',
    illustrations: {
      title: 'Violin Collarbone Ergonomics',
      diagramType: 'ergonomic_posture_diagram',
      description: 'Side and front biomechanical views showing collarbone contact point, level jawline, and straight soft wrist.',
      visualElements: ['Collarbone Shelf', 'Chinrest Contact', 'Straight Wrist Alignment', 'Scroll at Eye Level'],
    },
    animatedDemonstration: {
      mentorAction: 'hold_posture',
      suggestedCameraAngle: 'side_posture',
      durationSeconds: 15,
      movementVector: {
        type: 'wrist_rotation',
        label: 'Straight Soft Wrist with Free Floating Thumb',
        color: '#38BDF8',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Stand tall with feet shoulder-width apart, weight balanced equally on both feet.',
        mechanicalCue: 'Roll shoulders up, back, and down to release trapped trapezius tension.',
        visualFocus: 'Eyes forward, head level.',
      },
      {
        stepNumber: 2,
        instruction: 'Bring the violin up to your left collarbone with your right hand holding the bout.',
        mechanicalCue: 'Point the scroll forward-left toward the 10 o’clock position.',
        visualFocus: 'Ensure the tailpiece aligns with your neck center.',
      },
      {
        stepNumber: 3,
        instruction: 'Rest your jaw gently into the contoured cup of the chinrest.',
        mechanicalCue: 'Do NOT squeeze or clamp down; simply release the natural weight of your head.',
        visualFocus: 'Check that your nose points along the scroll line.',
      },
      {
        stepNumber: 4,
        instruction: 'Remove your left hand completely from the violin neck and let your arm hang at your side.',
        mechanicalCue: 'Hold this balanced position for 20 steady seconds without gripping.',
        visualFocus: 'Confirm the violin remains perfectly horizontal without slipping.',
      },
    ],
    musicalNotation: {
      type: 'sheet',
      content: 'Posture Balance Drill: 20s Hold | 10s Rest | 5 Repetitions',
    },
    referenceAudio: {
      instrument: 'violin',
      frequencies: [440.0],
      durationMs: 2500,
      description: 'Concert Pitch A4 (440 Hz) reference drone for alignment',
    },
    guidedPractice: {
      prompt: 'Perform the 20-second hands-free balance drill. Keep shoulders down and breathe steadily.',
      tempoBpm: 60,
      repetitions: 5,
      visualGuidePrompt: 'Watch the avatar maintain stable horizontal posture without neck drop.',
    },
    independentPractice: {
      dailyGoalMinutes: 5,
      targetRepetitions: 5,
      instructions: 'Repeat the 20s hold / 10s rest balance drill in front of a mirror daily.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Left wrist collapsing inward against the underside of the neck (Waiter’s Tray)',
        rootCause: 'Supporting the violin weight with the left hand instead of the collarbone shelf',
        visualIndicator: 'Left wrist bent backwards touching the wood of the neck',
      },
      {
        mistake: 'Clamping the head down aggressively causing neck pain and shoulder hunch',
        rootCause: 'Improper shoulder rest height or poor chinrest fit',
        visualIndicator: 'Left shoulder hiked upward toward the ear',
      },
    ],
    correctionInstructions: [
      {
        action: 'Maintain a straight line from left knuckles down forearm',
        tactileFix: 'Imagine an egg resting between your left wrist and the neck wood.',
      },
      {
        action: 'Adjust shoulder rest height until head rests naturally without hunching',
        tactileFix: 'Release neck muscles; only the natural weight of the head holds the instrument.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'vision_posture',
      targetMetric: 'Violin scroll angle (> 60°) and shoulder symmetry (< 12° hunch)',
      tolerance: 10,
      guidancePrompt: 'Stand in front of webcam; AI tracks scroll horizontal plane and shoulder balance.',
    },
    knowledgeAssessment: [
      {
        id: 'v_pos_q1',
        prompt: 'Where should the primary weight of the violin rest?',
        options: ['In the left palm', 'On the left collarbone shelf', 'On the left knee', 'Supported by the right arm'],
        correctIndex: 1,
        explanation: 'The violin must rest on the left collarbone shelf cushioned by the shoulder rest, leaving the left hand completely weightless and free.',
      },
    ],
    performanceAssessment: {
      prompt: 'Hold violin horizontally in playing position for 20 seconds hands-free',
      expectedResult: 'Computer vision confirms scroll maintained above 60° without left-hand support',
      targetNoteOrChord: 'Position Stability',
      passCriteria: 'Posture score >= 90% for 20 consecutive seconds',
    },
    lessonSummary: {
      keyTakeaways: [
        'Gravity and head weight hold the violin; the left hand never supports instrument weight.',
        'Left wrist must remain straight and supple without collapsing into a waiter’s tray.',
        'Scroll points forward-left at the 10 o’clock angle.',
      ],
      muscleMemoryAnchor: 'Soft jaw on chinrest, level shoulders, floating left arm.',
    },
    homeworkRevision: {
      dailyDrill: '5 repetitions of the 20-second hands-free balance drill in front of a mirror.',
      targetRepetitions: 5,
      reviewFrequency: 'Daily before touching the bow',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'V1.1.3',
    },
  },

  // --------------------------------------------------------------------------
  // KEYBOARD LESSON 1: Finding Middle C & Hand Shape
  // --------------------------------------------------------------------------
  'K1.1.3': {
    id: 'K1.1.3',
    instrument: 'keyboard',
    level: 'level_1',
    chapterId: 'k_ch_posture_reading',
    lessonNumber: '1.3',
    title: 'Keyboard Geography: Finding Middle C & Octaves',
    subtitle: '12 semitones, 2/3 black key landmarks, and navigating 88 keys',
    estimatedMinutes: 12,
    sourceReference: 'Piano Curriculum Level 1 (Finger Numbering & Keyboard Layout)',
    introduction: 'The piano keyboard may look intimidating with 88 black and white keys, but it is actually a simple repeating pattern of just 12 notes. In this lesson, you discover the secret visual landmarks of the black keys to locate Middle C instantly on any piano in the world.',
    learningObjectives: [
      'Recognize the alternating 2-black-key and 3-black-key groups',
      'Locate note C immediately to the left of any group of two black keys',
      'Identify Middle C (C4 = 261.63 Hz) in relation to the piano brand logo and seating center',
      'Play all C notes ascending across the entire keyboard with finger 3',
    ],
    prerequisites: ['K1.1.1', 'K1.1.2'],
    theoreticalExplanation: 'The acoustic piano has 88 keys (52 white keys and 36 black keys). The white keys are named after the musical alphabet: A, B, C, D, E, F, G. The black keys are arranged in repeating clusters of two and three. Note C is always located directly to the left of the group of TWO black keys. Middle C (C4) is the central reference point connecting the treble clef and bass clef.',
    illustrations: {
      title: 'Piano Keyboard Black Key Geography',
      diagramType: 'keyboard_map_diagram',
      description: 'Overhead schematic of keyboard highlighting the two black key group and pointing to C directly to its left.',
      visualElements: ['Two Black Keys (Twin Chopsticks)', 'Three Black Keys (Fork Prongs)', 'Note C Landmark', 'Middle C Center'],
    },
    animatedDemonstration: {
      mentorAction: 'explain',
      suggestedCameraAngle: 'overhead_hands',
      durationSeconds: 15,
      movementVector: {
        type: 'finger_press',
        label: 'Finger 3 dropping on Middle C (261.63 Hz)',
        color: '#54D6C3',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Scan the keyboard from left to right and notice how black keys appear in pairs: 2, 3, 2, 3.',
        mechanicalCue: 'Place two fingers over any pair of two black keys.',
        visualFocus: 'Look for the gap between the groups of 2 and 3.',
      },
      {
        stepNumber: 2,
        instruction: 'Slide your finger to the white key immediately to the left of the two black keys.',
        mechanicalCue: 'This white key is ALWAYS Note C.',
        visualFocus: 'Notice the shape: C hugs the left edge of the two black keys.',
      },
      {
        stepNumber: 3,
        instruction: 'Find the C that sits directly in front of the center of your body and the piano brand logo.',
        mechanicalCue: 'This is Middle C (C4). Press it with curved finger 3.',
        visualFocus: 'Listen to the balanced middle register chime ringing at 261.63 Hz.',
      },
      {
        stepNumber: 4,
        instruction: 'Travel across the keyboard playing every C from lowest to highest: C1, C2, C3, C4, C5, C6, C7, C8.',
        mechanicalCue: 'Maintain curved hand posture with a relaxed, floating forearm.',
        visualFocus: 'Observe how each octave sounds higher yet identical in pitch class.',
      },
    ],
    musicalNotation: {
      type: 'sheet',
      content: 'Middle C (C4): Sits on ledger line between Treble and Bass clefs | Frequency: 261.63 Hz',
    },
    referenceAudio: {
      instrument: 'keyboard',
      frequencies: [261.63],
      durationMs: 3000,
      description: 'Acoustic Grand Piano Middle C (261.63 Hz) clean strike',
    },
    guidedPractice: {
      prompt: 'Play Middle C 4 times with finger 3, then find the C one octave higher and play 4 times.',
      tempoBpm: 60,
      repetitions: 4,
      visualGuidePrompt: 'Watch the highlighted keybed illuminate Middle C in glowing cyan.',
    },
    independentPractice: {
      dailyGoalMinutes: 5,
      targetRepetitions: 10,
      instructions: 'Close your eyes, place hands in lap, open eyes, and touch Middle C within 1 second.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Confusing the 2-black-key group with the 3-black-key group and playing Note F instead of C',
        rootCause: 'F sits to the left of the THREE black keys; C sits to the left of the TWO black keys',
        visualIndicator: 'Hand placed over 3 black keys instead of 2',
      },
    ],
    correctionInstructions: [
      {
        action: 'Use the 2-black-key memory rule: Two keys = Twin Chopsticks → C is for Chopsticks',
        tactileFix: 'Feel for the pair of black keys with your thumb and index finger first.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'audio_pitch',
      targetMetric: 'Middle C frequency (261.63 Hz)',
      tolerance: 20,
      guidancePrompt: 'Play Middle C on your piano into the microphone; DSP verifies 261.6 Hz pitch class C.',
    },
    knowledgeAssessment: [
      {
        id: 'k_geo_q1',
        prompt: 'Where is note C located on the piano keyboard?',
        options: [
          'To the left of the two black keys',
          'To the right of the three black keys',
          'Between the two black keys',
          'Underneath the pedals',
        ],
        correctIndex: 0,
        explanation: 'Note C is always the white key directly to the left of any group of two black keys.',
      },
    ],
    performanceAssessment: {
      prompt: 'Play Middle C (261.6 Hz) with clean piano tone',
      expectedResult: 'Audio DSP detects pitch C4 at 261.6 Hz within ±20 cents',
      targetNoteOrChord: 'C4',
      targetFrequency: 261.63,
      passCriteria: 'Audio pitch detector confirms C4 with confidence >= 0.90',
    },
    lessonSummary: {
      keyTakeaways: [
        'Black keys repeat in alternating groups of 2 and 3.',
        'C is always immediately to the left of the two black keys.',
        'Middle C is the center anchor for both hands and reading notation.',
      ],
      muscleMemoryAnchor: 'Two black keys → slide left to C.',
    },
    homeworkRevision: {
      dailyDrill: 'Rapid landmark test: find all 8 C keys across the keyboard in under 10 seconds.',
      targetRepetitions: 5,
      reviewFrequency: 'Daily before scales',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'K1.1.4',
    },
  },

  // --------------------------------------------------------------------------
  // BANSURI LESSON 1: Embouchure & Swar Sadhana Long Tone Sa
  // --------------------------------------------------------------------------
  'B1.1.5': {
    id: 'B1.1.5',
    instrument: 'bansuri',
    level: 'level_1',
    chapterId: 'b_ch_embouchure_sadhana',
    lessonNumber: '1.5',
    title: 'Swar Sadhana: Long Tone Sa over Tanpura',
    subtitle: 'The sacred foundation: sustaining steady Swara Sa for 8–12 seconds',
    estimatedMinutes: 15,
    sourceReference: 'Bansuri Curriculum Level 1 (Lesson 3: Breathing & Swar Sadhana)',
    introduction: 'In Indian classical music, Swara Sadhana (sound meditation) is the supreme daily practice of every bansuri maestro. In this lesson, you sustain the fundamental Swara Sa (261.63 Hz) over the meditative Tanpura drone with unwavering pitch stability.',
    learningObjectives: [
      'Align the embouchure blowhole against the lower lip to produce maximum acoustic warmth',
      'Use diaphragmatic expansion on inhalation without hiking shoulders',
      'Sustain Swara Sa steadily for 8 to 12 seconds with minimum pitch wobble',
      'Merge your tone harmonically with the Tanpura drone Sa-Pa resonance',
    ],
    prerequisites: ['B1.1.1', 'B1.1.3'],
    theoreticalExplanation: 'Swara Sa (Shadja) is the immutable ground of Indian classical music from which all other six swaras are born. It represents the tonic center (frequency ratio 1/1). When an airtight embouchure splits the air stream across the bamboo blowhole edge, laminar air flow creates harmonic overtones at the octave (2/1) and fifth (3/2). Pitch stability requires constant intra-oral pressure generated by the diaphragm.',
    illustrations: {
      title: 'Bansuri Embouchure Cross-Section & Air Stream Split',
      diagramType: 'air_stream_diagram',
      description: 'Cross-sectional schematic showing air jet directed at 45-degree angle against the sharp opposite edge of the blowing hole.',
      visualElements: ['Lower Lip Contact (1/3 covered)', '45° Air Jet', 'Acoustic Splitting Edge', 'Resonant Tube Wavelet'],
    },
    animatedDemonstration: {
      mentorAction: 'blow_air',
      suggestedCameraAngle: 'closeup_action',
      durationSeconds: 15,
      movementVector: {
        type: 'breath_flow',
        label: 'Steady Diaphragmatic Air Stream at 45° Angle',
        color: '#54D6C3',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Start the VIBEX Tanpura drone in C (or your flute key). Listen to the continuous Pa-Sa-Sa-Sa drone.',
        mechanicalCue: 'Sit with a straight spine on the front of your chair, shoulders relaxed and chest open.',
        visualFocus: 'Eyes relaxed, focused on breath.',
      },
      {
        stepNumber: 2,
        instruction: 'Place the embouchure hole against the crease of your chin below your lower lip.',
        mechanicalCue: 'Roll the flute upward until your lower lip covers approximately one-third of the blowhole.',
        visualFocus: 'Ensure blowhole faces slightly inward toward your mouth.',
      },
      {
        stepNumber: 3,
        instruction: 'Inhale deeply through your nose into your belly; feel your abdomen expand outward.',
        mechanicalCue: 'Do NOT lift your shoulders or chest.',
        visualFocus: 'Keep neck muscles relaxed.',
      },
      {
        stepNumber: 4,
        instruction: 'Form a tiny aperture with the center of your lips and blow a warm, steady stream across the edge.',
        mechanicalCue: 'Imagine gently cooling a hot spoonful of tea; sustain Swara Sa for 8 to 12 steady seconds.',
        visualFocus: 'Listen as your sound locks in phase with the Tanpura drone.',
      },
    ],
    musicalNotation: {
      type: 'sargam',
      content: 'Swar Sadhana: Saaaaaa — — — — — — — — (Hold 8–12 seconds) | Tonic Sa = 261.63 Hz',
    },
    referenceAudio: {
      instrument: 'bansuri',
      frequencies: [261.63],
      durationMs: 4000,
      description: 'Acoustic Bansuri Swara Sa (261.63 Hz) over sacred Tanpura drone',
    },
    guidedPractice: {
      prompt: 'Breathe with the metronome: Inhale 4 beats, sustain Swara Sa for 8 beats steadily.',
      tempoBpm: 60,
      repetitions: 6,
      visualGuidePrompt: 'Watch the breath stability waveform remain smooth and green.',
    },
    independentPractice: {
      dailyGoalMinutes: 10,
      targetRepetitions: 10,
      instructions: 'Daily Swar Sadhana: 10 long tones on Sa every morning before practicing any alankars or ragas.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Blowing with excessive force causing harsh overblowing into the upper octave',
        rootCause: 'Trying to force volume through breath speed rather than gentle, focused resonance',
        visualIndicator: 'Puffed cheeks and shrill whistling sound',
      },
      {
        mistake: 'Airy, hissing, hollow sound with little acoustic tone',
        rootCause: 'Blowing hole rolled too far outward or air stream angled too high',
        visualIndicator: 'Air stream passing entirely over the hole without splitting',
      },
    ],
    correctionInstructions: [
      {
        action: 'Roll flute inward slightly until the splitting edge cuts your air jet in half',
        tactileFix: 'Feel the cool air strike the inside far edge of the bamboo tube.',
      },
      {
        action: 'Blow gently with warm air from your stomach like misting a mirror',
        tactileFix: 'Relax lip corners; keep the central aperture small and oval.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'microtonal_swara',
      targetMetric: 'Swara Sa pitch cents stability (±25 cents) and breath jitter score',
      tolerance: 25,
      guidancePrompt: 'Sustain Swara Sa into your mic; 22-Shruti analyzer evaluates pitch cents and breath turbulence.',
    },
    knowledgeAssessment: [
      {
        id: 'b_sa_q1',
        prompt: 'What type of breathing is essential for bansuri playing and tone stability?',
        options: ['Shallow chest breathing', 'Diaphragmatic abdominal breathing', 'Rapid hyperventilation', 'Holding breath in cheeks'],
        correctIndex: 1,
        explanation: 'Diaphragmatic breathing expands the abdomen on inhalation, providing steady, pressurized air control during sustained tones without fatigue.',
      },
    ],
    performanceAssessment: {
      prompt: 'Sustain Swara Sa (261.6 Hz) for at least 8 consecutive seconds over the drone',
      expectedResult: 'Continuous pitch Sa detected with cents deviation within ±25 cents for >= 8s',
      targetNoteOrChord: 'Sa',
      targetFrequency: 261.63,
      passCriteria: 'Bansuri pitch stability score >= 85% with breath duration >= 8s',
    },
    lessonSummary: {
      keyTakeaways: [
        'Swara Sa is the sacred foundation of all bansuri playing.',
        'Diaphragmatic breath control provides steady pitch without wobble.',
        'Swar Sadhana must be practiced daily with Tanpura drone for ear intonation.',
      ],
      muscleMemoryAnchor: 'Lower lip covers 1/3, blow gently as if cooling hot tea, abdomen supports.',
    },
    homeworkRevision: {
      dailyDrill: '10 sustained breaths on Swara Sa (aim for 10–12 seconds per breath).',
      targetRepetitions: 10,
      reviewFrequency: 'Daily warm-up without exception',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'B1.2.1',
    },
  },

  // --------------------------------------------------------------------------
  // GUITAR LESSON 3: Spider Walk (1-2-3-4 Chromatic Dexterity)
  // --------------------------------------------------------------------------
  'G1.2.1': {
    id: 'G1.2.1',
    instrument: 'guitar',
    level: 'level_1',
    chapterId: 'g_ch_spider_em',
    lessonNumber: '2.1',
    title: 'The Daily Spider Walk: 1-2-3-4 Chromatic Coordination',
    subtitle: 'Building finger independence, knuckle arch, and 1mm fret wire accuracy',
    estimatedMinutes: 15,
    sourceReference: 'Guitar Curriculum Level 1 (Daily Conditioning Drill)',
    introduction: 'The Spider Walk is the universal daily conditioning drill used by beginner and master guitarists worldwide. By placing fingers 1, 2, 3, and 4 on consecutive frets without lifting previous fingers, you train complete neural independence between neighboring fingers and permanently eliminate fret buzzing.',
    learningObjectives: [
      'Assign fingers 1, 2, 3, and 4 to frets 1, 2, 3, and 4 respectively',
      'Keep fingers curved on their very tips perpendicular to the fingerboard',
      'Keep previously placed fingers held down as subsequent fingers fret (one finger rule)',
      'Synchronize alternate picking (down-up-down-up) with fret finger drops at 60 BPM',
    ],
    prerequisites: ['G1.1.1', 'G1.1.4'],
    theoreticalExplanation: 'Finger independence requires training the flexor digitorum profundus tendons to fire without sympathetic contractions in neighboring fingers. By anchoring finger 1 while dropping finger 2, and keeping fingers 1 and 2 anchored while dropping finger 3, the connective fascia stretches safely. Placing each fingertip within 1mm behind the fret wire requires minimum physical pressure to produce a pure, resonant tone.',
    illustrations: {
      title: '1-2-3-4 Chromatic Fingerboard Spider Progression',
      diagramType: 'fretboard_tab_diagram',
      description: 'Fingerboard map showing frets 1, 2, 3, 4 on the Low E string with color-coded finger anchors.',
      visualElements: ['Fret 1 (Index Finger 1)', 'Fret 2 (Middle Finger 2)', 'Fret 3 (Ring Finger 3)', 'Fret 4 (Pinky Finger 4)'],
    },
    animatedDemonstration: {
      mentorAction: 'fret_note',
      suggestedCameraAngle: 'closeup_action',
      durationSeconds: 15,
      movementVector: {
        type: 'finger_press',
        label: 'Sequential 1-2-3-4 Finger Drop with Arched Knuckles',
        color: '#4ADE80',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Position your left thumb flat against the middle back of the guitar neck, opposite fret 2.',
        mechanicalCue: 'Keep space between the palm and the neck; never choke the neck with the palm web.',
        visualFocus: 'Thumb parallel to fret wires on the centerline of the neck.',
      },
      {
        stepNumber: 2,
        instruction: 'Place index finger (1) on string 6 fret 1, exactly 1mm behind the fret wire, and pick down.',
        mechanicalCue: 'Curve the knuckle high; land straight on the hard fingertip pad.',
        visualFocus: 'Note F1 ringing with zero buzz or metallic rattle.',
      },
      {
        stepNumber: 3,
        instruction: 'While keeping finger 1 pressed down, drop middle finger (2) onto fret 2 and pick up.',
        mechanicalCue: 'Do NOT allow finger 1 to lift or fly away from the fingerboard.',
        visualFocus: 'Both fingers 1 and 2 firmly planted on frets 1 and 2.',
      },
      {
        stepNumber: 4,
        instruction: 'Add ring finger (3) on fret 3 (pick down), then pinky (4) on fret 4 (pick up).',
        mechanicalCue: 'All four fingers remain planted simultaneously across frets 1 to 4.',
        visualFocus: 'Four cleanly arched fingers spanning frets 1, 2, 3, and 4.',
      },
    ],
    musicalNotation: {
      type: 'tab',
      content: 'e|---------------------------------|\nB|---------------------------------|\nG|---------------------------------|\nD|---------------------------------|\nA|---------------------------------|\nE|---1---2---3---4---1---2---3---4---| (Alternate picking: D U D U)',
      timeSignature: '4/4',
    },
    referenceAudio: {
      instrument: 'guitar',
      frequencies: [87.31, 92.5, 98.0, 103.83],
      durationMs: 3500,
      description: 'Low E string chromatic sequence: F1 (87.3 Hz), F#1 (92.5 Hz), G1 (98.0 Hz), G#1 (103.8 Hz)',
    },
    guidedPractice: {
      prompt: 'Execute the 1-2-3-4 Spider sequence at 60 BPM. Hold every finger down until all 4 land.',
      tempoBpm: 60,
      repetitions: 4,
      visualGuidePrompt: 'Watch the animated avatar hold prior fingers firmly anchored to the wood.',
    },
    independentPractice: {
      dailyGoalMinutes: 10,
      targetRepetitions: 10,
      instructions: 'Daily Spider Routine: Run 1-2-3-4 on string 6, string 5, string 4, string 3, string 2, string 1 and reverse.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Flying fingers: lifting fingers 1 and 2 into the air when finger 3 or 4 frets',
        rootCause: 'Lack of flexor tendon isolation, allowing tension to yank unused fingers away',
        visualIndicator: 'Index and middle fingers hovering more than 2 inches away from strings',
      },
      {
        mistake: 'Placing fingertips in the middle or back of the fret space causing harsh buzzing',
        rootCause: 'Poor spatial reach or improper thumb positioning pulling hand backward',
        visualIndicator: 'Fingertip positioned near the rear fret wire rather than 1mm behind target wire',
      },
    ],
    correctionInstructions: [
      {
        action: 'Glue fingers to the fretboard until the full 4-finger sequence is complete',
        tactileFix: 'Mentally visualize pinning each finger like a thumbtack into the wood.',
      },
      {
        action: 'Slide thumb lower on the back of the neck to increase finger reach and arch',
        tactileFix: 'Check that there is daylight between the bottom of the guitar neck and your palm.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'rhythm_bpm',
      targetMetric: 'Even quarter-note timing at 60 BPM with 4 clean note onsets',
      tolerance: 15,
      guidancePrompt: 'Play 1-2-3-4 with the metronome; audio analyzer tracks steady timing across all 4 notes.',
    },
    knowledgeAssessment: [
      {
        id: 'g_sp_q1',
        prompt: 'Why should previously placed fingers stay held down during the Spider Walk drill?',
        options: [
          'To look cool while practicing',
          'To build independent tendon control and stretch the hand muscles',
          'To make the guitar louder',
          'To mute the strings permanently',
        ],
        correctIndex: 1,
        explanation: 'Holding prior fingers down forces each subsequent finger to operate independently from the flexor tendon group, building true neurological finger isolation.',
      },
      {
        id: 'g_sp_q2',
        prompt: 'What is the optimal finger placement relative to the fret wire?',
        options: [
          'Directly on top of the metal crown',
          'In the exact center of the fret space',
          '1 millimeter directly behind the fret wire',
          'Touching the previous fret wire',
        ],
        correctIndex: 2,
        explanation: 'Placing the fingertip 1mm right behind the metal wire gives maximum mechanical leverage, requiring the least amount of finger pressure to achieve buzz-free tone.',
      },
    ],
    performanceAssessment: {
      prompt: 'Play 1-2-3-4 chromatic sequence on string 6 cleanly at 60 BPM',
      expectedResult: 'Audio engine detects 4 consecutive notes (F1, F#1, G1, G#1) without buzz or drops',
      targetNoteOrChord: 'Spider 1-2-3-4',
      targetFrequency: 87.31,
      passCriteria: 'Rhythm accuracy score >= 85% with 0 missed fret onsets',
    },
    lessonSummary: {
      keyTakeaways: [
        'Spider Walk builds neuromuscular finger independence and eliminates buzzing.',
        'Keep knuckles high and arched, landing strictly on hard fingertips.',
        'Hold prior fingers anchored to the wood as subsequent fingers drop.',
      ],
      muscleMemoryAnchor: 'Thumb in center of neck, curved fingers, 1mm behind each fret wire.',
    },
    homeworkRevision: {
      dailyDrill: '5 minutes of Spider Walk ascending and descending across all 6 strings at 60 BPM.',
      targetRepetitions: 5,
      reviewFrequency: 'Daily warm-up before any chord or song practice',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'G1.2.2',
    },
  },

  // --------------------------------------------------------------------------
  // GUITAR LESSON 4: Master C Major Chord
  // --------------------------------------------------------------------------
  'G1.3.1': {
    id: 'G1.3.1',
    instrument: 'guitar',
    level: 'level_1',
    chapterId: 'g_ch_c_g_d',
    lessonNumber: '3.1',
    title: 'Master C Major (C): The 3-Fret Diagonal Stair-Step',
    subtitle: 'The quintessential acoustic songwriting chord with 5 ringing strings',
    estimatedMinutes: 15,
    sourceReference: 'Guitar Curriculum Level 1 (Week 2: Core Chords)',
    introduction: 'The C Major chord is one of the most celebrated chords in all of modern music. Featuring a resonant 5-string cascade across frets 1, 2, and 3, mastering C Major unlocks classic folk, rock, pop, and country ballads.',
    learningObjectives: [
      'Form the 3-fret diagonal stair-step: Index (B1), Middle (D2), Ring (A3)',
      'Keep knuckles arched to allow open strings 3 (G) and 1 (high E) to ring freely',
      'Mute the low 6th string with the tip of the ring finger or pick from string 5 downward',
      'Execute clean 5-string arpeggio test with zero buzzing or damping',
    ],
    prerequisites: ['G1.1.1', 'G1.2.3'],
    theoreticalExplanation: 'A C Major triad consists of Root (C), Major 3rd (E), and Perfect 5th (G). In the open position, pressing string 5 at fret 3 gives low Root C3. Pressing string 4 at fret 2 gives E3. The open 3rd string gives G3. Pressing string 2 at fret 1 gives C4. The open 1st string gives high E4. Strumming strings 5 through 1 creates the classic C - E - G - C - E acoustic voicing.',
    illustrations: {
      title: 'C Major Chord Box Diagram',
      diagramType: 'chord_box_diagram',
      description: 'Standard chord box showing fret 1, 2, 3 with Index on string 2 fret 1, Middle on string 4 fret 2, and Ring on string 5 fret 3.',
      visualElements: ['String 6: Muted (X)', 'String 5: Fret 3 (Finger 3)', 'String 4: Fret 2 (Finger 2)', 'String 3: Open (O)', 'String 2: Fret 1 (Finger 1)', 'String 1: Open (O)'],
    },
    animatedDemonstration: {
      mentorAction: 'strum_chord',
      suggestedCameraAngle: 'closeup_action',
      durationSeconds: 15,
      movementVector: {
        type: 'finger_press',
        label: 'Diagonal Staircase Finger Drop (Frets 1-2-3)',
        color: '#8067FF',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Place index finger (1) on string 2 (B string) at fret 1, right behind the wire.',
        mechanicalCue: 'Keep the knuckle arched high so the belly does not collapse against the open 1st string.',
        visualFocus: 'Index finger curled like a small archway over string 1.',
      },
      {
        stepNumber: 2,
        instruction: 'Reach middle finger (2) over to string 4 (D string) at fret 2.',
        mechanicalCue: 'Stand on the fingertip pad without flattening against the open 3rd string.',
        visualFocus: 'Middle finger perched cleanly inside fret 2.',
      },
      {
        stepNumber: 3,
        instruction: 'Stretch ring finger (3) up to string 5 (A string) at fret 3 (the C root note).',
        mechanicalCue: 'Let the soft top flesh of your ring finger lightly touch string 6 to mute it naturally.',
        visualFocus: 'Three fingers forming a diagonal line across frets 1, 2, and 3.',
      },
      {
        stepNumber: 4,
        instruction: 'Pluck each string individually from 5 down to 1: C - E - G - C - E.',
        mechanicalCue: 'Listen for pure, bell-like sustain on all 5 strings with zero dead clicks.',
        visualFocus: 'All 5 strings vibrating simultaneously.',
      },
    ],
    musicalNotation: {
      type: 'tab',
      content: 'e|---0---|\nB|---1---| ← Finger 1\nG|---0---|\nD|---2---| ← Finger 2\nA|---3---| ← Finger 3 (Root C)\nE|---X---| (Mute with ring tip)',
      timeSignature: '4/4',
    },
    referenceAudio: {
      instrument: 'guitar',
      frequencies: [130.81, 164.81, 196.0, 261.63, 329.63],
      durationMs: 3500,
      description: 'Acoustic C Major 5-string open chord strum (C3 - E3 - G3 - C4 - E4)',
    },
    guidedPractice: {
      prompt: 'Strum C Major on count 1, hold for 4 counts, then strum again: 1 - 2 - 3 - 4',
      tempoBpm: 60,
      repetitions: 8,
      visualGuidePrompt: 'Watch the strum vector sweep across highlighted strings 5 through 1.',
    },
    independentPractice: {
      dailyGoalMinutes: 10,
      targetRepetitions: 15,
      instructions: 'Chord Transition Drill: Switch between Em and C Major every 4 beats at 60 BPM.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Index finger collapsing flat and muting the open high E (1st) string into a dull thud',
        rootCause: 'Wrist dropped too low beneath the guitar neck, flattening proximal finger joints',
        visualIndicator: 'Index finger underside physically resting on top of string 1',
      },
      {
        mistake: 'Strumming the low 6th string without muting it, producing a muddy inverted slash chord (C/E)',
        rootCause: 'Right hand pick stroke starting too high, or ring finger failing to brush string 6',
        visualIndicator: 'Low E string vibrating with heavy bass rumble',
      },
    ],
    correctionInstructions: [
      {
        action: 'Push the left wrist slightly forward under the neck to pop knuckles into tall arches',
        tactileFix: 'Check for visible daylight under index finger; high E string must ring clear.',
      },
      {
        action: 'Touch the low 6th string with the very tip of ring finger 3 to mute it effortlessly',
        tactileFix: 'Feel the low E string give a muffled thud when plucked individually.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'chord_recognition',
      targetMetric: 'C Major polyphonic template match score with C root on string 5',
      tolerance: 15,
      guidancePrompt: 'Strum C Major chord cleanly into microphone; audio analyzer confirms all 5 tones.',
    },
    knowledgeAssessment: [
      {
        id: 'g_c_q1',
        prompt: 'Which string holds the Root note (C) in the standard open C Major chord?',
        options: ['String 6 (Low E)', 'String 5 (A string, 3rd fret)', 'String 4 (D string)', 'String 1 (High E)'],
        correctIndex: 1,
        explanation: 'In the open C Major chord, the lowest root note C3 is located on String 5 at the 3rd fret.',
      },
      {
        id: 'g_c_q2',
        prompt: 'How many strings should ring out when strumming the open C Major chord?',
        options: ['All 6 strings', 'Only 3 strings', '5 strings (strings 5 through 1)', '4 strings'],
        correctIndex: 2,
        explanation: 'The standard C Major chord is played across 5 strings (strings 5, 4, 3, 2, and 1), while the 6th string is muted or skipped.',
      },
    ],
    performanceAssessment: {
      prompt: 'Strum open C Major chord cleanly with all 5 strings ringing into the audio analyzer',
      expectedResult: 'Polyphonic chord analyzer classifies chord as C Major with Root C3',
      targetNoteOrChord: 'C',
      targetFrequency: 130.81,
      passCriteria: 'Audio analyzer detects C Major chord with confidence >= 0.85 and string 1 voicing clearly',
    },
    lessonSummary: {
      keyTakeaways: [
        'C Major is formed by a 3-fret diagonal stair-step across strings 2, 4, and 5.',
        'Keep knuckles arched high so strings 3 and 1 ring openly and cleanly.',
        'Strum 5 strings downward starting from string 5 (A string).',
      ],
      muscleMemoryAnchor: 'Ring finger on 5th string fret 3 anchors the diagonal staircase.',
    },
    homeworkRevision: {
      dailyDrill: '10 repetitions of the Em to C Major chord transition drill at 60 BPM.',
      targetRepetitions: 10,
      reviewFrequency: 'Daily practice routine',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'G1.3.2',
    },
  },

  // --------------------------------------------------------------------------
  // GUITAR LESSON 5: Master G Major Chord
  // --------------------------------------------------------------------------
  'G1.3.2': {
    id: 'G1.3.2',
    instrument: 'guitar',
    level: 'level_1',
    chapterId: 'g_ch_c_g_d',
    lessonNumber: '3.2',
    title: 'Master G Major (G): Resonant 3-Finger & 4-Finger Voicings',
    subtitle: 'Massive 6-string acoustic resonance, bass foundation, and the rock pivot finger',
    estimatedMinutes: 15,
    sourceReference: 'Guitar Curriculum Level 1 (Week 2: Core Chords)',
    introduction: 'The G Major chord is the undisputed king of acoustic resonance. Voted the most popular guitar chord in history, G Major utilizes all six strings, producing a rich, room-filling harmonic soundboard vibration that anchors countless legendary anthems.',
    learningObjectives: [
      'Master the traditional 3-finger open G Major chord (Middle on 6, Index on 5, Ring on 1)',
      'Learn the modern 4-finger rock voicing with ring finger on string 2 fret 3 (D)',
      'Keep index finger curved to avoid dampening open strings 4, 3, and 2',
      'Practice smooth transition between C Major and G Major using shared wrist pivot',
    ],
    prerequisites: ['G1.1.1', 'G1.3.1'],
    theoreticalExplanation: 'A G Major triad is formed by G (Root), B (Major 3rd), and D (Perfect 5th). In standard 3-finger G, string 6 fret 3 gives low G2, string 5 fret 2 gives B2, open strings 4, 3, and 2 give D3, G3, and B3, and string 1 fret 3 gives high G4. In the 4-finger rock voicing, adding finger 3 on string 2 fret 3 replaces the B3 with D4, reinforcing the 5th and creating a locked pivot anchor for rapid transitions to Cadd9, D, and Em7.',
    illustrations: {
      title: 'G Major (Traditional & 4-Finger Rock Voicings)',
      diagramType: 'chord_box_diagram',
      description: 'Dual chord diagrams showing 3-finger open G and 4-finger rock G with locked pivot fingers on frets 3 of strings 1 and 2.',
      visualElements: ['String 6: Fret 3 (Finger 2)', 'String 5: Fret 2 (Finger 1)', 'Strings 4 & 3: Open (O)', 'String 2: Fret 3 (Finger 3 in Rock G)', 'String 1: Fret 3 (Finger 4)'],
    },
    animatedDemonstration: {
      mentorAction: 'strum_chord',
      suggestedCameraAngle: 'closeup_action',
      durationSeconds: 15,
      movementVector: {
        type: 'finger_press',
        label: 'Synchronized Wide 6-String Chord Drop',
        color: '#4ADE80',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Place middle finger (2) on string 6 at fret 3 (low G root note).',
        mechanicalCue: 'Stand tall on the fingertip right behind fret wire 3.',
        visualFocus: 'Middle finger anchored on the thickest string.',
      },
      {
        stepNumber: 2,
        instruction: 'Place index finger (1) on string 5 at fret 2.',
        mechanicalCue: 'Curve the knuckle so the underside does not touch open string 4 (D).',
        visualFocus: 'Space visible beneath index knuckle.',
      },
      {
        stepNumber: 3,
        instruction: 'Stretch pinky (4) [or ring finger 3] onto string 1 at fret 3.',
        mechanicalCue: 'Stand perpendicular on the tip right behind fret wire 3.',
        visualFocus: 'Pinky curled cleanly without leaning against string 2.',
      },
      {
        stepNumber: 4,
        instruction: 'Strum firmly across all 6 strings in one sweeping downward pick motion.',
        mechanicalCue: 'Feel the immense bass and treble resonance ring together in harmony.',
        visualFocus: 'All 6 strings vibrating in clean acoustic resonance.',
      },
    ],
    musicalNotation: {
      type: 'tab',
      content: 'e|---3---| ← Finger 4 (High G)\nB|---3---| ← Finger 3 (D - Rock G) or Open\nG|---0---|\nD|---0---|\nA|---2---| ← Finger 1\nE|---3---| ← Finger 2 (Root G)\n(Strum all 6 strings)',
      timeSignature: '4/4',
    },
    referenceAudio: {
      instrument: 'guitar',
      frequencies: [98.0, 123.47, 146.83, 196.0, 246.94, 392.0],
      durationMs: 3500,
      description: 'Acoustic G Major full 6-string open chord strum (G2 - B2 - D3 - G3 - B3 - G4)',
    },
    guidedPractice: {
      prompt: 'Strum G Major across all 6 strings, let ring for 4 counts, then repeat: 1 - 2 - 3 - 4',
      tempoBpm: 60,
      repetitions: 8,
      visualGuidePrompt: 'Watch the animated pick glide through all 6 strings with relaxed right wrist.',
    },
    independentPractice: {
      dailyGoalMinutes: 10,
      targetRepetitions: 15,
      instructions: 'The Classic G-C Shift: Alternate between G Major and C Major every 4 beats at 60 BPM.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Index finger collapsing and accidentally muting the open D (4th) string',
        rootCause: 'Fingertip angled too flatly across the fretboard rather than arched on tip',
        visualIndicator: 'D string sounds with a muffled click instead of ringing cleanly',
      },
      {
        mistake: 'Pinky collapsing flat on the 1st string and deadening the open B (2nd) string',
        rootCause: 'Hand twisted too far away from the neck plane',
        visualIndicator: 'Pinky lying horizontally across both 1st and 2nd strings',
      },
    ],
    correctionInstructions: [
      {
        action: 'Curl index finger high like an arched bridge over the 4th string',
        tactileFix: 'Pluck string 4 individually to confirm pure ringing before strumming.',
      },
      {
        action: 'Bring the palm knuckles parallel to the neck so pinky stands directly on its tip',
        tactileFix: 'Check that pinky knuckle points directly outward away from the fretboard.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'chord_recognition',
      targetMetric: 'G Major polyphonic template match score across all 6 strings',
      tolerance: 15,
      guidancePrompt: 'Strum full G Major chord; audio analyzer confirms low G2 and high G4 resonance.',
    },
    knowledgeAssessment: [
      {
        id: 'g_g_q1',
        prompt: 'How many strings are strummed when playing the standard open G Major chord?',
        options: ['4 strings', '5 strings', 'All 6 strings', 'Only 3 strings'],
        correctIndex: 2,
        explanation: 'G Major is a full 6-string chord; all six strings are strummed from the low 6th string to the high 1st string.',
      },
      {
        id: 'g_g_q2',
        prompt: 'What advantage does the 4-finger rock G chord voicing provide?',
        options: [
          'It makes the guitar quieter',
          'It provides a locked pivot finger on string 2 fret 3 for fast transitions to Cadd9 and D',
          'It eliminates the need to tune the guitar',
          'It uses only one finger',
        ],
        correctIndex: 1,
        explanation: 'In 4-finger rock G, ring finger 3 remains glued to string 2 fret 3, acting as an immovable pivot anchor during transitions to Cadd9, D Major, and Em7.',
      },
    ],
    performanceAssessment: {
      prompt: 'Strum full G Major chord into microphone with all 6 strings ringing clearly',
      expectedResult: 'Audio DSP recognizes G Major chord with Root G2 at 98.0 Hz',
      targetNoteOrChord: 'G',
      targetFrequency: 98.0,
      passCriteria: 'Audio chord analyzer detects G Major with confidence >= 0.85',
    },
    lessonSummary: {
      keyTakeaways: [
        'G Major uses all 6 strings for maximum acoustic fullness.',
        'Middle finger on string 6 fret 3 anchors the deep bass root.',
        'Arched knuckles prevent muting open middle strings 4, 3, and 2.',
      ],
      muscleMemoryAnchor: 'Middle finger 2 and index 1 land together as a synchronized bass pair.',
    },
    homeworkRevision: {
      dailyDrill: '10 repetitions of the G to C chord switch at 60 BPM without pausing between strums.',
      targetRepetitions: 10,
      reviewFrequency: 'Daily practice drill',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'G1.3.3',
    },
  },

  // --------------------------------------------------------------------------
  // GUITAR LESSON 6: Master D Major Chord
  // --------------------------------------------------------------------------
  'G1.3.3': {
    id: 'G1.3.3',
    instrument: 'guitar',
    level: 'level_1',
    chapterId: 'g_ch_c_g_d',
    lessonNumber: '3.3',
    title: 'Master D Major (D): The Compact High Triangle',
    subtitle: 'Bright treble harmony, 4-string strumming discipline, and pivot mechanics',
    estimatedMinutes: 15,
    sourceReference: 'Guitar Curriculum Level 1 (Week 2: Core Chords)',
    introduction: 'The D Major chord completes the legendary holy trinity of acoustic guitar chords: G, C, and D. With its distinctive triangular finger formation on the top three strings, D Major injects bright, triumphant treble energy into every musical progression.',
    learningObjectives: [
      'Form the compact triangle: Index on string 3 fret 2, Ring on string 2 fret 3, Middle on string 1 fret 2',
      'Strum strictly across the top 4 strings (strings 4, 3, 2, and 1) starting from open D',
      'Mute strings 6 and 5 with the left thumb draped lightly over the top edge of the neck',
      'Master the G to D and C to D pivot transitions without lifting ring finger 3',
    ],
    prerequisites: ['G1.1.1', 'G1.3.1', 'G1.3.2'],
    theoreticalExplanation: 'A D Major triad is built from D (Root), F# (Major 3rd), and A (Perfect 5th). In standard open tuning, the low 6th string (E) and 5th string (A) create muddy dissonant intervals against the bright D root. Therefore, the chord is voiced across the top 4 strings: open 4th string provides Root D3 (146.83 Hz), string 3 fret 2 provides A3, string 2 fret 3 provides D4, and string 1 fret 2 provides F#4.',
    illustrations: {
      title: 'D Major Chord Box Diagram',
      diagramType: 'chord_box_diagram',
      description: 'Chord diagram showing Index on string 3 fret 2, Middle on string 1 fret 2, Ring on string 2 fret 3, open string 4 (O), and muted strings 6 and 5 (X).',
      visualElements: ['String 6: Muted (X)', 'String 5: Muted (X)', 'String 4: Open Root (O)', 'String 3: Fret 2 (Finger 1)', 'String 2: Fret 3 (Finger 3)', 'String 1: Fret 2 (Finger 2)'],
    },
    animatedDemonstration: {
      mentorAction: 'strum_chord',
      suggestedCameraAngle: 'closeup_action',
      durationSeconds: 15,
      movementVector: {
        type: 'finger_press',
        label: 'Compact Triangle Finger Formation (Frets 2 & 3)',
        color: '#38BDF8',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Place index finger (1) on string 3 (G string) at fret 2.',
        mechanicalCue: 'Stand right on the fingertip pad directly behind fret wire 2.',
        visualFocus: 'Note A3 sounding pure and clean.',
      },
      {
        stepNumber: 2,
        instruction: 'Place middle finger (2) on string 1 (high E string) at fret 2.',
        mechanicalCue: 'Index and middle fingers share fret 2 on opposite outer strings.',
        visualFocus: 'Middle finger arched perpendicular to the fretboard.',
      },
      {
        stepNumber: 3,
        instruction: 'Slot ring finger (3) between them on string 2 (B string) at fret 3.',
        mechanicalCue: 'This forms the compact triangular vertex pointing toward the body.',
        visualFocus: 'The three fingers forming a tight equilateral triangle.',
      },
      {
        stepNumber: 4,
        instruction: 'Strum strings 4, 3, 2, and 1 cleanly from the open D string downward.',
        mechanicalCue: 'Keep pick stroke compact; do NOT strike strings 6 or 5.',
        visualFocus: 'Four strings ringing in bright, sparkling treble harmony.',
      },
    ],
    musicalNotation: {
      type: 'tab',
      content: 'e|---2---| ← Finger 2 (F#4)\nB|---3---| ← Finger 3 (D4)\nG|---2---| ← Finger 1 (A3)\nD|---0---| ← Open Root (D3)\nA|---X---| (Mute)\nE|---X---| (Mute)\n(Strum top 4 strings)',
      timeSignature: '4/4',
    },
    referenceAudio: {
      instrument: 'guitar',
      frequencies: [146.83, 220.0, 293.66, 369.99],
      durationMs: 3500,
      description: 'Acoustic D Major 4-string open chord strum (D3 - A3 - D4 - F#4)',
    },
    guidedPractice: {
      prompt: 'Strum D Major across top 4 strings: count 1 - 2 - 3 - 4',
      tempoBpm: 60,
      repetitions: 8,
      visualGuidePrompt: 'Watch the strum pendulum strike strictly across strings 4 through 1.',
    },
    independentPractice: {
      dailyGoalMinutes: 10,
      targetRepetitions: 15,
      instructions: 'The G - C - D Song Progression: Strum G for 4 beats, C for 4 beats, D for 4 beats at 60 BPM.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Strumming low strings 6 and 5 causing a dissonant, muddy rumble',
        rootCause: 'Lack of right-hand picking control, sweeping blindly across all 6 strings',
        visualIndicator: 'Thick bass strings vibrating aggressively during D chord',
      },
      {
        mistake: 'Ring finger on string 2 collapsing and muting the high E (1st) string',
        rootCause: 'Fingertip angled backward instead of standing arched on tip',
        visualIndicator: 'High 1st string produces a muffled thud when strummed',
      },
    ],
    correctionInstructions: [
      {
        action: 'Drape left thumb lightly over top edge of neck to rest on strings 6 and 5',
        tactileFix: 'Feel strings 6 and 5 click silently if accidentally struck by the pick.',
      },
      {
        action: 'Arch ring finger knuckle high like a curved dome over string 1',
        tactileFix: 'Pluck string 1 individually to verify clean ring before strumming.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'chord_recognition',
      targetMetric: 'D Major polyphonic template match score across strings 4–1',
      tolerance: 15,
      guidancePrompt: 'Strum D Major chord; audio analyzer confirms D3 root and F#4 treble voice.',
    },
    knowledgeAssessment: [
      {
        id: 'g_d_q1',
        prompt: 'How many strings are strummed in the standard open D Major chord?',
        options: ['All 6 strings', 'Top 4 strings (strings 4 through 1)', '5 strings', 'Only 2 strings'],
        correctIndex: 1,
        explanation: 'The open D Major chord is voiced strictly across the top 4 strings (strings 4, 3, 2, and 1), anchored by the open D string root.',
      },
      {
        id: 'g_d_q2',
        prompt: 'Which note provides the Root of the D Major chord?',
        options: ['Open 4th string (D3 = 146.8 Hz)', 'String 6 fret 3', 'String 5 open', 'String 1 fret 2'],
        correctIndex: 0,
        explanation: 'The open 4th string (D3) provides the bass root note for the open D Major chord.',
      },
    ],
    performanceAssessment: {
      prompt: 'Strum open D Major chord across top 4 strings into microphone',
      expectedResult: 'Audio engine detects D Major chord with Root D3 at 146.8 Hz',
      targetNoteOrChord: 'D',
      targetFrequency: 146.83,
      passCriteria: 'Audio chord analyzer detects D Major with confidence >= 0.85 and 0 bass string clashes',
    },
    lessonSummary: {
      keyTakeaways: [
        'D Major forms a compact triangle on frets 2 and 3 of strings 1, 2, and 3.',
        'Strum strictly across the top 4 strings; mute strings 6 and 5.',
        'Ring finger on string 2 fret 3 acts as the master pivot when changing to G.',
      ],
      muscleMemoryAnchor: 'Form the triangle as a single locked unit landing simultaneously.',
    },
    homeworkRevision: {
      dailyDrill: 'Play the G - C - D - G progression 10 times consecutively at 60 BPM.',
      targetRepetitions: 10,
      reviewFrequency: 'Daily practice routine',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'G1.3.4',
    },
  },

  // --------------------------------------------------------------------------
  // GUITAR LESSON 7: The Golden Strumming Pattern
  // --------------------------------------------------------------------------
  'G1.4.1': {
    id: 'G1.4.1',
    instrument: 'guitar',
    level: 'level_1',
    chapterId: 'g_ch_open_strum',
    lessonNumber: '4.1',
    title: 'The Golden Strumming Pattern: D-D-U-U-D Folk Ballad',
    subtitle: 'The universal 4/4 syncopated acoustic groove powering hundreds of hit songs',
    estimatedMinutes: 15,
    sourceReference: 'Guitar Curriculum Level 1 (Week 3: Rhythm & Strumming)',
    introduction: 'If there is one strumming pattern every guitarist must master, it is the legendary D-D-U-U-D rhythm. Powering timeless songs from Bob Dylan and The Beatles to modern acoustic pop, this pattern introduces syncopation through the continuous right-arm pendulum technique.',
    learningObjectives: [
      'Maintain an unbroken right-arm pendulum swinging down on beats and up on "&"',
      'Execute the D - D - U - U - D rhythm cleanly in 4/4 time at 70 BPM',
      'Incorporate the ghost downstroke on beat 3 without striking the strings',
      'Apply the strumming pattern across an Em to G chord progression',
    ],
    prerequisites: ['G1.1.1', 'G1.2.3', 'G1.3.2'],
    theoreticalExplanation: 'In 4/4 time, each measure contains 4 quarter-note beats, subdivided into 8 eighth notes: 1 & 2 & 3 & 4 &. The right hand maintains continuous pendulum oscillation: down on every beat (1, 2, 3, 4) and up on every "&". To produce the D-D-U-U-D pattern: Down on 1, Down on 2, ghost down on 3 (pass over strings without touching), Up on the "&" of 3, Down on 4, and Up on the "&" of 4. By ghosting beat 3, the rhythmic syncopation breathes naturally.',
    illustrations: {
      title: 'D-D-U-U-D Pendulum Strumming Rhythm Schematic',
      diagramType: 'strum_vector_schematic',
      description: 'Timeline diagram showing 8 subdivisions with Down strokes on 1, 2, Up stroke on & of 3, Down stroke on 4, and Up stroke on & of 4.',
      visualElements: ['Beat 1: Down (Hit)', 'Beat 2: Down (Hit)', 'Beat 3: Ghost Down (Pass)', 'Beat 3&: Up (Hit)', 'Beat 4: Down (Hit)', 'Beat 4&: Up (Hit)'],
    },
    animatedDemonstration: {
      mentorAction: 'strum_chord',
      suggestedCameraAngle: 'front_full',
      durationSeconds: 15,
      movementVector: {
        type: 'strum_vector',
        label: 'Continuous Pendulum: D - D - [ghost] - U - D - U',
        color: '#F59E0B',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Mute all strings with your fretting hand and practice the pendulum swing with your right hand.',
        mechanicalCue: 'Oscillate your right forearm from the elbow and wrist like a relaxed clock pendulum.',
        visualFocus: 'Continuous rhythmic motion: 1 & 2 & 3 & 4 &.',
      },
      {
        stepNumber: 2,
        instruction: 'Say aloud while swinging: "DOWN, DOWN, [miss], UP, DOWN, UP".',
        mechanicalCue: 'On the word "[miss]", let your pick travel downward past the strings without contacting them.',
        visualFocus: 'Right hand continuing to oscillate without halting or hesitating.',
      },
      {
        stepNumber: 3,
        instruction: 'Form the E Minor chord and apply the pattern at 60 BPM with the metronome.',
        mechanicalCue: 'Strum down with the pick angled slightly upward; strum up with pick angled slightly downward.',
        visualFocus: 'Pick gliding smoothly across strings without getting snagged.',
      },
      {
        stepNumber: 4,
        instruction: 'Loop the pattern 4 times consecutively without stopping at the measure bar line.',
        mechanicalCue: 'The transition from the final "&" upstroke to beat 1 downstroke is one continuous loop.',
        visualFocus: 'Locked, effortless acoustic groove.',
      },
    ],
    musicalNotation: {
      type: 'tab',
      content: 'Measure: 1   &   2   &   3   &   4   &\nStrum:   D       D       ( ) U   D   U\nPick:    ↓       ↓       (↓) ↑   ↓   ↑',
      timeSignature: '4/4',
    },
    referenceAudio: {
      instrument: 'guitar',
      frequencies: [82.41, 123.47, 164.81, 196.0, 246.94, 329.63],
      durationMs: 4000,
      description: 'Acoustic Guitar D-D-U-U-D strumming rhythm in E Minor at 70 BPM',
    },
    guidedPractice: {
      prompt: 'Play D-D-U-U-D over E Minor along with the 70 BPM drum track.',
      tempoBpm: 70,
      repetitions: 8,
      visualGuidePrompt: 'Watch the strumming pendulum guide highlight each stroke in real time.',
    },
    independentPractice: {
      dailyGoalMinutes: 10,
      targetRepetitions: 10,
      instructions: 'Rhythm Workout: Play 4 measures of Em, then 4 measures of G using D-D-U-U-D at 75 BPM.',
      metronomeTargetBpm: 75,
    },
    commonMistakes: [
      {
        mistake: 'Stopping the right arm completely on beat 3 instead of ghosting the downstroke',
        rootCause: 'Freezing the arm breaks pendulum momentum, making the subsequent upstroke late and jerky',
        visualIndicator: 'Right hand pauses in mid-air over the strings',
      },
      {
        mistake: 'Gripping the pick with rigid white knuckles causing harsh scraping sound and dropped picks',
        rootCause: 'Excess hand tension; pick should have enough flex to glide over strings',
        visualIndicator: 'Pick held tightly between locked thumb and rigid index finger',
      },
    ],
    correctionInstructions: [
      {
        action: 'Keep the right arm swinging continuously like a grandfather clock pendulum',
        tactileFix: 'Never freeze the arm; ghost downstroke means swinging through empty air.',
      },
      {
        action: 'Loosen pick grip until the pick can flex slightly between thumb and index pad',
        tactileFix: 'Hold the pick just firmly enough that it does not rotate or fall out.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'rhythm_bpm',
      targetMetric: 'Strumming onset rhythm consistency at 70 BPM (±12% timing deviation)',
      tolerance: 12,
      guidancePrompt: 'Strum D-D-U-U-D into mic; audio engine estimates BPM and rhythm transient placement.',
    },
    knowledgeAssessment: [
      {
        id: 'g_strum_q1',
        prompt: 'What happens to the right arm on beat 3 in the D-D-U-U-D pattern?',
        options: [
          'It stops moving completely',
          'It performs a "ghost" downstroke (swings down without touching strings)',
          'It slaps the soundboard loudly',
          'It plays a pinch harmonic',
        ],
        correctIndex: 1,
        explanation: 'On beat 3, the right arm continues its steady downward pendulum swing but intentionally misses the strings, setting up the syncopated upstroke on the "&" of 3.',
      },
      {
        id: 'g_strum_q2',
        prompt: 'What is the primary engine of strumming rhythm motion?',
        options: [
          'Stiff elbow pumping only',
          'Relaxed wrist pendulum with supple forearm movement',
          'Moving only the thumb and index fingers',
          'Hunching the shoulder up and down',
        ],
        correctIndex: 1,
        explanation: 'Strumming rhythm is driven by a relaxed wrist pendulum supported by a supple forearm hinge, producing fluid, dynamic tone without strain.',
      },
    ],
    performanceAssessment: {
      prompt: 'Perform 4 uninterrupted cycles of D-D-U-U-D at 70 BPM over E Minor',
      expectedResult: 'Audio DSP detects steady rhythmic strums locking into 70 BPM groove',
      targetNoteOrChord: 'D-D-U-U-D Rhythm',
      passCriteria: 'Rhythm transient detector confirms tempo stability >= 85%',
    },
    lessonSummary: {
      keyTakeaways: [
        'D-D-U-U-D is the universal acoustic strumming pattern in 4/4 time.',
        'Continuous right-arm pendulum keeps timing locked without hesitation.',
        'Ghost the downstroke on beat 3 to create the classic syncopated feel.',
      ],
      muscleMemoryAnchor: 'Down, Down, [miss], Up, Down, Up — never stop the swinging arm.',
    },
    homeworkRevision: {
      dailyDrill: '5 minutes of D-D-U-U-D over muted strings followed by 5 minutes over G Major.',
      targetRepetitions: 5,
      reviewFrequency: 'Daily rhythm maintenance',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'G1.4.2',
    },
  },

  // --------------------------------------------------------------------------
  // VIOLIN LESSON 2: The Curved Bow Hold
  // --------------------------------------------------------------------------
  'V1.1.3': {
    id: 'V1.1.3',
    instrument: 'violin',
    level: 'level_1',
    chapterId: 'v_ch_setup_bow',
    lessonNumber: '1.3',
    title: 'The Curved Bow Hold: Balanced Fingers on the Frog',
    subtitle: 'Flexible finger joints, bent thumb, and pronated index finger for effortless tone',
    estimatedMinutes: 15,
    sourceReference: 'Violin Curriculum Level 1 (Lesson 2: The Bow Hold)',
    introduction: 'The violin bow is an expressive, dynamic lever that acts as a physical extension of your arm. A rigid, clenched grip suffocates natural string vibration and produces harsh scratches. In this lesson, you build an organic, flexible bow hold with curved joints that cushion every stroke like natural shock absorbers.',
    learningObjectives: [
      'Position the bent, curved right thumb tip right against the frog ferrule corner',
      'Perch the curved pinky delicately on top of the octagonal bow stick (never locked flat)',
      'Drape the pronated index finger across the silver winding at its middle joint',
      'Allow middle and ring fingers to rest gently over the mother-of-pearl frog eye',
    ],
    prerequisites: ['V1.1.1', 'V1.1.2'],
    theoreticalExplanation: 'The bow hold functions as a second-class lever. The bent thumb acts as the master fulcrum between the index finger (which directs downward arm weight and pronation into the string) and the pinky (which provides counter-balance to lift weight off the string near the frog). When all five finger joints remain softly curved, the hand absorbs rapid direction changes at the frog and tip without shock.',
    illustrations: {
      title: 'Ergonomic Violin Bow Hold & Finger Geometry',
      diagramType: 'ergonomic_posture_diagram',
      description: 'Detailed schematic showing thumb fulcrum contact point, curved pinky perch, and pronated index finger angle.',
      visualElements: ['Bent Thumb Fulcrum', 'Curved Pinky Perch', 'Pronated Index Finger (45°)', 'Middle & Ring Drapes'],
    },
    animatedDemonstration: {
      mentorAction: 'hold_posture',
      suggestedCameraAngle: 'closeup_action',
      durationSeconds: 15,
      movementVector: {
        type: 'wrist_rotation',
        label: 'Supple Finger Flexion & Extension Cushioning',
        color: '#38BDF8',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Hold the bow stick horizontally with your left hand at the balance point (about 1/3 from frog).',
        mechanicalCue: 'Let your right hand hang completely limp at your side to shake out all residual tension.',
        visualFocus: 'Right fingers loose and gently curved like soft noodles.',
      },
      {
        stepNumber: 2,
        instruction: 'Bring your right hand up and place the inner corner tip of your thumb right against the frog ferrule notch.',
        mechanicalCue: 'Keep the thumb knuckle bent outward like a smiling crescent moon; never lock it flat.',
        visualFocus: 'Thumb tip touching the boundary between ebony frog and wooden stick.',
      },
      {
        stepNumber: 3,
        instruction: 'Drape your index finger across the grip/winding so the stick rests between first and second knuckles.',
        mechanicalCue: 'Pronate (lean) your hand slightly to the left toward the bow tip at a 45-degree angle.',
        visualFocus: 'Index finger lightly hugging the silver or leather winding.',
      },
      {
        stepNumber: 4,
        instruction: 'Place the tip of your curved pinky squarely on top of the octagonal stick.',
        mechanicalCue: 'The pinky must remain round and springy like a ballerina standing on tiptoe.',
        visualFocus: 'Pinky knuckle curved round, capable of tapping freely on the wood.',
      },
    ],
    musicalNotation: {
      type: 'sheet',
      content: 'Bow Balance Exercise: 10 Pinky Taps | 10 Windshield Wipers | Smooth 60 BPM',
    },
    referenceAudio: {
      instrument: 'violin',
      frequencies: [440.0],
      durationMs: 3000,
      description: 'Concert Pitch A4 (440 Hz) pure violin tone resonance',
    },
    guidedPractice: {
      prompt: 'Perform 10 gentle pinky taps on top of the stick while keeping thumb bent and relaxed.',
      tempoBpm: 60,
      repetitions: 5,
      visualGuidePrompt: 'Watch the avatar fingers flex and breathe with supple, organic freedom.',
    },
    independentPractice: {
      dailyGoalMinutes: 5,
      targetRepetitions: 10,
      instructions: 'The Pencil Drill: Form the bow hold on a standard round pencil and perform 10 vertical climbing lifts daily.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Locking the thumb into a rigid, hyperextended "banana" shape pushed through the bow stick',
        rootCause: 'Clamping or squeezing the bow out of fear of dropping it, causing instant hand fatigue',
        visualIndicator: 'Thumb knuckle caved inward with white pressure points',
      },
      {
        mistake: 'Straightening the pinky finger rigid and flat or letting it slide off the back of the stick',
        rootCause: 'Lack of counter-balance strength in the abductor digiti minimi muscle',
        visualIndicator: 'Pinky straight like a stick with locked distal interphalangeal joint',
      },
    ],
    correctionInstructions: [
      {
        action: 'Curve the thumb joint outward like a "smiling thumb" resting gently against the frog notch',
        tactileFix: 'Periodically wiggle the thumb while holding the bow to ensure zero clenching.',
      },
      {
        action: 'Stand the pinky finger straight on its round tip right on top of the wooden stick',
        tactileFix: 'Tap the pinky up and down 5 times to confirm spring-like elasticity.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'vision_posture',
      targetMetric: 'Curved pinky angle (> 120° roundness) and pronated wrist alignment',
      tolerance: 10,
      guidancePrompt: 'Hold bow before webcam; AI tracks curved pinky geometry and bent thumb posture.',
    },
    knowledgeAssessment: [
      {
        id: 'v_bow_q1',
        prompt: 'How should the right thumb be shaped in a proper violin bow hold?',
        options: [
          'Locked completely straight like a banana',
          'Softly bent outward like a smiling crescent moon',
          'Wrapped completely around the frog',
          'Pushed through between the hair and the stick',
        ],
        correctIndex: 1,
        explanation: 'A curved, bent thumb provides a flexible fulcrum that absorbs shock during bow direction changes and prevents muscular fatigue.',
      },
      {
        id: 'v_bow_q2',
        prompt: 'Where should the pinky finger be positioned on the violin bow?',
        options: [
          'Hanging underneath the stick',
          'Wrapped around the frog eye',
          'Curved and resting directly on top of the octagonal stick',
          'Tucked tightly inside the palm',
        ],
        correctIndex: 2,
        explanation: 'The curved pinky sits squarely on top of the bow stick to act as an adjustable counter-balance weight, especially when playing near the frog.',
      },
    ],
    performanceAssessment: {
      prompt: 'Hold bow hold horizontally for 15 seconds while executing 5 smooth pinky taps',
      expectedResult: 'Computer vision confirms curved pinky and bent thumb maintained without collapse',
      targetNoteOrChord: 'Bow Hold Stability',
      passCriteria: 'Hand posture score >= 88% with zero locked knuckles',
    },
    lessonSummary: {
      keyTakeaways: [
        'All finger joints must remain curved and supple like natural shock absorbers.',
        'Thumb is bent outward; pinky rests curved on top of the stick.',
        'Index finger pronates inward at 45° to transmit arm weight into the string.',
      ],
      muscleMemoryAnchor: 'Smiling thumb, curved pinky perch, relaxed draped fingers.',
    },
    homeworkRevision: {
      dailyDrill: 'Pencil drill: 10 bow hold formations on a pencil followed by 10 bow hold formations on the actual bow.',
      targetRepetitions: 5,
      reviewFrequency: 'Daily warm-up before drawing any sound',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'V1.1.4',
    },
  },

  // --------------------------------------------------------------------------
  // VIOLIN LESSON 3: Open String Long Bows & The Sound Highway
  // --------------------------------------------------------------------------
  'V1.1.4': {
    id: 'V1.1.4',
    instrument: 'violin',
    level: 'level_1',
    chapterId: 'v_ch_setup_bow',
    lessonNumber: '1.4',
    title: 'Open String Long Bows & The Sound Highway',
    subtitle: 'Drawing straight, velvety tone across G, D, A, and E strings at 50–60 BPM',
    estimatedMinutes: 15,
    sourceReference: 'Violin Curriculum Level 1 (Lesson 3: Open Strings & Tone Production)',
    introduction: 'Producing a rich, warm, velvety violin tone requires drawing the bow hair in a perfectly straight line across the strings. In this masterclass, you explore the Sound Highway—the 5 expressive contact lanes between the bridge and fingerboard—and develop pure tone on all 4 open strings.',
    learningObjectives: [
      'Draw the bow at a strict 90-degree perpendicular angle to the strings from frog to tip',
      'Keep the bow hair tracking steadily in Lane 3 (halfway between bridge and fingerboard)',
      'Coordinate the two-phase right arm motion: shoulder hinge (lower half) and elbow hinge (upper half)',
      'Sustain pure, buzz-free tone for 4 beats per stroke on G, D, A, and E strings at 60 BPM',
    ],
    prerequisites: ['V1.1.2', 'V1.1.3'],
    theoreticalExplanation: 'Acoustic tone production on the violin is governed by the trinity of Speed, Weight, and Point of Contact (Sound Highway). The space between bridge and fingerboard is divided into 5 lanes: Lane 1 (sul ponticello, glassy/metallic near bridge) to Lane 5 (sul tasto, fluty/airy over fingerboard). Lane 3 is the central golden highway for optimal resonance. Maintaining a 90° angle prevents the bow from skating erratically.',
    illustrations: {
      title: 'Violin Sound Highway & Bow Angle Geometry',
      diagramType: 'sound_highway_diagram',
      description: 'Overhead schematic showing the 5 contact lanes between bridge and fingerboard with 90° perpendicular bow trajectory.',
      visualElements: ['Bridge (Lane 1)', 'Golden Tone Highway (Lane 3)', 'Fingerboard End (Lane 5)', 'Perpendicular 90° Bow Path'],
    },
    animatedDemonstration: {
      mentorAction: 'bow_stroke',
      suggestedCameraAngle: 'front_full',
      durationSeconds: 15,
      movementVector: {
        type: 'bow_stroke',
        label: 'Straight Down-Bow & Up-Bow in Lane 3',
        color: '#54D6C3',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Place the bow hair on the open A string at the frog, parallel to the bridge in Lane 3.',
        mechanicalCue: 'Rest the arm weight naturally on the string; do not press or force from the shoulder.',
        visualFocus: 'Confirm bow stick tilts slightly toward the scroll at about 10 degrees.',
      },
      {
        stepNumber: 2,
        instruction: 'Draw a Down Bow from frog to middle by opening the shoulder and dropping the upper arm.',
        mechanicalCue: 'Keep the wrist flat and supple; do not pull the elbow behind your back.',
        visualFocus: 'Bow hair tracking straight across the string like a train on a track.',
      },
      {
        stepNumber: 3,
        instruction: 'Continue from middle to tip by unfolding the right forearm at the elbow joint.',
        mechanicalCue: 'Extend the forearm forward as if reaching out to shake hands with someone in front of you.',
        visualFocus: 'Bow remaining parallel to the bridge all the way to the tip.',
      },
      {
        stepNumber: 4,
        instruction: 'Reverse direction into an Up Bow by folding the forearm inward, then raising the upper arm.',
        mechanicalCue: 'The wrist and fingers flex softly like shock absorbers cushioning the direction change.',
        visualFocus: 'Seamless, unbroken sound with zero crunch or scratch at the turn.',
      },
    ],
    musicalNotation: {
      type: 'sheet',
      content: 'Open Strings (4 Beats Each at 60 BPM):\n[Down-Bow] A4 — — — | [Up-Bow] A4 — — — |\n[Down-Bow] D4 — — — | [Up-Bow] D4 — — — |\n[Down-Bow] G3 — — — | [Up-Bow] G3 — — — |\n[Down-Bow] E5 — — — | [Up-Bow] E5 — — — |',
      timeSignature: '4/4',
    },
    referenceAudio: {
      instrument: 'violin',
      frequencies: [196.0, 293.66, 440.0, 659.25],
      durationMs: 4000,
      description: 'Violin open strings: G3 (196 Hz), D4 (293.7 Hz), A4 (440 Hz), E5 (659.3 Hz)',
    },
    guidedPractice: {
      prompt: 'Play 4-beat long bows on the A string with the 60 BPM metronome. Focus on straight bow path.',
      tempoBpm: 60,
      repetitions: 6,
      visualGuidePrompt: 'Watch the bow guideline stay centered in the green Lane 3 zone.',
    },
    independentPractice: {
      dailyGoalMinutes: 10,
      targetRepetitions: 10,
      instructions: 'Mirror Practice: Stand facing a mirror and draw 10 full down-and-up bows on each of the 4 strings.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Drawing the bow crooked behind the right shoulder, causing the bow to skate over the fingerboard',
        rootCause: 'Pulling the entire right arm backward at the shoulder rather than unfolding forearm at elbow',
        visualIndicator: 'Bow tip pointing backward over the player’s right shoulder',
      },
      {
        mistake: 'Crunching, scratchy tone at the frog and weak, airy tone at the tip',
        rootCause: 'Failure to balance arm weight: too much pressure at the heavy frog, no index pronation at the light tip',
        visualIndicator: 'String chokes into a squeak near frog and fades out near tip',
      },
    ],
    correctionInstructions: [
      {
        action: 'Unfold the forearm forward from the elbow joint as the bow travels from middle to tip',
        tactileFix: 'Imagine pushing the bow tip forward toward an imaginary point on the wall.',
      },
      {
        action: 'Lighten weight near the heavy frog using pinky counter-balance; lean index finger into tip',
        tactileFix: 'Feel forearm weight transfer seamlessly from pinky at frog to index at tip.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'audio_pitch',
      targetMetric: 'Open string fundamental pitch stability and zero scratch transients',
      tolerance: 20,
      guidancePrompt: 'Draw long tone bow across A string; audio analyzer monitors intonation and tone stability.',
    },
    knowledgeAssessment: [
      {
        id: 'v_open_q1',
        prompt: 'What angle should the bow hair maintain relative to the violin strings?',
        options: ['45 degrees', 'A strict 90-degree perpendicular angle', 'Parallel to the neck', '180 degrees'],
        correctIndex: 1,
        explanation: 'The bow hair must remain at a strict 90-degree angle (parallel to the wooden bridge) to produce optimal friction and clean acoustic vibration.',
      },
      {
        id: 'v_open_q2',
        prompt: 'Which joint is primarily responsible for drawing the bow from the middle to the tip?',
        options: ['The shoulder joint', 'The wrist joint only', 'The elbow hinge joint', 'The neck joint'],
        correctIndex: 2,
        explanation: 'From middle to tip, the elbow hinge unfolds the forearm forward, allowing the bow to travel in a straight line without pulling behind the back.',
      },
    ],
    performanceAssessment: {
      prompt: 'Draw clean 4-beat long bow on open A string (440 Hz) at 60 BPM',
      expectedResult: 'Audio DSP detects continuous A4 fundamental pitch at 440 Hz for >= 3.5 seconds',
      targetNoteOrChord: 'A4',
      targetFrequency: 440.0,
      passCriteria: 'Pitch stability score >= 88% with zero scratch transients',
    },
    lessonSummary: {
      keyTakeaways: [
        'Maintain bow in Lane 3 perpendicular to the bridge (90-degree angle).',
        'Shoulder opens for lower half of bow; elbow unfolds for upper half.',
        'Balance arm weight: light at frog, pronated index support at tip.',
      ],
      muscleMemoryAnchor: 'Elbow unfolds forward like reaching out to shake hands.',
    },
    homeworkRevision: {
      dailyDrill: '10 long bows on each string (G, D, A, E) in front of a mirror daily.',
      targetRepetitions: 8,
      reviewFrequency: 'Daily tone warm-up',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'V1.2.1',
    },
  },

  // --------------------------------------------------------------------------
  // VIOLIN LESSON 4: First Position Note Map (High-2 Pattern)
  // --------------------------------------------------------------------------
  'V1.2.1': {
    id: 'V1.2.1',
    instrument: 'violin',
    level: 'level_1',
    chapterId: 'v_ch_first_notes',
    lessonNumber: '2.1',
    title: 'First Position Note Map: The High-2 Major Pattern',
    subtitle: 'Unlocking D Major scale notes on D and A strings with whole and half steps',
    estimatedMinutes: 15,
    sourceReference: 'Violin Curriculum Level 1 (Lesson 4: First Position Finger Patterns)',
    introduction: 'Unlike a guitar, the violin fingerboard has no metal frets. Pure intonation depends entirely on muscle memory and the tactile spacing between your fingers. In this foundational lesson, you learn the High-2 finger pattern to play your first complete 1-octave D Major scale.',
    learningObjectives: [
      'Master the High-2 pattern geometry: space between 1 and 2 (whole step), fingers 2 and 3 touching (half step)',
      'Place Finger 1 (E), Finger 2 (F#), and Finger 3 (G) on the D string with pure intonation',
      'Transfer the exact same pattern to the A string: B (1), C# (High 2), and D (3)',
      'Play the complete 1-octave D Major scale ascending and descending at 60 BPM',
    ],
    prerequisites: ['V1.1.2', 'V1.1.4'],
    theoreticalExplanation: 'A Major scale follows the interval formula: Whole - Whole - Half - Whole - Whole - Whole - Half. In violin first position, a whole step requires approximately 30–35mm of space between finger pads, while a half step requires physical contact where the two fingers touch side-by-side. In the High-2 pattern, Finger 2 is placed a whole step above Finger 1, and Finger 3 touches Finger 2. This produces D - E - F# - G on the D string and A - B - C# - D on the A string.',
    illustrations: {
      title: 'First Position High-2 Fingerboard Map (D & A Strings)',
      diagramType: 'fingerboard_diagram',
      description: 'Fingerboard map showing finger tape guides for 1st finger (whole step), 2nd finger (High 2), and 3rd finger touching 2nd finger (half step).',
      visualElements: ['Nut (Open String)', 'Finger 1 Tape (Whole Step)', 'Finger 2 (High 2, Whole Step from 1)', 'Finger 3 (Half Step, Touching Finger 2)'],
    },
    animatedDemonstration: {
      mentorAction: 'fret_note',
      suggestedCameraAngle: 'closeup_action',
      durationSeconds: 15,
      movementVector: {
        type: 'finger_press',
        label: 'High-2 Placement: Fingers 2 and 3 Touching Side-by-Side',
        color: '#4ADE80',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Shape your left hand with a straight supple wrist, thumb resting gently opposite finger 1.',
        mechanicalCue: 'Keep knuckles arched high like curved roofs; land directly on the hard fingertip corners.',
        visualFocus: 'Check for visible space between left wrist and the neck of the violin.',
      },
      {
        stepNumber: 2,
        instruction: 'Drop index finger (1) onto the D string at the 1st tape guide to sound Note E4 (329.6 Hz).',
        mechanicalCue: 'Tap firmly with finger weight rather than squeezing with the thumb.',
        visualFocus: 'Fingertip perpendicular to the ebony fingerboard.',
      },
      {
        stepNumber: 3,
        instruction: 'Place middle finger (2) a wide whole step away (High 2) to sound F#4 (370.0 Hz).',
        mechanicalCue: 'Maintain a clear gap of about 35mm between fingers 1 and 2.',
        visualFocus: 'Observe the space between index and middle fingers.',
      },
      {
        stepNumber: 4,
        instruction: 'Drop ring finger (3) right next to finger 2 so they physically touch, sounding Note G4 (392.0 Hz).',
        mechanicalCue: 'Feel the skin of finger 3 touching finger 2 to lock in the half-step intonation.',
        visualFocus: 'Fingers 2 and 3 glued side-by-side on the ebony wood.',
      },
    ],
    musicalNotation: {
      type: 'sheet',
      content: '1-Octave D Major Scale:\nD String: Open D (0) - E (1) - F# (2) - G (3)\nA String: Open A (0) - B (1) - C# (2) - D (3)',
      timeSignature: '4/4',
    },
    referenceAudio: {
      instrument: 'violin',
      frequencies: [293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 554.37, 587.33],
      durationMs: 4000,
      description: 'Violin 1-Octave D Major Scale (D4 - E4 - F#4 - G4 - A4 - B4 - C#5 - D5)',
    },
    guidedPractice: {
      prompt: 'Play each note of the D Major scale for 2 beats at 60 BPM. Listen for pure harmonic resonance.',
      tempoBpm: 60,
      repetitions: 4,
      visualGuidePrompt: 'Watch the fingerboard guide highlight whole steps (wide) and half steps (touching).',
    },
    independentPractice: {
      dailyGoalMinutes: 10,
      targetRepetitions: 10,
      instructions: 'Scale & Ringing Tones Drill: Check finger 3 (G) against open G, and high D (finger 3 on A) against open D.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Leaving a gap between fingers 2 and 3, causing Note G or High D to sound painfully sharp',
        rootCause: 'Failure to realize that major scale degree 3-4 is a half step requiring fingers to touch',
        visualIndicator: 'Visible space of 10mm or more between fingers 2 and 3',
      },
      {
        mistake: 'Collapsing the left wrist against the neck (Waiter’s Tray) when placing finger 3',
        rootCause: 'Reaching with fingers without keeping the arm under the violin body',
        visualIndicator: 'Left wrist bent backward touching the neck wood',
      },
    ],
    correctionInstructions: [
      {
        action: 'Glue fingers 2 and 3 together so their side pads touch directly on the fingerboard',
        tactileFix: 'Feel the skin of ring finger 3 pressing lightly against the side of middle finger 2.',
      },
      {
        action: 'Bring the left elbow slightly more to the right underneath the violin body',
        tactileFix: 'Elbow shift brings finger 3 over the strings without bending the wrist backward.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'audio_pitch',
      targetMetric: 'D Major scale intonation accuracy within ±20 cents of Equal Temperament',
      tolerance: 20,
      guidancePrompt: 'Play D Major scale into mic; audio pitch analyzer tracks cents intonation on every note.',
    },
    knowledgeAssessment: [
      {
        id: 'v_high2_q1',
        prompt: 'In the High-2 violin finger pattern, which two fingers physically touch each other?',
        options: [
          'Fingers 1 and 2',
          'Fingers 2 and 3 (half step)',
          'Fingers 3 and 4',
          'Thumb and index finger',
        ],
        correctIndex: 1,
        explanation: 'In the High-2 major pattern, fingers 2 and 3 physically touch side-by-side to create the half step between scale degrees 3 and 4 (F# to G, or C# to D).',
      },
      {
        id: 'v_high2_q2',
        prompt: 'What notes are played on the D string using the High-2 finger pattern?',
        options: [
          'D (open), Eb (1), F (2), G (3)',
          'D (open), E (1), F# (2), G (3)',
          'D (open), F (1), G (2), A (3)',
          'D (open), E (1), F (2), G# (3)',
        ],
        correctIndex: 1,
        explanation: 'On the D string, the High-2 pattern produces open D, E (1st finger), F# (high 2nd finger), and G (3rd finger touching 2nd).',
      },
    ],
    performanceAssessment: {
      prompt: 'Play ascending 1-octave D Major scale (D4 through D5) at 60 BPM',
      expectedResult: 'Audio engine verifies all 8 pitches within ±25 cents of target frequencies',
      targetNoteOrChord: 'D Major Scale',
      targetFrequency: 293.66,
      passCriteria: 'Intonation accuracy score >= 85% across all 8 scale degrees',
    },
    lessonSummary: {
      keyTakeaways: [
        'High-2 pattern has a whole step between 1 and 2, and half step between 2 and 3.',
        'Fingers 2 and 3 touch physically to lock in pure half-step intonation.',
        'D Major scale spans across D and A strings using the exact same finger shape.',
      ],
      muscleMemoryAnchor: 'Space between 1 and 2, fingers 2 and 3 glued together.',
    },
    homeworkRevision: {
      dailyDrill: 'Play D Major scale ascending and descending 5 times slowly at 60 BPM before practicing repertoire.',
      targetRepetitions: 5,
      reviewFrequency: 'Daily scale routine',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'V1.2.2',
    },
  },

  // --------------------------------------------------------------------------
  // KEYBOARD LESSON 2: Seated Posture & Curved Hand Dome
  // --------------------------------------------------------------------------
  'K1.1.2': {
    id: 'K1.1.2',
    instrument: 'keyboard',
    level: 'level_1',
    chapterId: 'k_ch_posture_reading',
    lessonNumber: '1.2',
    title: 'Ergonomic Seated Posture & Curved Hand Dome',
    subtitle: 'Bench distance, forearm height, and holding the natural bubble arch',
    estimatedMinutes: 15,
    sourceReference: 'Piano Curriculum Level 1 (Lesson 1: Posture & Hand Shape)',
    introduction: 'Virtuoso piano technique begins not with the fingers, but with the entire skeletal architecture. Proper bench alignment and a natural curved hand dome allow the weight of the arms to flow effortlessly into the keys, preventing carpel tunnel strain and producing a rich, singing acoustic tone.',
    learningObjectives: [
      'Sit comfortably on the front half of the bench with feet flat on the floor',
      'Adjust bench distance so elbows rest slightly higher than or level with the white keys',
      'Shape hands into a natural curved dome as if gently holding a fragile bubble or tennis ball',
      'Drop relaxed arm weight from the shoulder into the keybed with supple, floating wrists',
    ],
    prerequisites: ['K1.1.1'],
    theoreticalExplanation: 'The piano keyboard responds to kinetic momentum: Force = Mass × Acceleration. When a pianist isolates finger muscles alone without arm weight, the extensor digitorum tendons quickly fatigue and the sound is thin and brittle. By maintaining a high knuckle bridge (metacarpophalangeal joints) and dropping forearm weight through curved finger arches, gravity does the physical work.',
    illustrations: {
      title: 'Ergonomic Piano Seated Posture & Hand Dome',
      diagramType: 'ergonomic_posture_diagram',
      description: 'Biomechanical schematic illustrating 90° knee angle, level forearms, floating supple wrists, and curved finger dome.',
      visualElements: ['Bench Distance & Height', 'Elbow Level with Keys', 'Supple Floating Wrist', 'Curved Hand Dome (Knuckle Bridge)'],
    },
    animatedDemonstration: {
      mentorAction: 'hold_posture',
      suggestedCameraAngle: 'side_posture',
      durationSeconds: 15,
      movementVector: {
        type: 'wrist_rotation',
        label: 'Supple Arm Weight Drop & Hand Arch Preservation',
        color: '#54D6C3',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Sit on the front half of the piano bench with your feet planted firmly flat on the floor.',
        mechanicalCue: 'Keep your spine naturally erect; do not slouch back or lean rigidly stiff.',
        visualFocus: 'Knees bent at approximately 90 degrees under the keyboard edge.',
      },
      {
        stepNumber: 2,
        instruction: 'Extend both arms forward until knuckles touch the fallboard above the black keys.',
        mechanicalCue: 'Your elbows should form a gentle open angle slightly greater than 90 degrees.',
        visualFocus: 'Forearms parallel to the floor or sloping slightly downward toward the keys.',
      },
      {
        stepNumber: 3,
        instruction: 'Rest your hands on your knees to see their natural, relaxed resting curve.',
        mechanicalCue: 'Notice how fingers curl inward naturally without muscular tension.',
        visualFocus: 'Observe the soft curved dome shape of your resting hands.',
      },
      {
        stepNumber: 4,
        instruction: 'Lift your hands up to the keybed, preserving that exact natural bubble arch.',
        mechanicalCue: 'Fingers strike on their soft front pads; thumbs play on their outside side tip.',
        visualFocus: 'High knuckle bridge standing tall like a suspension bridge over the keys.',
      },
    ],
    musicalNotation: {
      type: 'sheet',
      content: 'Posture Calibration: Arm Weight Drops | 5 Left Hand | 5 Right Hand | 60 BPM',
    },
    referenceAudio: {
      instrument: 'keyboard',
      frequencies: [261.63],
      durationMs: 3000,
      description: 'Grand Piano Middle C (261.63 Hz) resonant arm-weight strike',
    },
    guidedPractice: {
      prompt: 'Execute 5 relaxed arm-weight drops on Middle C with finger 3. Keep wrists supple and buoyant.',
      tempoBpm: 60,
      repetitions: 5,
      visualGuidePrompt: 'Watch the avatar wrist breathe upward slightly as the key sounds.',
    },
    independentPractice: {
      dailyGoalMinutes: 5,
      targetRepetitions: 10,
      instructions: 'The Bubble Drill: Place a lightweight ping-pong ball or soft foam egg under your palm while playing single notes.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Collapsing the knuckle bridge so fingers flatten out like flat pancakes on the keybed',
        rootCause: 'Weak intrinsic hand muscles or pressing too aggressively from the fingertips',
        visualIndicator: 'Knuckles caved inward below the back of the hand',
      },
      {
        mistake: 'Dropping wrists below the wood of the keybed causing intense forearm tendon strain',
        rootCause: 'Sitting on a bench that is set too low for the player’s torso height',
        visualIndicator: 'Forearms angled upward like climbing a hill to reach the keys',
      },
    ],
    correctionInstructions: [
      {
        action: 'Maintain tall curved knuckles as if holding a delicate bubble underneath your palm',
        tactileFix: 'Stand fingers on their tips like little arched pillars supporting the arm.',
      },
      {
        action: 'Raise the piano bench or add a firm cushion until elbows are level with key surfaces',
        tactileFix: 'Feel your forearms floating horizontally with neutral, relaxed wrists.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'vision_posture',
      targetMetric: 'Forearm horizontal alignment (±8°) and curved hand dome knuckle ratio',
      tolerance: 10,
      guidancePrompt: 'Position camera at side profile; AI tracks spine upright angle and wrist height.',
    },
    knowledgeAssessment: [
      {
        id: 'k_pos_q1',
        prompt: 'Where should a pianist sit on the piano bench for optimal mobility and weight transfer?',
        options: [
          'Slouched all the way at the back against a wall',
          'On the front half of the bench with feet flat on the floor',
          'Cross-legged on top of the bench',
          'Perched on the left corner only',
        ],
        correctIndex: 1,
        explanation: 'Sitting on the front half of the bench allows freedom of movement in the hips and torso, letting the pianist shift body weight across all 88 keys.',
      },
      {
        id: 'k_pos_q2',
        prompt: 'What shape should the pianist’s hand maintain while playing?',
        options: [
          'Completely flat with straight stiff fingers',
          'A natural curved dome with arched knuckles like holding a bubble',
          'A clenched fist striking with knuckles',
          'Fingers bent backward at 90 degrees',
        ],
        correctIndex: 1,
        explanation: 'A curved hand dome preserves the natural skeletal arch, allowing fingertips to strike cleanly without joint collapse or tendon fatigue.',
      },
    ],
    performanceAssessment: {
      prompt: 'Sit in proper playing posture and execute 5 arm-weight drops on Middle C',
      expectedResult: 'Computer vision verifies upright spine (> 80°) and level wrist alignment',
      targetNoteOrChord: 'Posture Alignment',
      passCriteria: 'Posture score >= 90% with zero collapsed knuckles',
    },
    lessonSummary: {
      keyTakeaways: [
        'Sit on the front half of the bench with feet flat and elbows level with the keys.',
        'Hands maintain a natural curved dome with tall knuckle bridges.',
        'Drop relaxed arm weight into the keys rather than straining isolated finger muscles.',
      ],
      muscleMemoryAnchor: 'Hold the imaginary bubble, tall knuckles, floating wrists.',
    },
    homeworkRevision: {
      dailyDrill: '5 minutes of posture check and gentle arm-weight drops before daily scale practice.',
      targetRepetitions: 5,
      reviewFrequency: 'Daily warm-up routine',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'K1.1.3',
    },
  },

  // --------------------------------------------------------------------------
  // KEYBOARD LESSON 3: The 5-Finger Pattern & Legato Weight Transfer
  // --------------------------------------------------------------------------
  'K1.2.1': {
    id: 'K1.2.1',
    instrument: 'keyboard',
    level: 'level_1',
    chapterId: 'k_ch_five_finger',
    lessonNumber: '2.1',
    title: 'The 5-Finger Pattern & Legato Weight Transfer',
    subtitle: 'C-D-E-F-G five-finger position, finger numbers 1–5, and unbroken legato touch',
    estimatedMinutes: 15,
    sourceReference: 'Piano Curriculum Level 1 (Lesson 3: 5-Finger Patterns & Legato Touch)',
    introduction: 'The 5-finger pattern is the fundamental cornerstone of piano technique. By placing each of your five fingers over five adjacent white keys (C-D-E-F-G), you learn to transfer arm weight smoothly from one finger to the next, creating the fluid, singing legato touch that defines expressive piano playing.',
    learningObjectives: [
      'Assign right hand fingers 1–5 to C4, D4, E4, F4, and G4 respectively',
      'Execute unbroken legato weight transfer: releasing the previous key at the exact moment the next sounds',
      'Play the 5-finger pattern ascending and descending at a steady 60 BPM',
      'Transfer the same 5-finger pattern to the left hand (finger 5 on C3 to finger 1 on G3)',
    ],
    prerequisites: ['K1.1.2', 'K1.1.3'],
    theoreticalExplanation: 'Legato (Italian for "tied together") is the seamless connection of consecutive musical tones. Mechanically, legato is not accomplished by pressing keys harder; it is achieved by transferring arm weight from finger to finger like footsteps in walking. As the next hammer strikes the string, the previous key damper drops softly, producing zero silence between notes without muddy harmonic overlap.',
    illustrations: {
      title: '5-Finger Position Layout on Keyboard (C4–G4)',
      diagramType: 'keyboard_map_diagram',
      description: 'Overhead view showing keys C, D, E, F, G with Right Hand fingers 1 (Thumb), 2 (Index), 3 (Middle), 4 (Ring), 5 (Pinky).',
      visualElements: ['Key C4: Finger 1 (Thumb)', 'Key D4: Finger 2', 'Key E4: Finger 3', 'Key F4: Finger 4', 'Key G4: Finger 5 (Pinky)'],
    },
    animatedDemonstration: {
      mentorAction: 'explain',
      suggestedCameraAngle: 'overhead_hands',
      durationSeconds: 15,
      movementVector: {
        type: 'finger_press',
        label: 'Fluid Weight Transfer: Finger 1 → 2 → 3 → 4 → 5',
        color: '#4ADE80',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Rest Right Hand fingers 1, 2, 3, 4, and 5 over keys C4, D4, E4, F4, and G4.',
        mechanicalCue: 'Keep knuckles arched; each finger hovers directly over its dedicated white key.',
        visualFocus: 'Five fingers evenly spaced across the five keys.',
      },
      {
        stepNumber: 2,
        instruction: 'Press key C4 with the side edge of thumb (1) and hold for 1 count.',
        mechanicalCue: 'Feel the arm weight sinking into the keybed; keep wrists relaxed and soft.',
        visualFocus: 'Note C4 sounding at 261.63 Hz.',
      },
      {
        stepNumber: 3,
        instruction: 'Press D4 with finger 2; at the exact millisecond D sounds, release thumb 1.',
        mechanicalCue: 'Transfer weight smoothly like shifting weight from one foot to the other.',
        visualFocus: 'Unbroken sound with zero gap and zero overlapping blur.',
      },
      {
        stepNumber: 4,
        instruction: 'Continue ascending through E4 (3), F4 (4), G4 (5), then descend back to C4 (1).',
        mechanicalCue: 'Maintain steady tempo with the metronome at 60 BPM.',
        visualFocus: 'Fingers lifting and dropping with rhythmic precision.',
      },
    ],
    musicalNotation: {
      type: 'sheet',
      content: 'Right Hand 5-Finger Pattern (4/4 at 60 BPM):\nC4 (1) - D4 (2) - E4 (3) - F4 (4) | G4 (5) - F4 (4) - E4 (3) - D4 (2) | C4 (1) — — — |',
      timeSignature: '4/4',
    },
    referenceAudio: {
      instrument: 'keyboard',
      frequencies: [261.63, 293.66, 329.63, 349.23, 392.0],
      durationMs: 4000,
      description: 'Grand Piano 5-Finger Legato Pattern C-D-E-F-G (261.6 Hz - 392.0 Hz)',
    },
    guidedPractice: {
      prompt: 'Play the ascending and descending 5-finger pattern at 60 BPM with the metronome.',
      tempoBpm: 60,
      repetitions: 4,
      visualGuidePrompt: 'Watch the illuminated keys trigger smoothly without gaps or blurs.',
    },
    independentPractice: {
      dailyGoalMinutes: 10,
      targetRepetitions: 10,
      instructions: 'Hands Separate & Hands Together: Practice 5 times Right Hand, 5 times Left Hand, 5 times Parallel Hands at 60 BPM.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Staccato chopping: releasing the previous key too early, creating choppy gaps between notes',
        rootCause: 'Poking at keys with stiff fingers instead of transferring arm weight fluidly',
        visualIndicator: 'Fingers jumping up and down erratically off the keys',
      },
      {
        mistake: 'Blurry overlapping: holding two keys down at the same time causing dissonant clashes',
        rootCause: 'Lazy finger release; failing to lift the prior finger when the next key strikes',
        visualIndicator: 'Multiple adjacent keys depressed simultaneously',
      },
    ],
    correctionInstructions: [
      {
        action: 'Imagine your fingers are walking gracefully across stepping stones in a stream',
        tactileFix: 'Feel the arm weight shift like foot steps: one foot lands as the other lifts.',
      },
      {
        action: 'Listen closely to the acoustic decay: each note must hand off cleanly to the next',
        tactileFix: 'Practice in ultra-slow motion at 40 BPM to synchronize arrival and release.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'audio_pitch',
      targetMetric: 'Sequential pitch accuracy across C4-D4-E4-F4-G4 at 60 BPM',
      tolerance: 15,
      guidancePrompt: 'Play 5-finger pattern into mic; audio engine verifies pitch sequence and note duration.',
    },
    knowledgeAssessment: [
      {
        id: 'k_leg_q1',
        prompt: 'What does "legato" mean in musical performance?',
        options: [
          'Short, detached, separated notes',
          'Smoothly connected notes without gaps or overlapping blur',
          'Playing as fast as humanly possible',
          'Hitting the keys with closed fists',
        ],
        correctIndex: 1,
        explanation: 'Legato means smooth and connected: each note flows into the next without silence or muddy overlapping.',
      },
      {
        id: 'k_leg_q2',
        prompt: 'Which fingers are assigned to C4 and G4 in the Right Hand C Major 5-finger pattern?',
        options: [
          'Finger 1 on C4, Finger 5 on G4',
          'Finger 5 on C4, Finger 1 on G4',
          'Finger 2 on C4, Finger 4 on G4',
          'Thumb on all keys',
        ],
        correctIndex: 0,
        explanation: 'In the right hand C Major 5-finger position, Finger 1 (Thumb) plays C4 and Finger 5 (Pinky) plays G4.',
      },
    ],
    performanceAssessment: {
      prompt: 'Play ascending and descending C Major 5-finger pattern at 60 BPM',
      expectedResult: 'Audio DSP detects all 9 note transitions with accurate pitch and even note length',
      targetNoteOrChord: '5-Finger C-D-E-F-G',
      targetFrequency: 261.63,
      passCriteria: 'Rhythm and pitch accuracy score >= 88% at 60 BPM',
    },
    lessonSummary: {
      keyTakeaways: [
        '5-finger pattern assigns one finger per adjacent key.',
        'Legato touch is achieved by weight transfer between fingers like walking.',
        'Release prior key at the exact millisecond the next note sounds.',
      ],
      muscleMemoryAnchor: 'Walk weight from finger to finger with relaxed supple wrists.',
    },
    homeworkRevision: {
      dailyDrill: '5 minutes of 5-finger patterns in RH, LH, and hands together at 60 BPM.',
      targetRepetitions: 5,
      reviewFrequency: 'Daily technique workout',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'K1.2.2',
    },
  },

  // --------------------------------------------------------------------------
  // KEYBOARD LESSON 4: Foundational Triads (C, F, G)
  // --------------------------------------------------------------------------
  'K2.4.1': {
    id: 'K2.4.1',
    instrument: 'keyboard',
    level: 'level_2',
    chapterId: 'k_ch_scales_triads',
    lessonNumber: '4.1',
    title: 'Foundational Triads: C Major, F Major & G Major',
    subtitle: 'Root-3rd-5th chord shapes, fingerings 1-3-5, and the primary chord family',
    estimatedMinutes: 15,
    sourceReference: 'Piano Curriculum Level 2 (Lesson 1: Primary Triads & Inversions)',
    introduction: 'All Western harmony is built on the foundation of the 3-note chord called the Triad. In the key of C Major, the three primary triads—C Major (I), F Major (IV), and G Major (V)—are all you need to play thousands of famous classical, pop, rock, and folk pieces.',
    learningObjectives: [
      'Construct a root position major triad using Root, Major 3rd, and Perfect 5th',
      'Play the C Major triad (C-E-G) with right hand fingers 1-3-5 simultaneously',
      'Play the F Major triad (F-A-C) and G Major triad (G-B-D) maintaining the same hand shape',
      'Execute the I - IV - V - I chord progression with smooth arm-weight drops at 60 BPM',
    ],
    prerequisites: ['K1.1.3', 'K1.2.1'],
    theoreticalExplanation: 'A Major Triad consists of two stacked thirds: a Major 3rd (4 semitones) on the bottom, and a Minor 3rd (3 semitones) on top. In C Major, stacking alternating white keys produces: C-E-G (I Chord), F-A-C (IV Chord), and G-B-D (V Chord). By keeping fingers 1, 3, and 5 engaged while fingers 2 and 4 curve softly in reserve, the hand maintains a stable harmonic block shape.',
    illustrations: {
      title: 'Primary Triads on Keyboard: C Major, F Major, G Major',
      diagramType: 'keyboard_map_diagram',
      description: 'Keybed diagram showing root position triads with 1-3-5 finger markers on C-E-G, F-A-C, and G-B-D.',
      visualElements: ['C Major (C-E-G, 1-3-5)', 'F Major (F-A-C, 1-3-5)', 'G Major (G-B-D, 1-3-5)', 'Left Hand Bass Roots (C, F, G)'],
    },
    animatedDemonstration: {
      mentorAction: 'explain',
      suggestedCameraAngle: 'overhead_hands',
      durationSeconds: 15,
      movementVector: {
        type: 'finger_press',
        label: 'Synchronized 3-Finger Block Chord Drop (1-3-5)',
        color: '#8067FF',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Shape your Right Hand over keys C4, E4, and G4 with fingers 1 (thumb), 3 (middle), and 5 (pinky).',
        mechanicalCue: 'Fingers 2 and 4 rest gently on keys D and F without pressing down.',
        visualFocus: 'Three keys depressed simultaneously with tall knuckle arches.',
      },
      {
        stepNumber: 2,
        instruction: 'Drop relaxed forearm weight into keys C-E-G; listen for three tones sounding as one rich chime.',
        mechanicalCue: 'All three keys must touch bottom at the exact same millisecond.',
        visualFocus: 'Clean C Major triad ringing in harmonic balance.',
      },
      {
        stepNumber: 3,
        instruction: 'Shift your hand up 3 white keys to play F-A-C (F Major) using the exact same 1-3-5 hand shape.',
        mechanicalCue: 'Keep the hand shape locked like a mold; shift from the forearm.',
        visualFocus: 'Thumb on F4, middle on A4, pinky on C5.',
      },
      {
        stepNumber: 4,
        instruction: 'Shift up one white key to play G-B-D (G Major), then return to C Major.',
        mechanicalCue: 'Play: C Major (4 beats) → F Major (4 beats) → G Major (4 beats) → C Major (4 beats).',
        visualFocus: 'Smooth, confident progression across the primary chords.',
      },
    ],
    musicalNotation: {
      type: 'sheet',
      content: 'I - IV - V - I Progression (4/4 at 60 BPM):\n| C (C-E-G) — — — | F (F-A-C) — — — | G (G-B-D) — — — | C (C-E-G) — — — |',
      timeSignature: '4/4',
    },
    referenceAudio: {
      instrument: 'keyboard',
      frequencies: [261.63, 329.63, 392.0],
      durationMs: 3500,
      description: 'Grand Piano C Major Triad block chord (C4 - E4 - G4)',
    },
    guidedPractice: {
      prompt: 'Play C Major triad on count 1, hold for 4 counts, then switch to F Major and G Major.',
      tempoBpm: 60,
      repetitions: 4,
      visualGuidePrompt: 'Watch the illuminated chord keys highlight each 1-3-5 triad block.',
    },
    independentPractice: {
      dailyGoalMinutes: 10,
      targetRepetitions: 10,
      instructions: 'Broken & Block Chord Practice: Play C-E-G broken (one note at a time), then solid block 10 times consecutively.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Flaming notes: fingers 1, 3, and 5 striking at slightly different times instead of sounding as one chord',
        rootCause: 'Collapsing the wrist during the drop or uneven finger curl',
        visualIndicator: 'Keys strike in a staggered rattle instead of a clean, unified impact',
      },
      {
        mistake: 'Accidentally pressing middle keys D or F with unused fingers 2 and 4',
        rootCause: 'Fingers 2 and 4 collapsing under palm weight instead of staying curved and relaxed',
        visualIndicator: 'Dissonant clusters sounding with 4 or 5 notes simultaneously',
      },
    ],
    correctionInstructions: [
      {
        action: 'Lock the 1-3-5 hand shape and drop cleanly from the forearm like a rubber stamp',
        tactileFix: 'Tap all three fingertips gently on a flat table until they land in perfect unison.',
      },
      {
        action: 'Curve fingers 2 and 4 slightly higher so they hover effortlessly above the keybed',
        tactileFix: 'Feel fingers 1, 3, and 5 acting as the three supportive legs of a tripod.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'chord_recognition',
      targetMetric: 'C Major, F Major, and G Major polyphonic triad classification',
      tolerance: 15,
      guidancePrompt: 'Play C Major block chord into mic; audio analyzer confirms all 3 pitches sounding in unison.',
    },
    knowledgeAssessment: [
      {
        id: 'k_triad_q1',
        prompt: 'What three notes make up the root position C Major triad?',
        options: ['C - D - E', 'C - E - G', 'C - F - G', 'C - E - B'],
        correctIndex: 1,
        explanation: 'A C Major triad is constructed by stacking thirds on root C: Root (C), Major 3rd (E), and Perfect 5th (G).',
      },
      {
        id: 'k_triad_q2',
        prompt: 'Which fingers are traditionally used to play a root position triad in the Right Hand?',
        options: ['Fingers 1, 2, and 3', 'Fingers 1, 3, and 5', 'Fingers 2, 3, and 4', 'Only the thumb'],
        correctIndex: 1,
        explanation: 'In the right hand, root position triads are played with fingers 1 (Thumb), 3 (Middle), and 5 (Pinky), skipping fingers 2 and 4.',
      },
    ],
    performanceAssessment: {
      prompt: 'Play C Major, F Major, and G Major block triads cleanly into microphone at 60 BPM',
      expectedResult: 'Audio DSP recognizes all 3 triads with correct roots and zero voice clashes',
      targetNoteOrChord: 'C-F-G Triads',
      targetFrequency: 261.63,
      passCriteria: 'Chord classification confidence >= 0.85 across all three chords',
    },
    lessonSummary: {
      keyTakeaways: [
        'Triads are 3-note chords built by stacking thirds (Root, 3rd, 5th).',
        'Right hand uses fingers 1-3-5 like a tripod landing simultaneously.',
        'C Major, F Major, and G Major form the foundational I-IV-V progression.',
      ],
      muscleMemoryAnchor: 'Tripod hand shape: fingers 1, 3, and 5 drop together as one unified stamp.',
    },
    homeworkRevision: {
      dailyDrill: '10 repetitions of the I - IV - V - I chord progression at 60 BPM.',
      targetRepetitions: 10,
      reviewFrequency: 'Daily chord warmup',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'K2.4.2',
    },
  },

  // --------------------------------------------------------------------------
  // BANSURI LESSON 2: Flat Pad Hole Sealing Technique
  // --------------------------------------------------------------------------
  'B1.2.1': {
    id: 'B1.2.1',
    instrument: 'bansuri',
    level: 'level_1',
    chapterId: 'b_ch_middle_octave',
    lessonNumber: '2.1',
    title: 'Flat Pad Hole Sealing Technique: Zero Air Leakage',
    subtitle: 'Sealing bamboo tone holes with soft middle phalanges, NEVER fingertips',
    estimatedMinutes: 15,
    sourceReference: 'Bansuri Curriculum Level 1 (Lesson 2: Hand Grip & Finger Sealing)',
    introduction: 'The single most common pitfall for beginning bansuri players is attempting to cover the tone holes with their curved fingertips. Because bamboo flute holes are large and wide, fingertips inevitably leak air, creating airy squawks. In this masterclass, you master the classical Indian flat pad technique using the soft fleshy middle segments of your fingers for 100% airtight closure.',
    learningObjectives: [
      'Position the middle phalanges (pads of second finger segments) flat across tone holes',
      'Drape fingers with relaxed, extended angles across the bamboo cylinder without clawing',
      'Cover holes 1, 2, 3 with Left Hand and holes 4, 5, 6 with Right Hand with zero air leaks',
      'Test airtight seal using the vacuum suction pop check without blowing',
    ],
    prerequisites: ['B1.1.1', 'B1.1.5'],
    theoreticalExplanation: 'In acoustic physics, an open-pipe flute produces specific pitches based on the effective acoustic length of the vibrating air column. If even a microscopic hairline gap exists around a tone hole, acoustic reflection fails at that point, bleeding high-frequency air turbulence and destroying the fundamental resonant node. The soft, fleshy pad of the second phalange has 3x the surface area of a fingertip, conforming naturally to the cylindrical contour of the bamboo.',
    illustrations: {
      title: 'Bansuri Flat Finger Pad Placement vs Fingertip Clawing',
      diagramType: 'air_stream_diagram',
      description: 'Side-by-side comparative schematic contrasting airtight flat pad placement against leaky curved fingertips.',
      visualElements: ['Airtight Middle Phalange Contact', 'Leaky Curved Claw Error', '6-Hole Alignment', 'Relaxed Floating Thumbs'],
    },
    animatedDemonstration: {
      mentorAction: 'fret_note',
      suggestedCameraAngle: 'closeup_action',
      durationSeconds: 15,
      movementVector: {
        type: 'finger_press',
        label: 'Flat Pad Soft Draping Across 6 Holes',
        color: '#4ADE80',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Hold the bansuri horizontally with both hands, thumbs supporting the underside of the flute.',
        mechanicalCue: 'Keep wrists straight and arms relaxed; do not hug elbows tightly to your ribs.',
        visualFocus: 'Flute angled slightly downward to the right at about 15 degrees.',
      },
      {
        stepNumber: 2,
        instruction: 'Drape your Left Hand index, middle, and ring fingers flat across holes 1, 2, and 3.',
        mechanicalCue: 'Contact the holes with the flat pads of the second segments (phalanges), NOT the tips.',
        visualFocus: 'Fingers extended with gentle, soft curves like resting on a table.',
      },
      {
        stepNumber: 3,
        instruction: 'Drape your Right Hand index, middle, and ring fingers flat across holes 4, 5, and 6.',
        mechanicalCue: 'Notice how the soft flesh spreads effortlessly over the entire circumference of each hole.',
        visualFocus: 'Six flat pads completely sealing the six tone holes.',
      },
      {
        stepNumber: 4,
        instruction: 'Perform the Suction Test: Close all 6 holes, seal the blowhole with your mouth, and draw air in.',
        mechanicalCue: 'If airtight, you will feel distinct vacuum suction holding the bamboo to your lips.',
        visualFocus: 'Zero air hissing or leakage around any finger pad.',
      },
    ],
    musicalNotation: {
      type: 'sargam',
      content: 'Airtight Pad Check: Cover Holes 1-2-3 (Left Hand) → Sound Fundamental Sa (261.63 Hz)',
    },
    referenceAudio: {
      instrument: 'bansuri',
      frequencies: [261.63],
      durationMs: 3500,
      description: 'Acoustic Bansuri clean Swara Sa with 100% airtight flat pad seal',
    },
    guidedPractice: {
      prompt: 'Seal holes 1, 2, and 3 with flat pads. Blow warm, gentle air stream to produce pure Swara Sa.',
      tempoBpm: 60,
      repetitions: 6,
      visualGuidePrompt: 'Watch the avatar flat fingers mold softly over the bamboo surface.',
    },
    independentPractice: {
      dailyGoalMinutes: 10,
      targetRepetitions: 10,
      instructions: 'The Indentation Check: Press fingers firmly on holes for 10 seconds, lift, and inspect finger pads.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Curling fingertips into tight claws like playing a keyboard, causing immediate air leaks',
        rootCause: 'Habitual western instrument reflex; fingertips cannot seal curved cylindrical bamboo',
        visualIndicator: 'Finger knuckles bent sharply with fingertips poking down into holes',
      },
      {
        mistake: 'Squeezing the bamboo with white-knuckle tension until fingers cramp and ache',
        rootCause: 'Believing pressure creates the seal; in reality, soft relaxed flesh creates the seal',
        visualIndicator: 'White blanching on fingertips and rigid, locked knuckles',
      },
    ],
    correctionInstructions: [
      {
        action: 'Flatten fingers across the bamboo until the soft middle segment covers the hole completely',
        tactileFix: 'Feel the flat underside of the second joint cushioning the round rim of the hole.',
      },
      {
        action: 'Release all clamping grip; hold the flute with only 10% of the force you are currently using',
        tactileFix: 'Soft, dough-like finger pads seal holes with zero muscular exertion.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'vision_posture',
      targetMetric: 'Flat finger pad angle (< 25° curvature) and relaxed wrist alignment',
      tolerance: 10,
      guidancePrompt: 'Show hands to webcam; AI evaluates flat finger pad coverage versus curled clawing.',
    },
    knowledgeAssessment: [
      {
        id: 'b_pad_q1',
        prompt: 'Which part of the finger must seal the tone holes on an Indian bansuri?',
        options: [
          'The very tip of the fingernail',
          'The soft fleshy flat pad of the second phalange (middle segment)',
          'The knuckle joint',
          'The palm of the hand',
        ],
        correctIndex: 1,
        explanation: 'The flat pad of the second phalange provides wide, compliant surface area to seal the large, cylindrical bamboo holes airtight.',
      },
      {
        id: 'b_pad_q2',
        prompt: 'What creates an airtight seal on the bansuri holes?',
        options: [
          'Crushing the bamboo with extreme muscular force',
          'Soft, relaxed finger flesh naturally conforming to the hole rim',
          'Wrapping duct tape around the fingers',
          'Spitting into the flute',
        ],
        correctIndex: 1,
        explanation: 'Soft, relaxed flesh molds naturally over the bamboo holes with minimal pressure. Excessive tension stiffens the skin and causes air leaks.',
      },
    ],
    performanceAssessment: {
      prompt: 'Seal holes 1, 2, and 3 and blow a pure, unvoiced-noise-free Swara Sa for 6 seconds',
      expectedResult: 'Audio DSP detects pure Sa fundamental at 261.6 Hz with breath stability >= 88%',
      targetNoteOrChord: 'Sa',
      targetFrequency: 261.63,
      passCriteria: 'Zero air leak hiss and pitch stability score >= 88%',
    },
    lessonSummary: {
      keyTakeaways: [
        'Always seal bansuri holes with flat fleshy middle pads, never curved fingertips.',
        'Softness creates the seal, not white-knuckle muscular pressure.',
        'Use the suction test and ring impression check to confirm 100% airtight closure.',
      ],
      muscleMemoryAnchor: 'Flat soft pads, relaxed thumbs, zero squeeze.',
    },
    homeworkRevision: {
      dailyDrill: '5 minutes of tactile pad placement checks in front of a mirror before playing any notes.',
      targetRepetitions: 5,
      reviewFrequency: 'Daily warm-up routine',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'B1.2.2',
    },
  },

  // --------------------------------------------------------------------------
  // BANSURI LESSON 3: Ascending the Middle Octave (Pa through Pa)
  // --------------------------------------------------------------------------
  'B1.2.3': {
    id: 'B1.2.3',
    instrument: 'bansuri',
    level: 'level_1',
    chapterId: 'b_ch_middle_octave',
    lessonNumber: '2.3',
    title: 'Ascending the Middle Octave: Pa through Pa',
    subtitle: 'Sequential finger lifts for Sa, Re, Ga, Ma, Pa, Dha, Ni, and upper Sa',
    estimatedMinutes: 15,
    sourceReference: 'Bansuri Curriculum Level 1 (Lesson 4: Swaras of the Middle Octave)',
    introduction: 'In Indian classical music, the 7 natural notes (Shuddha Swaras) form the melodic foundation of Indian ragas. In this masterclass, you learn the exact finger lifting sequence to navigate from Mandra Pa through Madhya Sa, Re, Ga, Ma, Pa, Dha, Ni, and reach Taar Sa with pure acoustic intonation.',
    learningObjectives: [
      'Master the standard bansuri finger map: all 6 holes closed = Pa, 3 closed = Sa, all open = Tivra Ma',
      'Execute clean stepwise finger lifts without unwanted chirp or squeak transients',
      'Adjust breath speed smoothly: gentle warm air for lower notes, slightly focused air for higher notes',
      'Play the complete ascending and descending Shuddha Swara sargam at 60 BPM',
    ],
    prerequisites: ['B1.1.5', 'B1.2.1'],
    theoreticalExplanation: 'The 6-hole Indian bansuri produces the natural Bilawal That scale. When all 6 holes are closed, the flute sounds Mandra Pa (the 5th below tonic Sa). Lifting finger 6 gives Dha, lifting finger 5 gives Ni. With holes 1, 2, and 3 closed, the flute sounds fundamental tonic Sa (261.63 Hz). Lifting hole 3 gives Re, lifting hole 2 gives Ga, and lifting hole 1 gives Shuddha Ma. Uncovering all 6 holes sounds Tivra Ma or Ni depending on air column velocity.',
    illustrations: {
      title: 'Bansuri 6-Hole Middle Octave Finger Map',
      diagramType: 'air_stream_diagram',
      description: 'Sargam chart showing hole closure states for Sa (●●●○○○), Re (●●○○○○), Ga (●○○○○○), and Ma (○○○○○○).',
      visualElements: ['Sa: Holes 1-2-3 Closed', 'Re: Holes 1-2 Closed', 'Ga: Hole 1 Closed', 'Ma: All Holes Open'],
    },
    animatedDemonstration: {
      mentorAction: 'blow_air',
      suggestedCameraAngle: 'closeup_action',
      durationSeconds: 15,
      movementVector: {
        type: 'finger_press',
        label: 'Sequential Finger Lifts: Sa → Re → Ga → Ma → Pa',
        color: '#54D6C3',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Close holes 1, 2, and 3 with your Left Hand flat pads to sound Swara Sa (261.63 Hz).',
        mechanicalCue: 'Keep the air stream warm, steady, and gentle; listen for the pure fundamental tone.',
        visualFocus: 'Swara Sa ringing in harmony with the Tanpura drone.',
      },
      {
        stepNumber: 2,
        instruction: 'Lift ring finger 3 cleanly about 1 cm off hole 3 to sound Swara Re (293.66 Hz).',
        mechanicalCue: 'Do NOT lift the finger excessively high into the air; hover right above the hole.',
        visualFocus: 'Smooth pitch transition from Sa to Re with zero chirp.',
      },
      {
        stepNumber: 3,
        instruction: 'Lift middle finger 2 to sound Swara Ga (329.63 Hz), then index 1 to sound Shuddha Ma (349.23 Hz).',
        mechanicalCue: 'Increase breath focus slightly as the pitch ascends to keep resonance rich.',
        visualFocus: 'Fingers floating calmly in a gentle diagonal arc.',
      },
      {
        stepNumber: 4,
        instruction: 'Descend back step-by-step: Ma → Ga → Re → Sa, feeling each flat pad seal completely.',
        mechanicalCue: 'Drop each pad like a soft leaf landing on water; listen for instantaneous, clear tone.',
        visualFocus: 'Smooth, unbroken melodic contour.',
      },
    ],
    musicalNotation: {
      type: 'sargam',
      content: 'Aroha (Ascending):  Sa (●●●○○○) - Re (●●○○○○) - Ga (●○○○○○) - Ma (○○○○○○)\nAvroha (Descending): Ma (○○○○○○) - Ga (●○○○○○) - Re (●●○○○○) - Sa (●●●○○○)',
    },
    referenceAudio: {
      instrument: 'bansuri',
      frequencies: [261.63, 293.66, 329.63, 349.23, 392.0],
      durationMs: 4000,
      description: 'Bansuri Middle Octave Swaras: Sa - Re - Ga - Ma - Pa (261.6 Hz - 392.0 Hz)',
    },
    guidedPractice: {
      prompt: 'Play Sa - Re - Ga - Ma - Sa with 2 beats per note along with the Tanpura at 60 BPM.',
      tempoBpm: 60,
      repetitions: 4,
      visualGuidePrompt: 'Watch the animated finger markers lift and land in sync with the sargam notations.',
    },
    independentPractice: {
      dailyGoalMinutes: 10,
      targetRepetitions: 10,
      instructions: 'Saral Sargam Drill: Play ascending Sa-Re-Ga-Ma 10 times, followed by descending Ma-Ga-Re-Sa 10 times.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Lifting fingers 2 to 3 inches away from the flute, causing slow, clumsy note transitions',
        rootCause: 'Excess finger movement; fingers should remain relaxed close to their respective holes',
        visualIndicator: 'Fingers splaying outward like spider legs away from the bamboo tube',
      },
      {
        mistake: 'Blowing with excessive breath force on Ga and Ma, causing the flute to overblow into harsh upper octaves',
        rootCause: 'Equating higher pitch with harder blowing; pitch is controlled by hole position, not violent breath',
        visualIndicator: 'Shrill screeching whistling sound instead of soft, flute resonance',
      },
    ],
    correctionInstructions: [
      {
        action: 'Keep lifted fingers hovering no more than 1 centimeter directly above their holes',
        tactileFix: 'Feel the gentle warmth of the escaping air column on your lifted finger pad.',
      },
      {
        action: 'Keep breath pressure constant and warm; do not blow harder as notes ascend',
        tactileFix: 'Maintain the gentle "cooling hot tea" breath stream across all four notes.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'microtonal_swara',
      targetMetric: 'Sargam pitch accuracy across Sa, Re, Ga, Ma (within ±25 cents of Shruti ratios)',
      tolerance: 25,
      guidancePrompt: 'Play Sa-Re-Ga-Ma into mic; 22-Shruti engine verifies pitch intervals against tonic Sa.',
    },
    knowledgeAssessment: [
      {
        id: 'b_oct_q1',
        prompt: 'Which holes are covered to play tonic Swara Sa on the standard Indian bansuri?',
        options: [
          'Holes 1, 2, and 3 covered by the Left Hand',
          'All 6 holes covered',
          'All holes open',
          'Only hole 6 covered',
        ],
        correctIndex: 0,
        explanation: 'On the North Indian bansuri, covering the first 3 holes with the upper (Left) hand produces fundamental tonic Swara Sa.',
      },
      {
        id: 'b_oct_q2',
        prompt: 'How high should fingers lift off the tone holes during playing?',
        options: [
          'At least 4 inches into the air',
          'Approximately 1 centimeter directly above the hole',
          'Turned sideways behind the flute',
          'Fingers should never lift at all',
        ],
        correctIndex: 1,
        explanation: 'Hovering approximately 1cm above the hole minimizes finger travel time, enabling rapid, agile ornamentations and clean note transitions.',
      },
    ],
    performanceAssessment: {
      prompt: 'Play ascending and descending sargam (Sa - Re - Ga - Ma - Ga - Re - Sa) at 60 BPM',
      expectedResult: 'Audio DSP verifies all swaras within ±25 cents of authentic just intonation',
      targetNoteOrChord: 'Sa-Re-Ga-Ma',
      targetFrequency: 261.63,
      passCriteria: 'Swara recognition confidence >= 85% across all 7 transitions',
    },
    lessonSummary: {
      keyTakeaways: [
        'Holes 1, 2, 3 closed produces Sa; sequential lifts produce Re, Ga, and Ma.',
        'Keep fingers hovering 1cm above holes for rapid, agile transitions.',
        'Maintain warm, steady diaphragmatic breath without overblowing.',
      ],
      muscleMemoryAnchor: 'Lift finger 3 for Re, finger 2 for Ga, finger 1 for Ma.',
    },
    homeworkRevision: {
      dailyDrill: '10 repetitions of Sa-Re-Ga-Ma-Pa ascending and descending over Tanpura drone.',
      targetRepetitions: 10,
      reviewFrequency: 'Daily sargam workout',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'B1.2.4',
    },
  },

  // --------------------------------------------------------------------------
  // BANSURI LESSON 4: Saral Alankars in Bilawal That
  // --------------------------------------------------------------------------
  'B1.3.1': {
    id: 'B1.3.1',
    instrument: 'bansuri',
    level: 'level_1',
    chapterId: 'b_ch_first_frameworks',
    lessonNumber: '3.1',
    title: 'Saral Alankars in Bilawal That: Stepwise Permutations',
    subtitle: 'Scalar patterns in 3-note groupings over Tanpura in Vilambit Laya',
    estimatedMinutes: 15,
    sourceReference: 'Bansuri Curriculum Level 1 (Lesson 5: Alankar Practice & Layakari)',
    introduction: 'Alankars (literally "ornaments" or "adornments") are structured permutations of musical swaras that train the mind, fingers, and breath to navigate melodic contours with effortless fluency. In this lesson, you master Saral Alankar 1—groupings of three consecutive swaras in Vilambit Laya (slow tempo) with the Tanpura drone.',
    learningObjectives: [
      'Understand the mathematical pattern of Saral Alankar 1: 1-2-3, 2-3-4, 3-4-5...',
      'Play ascending phrases: Sa-Re-Ga, Re-Ga-Ma, Ga-Ma-Pa, Ma-Pa-Dha, Pa-Dha-Ni, Dha-Ni-Sa',
      'Play descending phrases: Sa-Ni-Dha, Ni-Dha-Pa, Dha-Pa-Ma, Pa-Ma-Ga, Ma-Ga-Re, Ga-Re-Sa',
      'Synchronize breath pauses seamlessly between 3-note phrases without losing tempo at 60 BPM',
    ],
    prerequisites: ['B1.2.1', 'B1.2.3'],
    theoreticalExplanation: 'In Indian classical music theory, an Alankar establishes strict symmetry between Aroha (ascent) and Avroha (descent). By grouping swaras in stepwise triplets, the brain learns to anticipate pitch intervals while the fingers build neuromuscular muscle memory for complex raga improvisations. Practicing in Vilambit Laya allows the ear to savor each swara’s microtonal purity against the Tanpura.',
    illustrations: {
      title: 'Saral Alankar 1 Permutation Matrix (Bilawal That)',
      diagramType: 'air_stream_diagram',
      description: 'Sargam stair-step matrix showing symmetrical 3-note ascending and descending clusters.',
      visualElements: ['Ascending Aroha Triplets', 'Descending Avroha Triplets', 'Tanpura Sa-Pa Drone Line', 'Vilambit 60 BPM Grid'],
    },
    animatedDemonstration: {
      mentorAction: 'blow_air',
      suggestedCameraAngle: 'front_full',
      durationSeconds: 15,
      movementVector: {
        type: 'breath_flow',
        label: 'Stepwise Alankar Flow: Sa-Re-Ga | Re-Ga-Ma | Ga-Ma-Pa',
        color: '#8067FF',
      },
    },
    stepByStepPractical: [
      {
        stepNumber: 1,
        instruction: 'Inhale deeply from your diaphragm and play the first triplet: Sa - Re - Ga.',
        mechanicalCue: 'One beat per swara; let each note ring clearly before lifting the next finger.',
        visualFocus: 'Watch finger pads lift and land in smooth, rhythmic coordination.',
      },
      {
        stepNumber: 2,
        instruction: 'Take a relaxed micro-breath and play the second triplet: Re - Ga - Ma.',
        mechanicalCue: 'Notice how the second triplet starts on the second note of the scale.',
        visualFocus: 'Smooth, unbroken tone quality identical to the first phrase.',
      },
      {
        stepNumber: 3,
        instruction: 'Continue ascending through the full sequence up to Taar Sa: Ga-Ma-Pa, Ma-Pa-Dha, Pa-Dha-Ni, Dha-Ni-Sa.',
        mechanicalCue: 'Keep throat open and relaxed; do NOT constrict air flow as notes ascend.',
        visualFocus: 'Flute embouchure remaining stable without lip twitching.',
      },
      {
        stepNumber: 4,
        instruction: 'Descend through Avroha: Sa-Ni-Dha, Ni-Dha-Pa, Dha-Pa-Ma, Pa-Ma-Ga, Ma-Ga-Re, Ga-Re-Sa.',
        mechanicalCue: 'Drop finger pads cleanly to ensure zero air leaks on the descending path.',
        visualFocus: 'Arriving peacefully back at fundamental Swara Sa.',
      },
    ],
    musicalNotation: {
      type: 'sargam',
      content: 'Aroha:  [S-R-G] [R-G-M] [G-M-P] [M-P-D] [P-D-N] [D-N-Ṡ]\nAvroha: [Ṡ-N-D] [N-D-P] [D-P-M] [P-M-G] [M-G-R] [G-R-S]',
    },
    referenceAudio: {
      instrument: 'bansuri',
      frequencies: [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25],
      durationMs: 4500,
      description: 'Acoustic Bansuri Saral Alankar in Bilawal That over Tanpura (261.6 Hz - 523.2 Hz)',
    },
    guidedPractice: {
      prompt: 'Play each 3-note triplet with the 60 BPM metronome. Listen for pure shruti alignment.',
      tempoBpm: 60,
      repetitions: 4,
      visualGuidePrompt: 'Watch the sargam staircase illuminate each 3-note cluster in real time.',
    },
    independentPractice: {
      dailyGoalMinutes: 10,
      targetRepetitions: 10,
      instructions: 'Alankar Endurance Workout: Play Saral Alankar 1 in Vilambit Laya (60 BPM) 5 times without stopping.',
      metronomeTargetBpm: 60,
    },
    commonMistakes: [
      {
        mistake: 'Rushing through the 3rd note of each triplet to grab a panicked breath',
        rootCause: 'Poor breath pacing; exhaling all air on the first note leaving no reserve for the third',
        visualIndicator: 'Gasping breath with sudden shoulder hike between triplets',
      },
      {
        mistake: 'Sloppy finger landings causing ghost notes or intermediate squeaks on the descent',
        rootCause: 'Fingers landing with staggered timing instead of dropping as a synchronized unit',
        visualIndicator: 'Dull chirping noise between descending note changes',
      },
    ],
    correctionInstructions: [
      {
        action: 'Meter your air evenly so that one breath comfortably sustains all 3 notes with reserve to spare',
        tactileFix: 'Feel your lower abdomen maintain gentle, constant support through the entire triplet.',
      },
      {
        action: 'Drop finger pads with decisive, soft impact right on the beat',
        tactileFix: 'Listen for immediate acoustic onset of the target swara without transitional blur.',
      },
    ],
    aiAssistedPractice: {
      evaluationMode: 'microtonal_swara',
      targetMetric: 'Triplet rhythm timing and 22-Shruti pitch stability across all 6 ascending phrases',
      tolerance: 20,
      guidancePrompt: 'Play Saral Alankar 1 into mic; audio engine evaluates swara accuracy and triplet rhythm.',
    },
    knowledgeAssessment: [
      {
        id: 'b_ala_q1',
        prompt: 'What is the mathematical pattern of Saral Alankar 1?',
        options: [
          'Random notes chosen by the player',
          '3-note sequential stepwise clusters (1-2-3, 2-3-4, 3-4-5...)',
          'Playing only high notes as loud as possible',
          'Alternating between the lowest and highest note',
        ],
        correctIndex: 1,
        explanation: 'Saral Alankar 1 groups notes in symmetrical 3-note stepwise permutations: Sa-Re-Ga, Re-Ga-Ma, Ga-Ma-Pa, etc.',
      },
      {
        id: 'b_ala_q2',
        prompt: 'Why is alankar practice indispensable for every classical bansuri musician?',
        options: [
          'It is a quick trick to avoid learning ragas',
          'It systematically builds finger independence, breath pacing, and melodic intuition',
          'It cleans the inside of the bamboo flute',
          'It changes the pitch of the instrument permanently',
        ],
        correctIndex: 1,
        explanation: 'Alankars systematically condition the neuromuscular pathways between the brain, fingers, and breath, forming the foundation of all classical raga improvisation.',
      },
    ],
    performanceAssessment: {
      prompt: 'Play complete ascending and descending Saral Alankar 1 at 60 BPM with Tanpura',
      expectedResult: 'Audio DSP recognizes all 12 triplet phrases with accurate pitch and even tempo',
      targetNoteOrChord: 'Saral Alankar 1',
      targetFrequency: 261.63,
      passCriteria: 'Overall intonation and rhythm stability score >= 85%',
    },
    lessonSummary: {
      keyTakeaways: [
        'Saral Alankars train symmetrical melodic patterns in Aroha and Avroha.',
        'Pace diaphragmatic breath to support each 3-note cluster effortlessly.',
        'Daily alankar practice in Vilambit Laya develops masterclass finger agility.',
      ],
      muscleMemoryAnchor: 'Sa-Re-Ga | Re-Ga-Ma | Ga-Ma-Pa — steady breath, decisive soft finger drops.',
    },
    homeworkRevision: {
      dailyDrill: '10 complete cycles of Saral Alankar 1 daily in Vilambit Laya (60 BPM).',
      targetRepetitions: 10,
      reviewFrequency: 'Daily alankar regimen',
    },
    completionCriteria: {
      minQuizScorePercent: 100,
      practicalVerificationRequired: true,
      unlockNextLessonId: 'B1.3.2',
    },
  },
};

