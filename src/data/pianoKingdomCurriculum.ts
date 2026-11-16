/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  PianoWorld,
  PianoLesson,
  PianoWorldId,
  PianoLessonId,
} from '../types/pianoKingdom';

export const PIANO_KINGDOM_WORLDS: PianoWorld[] = [
  {
    id: 'piano_world_1_garden',
    worldNumber: 1,
    name: 'Piano Garden',
    subtitle: 'Meet Your Piano',
    description:
      'Step into the blooming musical garden. Discover acoustic resonance, black and white key patterns, and the anchor of all music: Middle C.',
    icon: '🌸',
    theme: {
      primary: '#10B981',
      secondary: '#34D399',
      glow: 'rgba(16, 185, 129, 0.35)',
      pastelBg: 'linear-gradient(135deg, rgba(6, 78, 59, 0.4) 0%, rgba(16, 185, 129, 0.1) 100%)',
      cardGlassBg: 'rgba(6, 78, 59, 0.25)',
      borderColor: 'rgba(52, 211, 153, 0.3)',
      textColor: '#A7F3D0',
      badgeBg: 'rgba(16, 185, 129, 0.2)',
      environmentName: 'Sunlit Piano Garden with Blooming Floral Notes',
    },
    lessonIds: ['pk_01', 'pk_02', 'pk_03', 'pk_04'],
    bossChallenge: {
      title: 'Garden Guardian: Keyboard Geography Challenge',
      description:
        'Rapidly locate 2-black-key groups, 3-black-key groups, and Middle C across 3 octaves with zero hesitation.',
      targetSkill: 'Instant Visual Keyboard Landmark Recognition',
      passingScore: 85,
    },
  },
  {
    id: 'piano_world_2_forest',
    worldNumber: 2,
    name: 'Finger Forest',
    subtitle: 'Meet Your Fingers',
    description:
      'Wander beneath ancient musical trees. Master ergonomic seated posture, natural curved hand domes, and independent 1-to-5 finger dexterity.',
    icon: '🌲',
    theme: {
      primary: '#8B5CF6',
      secondary: '#A78BFA',
      glow: 'rgba(139, 92, 246, 0.35)',
      pastelBg: 'linear-gradient(135deg, rgba(76, 29, 149, 0.4) 0%, rgba(139, 92, 246, 0.1) 100%)',
      cardGlassBg: 'rgba(76, 29, 149, 0.25)',
      borderColor: 'rgba(167, 139, 250, 0.3)',
      textColor: '#DDD6FE',
      badgeBg: 'rgba(139, 92, 246, 0.2)',
      environmentName: 'Mystical Twilight Forest with Glowing Violet Moss',
    },
    lessonIds: ['pk_05', 'pk_06', 'pk_07', 'pk_08'],
    bossChallenge: {
      title: 'Forest Titan: Both-Hand Five-Finger Coordination Test',
      description:
        'Perform parallel ascending and descending C-D-E-F-G five-finger patterns with both hands maintaining level wrists and curved knuckle arches.',
      targetSkill: 'Bimanual Five-Finger Independence & Legato Weight Transfer',
      passingScore: 85,
    },
  },
  {
    id: 'piano_world_3_mountains',
    worldNumber: 3,
    name: 'Melody Mountains',
    subtitle: 'Discover Musical Notes',
    description:
      'Climb the grand crystalline peaks of musical notation. Decode the Treble Clef, Bass Clef, ledger lines, and the grand staff roadmap.',
    icon: '🏔️',
    theme: {
      primary: '#3B82F6',
      secondary: '#60A5FA',
      glow: 'rgba(59, 130, 246, 0.35)',
      pastelBg: 'linear-gradient(135deg, rgba(30, 58, 138, 0.4) 0%, rgba(59, 130, 246, 0.1) 100%)',
      cardGlassBg: 'rgba(30, 58, 138, 0.25)',
      borderColor: 'rgba(96, 165, 250, 0.3)',
      textColor: '#BFDBFE',
      badgeBg: 'rgba(59, 130, 246, 0.2)',
      environmentName: 'Periwinkle Alpine Peaks with Luminous Floating Staves',
    },
    lessonIds: ['pk_09', 'pk_10', 'pk_11', 'pk_12'],
    bossChallenge: {
      title: 'Mountain Sphinx: Grand Staff Sight-Reading Gauntlet',
      description:
        'Translate written notes across Treble Clef and Bass Clef directly to keys without stopping the 60 BPM pulse.',
      targetSkill: 'Instant Staff-to-Keyboard Spatial Mapping',
      passingScore: 85,
    },
  },
  {
    id: 'piano_world_4_river',
    worldNumber: 4,
    name: 'Rhythm River',
    subtitle: 'Rhythm and Timing',
    description:
      'Ride the steady harmonic currents. Internalize steady beat, whole/half/quarter note durations, musical rests, and unwavering metronome discipline.',
    icon: '🌊',
    theme: {
      primary: '#06B6D4',
      secondary: '#22D3EE',
      glow: 'rgba(6, 182, 212, 0.35)',
      pastelBg: 'linear-gradient(135deg, rgba(22, 78, 99, 0.4) 0%, rgba(6, 182, 212, 0.1) 100%)',
      cardGlassBg: 'rgba(22, 78, 99, 0.25)',
      borderColor: 'rgba(34, 211, 238, 0.3)',
      textColor: '#CFFAFE',
      badgeBg: 'rgba(6, 182, 212, 0.2)',
      environmentName: 'Azure Harmonic Waterfalls with Pulsing Metronome Ripples',
    },
    lessonIds: ['pk_13', 'pk_14', 'pk_15', 'pk_16'],
    bossChallenge: {
      title: 'River Siren: Metronome Precision Mastery',
      description:
        'Play a mixed duration sequence (whole, half, quarter notes, and quarter rests) with less than 25ms timing variance at 60 BPM.',
      targetSkill: 'Internal Metric Grid & Subdivided Pulse Consistency',
      passingScore: 90,
    },
  },
  {
    id: 'piano_world_5_meadows',
    worldNumber: 5,
    name: 'Melody Meadows',
    subtitle: 'Your First Melodies',
    description:
      'Stroll through sun-drenched golden fields. Master the full C Major scale, fluid thumb-under transitions, and perform beloved classical melodies.',
    icon: '🌾',
    theme: {
      primary: '#F59E0B',
      secondary: '#FBBF24',
      glow: 'rgba(245, 158, 11, 0.35)',
      pastelBg: 'linear-gradient(135deg, rgba(120, 53, 15, 0.4) 0%, rgba(245, 158, 11, 0.1) 100%)',
      cardGlassBg: 'rgba(120, 53, 15, 0.25)',
      borderColor: 'rgba(251, 191, 36, 0.3)',
      textColor: '#FEF3C7',
      badgeBg: 'rgba(245, 158, 11, 0.2)',
      environmentName: 'Amber Sunrise Meadows with Dancing Sound Waves',
    },
    lessonIds: ['pk_17', 'pk_18', 'pk_19', 'pk_20'],
    bossChallenge: {
      title: 'Meadow Maestro: First Melody Recital',
      description:
        'Perform Beethoven’s "Ode to Joy" with correct fingering, phrasing, and zero metric hesitation at 72 BPM.',
      targetSkill: 'Expressive Cantabile Melody Phrasing & Note Continuity',
      passingScore: 90,
    },
  },
  {
    id: 'piano_world_6_castle',
    worldNumber: 6,
    name: 'Grand Piano Castle',
    subtitle: 'First Piano Performance',
    description:
      'Ascend into the grand crystal throne room. Construct foundational C, F, and G major triads, synchronize both hands, and deliver your full graduation recital.',
    icon: '🏰',
    theme: {
      primary: '#EC4899',
      secondary: '#F472B6',
      glow: 'rgba(236, 72, 153, 0.35)',
      pastelBg: 'linear-gradient(135deg, rgba(131, 24, 67, 0.4) 0%, rgba(236, 72, 153, 0.1) 100%)',
      cardGlassBg: 'rgba(131, 24, 67, 0.25)',
      borderColor: 'rgba(244, 114, 182, 0.3)',
      textColor: '#FCE7F3',
      badgeBg: 'rgba(236, 72, 153, 0.2)',
      environmentName: 'Royal Amethyst Grand Hall with Crystal Steinway Concert Grand',
    },
    lessonIds: ['pk_21', 'pk_22', 'pk_23', 'pk_24'],
    bossChallenge: {
      title: 'King of Keys: Two-Handed Graduation Grand Recital',
      description:
        'Perform the complete two-handed graduation arrangement combining right-hand melody with left-hand harmonic triad accompaniment in steady time.',
      targetSkill: 'Complete Two-Handed Polyphonic Integration & Concert Stamina',
      passingScore: 95,
    },
  },
];

// Helper note generator
const n = (
  note: string,
  octave: number,
  freq: number,
  midi: number,
  finger?: number,
  hand: 'RH' | 'LH' | 'Both' = 'RH',
  durationBeats: number = 1
) => ({
  note,
  octave,
  frequency: freq,
  midi,
  finger,
  hand,
  durationBeats,
});

export const PIANO_KINGDOM_LESSONS: Record<PianoLessonId, PianoLesson> = {
  // =========================================================================
  // WORLD 1: MEET YOUR PIANO (PIANO GARDEN)
  // =========================================================================
  pk_01: {
    id: 'pk_01',
    worldId: 'piano_world_1_garden',
    lessonNumber: 1,
    title: 'Introduction to the Piano',
    subtitle: 'Acoustic vs Digital, 88 Keys & Sound Production',
    estimatedMinutes: 10,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Understand the mechanical difference between acoustic hammers and digital sample engines',
      'Identify the layout of a standard 88-key piano from low bass to high treble',
      'Distinguish low pitch (slow string vibrations) from high pitch (rapid string vibrations)',
    ],
    detailedTheory:
      'The piano is classified as both a stringed and a percussion instrument. When you press a key on an acoustic piano, a felt-covered wooden hammer strikes tensioned steel strings. The strings vibrate at precise frequencies—longer, thicker strings on the left vibrate slowly to create deep, low bass tones, while shorter, thinner strings on the right vibrate rapidly to create crisp, high treble tones. On digital keyboards, touching a key triggers high-resolution stereo audio samples modeled from concert grand pianos. Moving to the right on the keybed always raises the pitch (higher frequency), while moving to the left lowers the pitch.',
    importantConcepts: [
      {
        term: 'Acoustic Hammer Action',
        definition:
          'The weighted mechanical lever system where depressing a key swings a felt hammer upward against steel strings.',
      },
      {
        term: 'Pitch Directionality',
        definition:
          'The universal keyboard rule: moving to the right ascends in pitch (higher), moving to the left descends in pitch (lower).',
      },
      {
        term: 'Octave',
        definition:
          'An interval of 8 diatonic steps (12 semitones) where a pitch doubles or halves in frequency, sounding like the same note in a higher or lower register.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Pushing keys from the shoulder with stiff arms',
        reason: 'Beginners often tense their upper body thinking force is needed to produce sound.',
        fix: 'Drop natural arm weight through relaxed wrists into the key bed; let gravity do the work.',
      },
      {
        mistake: 'Confusing pitch direction with physical left/right hands',
        reason: 'Students assume the left hand can only play low notes and the right hand only high notes.',
        fix: 'Remember that direction on the keyboard is absolute: right is always higher pitch, left is always lower pitch regardless of which hand plays.',
      },
    ],
    lessonSummary: [
      'A standard piano has 88 keys: 52 white keys and 36 black keys.',
      'Moving right always produces higher pitch; moving left produces lower pitch.',
      'Sound is amplified either through the wooden soundboard (acoustic) or stereo speakers (digital).',
    ],
    diagramKeybed: {
      highlightKeys: ['C3', 'C4', 'C5'],
      caption: 'Traversing the keyboard: low C3 on left, Middle C4 in center, high C5 on right.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'Welcome to Piano Kingdom',
        narration:
          'Welcome to Piano Kingdom! I am your piano mentor. Today, you take your very first step into the magical world of music by meeting the instrument.',
        visualCues: 'Instructor seated at sleek Grand Piano with warm welcoming smile, soft sunlight in Piano Garden.',
        instructorPose: 'welcome',
        generationPrompt:
          'Cinematic 1080p, friendly music instructor smiling warmly beside a polished black grand piano in a pastel sunlit glass pavilion, welcoming gesture, 16:9 aspect ratio.',
      },
      {
        sceneNumber: 2,
        title: 'Acoustic vs Digital Mechanics',
        narration:
          'Inside an acoustic piano, felt hammers strike metal strings. On a digital piano, advanced sensors trigger authentic recorded sounds. Both give you incredible expressive power.',
        visualCues: 'Cutaway animation showing felt hammer striking string, followed by digital sensor diagram.',
        instructorPose: 'explaining',
        generationPrompt:
          'Close-up high-resolution cutaway illustration of a grand piano hammer hitting a steel string with glowing sound waves radiating outward.',
      },
      {
        sceneNumber: 3,
        title: 'Pitch Direction Demonstration',
        narration:
          'Listen closely as I play down low on the left—deep and resonant like thunder. Now hear the right side—sparkling and light like birdsong!',
        visualCues: 'Top-down view of instructor playing low C2 with left hand, then high C6 with right hand.',
        instructorPose: 'playing',
        activeKeys: ['C2', 'C6'],
        generationPrompt:
          'Top-down 45-degree angle of graceful hands playing deep bass keys on left, then sparkling treble keys on right of a clean piano keyboard.',
      },
      {
        sceneNumber: 4,
        title: 'Summary & Practice Invitation',
        narration:
          'Now it is your turn! In your practice room, explore both ends of the keyboard and test your ears on high and low sounds.',
        visualCues: 'Instructor turning to camera with thumbs up, glowing green "Ready to Practice" button appearing.',
        instructorPose: 'celebrating',
        generationPrompt:
          'Medium shot of friendly instructor giving an encouraging thumbs up with glowing musical notes floating in the air.',
      },
    ],
    practiceSpec: {
      type: 'note_exploration',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C3', 3, 130.81, 48, 1, 'LH', 2),
        n('G3', 3, 196.0, 55, 3, 'LH', 2),
        n('C4', 4, 261.63, 60, 1, 'RH', 2),
        n('G4', 4, 392.0, 67, 3, 'RH', 2),
        n('C5', 5, 523.25, 72, 5, 'RH', 2),
      ],
      passingAccuracy: 75,
      guidedSteps: [
        'Locate low C3 on the left side of your keyboard and press it with your left hand.',
        'Play middle C4 in the center and notice how it sounds higher and clearer.',
        'Play high C5 on the right side and listen to the bright chime tone.',
        'Play through the sequence C3 -> G3 -> C4 -> G4 -> C5 in steady 2-beat notes.',
      ],
      independentInstructions:
        'Play through the 5 exploration notes smoothly, listening carefully to the ascending pitch curve from bass to treble.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk01_1',
        question: 'What happens to the pitch as you play keys further to the right on a piano?',
        options: ['The pitch gets lower', 'The pitch gets higher', 'The pitch stays identical', 'The volume decreases'],
        correctIndex: 1,
        explanation: 'Moving to the right always ascends to higher pitches (higher acoustic frequencies).',
      },
      {
        id: 'q_pk01_2',
        question: 'How many total keys does a standard full-size acoustic or digital piano have?',
        options: ['61 keys', '76 keys', '88 keys', '104 keys'],
        correctIndex: 2,
        explanation: 'A standard full concert keyboard has exactly 88 keys: 52 white keys and 36 black keys.',
      },
    ],
  },

  pk_02: {
    id: 'pk_02',
    worldId: 'piano_world_1_garden',
    lessonNumber: 2,
    title: 'White and Black Keys',
    subtitle: 'Natural Notes, Semitones & The Repeating Pattern',
    estimatedMinutes: 10,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Recognize that white keys produce natural musical notes (A, B, C, D, E, F, G)',
      'Understand that black keys represent accidentals (sharps # and flats b)',
      'Identify the smallest distance between two adjacent keys as a semitone (half step)',
    ],
    detailedTheory:
      'The piano keyboard is designed around a 12-note repeating cycle called an octave. The 7 white keys in each octave represent the natural notes of the musical alphabet: C, D, E, F, G, A, and B. The 5 black keys are raised and set slightly back; they represent accidentals—notes that are raised by a semitone (sharp, #) or lowered by a semitone (flat, b). Moving from ANY key to the immediate next key (whether black or white) is a semitone, the atomic building block of Western music theory.',
    importantConcepts: [
      {
        term: 'Semitone (Half Step)',
        definition:
          'The smallest musical distance between two neighboring keys on the piano, with no key in between.',
      },
      {
        term: 'Tone (Whole Step)',
        definition: 'An interval consisting of two semitones (skipping exactly one key).',
      },
      {
        term: 'Natural Notes',
        definition: 'The seven unaltered letter notes (A, B, C, D, E, F, G) played exclusively on white keys.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Assuming every pair of adjacent white keys has a black key between them',
        reason: 'Students overlook the natural half-step gaps between B–C and E–F.',
        fix: 'Observe the keyboard closely: there are NO black keys between B and C, or between E and F!',
      },
    ],
    lessonSummary: [
      'White keys play the 7 natural notes: C, D, E, F, G, A, B.',
      'Black keys provide sharps (#) and flats (b) in groups of 2 and 3.',
      'The interval between any adjacent key with no key between is a semitone.',
    ],
    diagramKeybed: {
      highlightKeys: ['C4', 'C#4', 'D4', 'D#4', 'E4', 'F4'],
      caption: 'Notice the black keys between C–D and D–E, but NO black key between E and F.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'The Repeating Pattern',
        narration:
          'Look at the piano from above. Notice how the keys form a repeating rhythm of white and black surfaces across the whole keybed.',
        visualCues: 'Top-down cinematic pan across grand piano keybed with glowing highlights.',
        instructorPose: 'explaining',
        generationPrompt: 'Overhead clean top-down pan across glistening white and black grand piano keys with soft ambient lighting.',
      },
      {
        sceneNumber: 2,
        title: 'The Semitone Secret',
        narration:
          'The distance from any key to the very next key is called a semitone or half-step. Look at E and F—there is no black key between them! They are natural neighbors.',
        visualCues: 'Finger resting on E4 then sliding directly to F4 without crossing a black key.',
        instructorPose: 'playing',
        activeKeys: ['E4', 'F4'],
        generationPrompt: 'Close up macro shot of an instructor finger pressing key E4 then sliding to F4, glowing connection line showing half step.',
      },
    ],
    practiceSpec: {
      type: 'key_identification',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
        n('D4', 4, 293.66, 62, 2, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('F4', 4, 349.23, 65, 4, 'RH', 1),
        n('G4', 4, 392.0, 67, 5, 'RH', 1),
      ],
      passingAccuracy: 80,
      guidedSteps: [
        'Find white key C4 right below the two black keys.',
        'Walk your fingers one key at a time: C, D, E, F, G.',
        'Pay special attention to the step between E and F where no black key exists.',
      ],
      independentInstructions:
        'Play the 5-note natural sequence C4, D4, E4, F4, G4 with steady one-second beats.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk02_1',
        question: 'Which two pairs of white keys have NO black key between them?',
        options: ['C–D and F–G', 'B–C and E–F', 'A–B and D–E', 'G–A and C–D'],
        correctIndex: 1,
        explanation: 'B and C, as well as E and F, are natural half-steps with zero black keys between them.',
      },
    ],
  },

  pk_03: {
    id: 'pk_03',
    worldId: 'piano_world_1_garden',
    lessonNumber: 3,
    title: 'Groups of Two and Three Black Keys',
    subtitle: 'The Architectural Landmarks of Keyboard Navigation',
    estimatedMinutes: 10,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Locate all groups of two black keys across the entire piano',
      'Locate all groups of three black keys across the entire piano',
      'Use the black key grouping pattern (2-3-2-3) to instantly navigate any octave',
    ],
    detailedTheory:
      'If all 88 keys were white, finding a specific note would be almost impossible! The black keys are arranged in an alternating pattern of TWO black keys, then THREE black keys, separated by the natural half-steps. This grouping of two and three is your primary navigational GPS. Whenever you see two black keys, you immediately know that the white key directly to their left is ALWAYS the note C.',
    importantConcepts: [
      {
        term: 'Two-Black-Key Group',
        definition: 'C# and D#; the white key immediately to the left is always C.',
      },
      {
        term: 'Three-Black-Key Group',
        definition: 'F#, G#, and A#; the white key immediately to the left is always F.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Counting white keys from the very left end of the piano to find notes',
        reason: 'Beginners count sequentially instead of using black key landmark patterns.',
        fix: 'Never count from key 1! Look for the nearest group of two black keys to find C instantly.',
      },
    ],
    lessonSummary: [
      'Black keys are always grouped in pairs of 2 and groups of 3.',
      'C is always found directly to the left of the two black keys.',
      'F is always found directly to the left of the three black keys.',
    ],
    diagramKeybed: {
      highlightKeys: ['C#4', 'D#4', 'F#4', 'G#4', 'A#4'],
      caption: 'The alternating 2-black-key and 3-black-key landmark groups.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'The Secret Code of Black Keys',
        narration:
          'Do not count white keys one by one! The black keys are your secret code. Notice how they come in groups of two, then three, then two, then three.',
        visualCues: 'Instructor tapping the two black keys with two fingers, then the three black keys with three fingers.',
        instructorPose: 'explaining',
        generationPrompt: 'Medium shot of instructor showing 2 fingers for twin black keys, then 3 fingers for triplet black keys on piano.',
      },
    ],
    practiceSpec: {
      type: 'key_identification',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C#4', 4, 277.18, 61, 2, 'RH', 2),
        n('D#4', 4, 311.13, 63, 3, 'RH', 2),
        n('F#4', 4, 369.99, 66, 2, 'RH', 2),
        n('G#4', 4, 415.3, 68, 3, 'RH', 2),
        n('A#4', 4, 466.16, 70, 4, 'RH', 2),
      ],
      passingAccuracy: 80,
      guidedSteps: [
        'Find the group of two black keys near the center and play both notes.',
        'Find the adjacent group of three black keys and play all three notes.',
      ],
      independentInstructions:
        'Alternate between playing the 2-black-key group and the 3-black-key group smoothly.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk03_1',
        question: 'Which white note is located immediately to the left of the TWO black keys?',
        options: ['Note F', 'Note C', 'Note A', 'Note G'],
        correctIndex: 1,
        explanation: 'Note C is always immediately to the left of the group of two black keys.',
      },
    ],
  },

  pk_04: {
    id: 'pk_04',
    worldId: 'piano_world_1_garden',
    lessonNumber: 4,
    title: 'Finding Middle C',
    subtitle: 'The Anchor of All Piano Music & Keyboard Geography',
    estimatedMinutes: 12,
    xpReward: 100,
    isBoss: true,
    bossTitle: 'Garden Guardian: Keyboard Geography Challenge',
    learningObjectives: [
      'Locate Middle C (C4 = 261.63 Hz) in the exact center of the keyboard',
      'Understand the musical alphabet (C-D-E-F-G-A-B) cycle',
      'Find all other C notes across lower and higher octaves using the 2-black-key rule',
    ],
    detailedTheory:
      'Middle C (scientifically labeled C4) is the central landmark of the piano. It sits physically near the center of the keyboard, usually directly beneath the brand logo on an acoustic piano. In musical notation, Middle C sits on its own small ledger line directly between the Treble Clef and the Bass Clef, serving as the bridge between both hands. From Middle C, the musical alphabet moves forward (C, D, E, F, G, A, B) then cycles back to C in the next higher octave.',
    importantConcepts: [
      {
        term: 'Middle C (C4)',
        definition:
          'The C key closest to the center of the keyboard (261.63 Hz); the universal reference anchor for both hands.',
      },
      {
        term: 'Musical Alphabet',
        definition: 'Only 7 letters: A, B, C, D, E, F, G, repeating continuously across all octaves.',
      },
      {
        term: 'Octave Traversal',
        definition: 'Jumping from one C note to the next C note (12 semitones up or down).',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing Middle C with other C notes on the keyboard',
        reason: 'Every octave has a C, leading beginners to play too high or too low.',
        fix: 'Center your body directly in front of the piano brand logo; Middle C is the C right in front of your belly button.',
      },
    ],
    lessonSummary: [
      'Middle C is located to the left of the 2 black keys near the center of your instrument.',
      'The musical alphabet uses letters A through G, cycling indefinitely.',
      'Mastering Middle C unlocks both-hand reading on the grand staff.',
    ],
    diagramKeybed: {
      highlightKeys: ['C4'],
      caption: 'Middle C (C4): The absolute center anchor of piano music.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'Meeting Middle C',
        narration:
          'Meet your new best friend on the piano: Middle C! Sit comfortably in the center. Look for the group of two black keys right in the middle. The white key on their left is Middle C.',
        visualCues: 'Instructor seated dead center, pointing index finger down onto Middle C with gentle tone ring.',
        instructorPose: 'pointing',
        activeKeys: ['C4'],
        generationPrompt: 'Close up cinematic shot of an elegant hand playing Middle C on a shiny black grand piano, warm golden light.',
      },
    ],
    practiceSpec: {
      type: 'key_identification',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C3', 3, 130.81, 48, 1, 'LH', 2),
        n('C4', 4, 261.63, 60, 1, 'RH', 2),
        n('C5', 5, 523.25, 72, 1, 'RH', 2),
        n('C4', 4, 261.63, 60, 1, 'RH', 2),
      ],
      passingAccuracy: 85,
      guidedSteps: [
        'Find the two black keys in the center and press Middle C (C4).',
        'Find the two black keys an octave lower and press C3 with your left hand.',
        'Find the two black keys an octave higher and press C5 with your right hand.',
        'Return to Middle C4 to complete the boss challenge.',
      ],
      independentInstructions:
        'Complete the World 1 Boss Challenge by cleanly playing C3, C4, C5, and back to C4 in tempo.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk04_1',
        question: 'What is the frequency of Middle C (C4)?',
        options: ['110.00 Hz', '261.63 Hz', '440.00 Hz', '880.00 Hz'],
        correctIndex: 1,
        explanation: 'Middle C has a standard acoustic frequency of approximately 261.63 Hz.',
      },
      {
        id: 'q_pk04_2',
        question: 'After note G in the musical alphabet, what is the next note name?',
        options: ['H', 'A', 'C', 'G#'],
        correctIndex: 1,
        explanation: 'The musical alphabet contains only 7 letters (A–G); after G, it cycles back to A.',
      },
    ],
  },

  // =========================================================================
  // WORLD 2: MEET YOUR FINGERS (FINGER FOREST)
  // =========================================================================
  pk_05: {
    id: 'pk_05',
    worldId: 'piano_world_2_forest',
    lessonNumber: 5,
    title: 'Correct Piano Sitting Posture',
    subtitle: 'Bench Height, Forearm Level & Zero-Strain Alignment',
    estimatedMinutes: 10,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Set bench height so forearms are horizontal and parallel to the floor',
      'Sit on the front half of the bench with feet flat on the floor',
      'Maintain an upright spine with completely relaxed, heavy shoulders',
    ],
    detailedTheory:
      'Piano technique originates in your core, not your fingers. Sitting on the front half of the bench allows your hips to hinge and your feet to act as stable anchors. Your bench height must position your forearms parallel to the key bed, with your elbows resting slightly in front of your torso. If your bench is too low, you will reach up and fatigue your shoulders. If your bench is too high, you will stoop and collapse your wrists.',
    importantConcepts: [
      {
        term: 'Level Forearm Rule',
        definition:
          'Forearms must be parallel to the floor when hands rest on keys, forming an approximate 90° angle at the elbow.',
      },
      {
        term: 'Pelvic Shelf Anchor',
        definition:
          'Sitting on the front third of the bench with feet flat to allow weight distribution and freedom of motion.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Sitting back into the bench with slouched shoulders',
        reason: 'Treating the piano bench like a sofa restricts arm freedom and causes lower back pain.',
        fix: 'Slide to the front half of the bench, plant feet firmly, and imagine a string lifting the crown of your head.',
      },
    ],
    lessonSummary: [
      'Sit on the front half of the bench with flat feet.',
      'Elbows should be level with the keys, shoulders relaxed.',
      'Natural arm weight produces clear sound without muscle strain.',
    ],
    diagramKeybed: {
      highlightKeys: ['C4', 'D4', 'E4'],
      caption: 'Correct ergonomic posture: Forearms level, shoulders relaxed.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'The Musician’s Posture',
        narration:
          'Welcome to the Finger Forest! Great piano playing begins with your spine. Let us build your effortless, injury-free posture.',
        visualCues: 'Side-profile view of instructor demonstrating bench height adjustment and neutral spine.',
        instructorPose: 'welcome',
        generationPrompt: 'Side view of professional pianist adjusting wooden bench height, sitting tall with relaxed shoulders, warm soft lighting.',
      },
    ],
    practiceSpec: {
      type: 'posture_balance',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C4', 4, 261.63, 60, 1, 'RH', 4),
        n('G4', 4, 392.0, 67, 5, 'RH', 4),
      ],
      passingAccuracy: 80,
      guidedSteps: [
        'Check bench height: are your forearms horizontal to the floor?',
        'Plant both feet flat on the ground.',
        'Drop your right-hand thumb on C4 and pinky on G4 with zero shoulder tension.',
      ],
      independentInstructions:
        'Sustain C4 and G4 while breathing deeply and verifying your spine remains tall and wrists level.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk05_1',
        question: 'Where should you sit on the piano bench for optimal posture and mobility?',
        options: ['On the very back edge', 'On the front half of the bench', 'On the far left corner', 'Standing up'],
        correctIndex: 1,
        explanation: 'Sitting on the front half lets your hips hinge and your feet support your upper body balance.',
      },
    ],
  },

  pk_06: {
    id: 'pk_06',
    worldId: 'piano_world_2_forest',
    lessonNumber: 6,
    title: 'Hand Position and Finger Numbers',
    subtitle: 'The Universal 1–5 Numbering System & Curved Hand Dome',
    estimatedMinutes: 10,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Memorize universal piano finger numbering: 1=Thumb, 2=Index, 3=Middle, 4=Ring, 5=Pinky',
      'Form the natural "bubble arch" hand dome with softly curved fingers',
      'Strike keys with fleshy fingertips (and the side tip of the thumb)',
    ],
    detailedTheory:
      'In piano sheet music, fingering numbers 1 through 5 are written above or below notes to guide optimal hand choreography. Both hands are symmetrical: Finger 1 is always the Thumb, Finger 2 is the Index, Finger 3 is the Middle, Finger 4 is the Ring, and Finger 5 is the Little finger (Pinky). To achieve clean articulation without joint strain, curve your fingers as if gently holding a round tennis ball. Keep all three knuckles gently arched—never allow your first knuckle to collapse flat into the key!',
    importantConcepts: [
      {
        term: 'Universal Finger Numbers (1–5)',
        definition:
          '1 = Thumb, 2 = Index finger, 3 = Middle finger, 4 = Ring finger, 5 = Little finger (for BOTH hands).',
      },
      {
        term: 'Curved Hand Dome',
        definition:
          'The arched hand shape preserving natural curvature so the fingers strike with firm, padded tips.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Collapsing the first knuckle flat against the key ("flying/flat fingers")',
        reason: 'Weak finger joints flatten out when pressing down.',
        fix: 'Pretend you are holding an egg or bubble in your palm; keep your knuckles proudly arched.',
      },
    ],
    lessonSummary: [
      'Fingers are numbered 1 (Thumb) through 5 (Pinky) for both hands.',
      'Maintain a curved dome shape; play on fingertips, never flat pads.',
      'Thumb strikes on its outside edge tip; fingers 2–5 strike on their cushioned pads.',
    ],
    diagramKeybed: {
      highlightKeys: ['C4', 'D4', 'E4', 'F4', 'G4'],
      highlightFingers: [
        { key: 'C4', finger: 1, hand: 'RH' },
        { key: 'D4', finger: 2, hand: 'RH' },
        { key: 'E4', finger: 3, hand: 'RH' },
        { key: 'F4', finger: 4, hand: 'RH' },
        { key: 'G4', finger: 5, hand: 'RH' },
      ],
      caption: 'Right hand 5-finger position: Finger 1 on C4 through Finger 5 on G4.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'The 1 to 5 Code',
        narration:
          'Wiggle your thumbs—those are your number 1s! Index fingers are 2, middle fingers are 3, ring fingers are 4, and pinkies are 5.',
        visualCues: 'Instructor holding up hands to camera, wiggling fingers in sequence with glowing numbers 1 to 5 appearing.',
        instructorPose: 'explaining',
        generationPrompt: 'Close up of musician hands held up in front of chest, showing finger numbers 1, 2, 3, 4, 5 glowing as each finger wiggles.',
      },
    ],
    practiceSpec: {
      type: 'five_finger',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
        n('D4', 4, 293.66, 62, 2, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('F4', 4, 349.23, 65, 4, 'RH', 1),
        n('G4', 4, 392.0, 67, 5, 'RH', 1),
      ],
      passingAccuracy: 80,
      guidedSteps: [
        'Place Right Hand Thumb (Finger 1) on C4.',
        'Rest Fingers 2, 3, 4, 5 naturally on D4, E4, F4, G4.',
        'Press each finger one at a time while saying its finger number aloud.',
      ],
      independentInstructions:
        'Play through fingers 1, 2, 3, 4, 5 cleanly without collapsing any knuckle joints.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk06_1',
        question: 'In standard piano notation, which finger is designated as number 1?',
        options: ['Index finger', 'Thumb', 'Middle finger', 'Pinky'],
        correctIndex: 1,
        explanation: 'In piano music for both right and left hands, Finger 1 is always the Thumb.',
      },
    ],
  },

  pk_07: {
    id: 'pk_07',
    worldId: 'piano_world_2_forest',
    lessonNumber: 7,
    title: 'Right-Hand Five-Finger Exercise',
    subtitle: 'Ascending and Descending C-D-E-F-G Legato Touch',
    estimatedMinutes: 12,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Master ascending sequence C4–D4–E4–F4–G4 using RH fingers 1-2-3-4-5',
      'Master descending sequence G4–F4–E4–D4–C4 using RH fingers 5-4-3-2-1',
      'Execute unbroken legato touch (smooth connection without overlapping buzzes)',
    ],
    detailedTheory:
      'The Five-Finger Pattern (Pentascales) is the foundation of all classical piano technique. In C Major, the right hand rests comfortably with Finger 1 on C4, 2 on D4, 3 on E4, 4 on F4, and 5 on G4. The key technical goal is "legato" touch (Italian for "tied together"): each note should sound seamlessly into the next, releasing the previous key at the exact microsecond the next key touches down.',
    importantConcepts: [
      {
        term: 'Legato Touch',
        definition:
          'A smooth, connected style of playing where notes transition without any silence or overlapping dissonance.',
      },
      {
        term: 'Arm-Weight Transfer',
        definition: 'Gently tilting and shifting natural arm weight from one finger to the next like walking.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Holding down previous keys so notes blur together like a chord',
        reason: 'Students forget to release the prior finger when the next one drops.',
        fix: 'Think of walking: you do not step on your right foot until your left foot leaves the ground.',
      },
    ],
    lessonSummary: [
      'RH 5-finger position covers C4 to G4 using fingers 1-2-3-4-5.',
      'Legato means connected and smooth without silence or muddy overlap.',
      'Transfer arm weight naturally from finger to finger.',
    ],
    diagramKeybed: {
      highlightKeys: ['C4', 'D4', 'E4', 'F4', 'G4'],
      highlightFingers: [
        { key: 'C4', finger: 1, hand: 'RH' },
        { key: 'D4', finger: 2, hand: 'RH' },
        { key: 'E4', finger: 3, hand: 'RH' },
        { key: 'F4', finger: 4, hand: 'RH' },
        { key: 'G4', finger: 5, hand: 'RH' },
      ],
      caption: 'Right Hand Pentascale: C4 (1), D4 (2), E4 (3), F4 (4), G4 (5).',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'Walking with Fingers',
        narration:
          'Watch how my fingers walk across C, D, E, F, and G. One finger drops as the other lifts. Notice how smooth and connected the melody sounds.',
        visualCues: 'Extreme close up of right hand fingers walking across keys with smooth legato articulation.',
        instructorPose: 'playing',
        activeKeys: ['C4', 'D4', 'E4', 'F4', 'G4'],
        generationPrompt: 'Macro shot of pianist right hand playing C4-D4-E4-F4-G4 smoothly in legato style on ivory keys.',
      },
    ],
    practiceSpec: {
      type: 'five_finger',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
        n('D4', 4, 293.66, 62, 2, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('F4', 4, 349.23, 65, 4, 'RH', 1),
        n('G4', 4, 392.0, 67, 5, 'RH', 2),
        n('F4', 4, 349.23, 65, 4, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('D4', 4, 293.66, 62, 2, 'RH', 1),
        n('C4', 4, 261.63, 60, 1, 'RH', 2),
      ],
      passingAccuracy: 85,
      guidedSteps: [
        'Ascend: 1 (C4) -> 2 (D4) -> 3 (E4) -> 4 (F4) -> 5 (G4).',
        'Hold G4 for 2 beats.',
        'Descend: 4 (F4) -> 3 (E4) -> 2 (D4) -> 1 (C4).',
        'Hold final C4 for 2 beats.',
      ],
      independentInstructions:
        'Perform the complete ascending and descending right-hand five-finger exercise in steady legato at 60 BPM.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk07_1',
        question: 'What does the musical term "legato" instruct the performer to do?',
        options: ['Play loud and sharp', 'Play smoothly and connected', 'Play as fast as possible', 'Pause between notes'],
        correctIndex: 1,
        explanation: 'Legato means to play smoothly and connected, where notes flow into one another without gaps.',
      },
    ],
  },

  pk_08: {
    id: 'pk_08',
    worldId: 'piano_world_2_forest',
    lessonNumber: 8,
    title: 'Left-Hand Five-Finger Exercise',
    subtitle: 'Ascending and Descending with LH Fingers 5-4-3-2-1',
    estimatedMinutes: 12,
    xpReward: 100,
    isBoss: true,
    bossTitle: 'Forest Titan: Both-Hand Five-Finger Coordination Test',
    learningObjectives: [
      'Position left hand in C3 octave with Finger 5 on C3 and Finger 1 on G3',
      'Perform ascending C3–G3 using LH fingers 5-4-3-2-1',
      'Perform descending G3–C3 using LH fingers 1-2-3-4-5',
      'Conquer the World 2 Boss Challenge: Synchronous both-hand coordination',
    ],
    detailedTheory:
      'Because human hands are mirror images, the left hand uses mirror fingering! For the right hand, ascending from C to G uses fingers 1-2-3-4-5. But for the left hand, Finger 5 (pinky) sits on low C3, and you ascend using 5-4-3-2-1 to G3! Mastering the left hand requires conscious focus because finger 4 and finger 5 share an extensor tendon and are naturally weaker.',
    importantConcepts: [
      {
        term: 'Mirror Fingering Symmetry',
        definition:
          'Right hand ascends 1->5, while Left hand ascends 5->1 due to physical anatomical hand symmetry.',
      },
      {
        term: 'Finger 4 Independence',
        definition:
          'Developing strength in the ring finger, which naturally shares anatomical ligaments with finger 3.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using Left Hand Thumb (1) on C3 because right hand uses 1 on C4',
        reason: 'Expecting identical finger numbers rather than mirror anatomy.',
        fix: 'Remember: Left pinky (5) anchors low C3; Left thumb (1) plays G3.',
      },
    ],
    lessonSummary: [
      'Left hand five-finger position covers C3 to G3 with fingers 5-4-3-2-1.',
      'Ascending uses LH 5->4->3->2->1; descending uses LH 1->2->3->4->5.',
      'Keep wrists elastic and do not force finger 4.',
    ],
    diagramKeybed: {
      highlightKeys: ['C3', 'D3', 'E3', 'F3', 'G3'],
      highlightFingers: [
        { key: 'C3', finger: 5, hand: 'LH' },
        { key: 'D3', finger: 4, hand: 'LH' },
        { key: 'E3', finger: 3, hand: 'LH' },
        { key: 'F3', finger: 2, hand: 'LH' },
        { key: 'G3', finger: 1, hand: 'LH' },
      ],
      caption: 'Left Hand Pentascale: C3 (5), D3 (4), E3 (3), F3 (2), G3 (1).',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'Left Hand Anatomy Mirror',
        narration:
          'Your left hand is a mirror of your right hand! On low C, place finger 5—your pinky. Ascend 5, 4, 3, 2, 1 up to your thumb on G.',
        visualCues: 'Left hand playing C3 to G3 with clear finger number overlays.',
        instructorPose: 'playing',
        activeKeys: ['C3', 'D3', 'E3', 'F3', 'G3'],
        generationPrompt: 'Close up of left hand playing low C3 to G3 in slow, smooth motion on a grand piano.',
      },
    ],
    practiceSpec: {
      type: 'five_finger',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C3', 3, 130.81, 48, 5, 'LH', 1),
        n('D3', 3, 146.83, 50, 4, 'LH', 1),
        n('E3', 3, 164.81, 52, 3, 'LH', 1),
        n('F3', 3, 174.61, 53, 2, 'LH', 1),
        n('G3', 3, 196.0, 55, 1, 'LH', 2),
        n('F3', 3, 174.61, 53, 2, 'LH', 1),
        n('E3', 3, 164.81, 52, 3, 'LH', 1),
        n('D3', 3, 146.83, 50, 4, 'LH', 1),
        n('C3', 3, 130.81, 48, 5, 'LH', 2),
      ],
      passingAccuracy: 85,
      guidedSteps: [
        'Place Left Hand Pinky (5) on C3, ring on D3, middle on E3, index on F3, thumb on G3.',
        'Ascend: 5 -> 4 -> 3 -> 2 -> 1.',
        'Hold G3 for 2 beats.',
        'Descend: 2 -> 3 -> 4 -> 5 back to C3.',
      ],
      independentInstructions:
        'Conquer the World 2 Boss Challenge by executing the left hand five-finger pattern with steady rhythm and zero finger collapse.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk08_1',
        question: 'Which left-hand finger plays note C in the basic five-finger position?',
        options: ['Thumb (1)', 'Index (2)', 'Middle (3)', 'Pinky (5)'],
        correctIndex: 3,
        explanation: 'In the left-hand C position, Finger 5 (Pinky) plays low C3.',
      },
    ],
  },

  // =========================================================================
  // WORLD 3: DISCOVER MUSICAL NOTES (MELODY MOUNTAINS)
  // =========================================================================
  pk_09: {
    id: 'pk_09',
    worldId: 'piano_world_3_mountains',
    lessonNumber: 9,
    title: 'Understanding Musical Notes',
    subtitle: 'The 7 Natural Tones, The Staff & Letter Mapping',
    estimatedMinutes: 10,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Map the 7 letters A-B-C-D-E-F-G to their exact white keys',
      'Understand how the 5-line musical staff represents higher and lower pitch vertically',
      'Identify steps (adjacent notes) versus skips (skipping a note) on the staff',
    ],
    detailedTheory:
      'Written music is a graphic roadmap. Notes are placed on a musical staff made of five horizontal lines and four spaces. The higher a note sits on the staff, the higher its pitch on the piano. When a note moves from a line to the very next space, it is a STEP (a neighboring key). When it moves from line to line, or space to space, it is a SKIP (skipping a key, like C to E).',
    importantConcepts: [
      {
        term: 'Musical Staff',
        definition: 'A framework of 5 horizontal lines and 4 spaces on which musical notes are written.',
      },
      {
        term: 'Step vs Skip',
        definition:
          'A step moves to the immediately adjacent note; a skip jumps over one letter (interval of a 3rd).',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Trying to memorize note positions without noticing line-to-space steps',
        reason: 'Reading each note in isolation rather than reading the melodic contour.',
        fix: 'Read intervals! See whether the note moves by step (line to next space) or skip (line to line).',
      },
    ],
    lessonSummary: [
      'The musical staff has 5 lines and 4 spaces.',
      'Higher position on the staff means higher pitch to the right.',
      'Line to next space = step; line to next line = skip.',
    ],
    diagramKeybed: {
      highlightKeys: ['C4', 'E4', 'G4'],
      caption: 'Skips in C Major: C4 to E4 (skip D), E4 to G4 (skip F).',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'The Five-Line Mountain',
        narration:
          'Welcome to Melody Mountains! Today we decode the five-line musical staff. Watch how notes climb like steps on a ladder.',
        visualCues: 'Animation of 5 glowing staff lines with notes popping into place corresponding to piano keys.',
        instructorPose: 'explaining',
        generationPrompt: 'Glowing musical staff floating above piano keys, notes appearing on lines and spaces with magical blue sparkles.',
      },
    ],
    practiceSpec: {
      type: 'note_reading',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('G4', 4, 392.0, 67, 5, 'RH', 2),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('C4', 4, 261.63, 60, 1, 'RH', 2),
      ],
      passingAccuracy: 80,
      guidedSteps: [
        'Play C4 (line note).',
        'Skip D and play E4 (next line note).',
        'Skip F and play G4 (next line note).',
        'Return down: G4 -> E4 -> C4.',
      ],
      independentInstructions:
        'Play the skipping triad pattern C4-E4-G4-E4-C4 cleanly with fingers 1-3-5.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk09_1',
        question: 'When a melody moves from a line directly to the very next space on the staff, what is this called?',
        options: ['A Skip', 'A Step', 'An Octave', 'A Rest'],
        correctIndex: 1,
        explanation: 'Moving from a line to the immediate adjacent space represents a step to the neighboring note.',
      },
    ],
  },

  pk_10: {
    id: 'pk_10',
    worldId: 'piano_world_3_mountains',
    lessonNumber: 10,
    title: 'Treble Clef',
    subtitle: 'The G Clef, Lines E-G-B-D-F & Spaces F-A-C-E',
    estimatedMinutes: 12,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Recognize the Treble Clef (G Clef) and know it generally designates right-hand notes',
      'Memorize line notes from bottom to top: E - G - B - D - F ("Every Good Boy Does Fine")',
      'Memorize space notes from bottom to top: F - A - C - E (spells "FACE")',
    ],
    detailedTheory:
      'The Treble Clef is also known as the G Clef because its spiral loops directly around the second line of the staff, defining that line as G4 (392 Hz). Notes in the treble clef are generally played with the right hand and represent the higher registers of the piano. The 5 lines from bottom to top are E4, G4, B4, D5, F5. The 4 spaces from bottom to top spell the word F4, A4, C5, E5.',
    importantConcepts: [
      {
        term: 'Treble Clef (G Clef)',
        definition:
          'The musical symbol designating higher pitch registers; its central curl circles the line for note G4.',
      },
      {
        term: 'Line Mnemonic (E-G-B-D-F)',
        definition: '"Every Good Boy Does Fine" or "Elvis’ Guitar Broke Down Friday".',
      },
      {
        term: 'Space Mnemonic (F-A-C-E)',
        definition: 'The four spaces spell the word FACE from bottom to top.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Reading lines from top to bottom instead of bottom to top',
        reason: 'Reading like a book from top down reverses all note letters.',
        fix: 'Always read musical staves from BOTTOM to TOP (low pitch to high pitch).',
      },
    ],
    lessonSummary: [
      'Treble Clef is for higher register notes (typically right hand).',
      'Lines bottom-to-top: E - G - B - D - F.',
      'Spaces bottom-to-top spell F - A - C - E.',
    ],
    diagramKeybed: {
      highlightKeys: ['E4', 'G4', 'B4', 'D5', 'F5'],
      caption: 'Treble Clef lines: E4, G4, B4, D5, F5.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'The Treble Clef Spiral',
        narration:
          'See how the Treble Clef curls right around line 2? That tells you line 2 is G! The spaces spell F-A-C-E, just like your face.',
        visualCues: 'Animation highlighting the G curl and the letters F-A-C-E lighting up inside the spaces.',
        instructorPose: 'pointing',
        generationPrompt: 'High quality illustration of Treble Clef spiral lighting up with sparkling note letters F-A-C-E.',
      },
    ],
    practiceSpec: {
      type: 'note_reading',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('F4', 4, 349.23, 65, 1, 'RH', 1),
        n('A4', 4, 440.0, 69, 2, 'RH', 1),
        n('C5', 5, 523.25, 72, 3, 'RH', 1),
        n('E5', 5, 659.25, 76, 5, 'RH', 1),
      ],
      passingAccuracy: 85,
      guidedSteps: [
        'Space 1 is F4.',
        'Space 2 is A4.',
        'Space 3 is C5.',
        'Space 4 is E5.',
        'Play the four space notes: F - A - C - E.',
      ],
      independentInstructions:
        'Play the F-A-C-E space sequence smoothly, confirming your mental staff mapping.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk10_1',
        question: 'What word do the four spaces of the Treble Clef staff spell from bottom to top?',
        options: ['BEAD', 'FACE', 'CAFE', 'EDGE'],
        correctIndex: 1,
        explanation: 'From bottom to top, the spaces of the Treble Clef staff spell F - A - C - E.',
      },
    ],
  },

  pk_11: {
    id: 'pk_11',
    worldId: 'piano_world_3_mountains',
    lessonNumber: 11,
    title: 'Bass Clef',
    subtitle: 'The F Clef, Lines G-B-D-F-A & Spaces A-C-E-G',
    estimatedMinutes: 12,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Recognize the Bass Clef (F Clef) and know it generally designates left-hand notes',
      'Memorize line notes from bottom to top: G - B - D - F - A ("Good Boys Do Fine Always")',
      'Memorize space notes from bottom to top: A - C - E - G ("All Cows Eat Grass")',
    ],
    detailedTheory:
      'The Bass Clef is also known as the F Clef because its two dots sit above and below the fourth line of the staff, defining that line as F3 (174.6 Hz). Notes in the bass clef are generally played with the left hand and represent the deep, foundational bass register. The 5 lines from bottom to top are G2, B2, D3, F3, A3. The 4 spaces from bottom to top are A2, C3, E3, G3.',
    importantConcepts: [
      {
        term: 'Bass Clef (F Clef)',
        definition:
          'The musical symbol designating lower pitch registers; its two dots surround the fourth line for note F3.',
      },
      {
        term: 'Bass Line Mnemonic (G-B-D-F-A)',
        definition: '"Good Boys Do Fine Always" or "Great Bass Digs Fine Audio".',
      },
      {
        term: 'Bass Space Mnemonic (A-C-E-G)',
        definition: '"All Cows Eat Grass" from bottom to top.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Applying Treble Clef mnemonics to the Bass Clef',
        reason: 'Students try to read Bass Clef notes using "Every Good Boy Does Fine".',
        fix: 'Shift your mental framework: In Bass Clef, the bottom line is G, and the spaces are All Cows Eat Grass!',
      },
    ],
    lessonSummary: [
      'Bass Clef is for lower register notes (typically left hand).',
      'Lines bottom-to-top: G - B - D - F - A ("Good Boys Do Fine Always").',
      'Spaces bottom-to-top: A - C - E - G ("All Cows Eat Grass").',
    ],
    diagramKeybed: {
      highlightKeys: ['G2', 'B2', 'D3', 'F3', 'A3'],
      caption: 'Bass Clef lines: G2, B2, D3, F3, A3.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'The Deep Voice of Bass Clef',
        narration:
          'Now we enter the deep register! The Bass Clef has two dots hugging the fourth line. That line is F! Spaces are All Cows Eat Grass.',
        visualCues: 'Bass clef symbol appearing with deep resonant acoustic piano notes playing.',
        instructorPose: 'explaining',
        generationPrompt: 'Cinematic illustration of Bass Clef with glowing dots and deep blue oceanic resonance.',
      },
    ],
    practiceSpec: {
      type: 'note_reading',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('A2', 2, 110.0, 45, 5, 'LH', 1),
        n('C3', 3, 130.81, 48, 3, 'LH', 1),
        n('E3', 3, 164.81, 52, 2, 'LH', 1),
        n('G3', 3, 196.0, 55, 1, 'LH', 1),
      ],
      passingAccuracy: 85,
      guidedSteps: [
        'Space 1 is A2 (All).',
        'Space 2 is C3 (Cows).',
        'Space 3 is E3 (Eat).',
        'Space 4 is G3 (Grass).',
        'Play the four bass space notes with your left hand.',
      ],
      independentInstructions:
        'Play the A-C-E-G bass space sequence cleanly with your left hand.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk11_1',
        question: 'What is the mnemonic for remembering the spaces of the Bass Clef from bottom to top?',
        options: ['Every Good Boy Does Fine', 'All Cows Eat Grass', 'F - A - C - E', 'Great Big Dogs Fight Animals'],
        correctIndex: 1,
        explanation: '"All Cows Eat Grass" represents space 1 (A), space 2 (C), space 3 (E), and space 4 (G).',
      },
    ],
  },

  pk_12: {
    id: 'pk_12',
    worldId: 'piano_world_3_mountains',
    lessonNumber: 12,
    title: 'Reading Notes on the Grand Staff',
    subtitle: 'Connecting Treble, Bass & The Middle C Ledger Line',
    estimatedMinutes: 15,
    xpReward: 100,
    isBoss: true,
    bossTitle: 'Mountain Sphinx: Grand Staff Sight-Reading Gauntlet',
    learningObjectives: [
      'Understand the Grand Staff: Treble Clef and Bass Clef joined by a brace',
      'Identify Middle C on its ledger line between the two staves',
      'Read and execute a sight-reading sequence combining right and left hands',
    ],
    detailedTheory:
      'Piano music is written on the Grand Staff—two staves joined together by a vertical line and brace. The upper staff is the Treble Clef (Right Hand); the lower staff is the Bass Clef (Left Hand). Middle C sits on an imaginary line halfway between the two staves. When drawn with the treble staff, Middle C has a ledger line below it. When drawn with the bass staff, Middle C has a ledger line above it. They are the EXACT SAME KEY on the piano!',
    importantConcepts: [
      {
        term: 'Grand Staff',
        definition:
          'The combined layout of Treble and Bass staves joined by a brace, encompassing the full piano range.',
      },
      {
        term: 'Ledger Line',
        definition:
          'A short horizontal line added above or below the staff to extend its pitch range for notes like Middle C.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Middle C in treble clef is different from Middle C in bass clef',
        reason: 'Seeing it placed below treble versus above bass causes confusion.',
        fix: 'Both point to the single Middle C4 key directly in the center of your piano!',
      },
    ],
    lessonSummary: [
      'The Grand Staff unites Treble Clef and Bass Clef with a bracket brace.',
      'Middle C sits on its ledger line in the gap between the staves.',
      'Right hand plays treble notes; left hand plays bass notes.',
    ],
    diagramKeybed: {
      highlightKeys: ['C3', 'E3', 'G3', 'C4', 'E4', 'G4', 'C5'],
      caption: 'The Grand Staff roadmap anchored around Middle C4.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'The Grand Staff Connection',
        narration:
          'Behold the Grand Staff! High notes on top for your right hand, low notes on bottom for your left hand, and Middle C sitting like a stepping stone between them.',
        visualCues: 'Grand staff diagram with Middle C glowing at the center bridge.',
        instructorPose: 'explaining',
        generationPrompt: 'Brilliant animated visual of the Grand Staff connected by a brace with Middle C illuminated in golden light.',
      },
    ],
    practiceSpec: {
      type: 'note_reading',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C3', 3, 130.81, 48, 5, 'LH', 2),
        n('G3', 3, 196.0, 55, 1, 'LH', 2),
        n('C4', 4, 261.63, 60, 1, 'RH', 2),
        n('E4', 4, 329.63, 64, 3, 'RH', 2),
        n('G4', 4, 392.0, 67, 5, 'RH', 2),
      ],
      passingAccuracy: 85,
      guidedSteps: [
        'LH plays low C3 (Bass Clef space 2).',
        'LH plays G3 (Bass Clef space 4).',
        'RH takes over on Middle C4 (ledger line).',
        'RH plays E4 (Treble Clef line 1).',
        'RH plays G4 (Treble Clef line 2).',
      ],
      independentInstructions:
        'Conquer the World 3 Boss Challenge by seamlessly transitioning from left-hand bass to right-hand treble across the Grand Staff.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk12_1',
        question: 'Where is Middle C located on the Grand Staff?',
        options: [
          'On the top line of Treble Clef',
          'On a ledger line between the Treble and Bass staves',
          'On the bottom line of Bass Clef',
          'In the middle space of Treble Clef',
        ],
        correctIndex: 1,
        explanation: 'Middle C is situated on a short ledger line in the space directly between the Treble and Bass staves.',
      },
    ],
  },

  // =========================================================================
  // WORLD 4: RHYTHM AND TIMING (RHYTHM RIVER)
  // =========================================================================
  pk_13: {
    id: 'pk_13',
    worldId: 'piano_world_4_river',
    lessonNumber: 13,
    title: 'Understanding Beat and Pulse',
    subtitle: 'The Heartbeat of Music, Counting 1-2-3-4 & 4/4 Time',
    estimatedMinutes: 10,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Feel and count a continuous, steady quarter-note pulse ("1, 2, 3, 4")',
      'Understand the 4/4 time signature (Common Time)',
      'Recognize bar lines and measures that organize musical time',
    ],
    detailedTheory:
      'Music exists in time. The "pulse" or "beat" is the steady, recurring tick that drives a song forward, like a human heartbeat. In 4/4 time (the most common time signature in Western music), the top number indicates there are 4 beats in every measure, and the bottom number indicates that a quarter note receives 1 beat. Vertical bar lines divide the staff into measures of exactly 4 beats.',
    importantConcepts: [
      {
        term: 'Pulse (Beat)',
        definition: 'The underlying steady metric tick of music that remains constant and unwavering.',
      },
      {
        term: '4/4 Time Signature',
        definition: '4 beats per measure; the quarter note gets one beat.',
      },
      {
        term: 'Measure (Bar)',
        definition: 'A metric unit of time bounded by vertical bar lines containing a set number of beats.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Speeding up on easy notes and slowing down on harder notes',
        reason: 'Playing at the speed of finger comfort instead of following a metric grid.',
        fix: 'Count aloud: "1 - 2 - 3 - 4" with a metronome; the beat never waits for your fingers!',
      },
    ],
    lessonSummary: [
      'The beat is the steady heartbeat of music.',
      '4/4 time means 4 quarter-note beats per measure.',
      'Counting aloud builds an unbreakable internal clock.',
    ],
    diagramKeybed: {
      highlightKeys: ['C4'],
      caption: 'Tapping steady beats 1, 2, 3, 4 on Middle C.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'The River’s Current',
        narration:
          'Welcome to Rhythm River! Music needs a steady heartbeat. Tap your foot with me: One, two, three, four. Steady like clockwork!',
        visualCues: 'Metronome swinging with ripples in Rhythm River pulsing in exact 4/4 sync.',
        instructorPose: 'explaining',
        generationPrompt: 'Metronome with glowing pendulum swinging over crystal blue water with rhythmic ripples, 60 BPM pulse.',
      },
    ],
    practiceSpec: {
      type: 'rhythm_timing',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
      ],
      passingAccuracy: 85,
      guidedSteps: [
        'Start the metronome at 60 BPM.',
        'Count "1, 2, 3, 4" along with the click.',
        'Tap Middle C4 on every single beat.',
      ],
      independentInstructions:
        'Play 4 steady quarter notes on C4 locked in perfect synchronization with the metronome.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk13_1',
        question: 'In a 4/4 time signature, what does the top number 4 tell you?',
        options: [
          'Play 4 notes per second',
          'There are 4 beats in each measure',
          'Use finger number 4 only',
          'Play for 4 minutes',
        ],
        correctIndex: 1,
        explanation: 'The top number indicates how many beats are grouped into each measure (4 beats).',
      },
    ],
  },

  pk_14: {
    id: 'pk_14',
    worldId: 'piano_world_4_river',
    lessonNumber: 14,
    title: 'Whole, Half and Quarter Notes',
    subtitle: 'Note Values, Durations & Rhythmic Mathematics',
    estimatedMinutes: 12,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Differentiate Quarter Notes (1 beat), Half Notes (2 beats), and Whole Notes (4 beats)',
      'Count and sustain notes for their complete duration without clipping early',
      'Perform a multi-duration rhythmic exercise in 4/4 time',
    ],
    detailedTheory:
      'Different note symbols tell you how long to hold a sound. A Quarter Note (solid notehead with stem) lasts for 1 beat. A Half Note (hollow notehead with stem) lasts for 2 beats ("1 - 2"). A Whole Note (hollow oval with no stem) lasts for 4 full beats ("1 - 2 - 3 - 4"), filling an entire 4/4 measure. Holding a note for its true mathematical value gives your music warmth and resonance.',
    importantConcepts: [
      {
        term: 'Quarter Note (♩)',
        definition: '1 beat of sound; counted "1".',
      },
      {
        term: 'Half Note (𝅗𝅥)',
        definition: '2 beats of sound; counted "1 - 2".',
      },
      {
        term: 'Whole Note (𝅝)',
        definition: '4 full beats of sound; counted "1 - 2 - 3 - 4".',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Releasing a whole note on beat 3 or 4 instead of holding through to beat 1 of the next bar',
        reason: 'Lack of active counting leads to premature finger release.',
        fix: 'Keep the key pressed down until you say "four" completely; release only as beat 1 arrives.',
      },
    ],
    lessonSummary: [
      'Quarter note = 1 beat (tap-release).',
      'Half note = 2 beats (hold 1-2).',
      'Whole note = 4 beats (hold 1-2-3-4).',
    ],
    diagramKeybed: {
      highlightKeys: ['C4', 'D4', 'E4'],
      caption: 'C4 (Whole note: 4 beats), D4 (Half note: 2 beats), E4 (Quarter note: 1 beat).',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'The Note Duration Family',
        narration:
          'Quarter note is a step: 1 beat! Half note is a stride: 2 beats! Whole note is a long sail down the river: 4 full beats!',
        visualCues: 'Animated notes expanding visually with duration bars showing 1, 2, and 4 beats.',
        instructorPose: 'explaining',
        generationPrompt: 'Visual motion graphic comparing ♩ (1 beat), 𝅗𝅥 (2 beats), and 𝅝 (4 beats) with glowing duration timelines.',
      },
    ],
    practiceSpec: {
      type: 'rhythm_timing',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C4', 4, 261.63, 60, 1, 'RH', 4), // Whole note (4 beats)
        n('D4', 4, 293.66, 62, 2, 'RH', 2), // Half note (2 beats)
        n('E4', 4, 329.63, 64, 3, 'RH', 2), // Half note (2 beats)
        n('F4', 4, 349.23, 65, 4, 'RH', 1), // Quarter note (1 beat)
        n('G4', 4, 392.0, 67, 5, 'RH', 1), // Quarter note (1 beat)
        n('C4', 4, 261.63, 60, 1, 'RH', 2), // Half note (2 beats)
      ],
      passingAccuracy: 85,
      guidedSteps: [
        'Measure 1: Hold C4 for 4 full beats (Whole note).',
        'Measure 2: Hold D4 for 2 beats, then E4 for 2 beats (Half notes).',
        'Measure 3: Play F4 (1 beat), G4 (1 beat), then C4 (2 beats).',
      ],
      independentInstructions:
        'Perform the duration exercise maintaining exact hold times for whole, half, and quarter notes at 60 BPM.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk14_1',
        question: 'How many quarter notes equal the duration of one whole note in 4/4 time?',
        options: ['2 quarter notes', '3 quarter notes', '4 quarter notes', '8 quarter notes'],
        correctIndex: 2,
        explanation: 'One whole note (4 beats) equals four quarter notes (1 beat each).',
      },
    ],
  },

  pk_15: {
    id: 'pk_15',
    worldId: 'piano_world_4_river',
    lessonNumber: 15,
    title: 'Introduction to Musical Rests',
    subtitle: 'The Art of Silence: Quarter, Half & Whole Rests',
    estimatedMinutes: 10,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Understand that rests represent measured silence in music',
      'Identify the Quarter Rest (𝄽 = 1 beat silence)',
      'Identify the Half Rest (hat pointing up = 2 beats) and Whole Rest (hat hanging down = 4 beats)',
      'Release keys cleanly to create crisp musical silence on rests',
    ],
    detailedTheory:
      'Silence is just as expressive as sound! A musical rest tells you exactly how long to NOT play. A Quarter Rest looks like a squiggle (𝄽) and demands 1 beat of silence. A Half Rest looks like a top hat sitting upright on line 3 and gives 2 beats of silence. A Whole Rest looks like an upside-down hat hanging below line 4 and gives 4 beats of silence. When you reach a rest, release the key smoothly without thumping.',
    importantConcepts: [
      {
        term: 'Musical Rest',
        definition: 'An exact measured period of silence where no sound is produced.',
      },
      {
        term: 'Quarter Rest (𝄽)',
        definition: '1 beat of silence; release key on the beat.',
      },
      {
        term: 'Hat Mnemonic',
        definition:
          'Half rest sits on line 3 like a hat ("Half a hat"); Whole rest hangs down like a hole ("Whole in the ground").',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Leaving fingers resting heavily so the piano dampers do not mute the strings',
        reason: 'Unfocused finger weight lets notes bleed into the rest.',
        fix: 'Lift your fingertips gently off the key so the felt damper silences the vibration instantly.',
      },
    ],
    lessonSummary: [
      'Rests indicate precise counts of musical silence.',
      'Quarter rest = 1 beat; Half rest = 2 beats; Whole rest = 4 beats.',
      'Active silence creates contrast and rhythmic breathing in music.',
    ],
    diagramKeybed: {
      highlightKeys: ['C4', 'E4', 'G4'],
      caption: 'Playing notes punctuated by crisp 1-beat rests.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'The Beauty of Silence',
        narration:
          'Music is made of sound AND silence! When you see a rest, lift your hand gently. Hear the air breathing in the music.',
        visualCues: 'Instructor lifting hand gracefully during a quarter rest with silence indicator glowing.',
        instructorPose: 'playing',
        generationPrompt: 'Graceful slow motion shot of pianist hand lifting softly from the keys during a musical rest.',
      },
    ],
    practiceSpec: {
      type: 'rhythm_timing',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
        // Beat 2 rest simulated by short gap or pause
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        // Beat 4 rest
        n('G4', 4, 392.0, 67, 5, 'RH', 1),
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
      ],
      passingAccuracy: 80,
      guidedSteps: [
        'Beat 1: Play C4.',
        'Beat 2: REST (lift hand, silence!).',
        'Beat 3: Play E4.',
        'Beat 4: REST (silence!).',
      ],
      independentInstructions:
        'Execute the alternating sound-and-rest pattern with crisp dampening on beats 2 and 4.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk15_1',
        question: 'What should you do physically on the piano when you encounter a quarter rest?',
        options: [
          'Play as loudly as possible',
          'Release the key and maintain complete silence for 1 beat',
          'Hold the note for 4 beats',
          'Speed up the tempo',
        ],
        correctIndex: 1,
        explanation: 'A rest demands measured silence; release the key so the damper silences the string for 1 beat.',
      },
    ],
  },

  pk_16: {
    id: 'pk_16',
    worldId: 'piano_world_4_river',
    lessonNumber: 16,
    title: 'Playing with a Metronome',
    subtitle: 'BPM, Subdivided Pulse & Slow Practice Mastery',
    estimatedMinutes: 15,
    xpReward: 100,
    isBoss: true,
    bossTitle: 'River Siren: Metronome Precision Mastery',
    learningObjectives: [
      'Understand BPM (Beats Per Minute) and how it governs musical speed',
      'Adopt the professional principle of "Slow Practice" to build flawless muscle memory',
      'Conquer the World 4 Boss Challenge: Flawless rhythmic synchronization at 60 BPM',
    ],
    detailedTheory:
      'The metronome is the pianist’s ultimate truth-teller. Invented in 1815, it clicks at an exact mathematical tempo measured in BPM (Beats Per Minute). 60 BPM means exactly 1 click per second; 120 BPM means 2 clicks per second. The greatest secret of virtuoso pianists is "Slow Practice"—practicing at 50–60 BPM so your brain can process posture, hand dome, correct finger, and target note with zero mistakes.',
    importantConcepts: [
      {
        term: 'BPM (Beats Per Minute)',
        definition: 'The standard musical tempo unit; higher BPM = faster speed; lower BPM = slower speed.',
      },
      {
        term: 'Slow Practice Method',
        definition:
          'Practicing at half speed (50–60 BPM) to engrave perfect neural pathways without rush or tension.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Setting the metronome too fast immediately and making repeated errors',
        reason: 'Eagerness to play fast before muscle memory is stabilized.',
        fix: 'If you make a mistake twice, drop your metronome by 15 BPM. Speed is a byproduct of accuracy!',
      },
    ],
    lessonSummary: [
      'BPM measures speed (60 BPM = 1 beat per second).',
      'The metronome builds unshakeable timing discipline.',
      'Always practice slowly first; speed comes naturally once accuracy is secure.',
    ],
    diagramKeybed: {
      highlightKeys: ['C4', 'D4', 'E4', 'F4', 'G4'],
      caption: 'Synchronizing C-D-E-F-G pentascale with metronome clicks.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'Mastering the Metronome',
        narration:
          'The metronome is your best musical friend. When you lock into its pulse, your playing transforms from amateur to professional.',
        visualCues: 'Instructor demonstrating playing in dead synchronization with metronome click.',
        instructorPose: 'playing',
        generationPrompt: 'Pianist locked in serene concentration playing with classic wooden mechanical metronome ticking smoothly.',
      },
    ],
    practiceSpec: {
      type: 'rhythm_timing',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
        n('D4', 4, 293.66, 62, 2, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('F4', 4, 349.23, 65, 4, 'RH', 1),
        n('G4', 4, 392.0, 67, 5, 'RH', 2),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
      ],
      passingAccuracy: 90,
      guidedSteps: [
        'Turn on the metronome at 60 BPM.',
        'Listen for 4 empty clicks to feel the groove.',
        'Play one note per click on C4, D4, E4, F4, then hold G4 for 2 clicks.',
        'Conclude with E4 and C4 exactly on the click.',
      ],
      independentInstructions:
        'Conquer the World 4 Boss Challenge by maintaining less than 30ms timing variance at 60 BPM.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk16_1',
        question: 'What does a metronome tempo setting of 60 BPM mean mathematically?',
        options: [
          '60 clicks every minute (1 click per second)',
          '60 clicks every hour',
          'Play 60 notes at once',
          '60 measures in a song',
        ],
        correctIndex: 0,
        explanation: '60 BPM means sixty beats per minute, which equals exactly one click every second.',
      },
    ],
  },

  // =========================================================================
  // WORLD 5: YOUR FIRST MELODIES (MELODY MEADOWS)
  // =========================================================================
  pk_17: {
    id: 'pk_17',
    worldId: 'piano_world_5_meadows',
    lessonNumber: 17,
    title: 'The C Major Scale',
    subtitle: 'Thumb-Under Mechanics & The Full 8-Note Scale',
    estimatedMinutes: 15,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Understand the major scale formula: Tone - Tone - Semitone - Tone - Tone - Tone - Semitone (W-W-H-W-W-W-H)',
      'Master the Right Hand thumb-under transition after Finger 3 (1-2-3-1-2-3-4-5)',
      'Master the Left Hand third-finger crossing (5-4-3-2-1-3-2-1)',
    ],
    detailedTheory:
      'To play beyond 5 notes, pianists use the ingenious "thumb-under" crossing technique! In the C Major scale (C-D-E-F-G-A-B-C), your right hand plays C(1), D(2), E(3). As finger 3 plays E, your thumb (1) glides smoothly UNDERneath your palm to take over F! Then fingers 2, 3, 4, 5 finish the scale on G, A, B, C. When descending, finger 3 crosses smoothly OVER the thumb. This simple motion unlocks the entire 88-key piano!',
    importantConcepts: [
      {
        term: 'Thumb-Under Crossing',
        definition:
          'Tucking the thumb smoothly under the arch of the hand to reach the next key without raising the wrist.',
      },
      {
        term: 'C Major Scale Formula',
        definition:
          'Root-Whole-Whole-Half-Whole-Whole-Whole-Half (C-D-E-F-G-A-B-C), using only white keys.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Flipping the whole wrist and elbow up in the air when passing the thumb under',
        reason: 'Over-exaggerating the motion instead of letting the thumb glide along the keys.',
        fix: 'Keep your wrist level and low; let the thumb tuck softly underneath your arched hand dome.',
      },
    ],
    lessonSummary: [
      'RH C Major Scale fingering: 1 - 2 - 3 -> (thumb under) -> 1 - 2 - 3 - 4 - 5.',
      'Descending: 5 - 4 - 3 - 2 - 1 -> (finger 3 over) -> 3 - 2 - 1.',
      'Keep your wrist horizontal and fluid.',
    ],
    diagramKeybed: {
      highlightKeys: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
      highlightFingers: [
        { key: 'C4', finger: 1, hand: 'RH' },
        { key: 'D4', finger: 2, hand: 'RH' },
        { key: 'E4', finger: 3, hand: 'RH' },
        { key: 'F4', finger: 1, hand: 'RH' }, // Thumb-under!
        { key: 'G4', finger: 2, hand: 'RH' },
        { key: 'A4', finger: 3, hand: 'RH' },
        { key: 'B4', finger: 4, hand: 'RH' },
        { key: 'C5', finger: 5, hand: 'RH' },
      ],
      caption: 'RH C Major Scale: Thumb-under at F4 connects the full octave.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'The Magic Thumb-Under',
        narration:
          'Welcome to Melody Meadows! Today you learn the greatest secret of piano agility: passing the thumb under finger 3. Watch how smooth and effortless it looks.',
        visualCues: 'Close up of right hand thumb gliding under finger 3 on note F4.',
        instructorPose: 'playing',
        activeKeys: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
        generationPrompt: 'Extreme close up of pianist hand executing a graceful thumb-under pass on F4 of a grand piano.',
      },
    ],
    practiceSpec: {
      type: 'scale',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
        n('D4', 4, 293.66, 62, 2, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('F4', 4, 349.23, 65, 1, 'RH', 1), // Thumb under!
        n('G4', 4, 392.0, 67, 2, 'RH', 1),
        n('A4', 4, 440.0, 69, 3, 'RH', 1),
        n('B4', 4, 493.88, 71, 4, 'RH', 1),
        n('C5', 5, 523.25, 72, 5, 'RH', 2),
      ],
      passingAccuracy: 85,
      guidedSteps: [
        'Play C4 (1), D4 (2), E4 (3).',
        'As finger 3 strikes, tuck thumb 1 underneath toward F4.',
        'Play F4 with thumb, then 2 (G4), 3 (A4), 4 (B4), 5 (C5).',
      ],
      independentInstructions:
        'Play the complete 1-octave C Major scale ascending with correct 1-2-3-1-2-3-4-5 fingering.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk17_1',
        question: 'In the right-hand C Major scale, after which finger does the thumb pass underneath?',
        options: ['After finger 1', 'After finger 2', 'After finger 3', 'After finger 5'],
        correctIndex: 2,
        explanation: 'In the ascending RH C Major scale, the thumb glides underneath after finger 3 plays E.',
      },
    ],
  },

  pk_18: {
    id: 'pk_18',
    worldId: 'piano_world_5_meadows',
    lessonNumber: 18,
    title: 'Five-Finger Independence Exercises',
    subtitle: 'Hanon Principles: Eliminating Weakness in Fingers 4 & 5',
    estimatedMinutes: 12,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Isolate ring finger (4) and pinky (5) without sympathy tensing in the hand',
      'Execute repeated-note articulation with relaxed wrist bounce',
      'Maintain equal velocity and volume across all five fingers',
    ],
    detailedTheory:
      'Human hands did not evolve to play the piano; our ring finger (4) and pinky (5) share tendons. Charles-Louis Hanon solved this in 1873 with exercises designed to make every finger equally strong, agile, and independent. The secret is not muscular tension, but relaxed arm rotation and wrist cushioning, allowing finger 4 to drop with the same acoustic presence as the thumb.',
    importantConcepts: [
      {
        term: 'Finger Independence',
        definition: 'The ability to move one finger cleanly while all other fingers remain relaxed and hovering.',
      },
      {
        term: 'Equal Velocity',
        definition: 'Every finger striking with matching dynamic intensity and timbre.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Tensing fingers 2 and 3 into the air like claws when playing with finger 4',
        reason: 'Sympathetic tension in adjacent extensor muscles.',
        fix: 'Rest all non-playing fingers lightly on their keys; do not let them curl up into claws.',
      },
    ],
    lessonSummary: [
      'Fingers 4 and 5 need dedicated focus to build independent strength.',
      'Keep non-playing fingers relaxed and close to the keys.',
      'Equal touch creates professional tonal balance.',
    ],
    diagramKeybed: {
      highlightKeys: ['C4', 'E4', 'D4', 'F4', 'E4', 'G4'],
      caption: 'Hanon interval pattern: C-E-D-F-E-G.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'Building Finger Superpowers',
        narration:
          'Fingers 4 and 5 love to be lazy. Today we give them superpowers! Watch how my wrist stays relaxed as finger 4 lifts independently.',
        visualCues: 'Slow-motion macro shot of finger 4 lifting cleanly while other fingers rest peacefully.',
        instructorPose: 'playing',
        generationPrompt: 'Close up macro of piano teacher demonstrating gentle isolated finger 4 lifting on grand piano.',
      },
    ],
    practiceSpec: {
      type: 'five_finger',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('D4', 4, 293.66, 62, 2, 'RH', 1),
        n('F4', 4, 349.23, 65, 4, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('G4', 4, 392.0, 67, 5, 'RH', 1),
        n('F4', 4, 349.23, 65, 4, 'RH', 1),
        n('D4', 4, 293.66, 62, 2, 'RH', 1),
      ],
      passingAccuracy: 85,
      guidedSteps: [
        'Play C4 (1) -> E4 (3).',
        'Play D4 (2) -> F4 (4). Notice finger 4 dropping cleanly!',
        'Play E4 (3) -> G4 (5).',
        'Return down: F4 (4) -> D4 (2) -> C4 (1).',
      ],
      independentInstructions:
        'Perform the skip-step independence drill with equal volume across all 5 fingers at 60 BPM.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk18_1',
        question: 'Why are fingers 4 and 5 naturally harder to lift independently?',
        options: [
          'They have no bones',
          'They share anatomical extensor tendons in the hand',
          'They are too long',
          'The piano keys on the right are heavier',
        ],
        correctIndex: 1,
        explanation: 'Fingers 4 and 5 share connective extensor tendons, requiring practice to develop independence.',
      },
    ],
  },

  pk_19: {
    id: 'pk_19',
    worldId: 'piano_world_5_meadows',
    lessonNumber: 19,
    title: 'Playing Notes in Sequence',
    subtitle: 'Melodic Contour, Phrasing & Dynamic Nuance',
    estimatedMinutes: 12,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Follow complex melodic contours with mixed steps and skips',
      'Shape musical phrases with subtle crescendo (louder) and decrescendo (softer)',
      'Execute repeated notes by releasing slightly before re-striking',
    ],
    detailedTheory:
      'Music is not just notes—it is emotional speech! Melodies move in phrases, just like sentences. A phrase naturally arches: it swells slightly louder as it climbs higher (crescendo), and relaxes softer as it resolves downward (decrescendo). To play repeated notes (like three C’s in a row), lift your wrist slightly between strikes so the piano jack resets, creating clean, crisp repeated articulations.',
    importantConcepts: [
      {
        term: 'Musical Phrase',
        definition: 'A complete musical thought or sentence, usually 2 to 4 measures long.',
      },
      {
        term: 'Dynamics (Crescendo & Decrescendo)',
        definition: 'Crescendo (<) means gradually louder; Decrescendo (>) means gradually softer.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Playing every note with identical robotic volume like a typewriter',
        reason: 'Focusing solely on note correctness and ignoring expressive dynamics.',
        fix: 'Sing the phrase in your head; let higher notes shine with slightly more arm weight.',
      },
    ],
    lessonSummary: [
      'Phrases are musical sentences that breathe.',
      'Higher notes naturally swell with warmth; resolving notes soften.',
      'Repeated notes require an elastic wrist to re-trigger the key cleanly.',
    ],
    diagramKeybed: {
      highlightKeys: ['C4', 'D4', 'E4', 'G4'],
      caption: 'Melodic sequence: C4 - D4 - E4 - C4 - E4 - G4.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'Singing through the Keys',
        narration:
          'A piano cannot speak words, so your fingers must sing! Hear how this phrase rises like a question and settles like an answer.',
        visualCues: 'Instructor playing an expressive melodic phrase with gentle dynamic shaping.',
        instructorPose: 'playing',
        generationPrompt: 'Medium shot of pianist playing an expressive lyrical melody, eyes focused on keyboard with serene emotion.',
      },
    ],
    practiceSpec: {
      type: 'melody',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
        n('D4', 4, 293.66, 62, 2, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('G4', 4, 392.0, 67, 5, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 2),
      ],
      passingAccuracy: 85,
      guidedSteps: [
        'Measure 1: C4 (1) -> D4 (2) -> E4 (3) -> C4 (1) (like "Frère Jacques").',
        'Measure 2: E4 (3) -> G4 (5) -> E4 (3, hold 2 beats).',
      ],
      independentInstructions:
        'Perform the melodic sequence with smooth legato phrasing and gentle dynamic arching.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk19_1',
        question: 'What does the dynamic symbol "crescendo" (<) instruct you to do?',
        options: ['Gradually get softer', 'Gradually get louder', 'Stop playing immediately', 'Play twice as fast'],
        correctIndex: 1,
        explanation: 'Crescendo indicates that the music should gradually increase in volume.',
      },
    ],
  },

  pk_20: {
    id: 'pk_20',
    worldId: 'piano_world_5_meadows',
    lessonNumber: 20,
    title: 'Your First Simple Melody',
    subtitle: 'Beethoven’s "Ode to Joy" & Melodic Performance',
    estimatedMinutes: 15,
    xpReward: 100,
    isBoss: true,
    bossTitle: 'Meadow Maestro: Melody Performance Mastery',
    learningObjectives: [
      'Synthesize notes, 5-finger positioning, and rhythm into a complete song',
      'Perform Beethoven’s famous "Ode to Joy" theme from Symphony No. 9',
      'Conquer the World 5 Boss Challenge with steady tempo and musical expression',
    ],
    detailedTheory:
      'Congratulations! You are now ready to perform one of the most famous melodies in world history: Ludwig van Beethoven’s "Ode to Joy". Composed in 1824 when Beethoven was completely deaf, this masterpiece is brilliant for beginner pianists because the entire main theme stays within the 5-finger position on C-D-E-F-G! It combines repeated notes (E-E), step-wise ascents (E-F-G-G), and gentle descending resolutions (G-F-E-D-C-C-D-E-E-D-D).',
    importantConcepts: [
      {
        term: '"Ode to Joy" Theme',
        definition:
          'Beethoven’s timeless melody staying completely within the 5-finger position: E-E-F-G-G-F-E-D-C-C-D-E-E-D-D.',
      },
      {
        term: 'Form & Cadence',
        definition: 'The musical ending of a phrase that gives a sense of arrival or restful conclusion.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Rushing through the repeated notes (E-E and G-G)',
        reason: 'Excitement causes students to double-tap repeated keys too fast.',
        fix: 'Give every quarter note its full 1-beat value: Count "1 - 2 - 3 - 4" steadily!',
      },
    ],
    lessonSummary: [
      'Ode to Joy uses fingers 1, 2, 3, 4, 5 on notes C, D, E, F, G.',
      'Maintain steady quarter note pulse throughout.',
      'You are officially playing classical repertoire on the piano!',
    ],
    diagramKeybed: {
      highlightKeys: ['C4', 'D4', 'E4', 'F4', 'G4'],
      highlightFingers: [
        { key: 'C4', finger: 1, hand: 'RH' },
        { key: 'D4', finger: 2, hand: 'RH' },
        { key: 'E4', finger: 3, hand: 'RH' },
        { key: 'F4', finger: 4, hand: 'RH' },
        { key: 'G4', finger: 5, hand: 'RH' },
      ],
      caption: 'Ode to Joy 5-finger keybed layout.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'Beethoven’s Gift',
        narration:
          'Two hundred years ago, Beethoven gave the world "Ode to Joy". Today, your fingers bring it to life! Watch the notes flow across your 5 fingers.',
        visualCues: 'Instructor performing the complete theme of Ode to Joy with sparkling musical notation overlay.',
        instructorPose: 'playing',
        generationPrompt: 'Overhead view of instructor playing Ode to Joy with luminous music notes glowing across the keyboard.',
      },
    ],
    practiceSpec: {
      type: 'melody',
      targetBpm: 65,
      timeSignature: '4/4',
      targetNotes: [
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('F4', 4, 349.23, 65, 4, 'RH', 1),
        n('G4', 4, 392.0, 67, 5, 'RH', 1),
        n('G4', 4, 392.0, 67, 5, 'RH', 1),
        n('F4', 4, 349.23, 65, 4, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('D4', 4, 293.66, 62, 2, 'RH', 1),
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
        n('D4', 4, 293.66, 62, 2, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 1.5),
        n('D4', 4, 293.66, 62, 2, 'RH', 0.5),
        n('D4', 4, 293.66, 62, 2, 'RH', 2),
      ],
      passingAccuracy: 90,
      guidedSteps: [
        'Phrase 1: E (3) - E (3) - F (4) - G (5).',
        'Phrase 2: G (5) - F (4) - E (3) - D (2).',
        'Phrase 3: C (1) - C (1) - D (2) - E (3).',
        'Phrase 4: E (3) - D (2) - D (2, hold 2 beats).',
      ],
      independentInstructions:
        'Conquer the World 5 Boss Challenge by performing the full theme of Ode to Joy with 90%+ accuracy at 65 BPM.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk20_1',
        question: 'Which starting note and finger begins Beethoven’s "Ode to Joy"?',
        options: ['C4 with finger 1', 'E4 with finger 3', 'G4 with finger 5', 'D4 with finger 2'],
        correctIndex: 1,
        explanation: 'Ode to Joy begins on note E4 played with Finger 3 (Middle finger).',
      },
    ],
  },

  // =========================================================================
  // WORLD 6: FIRST PIANO PERFORMANCE (GRAND PIANO CASTLE)
  // =========================================================================
  pk_21: {
    id: 'pk_21',
    worldId: 'piano_world_6_castle',
    lessonNumber: 21,
    title: 'Introduction to Basic Chords',
    subtitle: 'Triad Construction: Root, 3rd & 5th (C, F & G Major)',
    estimatedMinutes: 12,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Understand what a chord is (3 or more notes played simultaneously)',
      'Learn major triad construction: Root + Major 3rd + Perfect 5th',
      'Construct the 3 primary chords in C Major: C Major, F Major, and G Major',
    ],
    detailedTheory:
      'A chord is created when three or more different musical notes ring together in harmony. The most fundamental chords are TRIADS (three-note chords). In C Major, triads are built by stacking thirds (skip-note intervals). The C Major triad is built from Root (C), Major 3rd (E), and Perfect 5th (G). By moving this shape up, we build F Major (F-A-C) and G Major (G-B-D). These three chords form the foundation of thousands of songs!',
    importantConcepts: [
      {
        term: 'Triad',
        definition: 'A three-note chord consisting of a Root, a 3rd above the root, and a 5th above the root.',
      },
      {
        term: 'I - IV - V Primary Chords',
        definition:
          'The three core harmonic pillars of C Major: I = C Major, IV = F Major, V = G Major.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Pressing keys sequentially instead of dropping all 3 fingers simultaneously',
        reason: 'Lack of unified hand shape drops fingers at different split-seconds.',
        fix: 'Lock your 1-3-5 fingers into a solid tripod dome before touching the keys; drop as a single unit.',
      },
    ],
    lessonSummary: [
      'A chord is 3+ notes sounding together.',
      'C Major Triad = C - E - G (fingers 1 - 3 - 5).',
      'F Major = F - A - C; G Major = G - B - D.',
    ],
    diagramKeybed: {
      highlightKeys: ['C4', 'E4', 'G4'],
      highlightFingers: [
        { key: 'C4', finger: 1, hand: 'RH' },
        { key: 'E4', finger: 3, hand: 'RH' },
        { key: 'G4', finger: 5, hand: 'RH' },
      ],
      caption: 'C Major Triad: C4 (1), E4 (3), G4 (5) played simultaneously.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'The Magic of Harmony',
        narration:
          'Welcome to the Grand Piano Castle! Until now, you played one note at a time. Now, we create HARMONY by pressing three keys together like a tripod.',
        visualCues: 'Instructor forming a 1-3-5 tripod hand shape and playing a resonant C Major triad.',
        instructorPose: 'playing',
        activeKeys: ['C4', 'E4', 'G4'],
        generationPrompt: 'Close up of right hand fingers 1, 3, 5 dropping simultaneously on C4-E4-G4 with glowing golden harmonic chord waves.',
      },
    ],
    practiceSpec: {
      type: 'chords',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C4', 4, 261.63, 60, 1, 'RH', 2),
        n('E4', 4, 329.63, 64, 3, 'RH', 2),
        n('G4', 4, 392.0, 67, 5, 'RH', 2),
      ],
      passingAccuracy: 85,
      guidedSteps: [
        'Form the 1-3-5 hand shape over C4, E4, and G4.',
        'Drop your hand weight so all three notes sound at the exact same instant.',
        'Hold the chord for 2 beats, release, and repeat.',
      ],
      independentInstructions:
        'Play the C Major chord 4 times with clean simultaneous three-note resonance.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk21_1',
        question: 'Which three notes make up the foundational C Major triad?',
        options: ['C - D - E', 'C - E - G', 'C - F - A', 'D - F - A'],
        correctIndex: 1,
        explanation: 'The C Major triad is constructed from the Root (C), Major 3rd (E), and Perfect 5th (G).',
      },
    ],
  },

  pk_22: {
    id: 'pk_22',
    worldId: 'piano_world_6_castle',
    lessonNumber: 22,
    title: 'Basic Chord Practice',
    subtitle: 'Smooth Transitions between C Major, F Major & G Major',
    estimatedMinutes: 15,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Master right-hand fingering 1-3-5 and left-hand fingering 5-3-1 for block chords',
      'Execute smooth transitions from C Major (C-E-G) to F Major (F-A-C) and G Major (G-B-D)',
      'Anticipate chord movements without pausing the underlying rhythm',
    ],
    detailedTheory:
      'The true secret to professional chord playing is "anticipatory placement." As you hold chord 1, your eyes and brain are already pre-visualizing the physical shift to chord 2. In this lesson, we practice transitioning between the three foundational chords of pop, classical, and rock music: C Major (I), F Major (IV), and G Major (V).',
    importantConcepts: [
      {
        term: 'Chord Transition Cadence',
        definition: 'Moving smoothly between chords in time without rhythmic stumbling or hesitation.',
      },
      {
        term: 'Left-Hand 5-3-1 Triad',
        definition:
          'Left hand plays Root (5), 3rd (3), and 5th (1) in the bass register to provide rich harmonic grounding.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Lifting hand high off the keys between chord changes',
        reason: 'Students lift up into the air, making it harder to find the next keys.',
        fix: 'Keep your fingers grazing the key surfaces; glide sideways low across the keybed.',
      },
    ],
    lessonSummary: [
      'C Major = C-E-G; F Major = F-A-C; G Major = G-B-D.',
      'RH uses 1-3-5; LH uses 5-3-1.',
      'Glide low across keys to transition smoothly without rhythmic pauses.',
    ],
    diagramKeybed: {
      highlightKeys: ['C3', 'E3', 'G3', 'F3', 'A3', 'C4', 'G3', 'B3', 'D4'],
      caption: 'Primary chords in C Major: C (I), F (IV), G (V).',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'The Three Kings of Harmony',
        narration:
          'C Major, F Major, and G Major are the Three Kings of Harmony. With these three shapes, you can accompany thousands of songs!',
        visualCues: 'Instructor demonstrating smooth transitions between C, F, and G chords in steady time.',
        instructorPose: 'playing',
        generationPrompt: 'Overhead camera tracking smooth chord switches between C Major, F Major, and G Major on grand piano.',
      },
    ],
    practiceSpec: {
      type: 'chords',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C4', 4, 261.63, 60, 1, 'RH', 2), // C chord root
        n('E4', 4, 329.63, 64, 3, 'RH', 2),
        n('G4', 4, 392.0, 67, 5, 'RH', 2),
        n('F4', 4, 349.23, 65, 1, 'RH', 2), // F chord root
        n('A4', 4, 440.0, 69, 3, 'RH', 2),
        n('C5', 5, 523.25, 72, 5, 'RH', 2),
      ],
      passingAccuracy: 85,
      guidedSteps: [
        'Play C Major chord (C-E-G) for 2 beats.',
        'Shift your hand up to F Major (F-A-C) for 2 beats.',
        'Shift back down to C Major.',
      ],
      independentInstructions:
        'Perform the C to F chord progression in steady rhythm with clean simultaneous triad attacks.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk22_1',
        question: 'Which notes compose the F Major triad?',
        options: ['F - G - A', 'F - A - C', 'F - Bb - D', 'E - G - B'],
        correctIndex: 1,
        explanation: 'The F Major triad consists of F (root), A (major 3rd), and C (perfect 5th).',
      },
    ],
  },

  pk_23: {
    id: 'pk_23',
    worldId: 'piano_world_6_castle',
    lessonNumber: 23,
    title: 'Combining Melody and Chords',
    subtitle: 'Two-Hand Independence: Right Hand Melody + Left Hand Harmony',
    estimatedMinutes: 15,
    xpReward: 50,
    isBoss: false,
    learningObjectives: [
      'Practice hands separately first to build automatic muscle memory',
      'Play sustained left-hand root bass notes while right hand plays a melody',
      'Coordinate both hands striking together on beat 1, then right hand moving independently',
    ],
    detailedTheory:
      'Playing with both hands simultaneously is the pinnacle of beginner piano mastery. The brain must coordinate two distinct tasks: the right hand acts as the "singer" (playing the expressive moving melody), while the left hand acts as the "rhythm section" (providing solid harmonic bass roots or chords). The gold-standard method is "Hands Separately": master the right hand until you can play it while talking, master the left hand until it is automatic, then connect them slowly note-by-note.',
    importantConcepts: [
      {
        term: 'Two-Hand Independence (Bimanual Coordination)',
        definition:
          'The mental and physical ability to perform different rhythmic and melodic lines in each hand simultaneously.',
      },
      {
        term: 'Hands-Separately Practice Strategy',
        definition:
          'Perfecting each hand independently before combining them to prevent cognitive overload.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Trying to play both hands together at full speed right away',
        reason: 'Impatience causes brain freeze and erratic finger stops.',
        fix: 'Go ultra slow! Play just the first beat where both hands strike together, pause, and verify.',
      },
    ],
    lessonSummary: [
      'Right hand sings the melody; left hand grounds the harmony.',
      'Always practice hands separately before combining them.',
      'Lock beat 1 together firmly, then let the melody flow.',
    ],
    diagramKeybed: {
      highlightKeys: ['C3', 'G3', 'C4', 'E4', 'G4'],
      caption: 'Both hands united: LH bass roots C3/G3 with RH melody C4/E4/G4.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'Uniting Both Hands',
        narration:
          'The moment of truth: uniting your hands! Left hand plays the deep bass foundation; right hand sings the soaring melody. Watch how they work in harmony.',
        visualCues: 'Pianist playing left hand bass note and right hand melody together in synchronized harmony.',
        instructorPose: 'playing',
        generationPrompt: 'Wide shot of pianist performing with both hands moving in beautiful musical synergy on a grand piano.',
      },
    ],
    practiceSpec: {
      type: 'melody',
      targetBpm: 60,
      timeSignature: '4/4',
      targetNotes: [
        n('C3', 3, 130.81, 48, 5, 'LH', 2), // LH bass anchor
        n('C4', 4, 261.63, 60, 1, 'RH', 1), // RH melody starts
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('G4', 4, 392.0, 67, 5, 'RH', 2),
        n('G3', 3, 196.0, 55, 1, 'LH', 2), // LH shifts to G
        n('F4', 4, 349.23, 65, 4, 'RH', 1),
        n('D4', 4, 293.66, 62, 2, 'RH', 1),
        n('C4', 4, 261.63, 60, 1, 'RH', 2), // Resolution
      ],
      passingAccuracy: 85,
      guidedSteps: [
        'Step 1: Practice the right hand melody alone (C4-E4-G4-F4-D4-C4).',
        'Step 2: Practice the left hand bass notes alone (C3 for 4 beats, G3 for 4 beats).',
        'Step 3: Combine hands slowly: On beat 1, strike C3 (LH) and C4 (RH) at the exact same instant!',
      ],
      independentInstructions:
        'Perform the two-handed introductory arrangement with steady tempo and balanced dynamic volume between hands.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk23_1',
        question: 'What is the most effective practice strategy when learning a piece with both hands?',
        options: [
          'Play as fast as possible with both hands immediately',
          'Practice each hand separately until confident before combining them slowly',
          'Only play with your dominant hand',
          'Skip the left hand entirely',
        ],
        correctIndex: 1,
        explanation: 'Practicing hands separately establishes solid muscle memory so the brain is not overwhelmed when combining them.',
      },
    ],
  },

  pk_24: {
    id: 'pk_24',
    worldId: 'piano_world_6_castle',
    lessonNumber: 24,
    title: 'First Piano Performance',
    subtitle: 'The Grand Recital: Combining Melody, Harmony, Rhythm & Dynamics',
    estimatedMinutes: 20,
    xpReward: 250,
    isBoss: true,
    bossTitle: 'King of Keys: Two-Handed Graduation Grand Recital',
    learningObjectives: [
      'Integrate all 24 curriculum skills: posture, 5-finger technique, reading, rhythm, scales, chords, and both-hand coordination',
      'Perform the full graduation beginner piano recital piece from start to finish',
      'Conquer the Final Boss Challenge and unlock the Beginner Piano Completion Badge',
    ],
    detailedTheory:
      'This is your graduation moment! In this capstone performance, you synthesize every single principle you have learned throughout Piano Kingdom: the ergonomic posture of World 2, the note-reading clarity of World 3, the metric heartbeat of World 4, the lyrical phrasing of World 5, and the harmonic chord foundation of World 6. Take a deep breath, center your hands, and share your music with the world!',
    importantConcepts: [
      {
        term: 'Grand Recital Performance',
        definition:
          'A complete musical presentation executing melody, harmonic accompaniment, steady pulse, and dynamic expression without stopping.',
      },
      {
        term: 'Performance Mindset',
        definition:
          'Maintaining mental focus, recovering gracefully from tiny slips, and communicating the emotional spirit of the music.',
      },
      {
        term: 'Beginner Piano Graduate',
        definition: 'Official certification of completing all 24 foundational Piano Kingdom masterclasses.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Stopping and restarting when a tiny mistake occurs during performance',
        reason: 'Practice mindset vs performance mindset.',
        fix: 'In performance, never stop! Keep the beat flowing and resolve smoothly into the next measure.',
      },
    ],
    lessonSummary: [
      'You have mastered 24 foundational piano lessons across 6 musical worlds.',
      'You read notes, coordinate both hands, and play with metric pulse and harmony.',
      'Welcome to the family of pianists!',
    ],
    diagramKeybed: {
      highlightKeys: ['C3', 'E3', 'G3', 'C4', 'E4', 'G4', 'C5'],
      caption: 'The Grand Recital keybed: Full two-handed graduation arrangement.',
    },
    videoGenerationStatus: 'awaiting_generation',
    videoScenes: [
      {
        sceneNumber: 1,
        title: 'Your Moment on Stage',
        narration:
          'Welcome to the Grand Piano Castle stage! Look how far you have come—from exploring your very first key to playing with both hands. Today, you graduate as a real pianist!',
        visualCues: 'Grand concert hall spotlight illuminating the grand piano, instructor applauding warmly.',
        instructorPose: 'celebrating',
        generationPrompt: 'Magnificent concert hall with spotlight beam shining down on a Steinway grand piano, warm applause atmosphere, 16:9 4K.',
      },
      {
        sceneNumber: 2,
        title: 'Instructor Recital Demonstration',
        narration:
          'Here is the complete graduation recital piece. Listen to how the left-hand chords support the soaring right-hand melody.',
        visualCues: 'Full performance of the graduation piece with dual camera angles and note visualization.',
        instructorPose: 'playing',
        generationPrompt: 'Pianist delivering an inspired concert performance on grand piano with elegant fluid hand choreography.',
      },
      {
        sceneNumber: 3,
        title: 'Graduation Blessing & Next Journey',
        narration:
          'Now take your seat at the piano, play your heart out, and claim your Beginner Piano Kingdom Master Badge!',
        visualCues: 'Instructor smiling with glowing golden graduation trophy and music laurels.',
        instructorPose: 'celebrating',
        generationPrompt: 'Smiling music instructor holding a sparkling golden trophy with floating musical notes and banner "Piano Kingdom Master".',
      },
    ],
    practiceSpec: {
      type: 'recital',
      targetBpm: 65,
      timeSignature: '4/4',
      targetNotes: [
        // Measure 1: C Major chord + melody
        n('C3', 3, 130.81, 48, 5, 'LH', 2),
        n('C4', 4, 261.63, 60, 1, 'RH', 1),
        n('E4', 4, 329.63, 64, 3, 'RH', 1),
        n('G4', 4, 392.0, 67, 5, 'RH', 2),

        // Measure 2: F Major chord + melody
        n('F3', 3, 174.61, 53, 4, 'LH', 2),
        n('A4', 4, 440.0, 69, 3, 'RH', 1),
        n('G4', 4, 392.0, 67, 2, 'RH', 1),
        n('F4', 4, 349.23, 65, 1, 'RH', 2),

        // Measure 3: G Major chord + melody
        n('G3', 3, 196.0, 55, 1, 'LH', 2),
        n('B4', 4, 493.88, 71, 4, 'RH', 1),
        n('D4', 4, 293.66, 62, 2, 'RH', 1),

        // Measure 4: Grand Resolution on C
        n('C3', 3, 130.81, 48, 5, 'LH', 4),
        n('C4', 4, 261.63, 60, 1, 'RH', 4),
      ],
      passingAccuracy: 90,
      guidedSteps: [
        'Measure 1: Left hand plays low C3 while right hand plays C4-E4-G4.',
        'Measure 2: Left hand shifts to F3 while right hand sings A4-G4-F4.',
        'Measure 3: Left hand shifts to G3 while right hand plays B4-D4.',
        'Measure 4: Grand resolution: Both hands strike C together and sustain for 4 full beats!',
      ],
      independentInstructions:
        'Deliver your final graduation piano performance. Play with both hands in steady tempo, recording your performance to earn your Beginner Piano Master Badge.',
    },
    assessmentQuiz: [
      {
        id: 'q_pk24_1',
        question: 'What is the most crucial mindset when performing on stage or in a recital?',
        options: [
          'Stop immediately if you make any mistake',
          'Keep your steady pulse and musical expression flowing without stopping',
          'Look only at your shoes',
          'Play as quietly as possible so nobody hears mistakes',
        ],
        correctIndex: 1,
        explanation: 'In performance, the priority is maintaining the musical flow and communicating expression without stopping.',
      },
      {
        id: 'q_pk24_2',
        question: 'Which of the following elements makes up a complete, professional piano performance?',
        options: [
          'Correct notes only',
          'Correct notes, accurate rhythm, ergonomic posture, and expressive dynamics working together',
          'Playing fast and loud exclusively',
          'Only playing with the right hand',
        ],
        correctIndex: 1,
        explanation: 'True musicianship combines pitch accuracy, metric rhythm, physical ergonomics, and expressive dynamics.',
      },
    ],
  },
};

export const getAllPianoKingdomLessons = (): PianoLesson[] => {
  return Object.values(PIANO_KINGDOM_LESSONS).sort((a, b) => a.lessonNumber - b.lessonNumber);
};

export const getPianoKingdomLessonsByWorld = (worldId: PianoWorldId): PianoLesson[] => {
  return getAllPianoKingdomLessons().filter((l) => l.worldId === worldId);
};

export const getPianoKingdomLessonById = (lessonId: string): PianoLesson | undefined => {
  return PIANO_KINGDOM_LESSONS[lessonId as PianoLessonId];
};

export const getNextPianoKingdomLesson = (currentId: PianoLessonId): PianoLesson | undefined => {
  const all = getAllPianoKingdomLessons();
  const currentIndex = all.findIndex((l) => l.id === currentId);
  if (currentIndex >= 0 && currentIndex < all.length - 1) {
    return all[currentIndex + 1];
  }
  return undefined;
};
