/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicalKingdomConfig } from '../../types/kingdomAdventure';

export const PIANO_KINGDOM_CONFIG: MusicalKingdomConfig = {
  id: 'piano_kingdom',
  instrument: 'keyboard',
  name: 'Piano Kingdom',
  tagline: 'The Musical Flower Kingdom',
  subtitle:
    'Master the 88 acoustic keys, hand arches, reading the grand staff, expressive pedaling, counterpoint, and royal concert performance.',
  mentor: 'vibe',
  mentorName: 'Vibe',
  mentorTitle: 'Keyboard & Piano AI Mentor',
  palette: {
    primary: '#F9C30C', // Primary yellow
    secondary: '#DE85B9', // Pink
    accent: '#6792E0', // Blue
    dark: '#886196', // Purple
    light: '#F68586', // Coral
    highlight: '#7EA758', // Green
    pathColor: '#F9C30C',
    streamColor: '#6792E0',
    groundColors: ['#7EA758', '#5b823e', '#3f5c29'],
    officialHexes: {
      primaryYellow: '#F9C30C',
      coral: '#F68586',
      pink: '#DE85B9',
      purple: '#886196',
      blue: '#6792E0',
      green: '#7EA758',
    },
  },
  regions: [
    {
      regionNumber: 1,
      id: 'piano_region_1',
      name: 'Piano Garden',
      subtitle: 'Meet Your Piano',
      description: 'Discover acoustic key hammers, 2 and 3 black key patterns, and Middle C navigation.',
      icon: '🌸',
      accentColor: '#7EA758',
      bossTitle: 'Garden Guardian: Keyboard Geography Challenge',
      bossSkill: 'Instant Visual Keyboard Landmark Recognition',
      targetY: 3920,
      lessonIds: ['pk_01', 'pk_02', 'pk_03', 'pk_04'],
    },
    {
      regionNumber: 2,
      id: 'piano_region_2',
      name: 'Finger Forest',
      subtitle: 'Meet Your Fingers',
      description: 'Master natural curved hand domes, ergonomic posture, and 1-to-5 finger dexterity.',
      icon: '🌲',
      accentColor: '#886196',
      bossTitle: 'Forest Titan: Both-Hand Five-Finger Coordination',
      bossSkill: 'Bimanual Five-Finger Independence & Legato Weight Transfer',
      targetY: 3480,
      lessonIds: ['pk_05', 'pk_06', 'pk_07', 'pk_08'],
    },
    {
      regionNumber: 3,
      id: 'piano_region_3',
      name: 'Melody Mountains',
      subtitle: 'Discover Musical Notes',
      description: 'Decode the Treble Clef, Bass Clef, ledger lines, and Grand Staff navigation.',
      icon: '🏔️',
      accentColor: '#6792E0',
      bossTitle: 'Mountain Sphinx: Grand Staff Sight-Reading Gauntlet',
      bossSkill: 'Instant Staff-to-Keyboard Spatial Mapping',
      targetY: 3040,
      lessonIds: ['pk_09', 'pk_10', 'pk_11', 'pk_12'],
    },
    {
      regionNumber: 4,
      id: 'piano_region_4',
      name: 'Rhythm River',
      subtitle: 'Rhythm and Timing',
      description: 'Internalize steady beat, whole/half/quarter notes, rests, and metronome discipline.',
      icon: '🌊',
      accentColor: '#F9C30C',
      bossTitle: 'River Siren: Metronome Precision Mastery',
      bossSkill: 'Subdivided Rhythm Precision & Unwavering Steady Pulse',
      targetY: 2600,
      lessonIds: ['pk_13', 'pk_14', 'pk_15', 'pk_16'],
    },
    {
      regionNumber: 5,
      id: 'piano_region_5',
      name: 'Harmony Meadows',
      subtitle: 'Your First Melodies',
      description: 'Play the C Major scale, finger thumb-tucks, note sequences, and Ode to Joy.',
      icon: '🌾',
      accentColor: '#DE85B9',
      bossTitle: 'Meadow Muse: Fluent Melody Performance Test',
      bossSkill: 'Expressive Phrasing, Dynamic Weight & Consistent Tempo',
      targetY: 2160,
      lessonIds: ['pk_17', 'pk_18', 'pk_19', 'pk_20'],
    },
    {
      regionNumber: 6,
      id: 'piano_region_6',
      name: 'Grand Piano Castle',
      subtitle: 'First Piano Performance',
      description: 'Combine left-hand chord harmonies with right-hand melodies for your Act II milestone recital.',
      icon: '👑',
      accentColor: '#F68586',
      bossTitle: 'Grand Sovereign: Full Recital Showcase',
      bossSkill: 'Complete Bimanual Performance & Dynamic Musicality',
      targetY: 1720,
      lessonIds: ['pk_21', 'pk_22', 'pk_23', 'pk_24'],
    },
    {
      regionNumber: 7,
      id: 'piano_region_7',
      name: 'Romantic Terrace',
      subtitle: 'Pedaling, Inversions & Expression',
      description: 'Unlock syncopated damper pedaling, smooth voice-leading inversions, flowing two-octave arpeggios, and singing Romantic phrasing.',
      icon: '🌹',
      accentColor: '#DE85B9',
      bossTitle: 'Romantic Virtuoso: Expressive Phrasing & Dynamic Voicing',
      bossSkill: 'Syncopated Legato Pedaling & Cantabile Melody Voicing',
      targetY: 1280,
      lessonIds: ['pk_25', 'pk_26', 'pk_27', 'pk_28'],
    },
    {
      regionNumber: 8,
      id: 'piano_region_8',
      name: 'Counterpoint Citadel',
      subtitle: 'Minor Modes, Accompaniment & Polyphony',
      description: 'Command harmonic and melodic minor scales, Alberti bass patterns, 3-against-2 polyrhythms, and Baroque two-voice counterpoint.',
      icon: '🏛️',
      accentColor: '#6792E0',
      bossTitle: 'Counterpoint Master: Baroque Two-Voice Independence',
      bossSkill: 'Independent Polyphonic Articulation & Rhythmic Precision',
      targetY: 840,
      lessonIds: ['pk_29', 'pk_30', 'pk_31', 'pk_32'],
    },
    {
      regionNumber: 9,
      id: 'piano_region_9',
      name: 'Royal Concert Conservatory',
      subtitle: 'Jazz Voicings, Sight-Reading & Grand Recital',
      description: 'Master seventh-chord comping, fluent sight-reading across key signatures, stage memory, and the Final Piano Mastery Assessment.',
      icon: '🎼',
      accentColor: '#F9C30C',
      bossTitle: 'Grand Kingdom Laureate: Final Piano Mastery Recital',
      bossSkill: 'Complete Concert Artistry, Sight-Reading & Repertoire Mastery',
      targetY: 360,
      lessonIds: ['pk_33', 'pk_34', 'pk_35', 'pk_36'],
    },
  ],
  lessons: [
    // =========================================================================
    // ACT I · BEGINNER (Lessons 1–12 · Regions 1–3)
    // =========================================================================
    {
      id: 'pk_01',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 1,
      regionNumber: 1,
      regionName: 'Piano Garden',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'The Keyboard and Finding C',
      subtitle: 'White & Black Key Groups (2s & 3s) and Every C',
      durationMinutes: 10,
      xpReward: 100,
      isBoss: false,
      concept: 'C sits immediately left of a two-black-key group; F sits immediately left of three black keys',
      mentorDialogue:
        "Welcome to Piano Kingdom! I'm Vibe. Black keys come in groups of two and three — find every C just left of two black keys!",
      practiceTarget: 'Find every C on the keyboard without help',
      targetBpm: 60,
      passingAccuracy: 70,
      pedagogy: {
        learningObjective:
          'Explain how depressing a piano key launches a felt hammer against strings (or triggers velocity sensors on a digital piano) and distinguish soft versus loud key velocity.',
        stepByStepExplanation: [
          'Inspect the full 88-key layout: 52 white natural keys and 36 raised black accidental keys arranged in repeating octaves.',
          'Press a single white key slowly to the keybed and listen to the gentle piano (p) tone produced by lower hammer speed.',
          'Press the same key with brisk, controlled arm drop and notice the resonant forte (f) tone without slapping the key surface.',
          'Hold a key down until the sound fades naturally, then lift cleanly to hear the damper stop the vibration immediately.',
        ],
        instrumentDemonstration:
          'Vibe plays C4 at pianissimo, mezzo-forte, and fortissimo on the interactive piano keyboard while highlighting keybed release and acoustic string decay.',
        practicalExercise:
          'Play four slow whole-note presses on any comfortable middle-register white key: two gentle (p) and two resonant (f), listening to the full 4-beat decay on each.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Poking keys with stiff straight fingers from high above the key surface.',
            correction: 'Rest the fingertip directly on the key before pressing down smoothly with relaxed arm weight.',
          },
          {
            mistake: 'Releasing the key instantly so the note sounds chopped off.',
            correction: 'Keep the key depressed cleanly to the bottom of the keybed for the full count of 4 beats.',
          },
        ],
        guidedPractice:
          'Follow Vibe through 8 alternating soft-and-loud key drops at 60 BPM, matching the animated velocity meter in the Piano Garden.',
        independentPractice:
          'Explore three registers (low, middle, high) for 3 minutes, producing one clean soft note and one clear loud note in each register without harsh banging.',
        shortAssessment:
          'Trigger 6 prompted velocity targets (3 soft, 3 medium-loud) on middle-register keys while holding each note for at least 2 beats.',
        completionCriteria:
          'Achieve at least 70% accuracy on dynamic touch control and clean damper release at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_02',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 2,
      regionNumber: 1,
      regionName: 'Piano Garden',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'Middle C and Octaves',
      subtitle: 'Low C · Middle C · High C Octave Spacing',
      durationMinutes: 10,
      xpReward: 120,
      isBoss: false,
      concept: 'Middle C anchors the center of the piano; octaves repeat the same pitch higher and lower',
      mentorDialogue:
        'Middle C is your home base! Play Middle C, then jump one octave above and one octave below.',
      practiceTarget: 'Play Middle C, then the C one octave above and one octave below',
      targetBpm: 60,
      passingAccuracy: 70,
      pedagogy: {
        learningObjective:
          'Reliably navigate pitch direction (left = lower, right = higher) and distinguish low bass, middle singing, and high treble keyboard registers.',
        stepByStepExplanation: [
          'Sit centered at the keyboard so your torso aligns with the middle register.',
          'Use your right hand to walk up white keys toward the right edge, hearing frequencies rise step by step.',
          'Use your left hand to step downward toward the left edge, feeling the warmer, heavier bass resonance.',
          'Compare adjacent white and black keys to hear how every raised black key sits half a step between its white neighbors.',
        ],
        instrumentDemonstration:
          'Vibe plays a low C2 rumble, a warm C4 middle tone, and a sparkling C6 treble chime, lighting up the directional arrows left-to-right.',
        practicalExercise:
          'Perform a 3-register call-and-response: play 4 ascending steps in the middle register, 4 descending steps in the bass, and 4 bright steps in the upper treble.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Confusing "up" with physically lifting the hand upward instead of moving rightward on the keys.',
            correction: 'Always pair the word "higher/up" with rightward keyboard motion and "lower/down" with leftward motion.',
          },
          {
            mistake: 'Leaning the whole torso off balance instead of shifting arm position smoothly.',
            correction: 'Keep sitting bones grounded on the bench and let the shoulders glide gently as arms reach outer registers.',
          },
        ],
        guidedPractice:
          'Respond to Vibe’s audio cues ("higher", "lower", "middle") by pressing a matching register key within 2 beats at 60 BPM.',
        independentPractice:
          'Close your eyes briefly, touch a key in the bass, middle, and treble zones, and sing or hum whether the next key you press will be higher or lower.',
        shortAssessment:
          'Identify and play 8 consecutive pitch-direction prompts (ascending step, descending step, bass register, treble register).',
        completionCriteria:
          'Score at least 70% accuracy distinguishing high, middle, and low registers and pitch direction at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_03',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 3,
      regionNumber: 1,
      regionName: 'Piano Garden',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'Finger Numbers and Hand Position',
      subtitle: 'Fingers 1–5, Curved Hand Shape & Level Wrists',
      durationMinutes: 12,
      xpReward: 130,
      isBoss: false,
      concept: '1=Thumb, 2=Index, 3=Middle, 4=Ring, 5=Pinky on C–D–E–F–G with curved fingers',
      mentorDialogue:
        'Curve your fingers gently with level wrists and relaxed shoulders. Play C–D–E–F–G with fingers 1–5!',
      practiceTarget: 'Play C–D–E–F–G with the correct fingers in each hand',
      targetBpm: 60,
      passingAccuracy: 75,
      pedagogy: {
        learningObjective:
          'Use alternating groups of two and three black keys as tactile and visual anchors to orient both hands anywhere on the keyboard.',
        stepByStepExplanation: [
          'Scan the keyboard from left to right and spot the repeating pattern: 2 black keys, a white-key gap, then 3 black keys.',
          'Place fingers 2 and 3 gently on top of a 2-black-key group (C# and D#) and press them together.',
          'Place fingers 2, 3, and 4 on the neighboring 3-black-key group (F#, G#, A#) and feel the slightly wider finger span.',
          'Glide across two octaves alternating left-hand 2-groups and right-hand 3-groups without looking away from the key groupings.',
        ],
        instrumentDemonstration:
          'Vibe illuminates every 2-black-key cluster in gold and every 3-black-key cluster in coral while playing a pentatonic melody across octaves.',
        practicalExercise:
          'Play every 2-black-key group from C#3 to D#5 ascending with fingers 2-3, then descend playing every 3-black-key group with fingers 2-3-4 at 60 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Slipping off the narrower black keys because fingertips strike the very front edge.',
            correction: 'Move the hand slightly deeper onto the keyboard so curved pads land squarely in the center of the black keys.',
          },
          {
            mistake: 'Using only the index finger to peck each black key one by one.',
            correction: 'Group fingers 2-3 for twin clusters and 2-3-4 for triplet clusters so your hand memorizes the physical spacing.',
          },
        ],
        guidedPractice:
          'Mirror Vibe’s rhythmic black-key pattern (twin-twin-triplet-rest) across two octaves with a steady 60 BPM pulse.',
        independentPractice:
          'Practice tactile landmark finding: rest hands lightly on the keys, locate a 2-black-key group by touch alone, then jump one octave higher to the next 2-group.',
        shortAssessment:
          'Accurately strike 10 randomized black-key group targets (low 2-group, middle 3-group, high 2-group) on the beat.',
        completionCriteria:
          'Complete the alternating 2-black and 3-black cluster pattern with at least 75% timing and note accuracy at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_04',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 4,
      regionNumber: 1,
      regionName: 'Piano Garden',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'The Steady Beat and Note Values',
      subtitle: 'Whole (4), Half (2) & Quarter (1) Note Rhythms',
      durationMinutes: 15,
      xpReward: 150,
      isBoss: true,
      bossTitle: 'Garden Guardian: Steady Beat Challenge',
      concept: 'Count evenly 1–2–3–4 across quarter (1 beat), half (2 beats), and whole (4 beats) notes',
      mentorDialogue:
        'Garden Boss! Count aloud "1 – 2 – 3 – 4" and play your steady beat rhythm evenly on Middle C!',
      practiceTarget: 'Clap and play a four-beat rhythm evenly',
      targetBpm: 60,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Instantly locate Middle C (C4) and every other C on the keyboard using the 2-black-key visual landmark without counting up from the bottom.',
        stepByStepExplanation: [
          'Find the piano brand logo (or center of your keyboard) and locate the 2-black-key group closest to your belly button.',
          'Drop directly down to the white key immediately to the left of those two black keys — that key is Middle C (C4).',
          'Check every other 2-black-key group across the keyboard: the white key immediately to its left is always another C (C3, C5, C6).',
          'Alternate tapping C4 with right thumb (1) and left thumb (1), then leap to C3 and C5 before returning cleanly to Middle C.',
        ],
        instrumentDemonstration:
          'Vibe strikes C4 with a golden chime, then plays octave jumps C3 -> C4 -> C5 -> C4 to lock in both the visual landmark and the tonic pitch.',
        practicalExercise:
          'Garden Guardian Drill: Start with hands in your lap, lift on beat 1, land squarely on C4 on beat 2, leap to C5 on beat 3, and return to C4 on beat 4 for 8 continuous bars.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Landing on F (to the left of 3 black keys) instead of C (to the left of 2 black keys).',
            correction: 'Count the black cluster first: 2 black keys always points to C; 3 black keys always points to F.',
          },
          {
            mistake: 'Searching by counting white keys from the far left end of the keyboard.',
            correction: 'Train instant landmark sight: lock eyes directly onto the center 2-black-key pair and slide left to C4.',
          },
        ],
        guidedPractice:
          'Play Vibe’s Boss call-and-response across C3, C4, C5, and black-key clusters while maintaining a calm 60 BPM tempo.',
        independentPractice:
          'Perform 10 "lap-to-Middle-C" accuracy resets in a row; restart the count if you accidentally touch B or D.',
        shortAssessment:
          'Garden Guardian Boss Check: Locate C4, C3, C5, and surrounding 2/3 black-key landmarks across 12 timed prompts.',
        completionCriteria:
          'Pass the Garden Guardian Geography Boss with at least 85% accuracy at 60 BPM and zero F/C landmark mix-ups.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_05',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 5,
      regionNumber: 2,
      regionName: 'Finger Forest',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'Your First Right-Hand Melody',
      subtitle: 'Five-Note Melody & Mary Had a Little Lamb (RH)',
      durationMinutes: 12,
      xpReward: 160,
      isBoss: false,
      concept: 'Right hand C–D–E–F–G–F–E–D–C (1–2–3–4–5–4–3–2–1) and E–D–C–D–E–E–E (3–2–1–2–3–3–3)',
      mentorDialogue:
        'Step into Finger Forest! Keep your right thumb on Middle C and play your first song melody.',
      practiceTarget: 'Play a short melody with the right hand, using correct fingers',
      targetBpm: 60,
      passingAccuracy: 70,
      pedagogy: {
        learningObjective:
          'Establish tension-free piano ergonomics with balanced bench distance, level forearms, relaxed shoulders, and grounded feet.',
        stepByStepExplanation: [
          'Sit on the front half of the bench directly facing Middle C so your thighs can pivot freely toward treble and bass.',
          'Adjust bench height so your elbows sit just slightly above the white key plane and forearms rest parallel to the floor.',
          'Set bench distance so your upper arms hang naturally forward from relaxed shoulders without jamming elbows into your ribs.',
          'Plant both feet flat on the floor (or a footstool) to anchor your core and allow smooth arm weight transfer into the keys.',
        ],
        instrumentDemonstration:
          'Vibe walks through the 4-point posture check (feet, spine, shoulders, level wrists) while playing slow sustained C4-G4-C5 drops.',
        practicalExercise:
          'Play 8 slow whole-note arm drops on C4 and C3, pausing on beat 3 of each bar to mentally release shoulder, jaw, and wrist tension.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Sitting too close to the keys so elbows tuck behind the torso and wrists bend sharply.',
            correction: 'Scoot the bench back until a closed fist barely reaches the fallboard with elbows comfortably in front of the ribs.',
          },
          {
            mistake: 'Hunching shoulders upward whenever preparing to press a note.',
            correction: 'Exhale and let the elbows feel heavy like pendulums before lowering the hand onto the keys.',
          },
        ],
        guidedPractice:
          'Complete Vibe’s 4-bar breathing and arm-weight drop sequence at 60 BPM, keeping wrists level with the white keys.',
        independentPractice:
          'Before every practice session this week, run the 15-second posture checklist in front of a mirror or phone camera before playing a single scale.',
        shortAssessment:
          'Play 8 even sustained notes across C3, C4, and G4 with consistent tone volume (no harsh accents from collapsed wrists).',
        completionCriteria:
          'Maintain even velocity and steady whole-note timing with at least 70% accuracy at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_06',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 6,
      regionNumber: 2,
      regionName: 'Finger Forest',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'Left-Hand Basics',
      subtitle: 'Bass C3 Position · Fingers 5–4–3–2–1–2–3–4–5',
      durationMinutes: 12,
      xpReward: 170,
      isBoss: false,
      concept: 'Left-hand five-finger pattern C–D–E–F–G–F–E–D–C starting pinky 5 on low C',
      mentorDialogue:
        'Start with your left pinky on low C! Play slowly and keep your left wrist calm and relaxed.',
      practiceTarget: 'Play the five-finger pattern comfortably with the left hand alone',
      targetBpm: 60,
      passingAccuracy: 75,
      pedagogy: {
        learningObjective:
          'Memorize piano finger numbering (1=thumb through 5=pinky on both hands) and maintain a naturally arched bridge across the palm while playing.',
        stepByStepExplanation: [
          'Drop both hands naturally to your sides, observe their relaxed curved shape, and lift that exact shape onto the keyboard.',
          'Assign symmetrical numbers to both hands: thumbs are 1, index fingers 2, middle 3, ring 4, and pinkies 5.',
          'Align the outer side edge of thumb 1 and the fleshy pads of curved fingers 2-3-4-5 over five neighboring white keys.',
          'Tap one finger number at a time while keeping the non-playing fingertips resting lightly on their keys without flying upward.',
        ],
        instrumentDemonstration:
          'Vibe calls out finger numbers 1-5 on right and left hands while lighting up the matching keys C4-G4 and C3-G3 in sync.',
        practicalExercise:
          'Finger Number Isolation: Play RH 1-2-3-4-5-4-3-2-1 on C4-G4, then LH 1-2-3-4-5-4-3-2-1 starting thumb on G3 moving down to C3.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Letting the first joint near the fingernail buckle inward ("double-jointed collapse").',
            correction: 'Keep fingernails trimmed short and imagine holding a small tennis ball or soap bubble under the palm bridge.',
          },
          {
            mistake: 'Playing with the thumb hanging completely off the front edge of the keyboard.',
            correction: 'Slide the hand slightly forward so the side corner of the thumb rests naturally on the white key.',
          },
        ],
        guidedPractice:
          'Follow Vibe’s randomized finger-number callouts (e.g., RH 3, LH 2, RH 5, LH 4) at 60 BPM without lifting idle fingers.',
        independentPractice:
          'Tap 1-3-5-3-1 and 1-2-4-5-4-2-1 on a tabletop and then on the keyboard for 4 minutes, checking that the wrist stays level.',
        shortAssessment:
          'Execute 12 prompted finger-number presses across both hands with clean single-note separation.',
        completionCriteria:
          'Achieve at least 75% accuracy on finger-number recall and clean individual keystrokes at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_07',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 7,
      regionNumber: 2,
      regionName: 'Finger Forest',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'Reading Music – Treble and Bass Clef',
      subtitle: 'Treble (RH), Bass (LH) & C–D–E–F–G on the Staff',
      durationMinutes: 14,
      xpReward: 180,
      isBoss: false,
      concept: 'Treble clef guides Right Hand, Bass clef guides Left Hand; Middle C bridges both staffs',
      mentorDialogue:
        'See how each line and space on the staff connects straight to Middle C, D, E, F, and G!',
      practiceTarget: 'Identify Middle C, D, E, F, and G on the staff',
      targetBpm: 60,
      passingAccuracy: 75,
      pedagogy: {
        learningObjective:
          'Perform smooth legato five-finger pentascale passages (C4-D4-E4-F4-G4) in the right hand with even volume and connected weight transfer.',
        stepByStepExplanation: [
          'Position the right hand in C Position: 1 on C4, 2 on D4, 3 on E4, 4 on F4, and 5 on G4.',
          'Depress C4 with finger 1, then roll arm weight smoothly into finger 2 on D4, releasing C4 at the exact instant D4 speaks.',
          'Continue smoothly up through E4, F4, and G4, slightly rolling the forearm rightward to support the shorter pinky (finger 5).',
          'Reverse smoothly down G4-F4-E4-D4-C4 without letting two neighboring notes smear together or leave choppy silence.',
        ],
        instrumentDemonstration:
          'Vibe performs C4-D4-E4-F4-G4-F4-E4-D4-C4 legato at 60 BPM, contrasting smooth connected footsteps against choppy disconnected staccato.',
        practicalExercise:
          'Play 4 continuous cycles of C4-D4-E4-F4-G4-F4-E4-D4-C4 in steady quarter notes, finishing with a 4-beat whole note on C4.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Holding C4 down while D4 and E4 are struck, creating muddy overlapping dissonance.',
            correction: 'Imagine walking on a tightrope: lift the back foot the instant your front foot touches the next key.',
          },
          {
            mistake: 'Collapsing the pinky flat on its side when playing G4.',
            correction: 'Slightly align the wrist behind finger 5 so the pinky stands tall on its fingertip pad.',
          },
        ],
        guidedPractice:
          'Play along with Vibe’s 4-bar legato track at 60 BPM, keeping every note evenly balanced in loudness.',
        independentPractice:
          'Repeat the ascending/descending pentascale 5 times legato, then 3 times starting soft (p) and growing to medium-loud (mf) at G4.',
        shortAssessment:
          'Play two unbroken cycles of the RH C-D-E-F-G-F-E-D-C pentascale with zero overlapping blurs or missed notes.',
        completionCriteria:
          'Complete the right-hand five-finger legato sequence with at least 75% timing and note accuracy at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_08',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 8,
      regionNumber: 2,
      regionName: 'Finger Forest',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'Major Scales – C Major',
      subtitle: 'W–W–H–W–W–W–H Formula & Thumb Crossing (RH/LH)',
      durationMinutes: 15,
      xpReward: 200,
      isBoss: true,
      bossTitle: 'Forest Titan: C Major One-Octave Scale',
      concept: 'C D E F G A B C: RH 1–2–3–1–2–3–4–5 · LH 5–4–3–2–1–3–2–1',
      mentorDialogue:
        'Forest Titan challenge! Tuck your thumb smoothly on F in the right hand, and cross finger 3 over in the left!',
      practiceTarget: 'Play one octave of C major, hands separately',
      targetBpm: 60,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Master left-hand five-finger C3–G3 legato control (fingers 5-4-3-2-1) and synchronize both hands in parallel and contrary motion.',
        stepByStepExplanation: [
          'Place the left hand in Bass C Position: pinky 5 on C3, 4 on D3, 3 on E3, 2 on F3, and thumb 1 on G3.',
          'Practice LH alone ascending C3-D3-E3-F3-G3 (5-4-3-2-1), giving extra gentle support to fingers 5 and 4 so they match thumb volume.',
          'Practice contrary motion first (both thumbs start on C4/G3 moving outward symmetrically) to feel identical finger numbers working together.',
          'Combine both hands in parallel motion (LH 5 with RH 1 on C, LH 4 with RH 2 on D, up to G and back) listening for exact simultaneous attacks.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates LH alone, then parallel hands-together C-D-E-F-G-F-E-D-C at 60 BPM with synchronized key-attack markers.',
        practicalExercise:
          'Forest Titan Gauntlet: Play 2 bars LH alone (C3-G3), 2 bars RH alone (C4-G4), and 4 bars parallel hands together at 60 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Hands landing slightly flam-like (one hand striking a split-second ahead of the other).',
            correction: 'Slow down to 50 BPM and listen for a single unified ping on every beat rather than two staggered clicks.',
          },
          {
            mistake: 'Left-hand thumb thumping loudly on G3 while pinky C3 barely speaks.',
            correction: 'Lighten thumb drop height and transfer slightly more forearm weight toward the outer pinky side of the left hand.',
          },
        ],
        guidedPractice:
          'Shadow Vibe beat by beat through the parallel five-finger climb and descent, checking knuckle arches at the top of each phrase.',
        independentPractice:
          'Perform 5 flawless parallel hands-together cycles at 60 BPM; if LH 4 and RH 2 slip out of sync, isolate just D-E-F for 4 reps.',
        shortAssessment:
          'Forest Titan Boss Check: Perform 4 continuous bars of parallel hands-together C–G pentascale legato at 60 BPM.',
        completionCriteria:
          'Pass the Forest Titan Boss with at least 85% synchronized bimanual accuracy at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_09',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 9,
      regionNumber: 3,
      regionName: 'Melody Mountains',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'Your First Chords',
      subtitle: 'C Major (C–E–G), F Major (F–A–C) & G Major (G–B–D)',
      durationMinutes: 14,
      xpReward: 220,
      isBoss: false,
      concept: 'Three-note chords with RH 1–3–5 and LH 5–3–2 across C, F, and G major',
      mentorDialogue:
        'We are climbing Melody Mountains! These three chords — C, F, and G — unlock hundreds of songs.',
      practiceTarget: 'Play C, F, and G major chords cleanly with each hand',
      targetBpm: 60,
      passingAccuracy: 75,
      pedagogy: {
        learningObjective:
          'Name any white key on the piano instantly (A through G) both ascending and descending using black-key landmarks rather than counting from C.',
        stepByStepExplanation: [
          'Recite the 7-letter musical alphabet forward (A-B-C-D-E-F-G) and backward (G-F-E-D-C-B-A) until both directions feel effortless.',
          'Anchor the 2-black-key group: C is immediately left, D sits snugly in the middle ("Dog in the doghouse"), and E sits immediately right.',
          'Anchor the 3-black-key group: F sits immediately left, G and A occupy the two interior keys, and B sits immediately right.',
          'Test random white keys across three octaves by identifying the nearest black-key group first and calling out the letter aloud before playing.',
        ],
        instrumentDemonstration:
          'Vibe highlights each white key across two octaves with its letter badge while playing the ascending A-to-G cycle.',
        practicalExercise:
          'Landmark Sprint: Play every D across the keyboard, then every F, then every A, then spell 3-letter words like C-A-B, B-A-G, and F-A-D-E on the keys.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Confusing G and A inside the 3-black-key group.',
            correction: 'Remember G is the left interior key (right after F) and A is the right interior key (just left of B).',
          },
          {
            mistake: 'Counting up C-D-E-F-G-A every time you need to find A.',
            correction: 'Jump straight to the 3-black-key cluster and drop between the second and third black key for instant A recognition.',
          },
        ],
        guidedPractice:
          'Respond to Vibe’s 12 rapid letter-name prompts across middle and bass registers at 60 BPM.',
        independentPractice:
          'Spell five musical words (B-E-D, C-A-G-E, F-A-C-E, D-A-D, E-G-G) in two different octaves, saying every letter out loud.',
        shortAssessment:
          'Identify and play 14 randomized white-key letter names (A–G) across octaves 3 and 4 without hesitation.',
        completionCriteria:
          'Achieve at least 75% accuracy naming and locating all seven natural white keys at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_10',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 10,
      regionNumber: 3,
      regionName: 'Melody Mountains',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'Both Hands Together',
      subtitle: 'Two-Hand Coordination, Twinkle & Ode to Joy',
      durationMinutes: 16,
      xpReward: 250,
      isBoss: false,
      concept: 'Combine LH C–G bass pulse with RH C–D–E–F–G–F–E–D melody, then play a complete beginner piece',
      mentorDialogue:
        'Master both hands separately first, then combine slowly! Celebrate with Twinkle Twinkle or Ode to Joy.',
      practiceTarget: 'Play a short piece with both hands, slowly and steadily',
      targetBpm: 60,
      passingAccuracy: 75,
      pedagogy: {
        learningObjective:
          'Read treble-clef lines (E4-G4-B4-D5-F5), spaces (F4-A4-C5-E5), and C4–G4 step/skip patterns directly onto the right-hand keyboard keys.',
        stepByStepExplanation: [
          'Trace the five horizontal lines and four spaces of the musical staff from bottom (line 1) to top (line 5).',
          'Locate the Treble (G) Clef spiral wrapping squarely around line 2, locking in G4 as your primary treble landmark.',
          'Map the five lines using Every Good Boy Does Fine (E-G-B-D-F) and the four spaces spelling F-A-C-E.',
          'Read stepwise line-to-space-to-line contours starting from ledger-line Middle C4 up through D4, E4, F4, and G4.',
        ],
        instrumentDemonstration:
          'Vibe displays an animated treble staff synchronized with the virtual keyboard, playing C4-E4-G4 line skips and D4-F4 space steps.',
        practicalExercise:
          'Sight-read an 8-measure right-hand treble study moving through C4, D4, E4, F4, and G4 with eyes staying on the staff instead of looking down at your hand.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Reading the staff top-to-bottom instead of bottom-to-top.',
            correction: 'Always count lines 1 through 5 from the lowest line upward, matching low-to-high pitch.',
          },
          {
            mistake: 'Looking down at your fingers after every single note and losing your place on the page.',
            correction: 'Keep fingers 1-5 anchored on C4–G4 so your eyes remain glued to the treble staff while reading.',
          },
        ],
        guidedPractice:
          'Read 16 single treble-clef notes aloud with Vibe while pressing the corresponding key on beat 1 of each click.',
        independentPractice:
          'Practice reading 4 bars of treble skips (C4-E4-G4-E4-C4) and steps (C4-D4-E4-F4-G4) three times without glancing at your hand.',
        shortAssessment:
          'Sight-read a fresh 8-bar treble-clef melody spanning C4 to G4 in steady quarter notes at 60 BPM.',
        completionCriteria:
          'Read and play treble-clef notes C4–G4 with at least 75% pitch and beat accuracy at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_11',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 11,
      regionNumber: 3,
      regionName: 'Melody Mountains',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'Bass Clef',
      subtitle: 'The F Clef, Bass Lines & Left-Hand Foundation',
      durationMinutes: 14,
      xpReward: 80,
      isBoss: false,
      concept: 'Bass clef for left hand (G-B-D-F-A and A-C-E-G)',
      mentorDialogue: 'The Bass Clef dots flank the F line! Good Boys Do Fine Always.',
      practiceTarget: 'Read bass notes C3, D3, E3, F3, G3',
      targetBpm: 60,
      passingAccuracy: 75,
      pedagogy: {
        learningObjective:
          'Decode bass-clef lines (G2-B2-D3-F3-A3) and spaces (A2-C3-E3-G3), using the F3 fourth-line landmark to sight-read left-hand melodies.',
        stepByStepExplanation: [
          'Observe the Bass (F) Clef’s two dots framing the fourth line from the bottom — that anchor line is always Bass F3 (below Middle C).',
          'Map the five bass lines upward as G-B-D-F-A (Good Boys Do Fine Always) and the four spaces as A-C-E-G (All Cows Eat Grass).',
          'Position left-hand fingers 5-4-3-2-1 on C3 (space 2), D3 (line 3), E3 (space 3), F3 (line 4), and G3 (space 4).',
          'Practice reading directional intervals from F3 down to C3 and back up to G3 so bass clef feels as natural as treble clef.',
        ],
        instrumentDemonstration:
          'Vibe plays Bass F3, drops a fourth to Bass C3, and performs a rich 4-bar left-hand cello-like bassline synchronized to the bass staff.',
        practicalExercise:
          'Sight-read an 8-measure left-hand bass-clef melody using C3, D3, E3, F3, and G3 in quarter and half notes at 60 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Applying treble-clef letter names (E-G-B-D-F) to bass-clef notes by habit.',
            correction: 'Check the clef symbol at the start of every line first and lock onto the F3 dot-framed fourth line.',
          },
          {
            mistake: 'Playing bass notes an octave too high in the treble range.',
            correction: 'Verify left thumb (1) sits on G3 (the G below Middle C) and pinky (5) rests on C3.',
          },
        ],
        guidedPractice:
          'Read Vibe’s 16 bass-clef flash-notes aloud and play each note smoothly with the left hand at 60 BPM.',
        independentPractice:
          'Trace three bass-clef intervals (C3-G3 fifth, C3-E3 third, F3-D3 third) until you recognize their shapes visually without counting lines.',
        shortAssessment:
          'Sight-read an unseen 8-bar bass-clef exercise covering C3 through G3 with accurate rhythm and left-hand fingering.',
        completionCriteria:
          'Complete the bass-clef reading drill with at least 75% pitch and timing accuracy at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_12',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 12,
      regionNumber: 3,
      regionName: 'Melody Mountains',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'Reading Notes on the Grand Staff',
      subtitle: 'Connecting Treble, Bass & Middle C Ledger Line',
      durationMinutes: 16,
      xpReward: 140,
      isBoss: true,
      bossTitle: 'Mountain Sphinx: Grand Staff Sight-Reading Gauntlet',
      concept: 'Middle C as the ledger-line bridge joining treble and bass staves',
      mentorDialogue:
        'Mountain Sphinx test! Read notes across both staves without pausing the pulse!',
      practiceTarget: 'Sight-read 8-measure exercise on Grand Staff',
      targetBpm: 60,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Fluently read music across the connected Grand Staff (treble + bass linked by brace and barlines) with seamless handoffs across Middle C.',
        stepByStepExplanation: [
          'See how the brace joins the upper Treble Staff (right hand) and lower Bass Staff (left hand) into one unified 11-line system.',
          'Spot the three master guideposts: Bass F3 (fourth line below), Middle C4 (floating ledger line in the middle), and Treble G4 (second line above).',
          'Track melodies that pass smoothly from left hand (C3–G3) up through Middle C4 into right hand (C4–G4) without breaking the beat.',
          'Scan one beat ahead with your eyes so your next hand is already poised over its key before the handoff arrives.',
        ],
        instrumentDemonstration:
          'Vibe performs an 8-measure Grand Staff piece handing a flowing melody back and forth between left hand and right hand across Middle C.',
        practicalExercise:
          'Mountain Sphinx Gauntlet: Sight-read 8 continuous measures alternating 2-bar left-hand phrases (C3–G3) and 2-bar right-hand answers (C4–G4) with Middle C bridges.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Pausing for a full beat whenever the melody jumps from the bass staff to the treble staff.',
            correction: 'Keep both hands poised on the keys at all times and look ahead to the next staff half a measure early.',
          },
          {
            mistake: 'Confusing Bass C4 (ledger line above bass staff) with Treble C4 (ledger line below treble staff).',
            correction: 'Recognize that both ledger lines represent the exact same physical key — Middle C4 — simply showing which hand plays it.',
          },
        ],
        guidedPractice:
          'Sight-read the 8-bar Grand Staff duet with Vibe at 54 BPM first, then lock in at full 60 BPM boss speed.',
        independentPractice:
          'Practice "eyes-up reading": cover your hands lightly with a sheet of paper for 2 bars at a time while reading C3–G3 and C4–G4.',
        shortAssessment:
          'Act I Capstone / Mountain Sphinx Boss: Sight-read a complete 8-measure Grand Staff piece from start to finish with zero restarts.',
        completionCriteria:
          'Pass the Mountain Sphinx Grand Staff Boss with at least 85% accuracy at 60 BPM to unlock Act II.',
        mediaStatus: 'interactive_synth_demo',
      },
    },

    // =========================================================================
    // ACT II · INTERMEDIATE (Lessons 13–24 · Regions 4–6)
    // =========================================================================
    {
      id: 'pk_13',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 13,
      regionNumber: 4,
      regionName: 'Rhythm River',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'Understanding Beat and Pulse',
      subtitle: 'The Internal Metronome, Steady Taps & 4/4 Time',
      durationMinutes: 12,
      xpReward: 70,
      isBoss: false,
      concept: 'The heartbeat pulse of music in 4/4 time',
      mentorDialogue:
        'Welcome to Rhythm River! Feel the steady river current as the pulse of our music.',
      practiceTarget: 'Tap steady 60 BPM pulse with alternating hands',
      targetBpm: 60,
      passingAccuracy: 75,
      pedagogy: {
        learningObjective:
          'Internalize a steady 4/4 pulse with clear downbeat awareness (strong-weak-medium-weak) and maintain tempo consistency without drifting.',
        stepByStepExplanation: [
          'Decode the 4/4 time signature: the top 4 means four beats per measure, and the bottom 4 means the quarter note receives one beat.',
          'Feel the natural gravity of 4/4 meter: Beat 1 is Strong, Beat 2 is weak, Beat 3 is Medium-strong, and Beat 4 leads forward into the next bar.',
          'Tap the beat aloud ("1 - 2 - 3 - 4") while alternating LH bass C3 on beats 1 and 3 and RH G4 on beats 2 and 4.',
          'Test internal pulse stability by playing 2 bars with the click and 2 bars muted, landing squarely on beat 1 when the click returns.',
        ],
        instrumentDemonstration:
          'Vibe plays a resonant 4/4 pulse groove on C3 and G4 with visual measure barlines highlighting the strong downbeat on Beat 1.',
        practicalExercise:
          'Play 8 steady measures in 4/4 at 60 BPM: LH plays C3 on beat 1 (gentle accent), RH plays E4-G4-E4 on beats 2-3-4.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Rushing progressively faster across repeated easy measures.',
            correction: 'Subdivide quietly in your head ("1-and-2-and-3-and-4-and") to anchor space between beats.',
          },
          {
            mistake: 'Playing all four beats with flat mechanical force and losing track of beat 1.',
            correction: 'Give beat 1 a subtle warm arm-weight lean so every barline feels naturally grounded.',
          },
        ],
        guidedPractice:
          'Lock in with Vibe’s 4/4 river current percussion loop for 8 continuous bars at 60 BPM.',
        independentPractice:
          'Clap and count 4 bars of 4/4 out loud, then immediately transfer the exact tempo onto alternating C3/C4 keystrokes.',
        shortAssessment:
          'Maintain a 4/4 alternating-hand pulse for 8 measures with less than 50ms average timing drift.',
        completionCriteria:
          'Achieve at least 75% rhythmic timing precision in 4/4 meter at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_14',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 14,
      regionNumber: 4,
      regionName: 'Rhythm River',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'Whole, Half and Quarter Notes',
      subtitle: '4-Beat, 2-Beat, and 1-Beat Note Values',
      durationMinutes: 14,
      xpReward: 80,
      isBoss: false,
      concept: 'Whole note = 4 beats, Half note = 2 beats, Quarter note = 1 beat',
      mentorDialogue:
        'Count out loud: 1-2-3-4 for whole notes, 1-2 for half notes, and 1 on quarter notes!',
      practiceTarget: 'Play note value progression accurately',
      targetBpm: 60,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Read, count, and sustain exact rhythmic proportions for whole (4 beats), half (2 beats), and quarter (1 beat) notes in mixed measures.',
        stepByStepExplanation: [
          'Distinguish note anatomy: open oval without stem = Whole Note (4 beats); open oval with stem = Half Note (2 beats); filled oval with stem = Quarter Note (1 beat).',
          'Hold a whole note down through the full count "1-2-3-4", lifting only as the next measure’s beat 1 arrives.',
          'Hold each half note for two full clicks ("1-2 | 3-4") without sneaking an early release on the "and" of beat 1.',
          'Combine mixed rhythms in a single 4-bar phrase (e.g., quarter-quarter-half | four quarters | two halves | whole note).',
        ],
        instrumentDemonstration:
          'Vibe performs a 4-bar rhythmic pyramid (Whole -> Halves -> Quarters -> Mixed) on C4–G4 with real-time sustain bars showing exact hold lengths.',
        practicalExercise:
          'Play the 8-bar Rhythm Pyramid on C4-D4-E4-F4-G4, counting "1-2-3-4" out loud continuously without speeding up on the quarter notes.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Cutting whole notes and half notes short by a beat because waiting feels slow.',
            correction: 'Keep counting out loud ("one-two-three-four") and keep your fingertip resting firmly in the keybed until the next beat lands.',
          },
          {
            mistake: 'Speeding up the tempo when transitioning from half notes into quarter notes.',
            correction: 'Feel the constant quarter-note grid ticking underneath every long note so the beat speed never changes.',
          },
        ],
        guidedPractice:
          'Match Vibe’s sustain-bar overlay across 8 mixed measures of whole, half, and quarter notes at 60 BPM.',
        independentPractice:
          'Write or tap 4 custom 4/4 measures mixing whole, half, and quarter notes, then play each bar on C-D-E-F-G with a metronome.',
        shortAssessment:
          'Perform an 8-measure mixed note-value sight-reading etude honoring both attack timing and exact sustain duration.',
        completionCriteria:
          'Score at least 80% combined note-attack and sustain-duration accuracy at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_15',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 15,
      regionNumber: 4,
      regionName: 'Rhythm River',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'Introduction to Musical Rests',
      subtitle: 'Silence in Music: Whole, Half & Quarter Rests',
      durationMinutes: 14,
      xpReward: 80,
      isBoss: false,
      concept: 'Rests are timed silences requiring deliberate key release',
      mentorDialogue:
        'Silence is just as expressive as sound! Release on time and keep counting the pulse.',
      practiceTarget: 'Execute rhythmic patterns with clean rest releases',
      targetBpm: 60,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Recognize whole, half, and quarter rest symbols and execute crisp, silent key releases while maintaining an unbroken internal pulse.',
        stepByStepExplanation: [
          'Distinguish rest symbols visually: Whole Rest hangs down from line 4 (like a heavy gentleman’s hat upside down); Half Rest sits on top of line 3 (like a top hat); Quarter Rest is the lightning-bolt squiggle.',
          'Release the key cleanly upward with a relaxed wrist lift right on the beat where the rest begins so the damper silences the note cleanly.',
          'Keep counting through every rest silently or softly ("1 - 2 - (rest) - 4") rather than freezing your musical clock.',
          'Use the rest moment purposefully to prepare your fingers calmly over the upcoming phrase.',
        ],
        instrumentDemonstration:
          'Vibe plays a crisp call-and-response melody featuring quarter rests on beat 3 and half rests on beats 3-4, showing exact damper-off release timing.',
        practicalExercise:
          'Play 8 measures of alternating note-and-rest patterns on C4–G4 (Quarter, Rest, Quarter, Rest | Half, Half-Rest) with crisp silence during every rest.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Holding the previous note straight through the rest so silence never happens.',
            correction: 'Treat the start of a rest as an active musical event — lift the finger cleanly right on the click.',
          },
          {
            mistake: 'Skipping a beat or rushing the re-entry after a half or whole rest.',
            correction: 'Whisper the silent beat numbers ("rest-two") or gently nod on the pulse to re-enter right on beat 1.',
          },
        ],
        guidedPractice:
          'Play Vibe’s 8-bar Rest-Release Groove at 60 BPM, aiming for clean silent gaps highlighted in the timeline.',
        independentPractice:
          'Practice releasing cleanly on beats 2 and 4 while playing C-E-G-E across 4 consecutive measures with zero lingering bleed.',
        shortAssessment:
          'Sight-read an 8-measure piece containing quarter, half, and whole rests, demonstrating crisp releases and exact re-entries.',
        completionCriteria:
          'Achieve at least 80% accuracy on both note attacks and clean timed rest releases at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_16',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 16,
      regionNumber: 4,
      regionName: 'Rhythm River',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'Playing with a Metronome',
      subtitle: 'Locking In with Audio Clicks at 60 and 80 BPM',
      durationMinutes: 16,
      xpReward: 150,
      isBoss: true,
      bossTitle: 'River Siren: Metronome Precision Mastery',
      concept: 'Striking keys directly on the click without rushing or dragging',
      mentorDialogue:
        'River Siren challenge! Keep perfect synchronization with the ticking click at 60 and 80 BPM!',
      practiceTarget: 'Continuous 16-measure pulse drill with metronome',
      targetBpm: 80,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Synchronize both hands accurately to a live metronome click across tempo step-ups (60 BPM to 80 BPM) while playing mixed rhythms and rests.',
        stepByStepExplanation: [
          'Listen to four full clicks ("1-2-3-4") before touching the keys so your body absorbs the exact tempo before beat 1.',
          'Aim to "bury the click": when your key attack lands dead-center on the beat, the acoustic tone blends right over the metronome tick.',
          'Keep fingers close to the key surfaces when increasing from 60 BPM to 80 BPM; smaller vertical finger motion prevents rushing or stumbling.',
          'If you miss a single note, never stop to fix it — stay locked to the click and catch the very next beat smoothly.',
        ],
        instrumentDemonstration:
          'Vibe plays the 16-measure Rhythm River Etude first at 60 BPM and then briskly at 80 BPM with live early/on-time/late timing feedback.',
        practicalExercise:
          'River Siren 16-Bar Drill: Perform 8 measures at 60 BPM, pause 1 count-in bar, then execute all 16 measures at 80 BPM combining quarters, halves, whole notes, and quarter rests.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Reacting to the click after hearing it, which puts every note consistently late.',
            correction: 'Anticipate the click by feeling the subdivision pulse inside your body and landing WITH the tick.',
          },
          {
            mistake: 'Stopping and restarting mid-phrase after a tiny slip, breaking rhythmic continuity.',
            correction: 'Train performance recovery: keep counting aloud and rejoin the beat immediately on the next bar.',
          },
        ],
        guidedPractice:
          'Climb incrementally with Vibe: 60 BPM -> 70 BPM -> 80 BPM across the 16-bar metronome precision gauntlet.',
        independentPractice:
          'Play 8 bars at 80 BPM with the click on beats 1-2-3-4, then test yourself keeping the tempo rock-solid without rushing the final measure.',
        shortAssessment:
          'River Siren Boss Check: Complete the uninterrupted 16-measure rhythmic etude locked to an 80 BPM metronome.',
        completionCriteria:
          'Pass the River Siren Boss with at least 85% timing and note accuracy at 80 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_17',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 17,
      regionNumber: 5,
      regionName: 'Harmony Meadows',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'The C Major Scale',
      subtitle: 'One-Octave Scale with Right-Hand Thumb-Under',
      durationMinutes: 15,
      xpReward: 90,
      isBoss: false,
      concept: 'Thumb tucks under finger 3 from E to F: 1-2-3-1-2-3-4-5',
      mentorDialogue:
        'Step into Harmony Meadows! To climb 8 notes with 5 fingers, tuck your thumb smoothly under finger 3!',
      practiceTarget: 'RH C Major Scale 1 octave ascending and descending',
      targetBpm: 60,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Execute the one-octave C Major scale (C4–C5) ascending and descending with fluid thumb-under (3->1) and finger-over (1->3) crossings.',
        stepByStepExplanation: [
          'Learn the major scale whole-step/half-step formula (W-W-H-W-W-W-H), which on C Major uses all white keys C-D-E-F-G-A-B-C.',
          'Begin ascending C4(1)-D4(2)-E4(3); as soon as finger 2 plays D4, begin preparing thumb 1 gently underneath the palm toward F4.',
          'Pivot cleanly onto thumb 1 on F4 without jerking your elbow outward, then glide up G4(2)-A4(3)-B4(4)-C5(5).',
          'Descend C5(5)-B4(4)-A4(3)-G4(2)-F4(1), cross finger 3 calmly over the thumb to land on E4(3), and finish D4(2)-C4(1).',
        ],
        instrumentDemonstration:
          'Vibe performs a slow-motion closeup of the E4(3)->F4(1) thumb-under and F4(1)->E4(3) crossover at 60 BPM with zero accent bumps.',
        practicalExercise:
          'Play the 3-note pivot drill (D4-E4-F4-E4-D4 using 2-3-1-3-2) 6 times smoothly, then play 4 full ascending/descending octaves of C Major.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Flapping the right elbow outward like a chicken wing during the thumb-under crossing.',
            correction: 'Keep the elbow relaxed near your side and let the wrist float smoothly rightward as the thumb glides underneath.',
          },
          {
            mistake: 'Accenting F4 loudly because the thumb drops abruptly onto the key.',
            correction: 'Prepare the thumb close to F4 while finger 3 is still holding E4 so the thumb lands softly and evenly.',
          },
        ],
        guidedPractice:
          'Match Vibe’s 2-octave-cycle C Major scale drill at 60 BPM, keeping every eighth/quarter step completely even.',
        independentPractice:
          'Practice the scale 5 times legato and 2 times soft (p) to expose and eliminate any thumb-bump unevenness.',
        shortAssessment:
          'Perform two uninterrupted ascending-and-descending one-octave RH C Major scales with proper 1-2-3-1-2-3-4-5 fingering.',
        completionCriteria:
          'Achieve at least 80% accuracy on notes, even timing, and smooth legato crossings at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_18',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 18,
      regionNumber: 5,
      regionName: 'Harmony Meadows',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'Five-Finger Independence Exercises',
      subtitle: 'Strengthening Weak Fingers 4 & 5 with Hanon Patterns',
      durationMinutes: 15,
      xpReward: 90,
      isBoss: false,
      concept: 'Isolating ring finger and pinky independence',
      mentorDialogue:
        'Fingers 4 and 5 share a tendon, so give them extra love and gentle knuckle support!',
      practiceTarget: 'Hanon Exercise No. 1 five-finger pattern',
      targetBpm: 65,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Develop balanced strength, articulation clarity, and relaxation in fingers 4 and 5 using a classic Hanon-inspired sequential pattern.',
        stepByStepExplanation: [
          'Place RH on C4-E4-F4-G4-A4 (skipping D4 between fingers 1 and 2) to form the signature Hanon No. 1 contour: 1-2-3-4-5-4-3-2.',
          'Shift the entire pattern up one white key on each repetition (starting on D4, then E4, then F4, then G4) while keeping the wrist supple.',
          'Direct gentle rotational arm balance toward the outer edge of the hand whenever fingers 4 and 5 play so they never strain.',
          'Mirror the pattern in the left hand (5-4-3-2-1-2-3-4) before practicing slow synchronized hands-together motion.',
        ],
        instrumentDemonstration:
          'Vibe performs 4 ascending sequential bars of Hanon No. 1 at 65 BPM, showing relaxed knuckle rotation and even pearly tone across fingers 4 and 5.',
        practicalExercise:
          'Play Hanon No. 1 ascending across 5 sequential steps (C, D, E, F, G) and descending back to C4 at 65 BPM with clean legato weight transfer.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Forcing finger 4 high into the air, causing forearm tightness and fatigue.',
            correction: 'Never strain to lift finger 4 solo; use subtle forearm rotation toward the pinky side while keeping the hand soft.',
          },
          {
            mistake: 'Rushing the fast return between fingers 5-4-3 ("galloping" rhythm).',
            correction: 'Listen intently for perfectly equal spacing between 4-5-4-3, counting steady beats at 65 BPM.',
          },
        ],
        guidedPractice:
          'Follow Vibe through 4 ascending and 4 descending Hanon sequences, shaking out any wrist tension between sets.',
        independentPractice:
          'Spend 4 minutes daily running RH alone, LH alone, and slow hands-together Hanon No. 1 while checking for equal note loudness.',
        shortAssessment:
          'Perform 4 ascending sequential bars of the Hanon five-finger independence drill without uneven galloping or missed skips.',
        completionCriteria:
          'Achieve at least 80% accuracy and even velocity balance across all five fingers at 65 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_19',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 19,
      regionNumber: 5,
      regionName: 'Harmony Meadows',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'Playing Notes in Sequence',
      subtitle: 'Stepwise Motion vs Thirds and Fifths Intervals',
      durationMinutes: 15,
      xpReward: 100,
      isBoss: false,
      concept: 'Recognizing intervals on keys and staff',
      mentorDialogue:
        'Steps move neighbor to neighbor, while skips leap across a key to create joyful chords!',
      practiceTarget: 'Interval sight-reading exercises',
      targetBpm: 65,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Visually and aurally identify 2nds (steps), 3rds (skips), 4ths, and 5ths on the staff and play them both melodically (broken) and harmonically (blocked).',
        stepByStepExplanation: [
          'Spot a 2nd (step) on the staff: always moves from a line to the very next space (or space to next line) using adjacent fingers.',
          'Spot a 3rd (skip): always leaps line-to-line or space-to-space, skipping one key and one finger (e.g., C4 to E4 with 1 and 3).',
          'Spot a 5th: skips two lines/spaces (e.g., C4 to G4 with fingers 1 and 5), forming the open resonant shell of a triad.',
          'Practice reading intervals relationally ("up a 3rd, down a 2nd, up a 5th") rather than spelling every single note letter from scratch.',
        ],
        instrumentDemonstration:
          'Vibe plays melodic and harmonic 2nds, 3rds, 4ths, and 5ths from C4 while overlaying color-coded interval bridges on the staff.',
        practicalExercise:
          'Interval Ladder: Play C4-D4 (2nd), C4-E4 (3rd), C4-F4 (4th), and C4-G4 (5th) first melodically (one note at a time) and then harmonically (both notes together) at 65 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Confusing a 4th (line-to-space jump) with a 3rd (line-to-line skip).',
            correction: 'Remember the visual rule: odd intervals (3rds, 5ths) stay line-to-line or space-to-space; even intervals (2nds, 4ths) switch between line and space.',
          },
          {
            mistake: 'Striking harmonic intervals unevenly so one note sounds before the other.',
            correction: 'Pre-shape both fingertips on the keys and lower them with one unified wrist drop.',
          },
        ],
        guidedPractice:
          'Sight-read Vibe’s 8-measure Interval Trail combining melodic steps, 3rds, and harmonic 5ths at 65 BPM.',
        independentPractice:
          'Listen to 3rds versus 5ths from C4, D4, and F4, singing each interval aloud before playing it to build ear-hand connection.',
        shortAssessment:
          'Sight-read an 8-bar sequence containing 2nds, 3rds, 4ths, and harmonic 5ths in the C4–G4 hand frame.',
        completionCriteria:
          'Achieve at least 80% accuracy recognizing and executing stepwise and skipwise intervals at 65 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_20',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 20,
      regionNumber: 5,
      regionName: 'Harmony Meadows',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'Your First Simple Melody',
      subtitle: 'Beethoven’s Ode to Joy with Right Hand',
      durationMinutes: 18,
      xpReward: 160,
      isBoss: true,
      bossTitle: 'Meadow Muse: Fluent Melody Performance Test',
      concept: 'Phrasing, legato touch, and dynamic expression in Ode to Joy',
      mentorDialogue:
        'Meadow Muse challenge! Play Ode to Joy with expressive phrasing and pure singing tone!',
      practiceTarget: 'Complete Ode to Joy melody (RH)',
      targetBpm: 72,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Perform the complete 16-measure right-hand melody of Beethoven’s "Ode to Joy" with singing legato phrasing, accurate dotted-quarter syncopation, and shaped dynamics.',
        stepByStepExplanation: [
          'Position right hand in C Position (1=C4, 2=D4, 3=E4, 4=F4, 5=G4) and trace the opening arch: E-E-F-G | G-F-E-D | C-C-D-E | E.(dotted)-D-D.',
          'Nail the rhythmic cadence in measure 4 (E4 held 1.5 beats, quick eighth D4 on "4-and", resolving to half-note D4 or C4 in measure 8).',
          'Shape each 4-measure musical phrase like a sung breath: crescendo gently toward G4 in bar 2 and taper softly at the bar 4 cadence.',
          'Lift the wrist cleanly at the end of each 4-bar phrase before breathing into the next phrase at steady 72 BPM.',
        ],
        instrumentDemonstration:
          'Vibe performs all 16 bars of "Ode to Joy" at 72 BPM with dynamic phrase arcs (mf -> crescendo -> dim.) and singing cantabile touch.',
        practicalExercise:
          'Break the piece into two 4-bar phrases (A1 and A2), master the dotted-quarter cadence in bars 4 and 8 slowly at 60 BPM, then link all 16 bars at 72 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing the dotted-quarter + eighth rhythm at measure 4 as two equal quarter notes.',
            correction: 'Count subdivided eighths ("1-and 2-and 3-and 4-and") so E4 holds through "1-and-2" and D4 enters right on the "and" of 2.',
          },
          {
            mistake: 'Hammering repeated notes (E-E or C-C) with identical harsh weight.',
            correction: 'Give the second repeated note gentle forward direction toward the next pitch so the melody sings.',
          },
        ],
        guidedPractice:
          'Perform the full melody along with Vibe’s orchestral backing accompaniment at 66 BPM, then 72 BPM.',
        independentPractice:
          'Record or listen closely to two full playthroughs at 72 BPM, checking that every 4-bar phrase finishes with a graceful wrist lift.',
        shortAssessment:
          'Meadow Muse Boss Check: Perform the complete right-hand "Ode to Joy" melody from measure 1 to 16 at 72 BPM.',
        completionCriteria:
          'Pass the Meadow Muse Boss with at least 85% pitch, dotted-rhythm, and phrasing accuracy at 72 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_21',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 21,
      regionNumber: 6,
      regionName: 'Grand Piano Castle',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'Introduction to Basic Chords',
      subtitle: 'Major Triads: Root, Third & Fifth (C Major & G Major)',
      durationMinutes: 15,
      xpReward: 100,
      isBoss: false,
      concept: 'C-E-G triad shape played simultaneously with fingers 5-3-1 or 1-3-5',
      mentorDialogue:
        'We have reached Grand Piano Castle! Now we play three harmonious notes together to make chords.',
      practiceTarget: 'C Major and G Major triad voicings',
      targetBpm: 60,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Construct and play root-position Major triads (C Major = C-E-G, G Major = G-B-D) cleanly with simultaneous 3-note balance in both hands.',
        stepByStepExplanation: [
          'Understand triad architecture: a Major triad stacks a Root, a Major 3rd (4 half steps up), and a Perfect 5th (7 half steps up) — on white keys, "play-skip-play-skip-play".',
          'Form C Major (C-E-G) using RH 1-3-5 and LH 5-3-1, resting fingers 2 and 4 gently above the untouched keys without curling them tightly under.',
          'Drop arm weight straight down so all three notes ring together as one rich unified bell rather than a rolled arpeggio.',
          'Shift the exact same physical hand shape up to G-B-D to produce G Major, feeling identical finger spacing.',
        ],
        instrumentDemonstration:
          'Vibe strikes root-position C Major (C3-E3-G3) and G Major (G3-B3-D4) first broken (arpeggiated) to check every pitch, then blocked simultaneously.',
        practicalExercise:
          'Play 4 whole-note blocked C Major triads, 4 broken C-E-G-E patterns, then 4 blocked G Major triads in both left and right hands at 60 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Accidentally striking D or F because fingers 2 and 4 droop down onto the keys.',
            correction: 'Keep fingers 1, 3, and 5 firmly arched while letting relaxed fingers 2 and 4 hover lightly above the keytops.',
          },
          {
            mistake: 'Rolling the three chord notes one after another instead of landing simultaneously.',
            correction: 'Touch all three key surfaces silently first, then release arm weight downward in one decisive breath.',
          },
        ],
        guidedPractice:
          'Alternate blocked C Major and G Major whole-note chords with Vibe for 8 measures at 60 BPM.',
        independentPractice:
          'Build and play C Major, F Major (F-A-C), and G Major (G-B-D) triads in the left hand, checking that all three pitches sound simultaneously.',
        shortAssessment:
          'Perform 8 prompted C Major and G Major blocked triads cleanly across both hands with zero unintended neighbor notes.',
        completionCriteria:
          'Achieve at least 80% simultaneous chord-voicing and pitch accuracy at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_22',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 22,
      regionNumber: 6,
      regionName: 'Grand Piano Castle',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'Basic Chord Practice',
      subtitle: 'Left-Hand Harmonic Accompaniment Patterns',
      durationMinutes: 16,
      xpReward: 110,
      isBoss: false,
      concept: 'Switching smoothly between C Major, F Major, and G Major chords',
      mentorDialogue: 'Keep your wrist flexible as your hand shifts between C and G chords!',
      practiceTarget: 'Left-hand chord progression I-IV-V (C-F-G)',
      targetBpm: 60,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Transition smoothly through the primary I–IV–V–I (C–F–G–C) left-hand chord progression in steady rhythm using efficient close-position hand movement.',
        stepByStepExplanation: [
          'Map the three primary chords of C Major in the left hand: I = C Major (C3-E3-G3), IV = F Major (C3-F3-A3 or root F2-A2-C3), and V = G Major (B2-D3-G3 or root G2-B2-D3).',
          'Notice common anchor tones: C3 stays shared between C Major and close-position F Major; G3 stays shared between C Major and close-position G Major.',
          'Practice a relaxed wrist arc lift on beat 4 so your left hand arrives over the next chord shape right on beat 1 with zero panic.',
          'Play both sustained whole-note chords and rhythmic half-note pulse accompaniment patterns softly beneath an imaginary singer.',
        ],
        instrumentDemonstration:
          'Vibe plays an 8-measure I–IV–V–I progression (C -> F -> G -> C) using smooth left-hand transitions and soft accompaniment balance.',
        practicalExercise:
          'Play two full 4-bar loops of | C (4 beats) | F (4 beats) | G (4 beats) | C (4 beats) | in whole notes, then repeat in steady half-note pulses at 60 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Waiting until beat 1 arrives before moving the left hand, causing late chord changes.',
            correction: 'Begin releasing and gliding the hand smoothly on the "and" of beat 4 so all fingers land on beat 1.',
          },
          {
            mistake: 'Pounding left-hand bass chords too heavily so they overpower the treble register.',
            correction: 'Keep the left hand closer to the keytops and aim for a warm, supportive mezzo-piano cushion.',
          },
        ],
        guidedPractice:
          'Accompany Vibe’s treble flute melody with steady left-hand C–F–G–C chords for 12 measures at 60 BPM.',
        independentPractice:
          'Loop C–F–G–C ten times without stopping the metronome, eyes glancing down only briefly during the beat-4 shift.',
        shortAssessment:
          'Perform an uninterrupted 8-measure I–IV–V–I left-hand progression with on-time beat-1 chord arrivals.',
        completionCriteria:
          'Complete the C–F–G–C left-hand progression with at least 80% chord accuracy and beat-1 timing at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_23',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 23,
      regionNumber: 6,
      regionName: 'Grand Piano Castle',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'Combining Melody and Chords',
      subtitle: 'Two-Hand Coordination: RH Melody with LH Harmony',
      durationMinutes: 20,
      xpReward: 130,
      isBoss: false,
      concept: 'Independent hand control: right hand plays melody while left hand holds root chords',
      mentorDialogue:
        'The magic moment: your left hand creates the rich foundation while your right hand sings!',
      practiceTarget: 'Hands-together Ode to Joy with C and G chords',
      targetBpm: 65,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Coordinate a singing right-hand melody simultaneously with sustained left-hand harmonic chords while balancing melody brighter than accompaniment.',
        stepByStepExplanation: [
          'Map exact vertical alignment points first: circle every beat 1 where the left-hand chord strikes simultaneously with a right-hand melody note.',
          'Hold the left-hand C Major or G Major chord smoothly for the entire measure while the right hand continues stepping freely through quarter notes.',
          'Practice dynamic hand separation: lean slightly more arm weight into the right-hand melody (mf) while keeping left-hand harmony light (mp).',
          'Rehearse 2-measure chunks hands-together slowly at 52 BPM before stitching the entire 8-bar arrangement together at 65 BPM.',
        ],
        instrumentDemonstration:
          'Vibe performs "Ode to Joy" hands-together at 65 BPM, highlighting the left-hand C and G harmonic shifts beneath the singing right-hand line.',
        practicalExercise:
          'Play bars 1–8 of "Ode to Joy" hands-together: LH holds whole-note C Major (bars 1, 3, 5, 7, 8) and G Major (bars 2, 4, 6) while RH plays the melody cleanly.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Accidentally lifting the left-hand chord every time the right hand moves to beat 2.',
            correction: 'Keep left-hand fingers anchored gently into the keybed through beats 2, 3, and 4 while only the right hand walks.',
          },
          {
            mistake: 'Playing both hands at identical loud volume so the melody gets buried in muddy bass.',
            correction: 'Play the left-hand chords almost whisper-soft ("ghost touch") while letting the right hand sing clearly above.',
          },
        ],
        guidedPractice:
          'Practice bars 1–4 and bars 5–8 separately with Vibe’s vertical beat-alignment guide, then unite all 8 bars at 65 BPM.',
        independentPractice:
          'Run the 8-bar hands-together arrangement 4 times consecutively at 65 BPM, listening specifically for melody-over-chord balance.',
        shortAssessment:
          'Perform the complete 8-measure hands-together melody + chord arrangement without hesitating on barline shifts.',
        completionCriteria:
          'Achieve at least 80% bimanual pitch, sustain, and synchronization accuracy at 65 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_24',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 24,
      regionNumber: 6,
      regionName: 'Grand Piano Castle',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'First Piano Performance',
      subtitle: 'Grand Concert Recital with Complete Dynamic Expression',
      durationMinutes: 25,
      xpReward: 250,
      isBoss: true,
      bossTitle: 'Grand Sovereign: Full Recital Showcase',
      concept:
        'Complete musical performance combining phrasing, dynamics, steady tempo, and two-hand balance',
      mentorDialogue:
        'The Grand Sovereign performance! Play your Act II milestone recital on the royal piano terrace with poise and musicality!',
      practiceTarget: 'Full performance recital evaluation',
      targetBpm: 76,
      passingAccuracy: 90,
      pedagogy: {
        learningObjective:
          'Deliver a complete, memorized or fluently read 16-measure two-hand recital piece demonstrating steady tempo, clean chord changes, dynamic contrast, and poised endings.',
        stepByStepExplanation: [
          'Take two silent bars of mental count-in at 76 BPM to visualize the opening hand positions and dynamic plan before playing note one.',
          'Perform the A section with warm mezzo-forte singing tone, balancing left-hand C, F, and G chords gently beneath the right-hand melody.',
          'Create musical contrast on the repeat or B section: drop to expressive piano (p), then build a confident crescendo toward the final cadence.',
          'Hold the final chord for its full resonant decay and lift both wrists gracefully together before lowering hands to your lap.',
        ],
        instrumentDemonstration:
          'Vibe performs the full 16-measure Grand Piano Castle Recital at 76 BPM with complete dynamic shaping from opening breath to final resonance.',
        practicalExercise:
          'Stage Dress Rehearsal: Perform all 16 measures from start to finish without stopping, including deliberate dynamic shading (mf -> p -> crescendo -> f).',
        commonMistakesAndCorrections: [
          {
            mistake: 'Starting faster than 76 BPM out of performance excitement and stumbling mid-piece.',
            correction: 'Silently hear the hardest rhythmic bar (measure 4 dotted cadence) in your mind before beginning so your opening tempo is sustainable.',
          },
          {
            mistake: 'Snatching hands abruptly off the final chord as soon as the last note is struck.',
            correction: 'Count all 4 beats of the final whole note and float the wrists upward smoothly to give the recital a polished concert finish.',
          },
        ],
        guidedPractice:
          'Run one tempo-check rehearsal at 70 BPM with Vibe, followed by a full concert performance run at 76 BPM.',
        independentPractice:
          'Perform the full piece twice straight through without stopping for corrections, evaluating your own phrasing and hand balance after each run.',
        shortAssessment:
          'Act II Capstone / Grand Sovereign Boss: Complete uninterrupted 16-measure hands-together recital performance at 76 BPM.',
        completionCriteria:
          'Pass the Grand Sovereign Act II Boss with at least 90% accuracy at 76 BPM to unlock Act III · Advanced.',
        mediaStatus: 'interactive_synth_demo',
      },
    },

    // =========================================================================
    // ACT III · ADVANCED (Lessons 25–36 · Regions 7–9)
    // =========================================================================
    {
      id: 'pk_25',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 25,
      regionNumber: 7,
      regionName: 'Romantic Terrace',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Damper Sustain Pedal Mechanics & Syncopated Legato Pedaling',
      subtitle: 'Ear-Guided Pedal Clearing on Every Harmonic Change',
      durationMinutes: 18,
      xpReward: 150,
      isBoss: false,
      concept: 'Syncopated (overlapping) damper pedaling: fingers down first, foot up-down immediately after',
      mentorDialogue:
        'Welcome to Act III on the Romantic Terrace! The sustain pedal is the soul of the piano — use your ears, not just your foot!',
      practiceTarget: 'Syncopated legato pedal changes across C–Am–F–G chord progression',
      targetBpm: 66,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Execute silent, blur-free syncopated (overlapping) damper pedaling so consecutive chords connect seamlessly with zero harmonic muddiness.',
        stepByStepExplanation: [
          'Plant your right heel firmly on the floor directly in front of the rightmost damper pedal and rest the ball of your foot in constant contact with the brass tongue.',
          'Practice the core syncopated coordination ("Play -> Up -> Down"): depress chord 1 and press pedal down; strike chord 2 while holding the keys, lift the pedal cleanly on the attack to clear chord 1, then press the pedal smoothly back down before lifting your hands.',
          'Listen intently for two audio faults: "gaps" (lifting the pedal too early before chord 2 strikes) and "smears" (failing to lift fully to the top of the pedal travel before pressing down).',
          'Apply syncopated pedaling across a four-chord progression (C -> Am -> F -> G -> C) so every transition blooms cleanly like a string orchestra.',
        ],
        instrumentDemonstration:
          'Vibe plays C–Am–F–G–C with an animated foot-pedal timeline showing the exact millisecond up-down clearing motion right after each beat-1 attack.',
        practicalExercise:
          'Play 8 measures of whole-note chords (C, Am, F, G) using slow syncopated pedaling at 66 BPM, counting "1 (play-up) & (down) 2 - 3 - 4" aloud.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Lifting and pressing the pedal AT THE SAME TIME as the hands instead of just after, causing dry gaps between chords.',
            correction: 'Keep the keys held down while your foot executes a crisp up-down reset just after beat 1 ("Hands down, foot up-down").',
          },
          {
            mistake: 'Floating the right heel in the air, causing loud mechanical pedal thumps and ankle fatigue.',
            correction: 'Keep the right heel anchored on the floor like a hinge and pivot silently from the ankle.',
          },
        ],
        guidedPractice:
          'Follow Vibe’s real-time pedal-depth indicator across 8 bars of C–Am–F–G at 60 BPM, then 66 BPM.',
        independentPractice:
          'Practice single-note legato scales using ONLY finger 3 connected solely by syncopated pedal changes so your ear learns exact clearing timing.',
        shortAssessment:
          'Perform an 8-measure Romantic chord hymn with clean syncopated pedaling and zero blurred harmony overlaps.',
        completionCriteria:
          'Achieve at least 82% chord and pedal-change synchronization accuracy at 66 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_26',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 26,
      regionNumber: 7,
      regionName: 'Romantic Terrace',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Chord Inversions & Smooth Voice Leading (Root, 1st & 2nd Inversions)',
      subtitle: 'Minimal-Motion Harmonic Connections Across Keyboard Voicings',
      durationMinutes: 18,
      xpReward: 160,
      isBoss: false,
      concept: 'Triad inversions (root, 1st, 2nd) and common-tone voice leading',
      mentorDialogue:
        'Why leap across the whole keyboard when a single finger shift transforms one chord smoothly into the next?',
      practiceTarget: 'Cycle C, F, and G triads through root, 1st, and 2nd inversions with voice-led progressions',
      targetBpm: 72,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Play root, 1st, and 2nd inversions of Major and Minor triads fluidly and connect I–IV–V–I progressions using minimal-motion voice leading.',
        stepByStepExplanation: [
          'Invert C Major by moving the bottom note up an octave: Root (C-E-G, RH 1-3-5), 1st Inversion (E-G-C, RH 1-2-5), and 2nd Inversion (G-C-E, RH 1-3-5).',
          'Observe the wider interval (a 4th) inside each inversion: top two notes in 1st inversion (G-C), bottom two notes in 2nd inversion (G-C), guiding automatic fingering.',
          'Connect a voice-led cadence without jumping: C Root (C-E-G) -> F 2nd Inv (C-F-A) -> G 1st Inv (B-D-G) -> C Root (C-E-G).',
          'Practice both blocked and arpeggiated inversions in left hand (LH 5-3-1, 5-3-1, 5-2-1) so harmonic transitions stay effortless and silky.',
        ],
        instrumentDemonstration:
          'Vibe compares a clunky root-jumping C–F–G–C against a velvety voice-led progression where C remains anchored and upper voices move by single steps.',
        practicalExercise:
          'Play the C Major Inversion Climb (Root -> 1st -> 2nd -> Root octave up and back down) in both hands, followed by 4 bars of voice-led I–vi–IV–V–I at 72 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Using finger 3 instead of finger 2 on the middle note of RH 1st inversion (E-G-C), straining the hand.',
            correction: 'Use RH 1-2-5 on 1st inversion (where the 4th sits on top) and LH 5-2-1 on 2nd inversion (where the 4th sits on bottom).',
          },
          {
            mistake: 'Losing track of which chord is sounding when the root is no longer the lowest note.',
            correction: 'Always spot the top note of the 4th interval inside any triad inversion — that note is the true chord root.',
          },
        ],
        guidedPractice:
          'Follow Vibe’s color-coded voice-leading pathways connecting C -> Am(1st) -> F(2nd) -> G(1st) -> C at 72 BPM.',
        independentPractice:
          'Run Root–1st–2nd inversions in C Major, G Major, and F Major for 5 minutes until every fingering feels automatic.',
        shortAssessment:
          'Execute an 8-measure voice-led progression (I–vi–IV–V–I) in close-position inversions with zero awkward hand leaps.',
        completionCriteria:
          'Achieve at least 82% inversion pitch, fingering, and voice-leading continuity accuracy at 72 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_27',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 27,
      regionNumber: 7,
      regionName: 'Romantic Terrace',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Flowing Two-Octave Arpeggios & Wrist Rotation',
      subtitle: 'Seamless Thumb Crossings Across C, G & A Minor Arpeggios',
      durationMinutes: 20,
      xpReward: 170,
      isBoss: false,
      concept: 'Circular wrist alignment and lateral arm glide for smooth two-octave arpeggios',
      mentorDialogue:
        'Let your arm glide like silk across two full octaves — rotate the wrist rather than stretching your fingers to breaking point!',
      practiceTarget: 'Two-octave C Major and A Minor arpeggios ascending and descending',
      targetBpm: 76,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Perform fluid, even two-octave broken chord arpeggios (C Major, A Minor, F Major, G Major) using lateral forearm travel and relaxed wrist rotation.',
        stepByStepExplanation: [
          'Use standard two-octave arpeggio fingering: RH ascending 1-2-3-1-2-3-5 (C4-E4-G4-C5-E5-G5-C6); LH ascending 5-4-2-1-4-2-1 (C2-E2-G2-C3-E3-G3-C4).',
          'Instead of splaying fingers wide across the octave, release each key as the next sounds and glide the whole arm laterally behind each active finger.',
          'Use a subtle clockwise wrist rotation on the RH ascent to guide thumb 1 smoothly under finger 3 from G4 to C5 without a harsh thump.',
          'Practice in grouped harmonic blocks first (C-E-G together, then C5-E5-G5 together) to train spatial keyboard distance before breaking them into flowing triplets.',
        ],
        instrumentDemonstration:
          'Vibe performs lush two-octave C Major and A Minor arpeggios with subtle damper pedal shimmer, tracing the smooth elliptical wrist motion.',
        practicalExercise:
          'Play two-octave arpeggios in C Major and A Minor (hands separate first, then alternating hand-over-hand) in even triplet eighth notes at 76 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Trying to keep finger 1 glued to C4 while reaching G4 with finger 3, locking up the palm.',
            correction: 'Let go of C4 once E4 plays; travel horizontally with the forearm so the hand stays compact and tension-free.',
          },
          {
            mistake: 'Creating a rhythmic hiccup right before the octave thumb-under crossing (G4 -> C5).',
            correction: 'Practice the 2-note pivot G4(3) -> C5(1) smoothly at slow speed, letting the wrist lean gently right.',
          },
        ],
        guidedPractice:
          'Shadow Vibe’s flowing harp-like arpeggio etude cycling C Major -> A Minor -> F Major -> G Major at 76 BPM.',
        independentPractice:
          'Run 4 sets of two-octave C Major and A Minor arpeggios hands separately with a metronome, focusing on pearly evenness across octave crossings.',
        shortAssessment:
          'Perform two uninterrupted ascending-and-descending two-octave arpeggios (C Major and A Minor) with steady pulse and zero gaps.',
        completionCriteria:
          'Achieve at least 82% pitch accuracy and smooth rhythmic flow across two-octave arpeggios at 76 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_28',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 28,
      regionNumber: 7,
      regionName: 'Romantic Terrace',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Expressive Romantic Phrasing & Dynamic Voicing',
      subtitle: 'Cantabile Melody Projection, Rubato Breath & Nocturne Balance',
      durationMinutes: 22,
      xpReward: 220,
      isBoss: true,
      bossTitle: 'Romantic Virtuoso: Expressive Phrasing & Dynamic Voicing',
      concept: 'Singing top-voice projection, tapered phrase endings, and layered accompaniment voicing',
      mentorDialogue:
        'Romantic Terrace Boss! Make the melody float like a solo violin above warm pedaled arpeggios — every phrase must breathe!',
      practiceTarget: '16-measure Romantic Nocturne study with pedaling and dynamic voicing',
      targetBpm: 72,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Shape a 16-measure Romantic-era Nocturne study integrating syncopated damper pedaling, flowing left-hand arpeggiated harmony, cantabile right-hand melody voicing, and gentle dynamic swells.',
        stepByStepExplanation: [
          'Map the peak note (climactic apex) of every 4-bar phrase and plan a smooth crescendo rising toward it followed by a gentle decrescendo taper.',
          'Practice "voicing separation": play the right-hand top melody notes with deep, slow keybed arm-weight (mf/f) while the left-hand rolling arpeggios whisper (p).',
          'Introduce tasteful rubato breath — subtly stretching the apex of a phrase by a hair and gently returning to pulse without losing structural meter.',
          'Clear the damper pedal cleanly at every harmonic change and whenever melody notes move stepwise in the middle register.',
        ],
        instrumentDemonstration:
          'Vibe performs the 16-bar Romantic Terrace Nocturne showing dynamic wave envelopes, pedal release points, and singing top-finger voicing.',
        practicalExercise:
          'Romantic Virtuoso Study: Rehearse RH melody alone singing the phrase arcs, add hushed LH arpeggios with syncopated pedal, then perform all 16 measures expressively at 72 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Allowing the left-hand arpeggio thumb note to poke out louder than the right-hand melody.',
            correction: 'Keep the left thumb feather-light on the surface of the key and drop weighted arm tone exclusively into the singing right-hand melody.',
          },
          {
            mistake: 'Playing the final note of a phrase louder than the climax note ("chopping the phrase tail").',
            correction: 'Imagine exhaling softly on the final resolution note with an upward floating wrist release.',
          },
        ],
        guidedPractice:
          'Play along with Vibe’s Romantic Nocturne phrasing overlay, matching dynamic crescendos and pedal-clearing checkpoints.',
        independentPractice:
          'Practice "ghosting" the left hand silently on the keytops while playing the right-hand melody full voice, then let the left hand sound at 30% volume.',
        shortAssessment:
          'Romantic Virtuoso Boss Check: Perform the complete 16-bar Nocturne study with accurate pedaling, voice balance, and dynamic phrasing.',
        completionCriteria:
          'Pass the Romantic Virtuoso Boss with at least 88% pitch, pedaling, and phrasing accuracy at 72 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_29',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 29,
      regionNumber: 8,
      regionName: 'Counterpoint Citadel',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Relative Minor Scales (A, E & D Harmonic/Melodic Minor)',
      subtitle: 'Raised Leading Tones, Minor Color & Two-Hand Scale Fluency',
      durationMinutes: 18,
      xpReward: 170,
      isBoss: false,
      concept: 'Natural, harmonic (raised 7th), and melodic (raised 6th & 7th ascending) minor scales',
      mentorDialogue:
        'Enter Counterpoint Citadel! Minor keys unlock drama and mystery — hear how raising the 7th note creates magnetic pull home!',
      practiceTarget: 'A Minor, E Minor, and D Minor harmonic & melodic scales',
      targetBpm: 76,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Distinguish and perform Natural, Harmonic, and Melodic forms of A Minor, E Minor, and D Minor scales with accurate accidentals and standard scale fingerings.',
        stepByStepExplanation: [
          'Find any relative minor by stepping down 3 half-steps from its Major parent: C Major -> A Minor (0 sharps/flats), G Major -> E Minor (F#), F Major -> D Minor (Bb).',
          'Create Harmonic Minor by raising the 7th scale degree by a half-step (G# in A minor, D# in E minor, C# in D minor), listening to the exotic augmented-2nd leap between 6 and 7.',
          'Create Melodic Minor by raising BOTH the 6th and 7th degrees ascending (F#-G# in A minor) for smooth singing motion, then lowering them back to natural minor descending (G-F).',
          'Apply clean standard fingering (RH 1-2-3-1-2-3-4-5; LH 5-4-3-2-1-3-2-1) while keeping curved fingertips centered on the raised black keys.',
        ],
        instrumentDemonstration:
          'Vibe compares A Natural, A Harmonic (G#), and A Melodic (F#-G# up / G-F down) side by side, then plays E and D Harmonic Minor cadences.',
        practicalExercise:
          'Play A Harmonic Minor, E Harmonic Minor (F#, D#), and D Harmonic Minor (Bb, C#) ascending and descending, then perform A Melodic Minor cleanly at 76 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Forgetting to revert raised 6th and 7th notes back to natural when descending Melodic Minor.',
            correction: 'Say the rule aloud before playing: "Raised going up, natural coming down!"',
          },
          {
            mistake: 'Jerking the wrist awkwardly when moving from a white key up to a raised black key (like F to G# or Bb to C#).',
            correction: 'Position the hand slightly deeper toward the black-key zone throughout the scale so fingers reach G# and C# without lunging.',
          },
        ],
        guidedPractice:
          'Run Vibe’s three-key minor rotation (A minor -> E minor -> D minor) hands separately at 70 BPM, then 76 BPM.',
        independentPractice:
          'Follow each minor scale immediately with its minor tonic–dominant–tonic cadence (i – V – i) to hear why Harmonic Minor drives harmony.',
        shortAssessment:
          'Perform A Harmonic Minor, A Melodic Minor, E Harmonic Minor, and D Harmonic Minor without accidental errors.',
        completionCriteria:
          'Achieve at least 82% pitch, accidental, and rhythmic evenness accuracy at 76 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_30',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 30,
      regionNumber: 8,
      regionName: 'Counterpoint Citadel',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Left-Hand Alberti Bass & Waltz Accompaniment Patterns',
      subtitle: 'Classical Wrist-Rotation Patterns & 3/4 Oom-Pah-Pah Stride',
      durationMinutes: 18,
      xpReward: 175,
      isBoss: false,
      concept: 'Low-High-Middle-High Alberti bass (5-1-3-1) and 3/4 waltz bass-chord leaps',
      mentorDialogue:
        'Mozart loved Alberti bass, and Chopin loved the waltz! Let gentle forearm rotation keep your left hand gliding effortlessly.',
      practiceTarget: 'Classical Alberti bass etude and 3/4 waltz accompaniment hands together',
      targetBpm: 84,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Execute crisp, effortless left-hand Alberti bass (low-high-middle-high) and poised 3/4 waltz stride accompaniments underneath independent right-hand melodies.',
        stepByStepExplanation: [
          'Build the classic Alberti bass pattern on C Major: C3(5) - G3(1) - E3(3) - G3(1) in steady eighth notes, turning the forearm gently like turning a doorknob instead of hammering with isolated fingers.',
          'Keep Alberti bass hushed (p) with light thumb touch so the repeated top note G3 never thumps aggressively.',
          'Master the 3/4 Waltz ("Boom-Chik-Chik"): strike the low root bass on beat 1 with finger 5, then glide smoothly up to the light middle-register chord on beats 2 and 3 (lightly detached).',
          'Layer a lyrical Mozart-style melody in the right hand over both patterns while keeping the left hand on relaxed rhythmic autopilot.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates a Mozart Sonata-style Alberti accompaniment in C Major followed by a graceful 3/4 Chopin-inspired A Minor waltz pattern.',
        practicalExercise:
          'Play 4 measures of hands-together Alberti bass (C -> G7 -> C) in 4/4, then 4 measures of 3/4 Waltz accompaniment (Am -> Dm -> E7 -> Am) at 84 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing Alberti bass with a stiff motionless forearm, causing rapid left-hand cramping.',
            correction: 'Roll the forearm smoothly left-to-right between pinky and thumb so rotation does 80% of the work.',
          },
          {
            mistake: 'Stomping beats 2 and 3 of the 3/4 waltz heavily instead of letting beat 1 carry the downbeat weight.',
            correction: 'Think "DOWN - light - light": sink gently into beat 1 and bounce off beats 2 and 3 with feather-light chords.',
          },
        ],
        guidedPractice:
          'Lock in your left hand alone with Vibe’s accompaniment trainer for 8 bars, then bring in the right-hand melody smoothly.',
        independentPractice:
          'Practice the 3/4 waltz leap (bass note to chord) eyes-closed on beat 1->2 so your hand learns the exact keyboard leap distance.',
        shortAssessment:
          'Perform an 8-measure Classical accompaniment showcase alternating 4 bars of Alberti bass and 4 bars of 3/4 waltz hands together.',
        completionCriteria:
          'Achieve at least 82% rhythmic evenness, hand balance, and note accuracy at 84 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_31',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 31,
      regionNumber: 8,
      regionName: 'Counterpoint Citadel',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Syncopation, Dotted Rhythms & 3-Against-2 Polyrhythm Coordination',
      subtitle: 'Off-Beat Accents, Ties Across Barlines & Cross-Rhythm Mastery',
      durationMinutes: 20,
      xpReward: 185,
      isBoss: false,
      concept: 'Syncopated off-beat ties and composite 6-subdivision 3-against-2 polyrhythm',
      mentorDialogue:
        'Ready for true brain-hand independence? "Nice cup of tea" unlocks 3-against-2 polyrhythms like magic!',
      practiceTarget: 'Syncopated melody drill and hands-together 3-against-2 polyrhythm cycles',
      targetBpm: 76,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Execute tied off-beat syncopations accurately and coordinate 3-against-2 polyrhythms (triplets in one hand against duplet eighths in the other) fluently.',
        stepByStepExplanation: [
          'Anchor syncopation by keeping a rock-solid left-hand downbeat pulse while the right hand attacks on the "and" of beat 2 and ties across beat 3.',
          'Decode 3-against-2 mathematically on a 6-pulse grid: Both hands land on 1, RH hits 3, LH hits 4, RH hits 5 ("TO-geth-er | right | left | right" — "Nice cup of tea").',
          'Tap the composite rhythm on your knees first ("Both - R - L - R") until it swings smoothly, then invert the hands ("Both - L - R - L").',
          'Transfer the 3-against-2 rhythm to melodic notes (RH C-D-E triplet over LH C-G eighth-note duplet) keeping both lines musical and unhurried.',
        ],
        instrumentDemonstration:
          'Vibe plays a jazzy syncopated phrase followed by a visual 6-slot polyrhythm wheel demonstrating RH triplets against LH duplets.',
        practicalExercise:
          'Perform 4 bars of syncopated tied rhythms in 4/4, followed by 4 unbroken bars of 3-against-2 polyrhythm (RH triplets C-D-E-F-G-F over LH steady eighths C3-G3) at 76 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Pulling the steady left-hand duplet off-beat whenever the right hand plays a syncopated accent.',
            correction: 'Practice speaking "1-and-2-and-3-and-4-and" aloud while keeping the left hand locked strictly to the numbered beats.',
          },
          {
            mistake: 'Compressing the 3-against-2 polyrhythm into an uneven dotted rhythm ("1-2-3-pause").',
            correction: 'Count all 6 equal micro-pulses (1-2-3-4-5-6) at slow tempo first so the middle R-L-R exchange stays symmetrically spaced.',
          },
        ],
        guidedPractice:
          'Tap and then play Vibe’s 3-against-2 composite trainer starting at 56 BPM and stepping cleanly up to 76 BPM.',
        independentPractice:
          'Practice switching smoothly from 2-against-2 to 3-against-2 every two measures without letting the main quarter-note beat shift speed.',
        shortAssessment:
          'Complete an 8-measure rhythmic mastery check combining off-beat syncopations and 4 bars of clean 3-against-2 polyrhythm.',
        completionCriteria:
          'Achieve at least 82% rhythmic subdivision and bimanual independence accuracy at 76 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_32',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 32,
      regionNumber: 8,
      regionName: 'Counterpoint Citadel',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Baroque Counterpoint & Two-Voice Independence (Bach Minuet Study)',
      subtitle: 'Independent Melodic Lines, Articulation Contrast & Baroque Ornamentation',
      durationMinutes: 22,
      xpReward: 230,
      isBoss: true,
      bossTitle: 'Counterpoint Master: Baroque Two-Voice Independence',
      concept: 'Two equally important polyphonic voices with independent phrasing and Baroque articulation',
      mentorDialogue:
        'Counterpoint Citadel Boss! In Bach’s world, the left hand is not an accompanist — both hands sing equal intertwining melodies!',
      practiceTarget: '16-measure Bach Minuet in G Major study with independent articulation',
      targetBpm: 92,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Perform a 16-measure Baroque Minuet in G Major (Petzold/Bach Notebook style) with genuinely independent melodic phrasing, contrasting legato/non-legato articulation, and clean voice clarity without heavy pedal.',
        stepByStepExplanation: [
          'Play each voice completely solo first as an expressive melody: notice how the left-hand bass climbs and answers the right-hand treble in contrary motion.',
          'Apply authentic Baroque articulation: slur smooth stepwise eighth-note groups (legato) while playing wider quarter-note leaps gently detached (non-legato) for crystalline clarity.',
          'Practice contrasting articulations simultaneously (RH legato eighth notes while LH plays crisp detached quarter notes, and vice versa).',
          'Add a crisp, graceful Baroque mordent or ornament on the cadence without disturbing the poised 3/4 courtly dance pulse.',
        ],
        instrumentDemonstration:
          'Vibe performs the 16-bar Minuet in G Major at 92 BPM with dry Baroque clarity, highlighting how the two voices weave in contrary motion.',
        practicalExercise:
          'Counterpoint Master Study: Rehearse bars 1–8 and bars 9–16 hands separately with full articulation markings, then perform all 16 bars hands together at 92 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Using heavy sustain pedal to hide choppy fingerings, turning Baroque counterpoint into a muddy blur.',
            correction: 'Play with zero sustain pedal so finger legato and clean lifted phrasing shine transparently.',
          },
          {
            mistake: 'Making both hands articulate identically (staccato together when only one hand should detach).',
            correction: 'Isolate one measure at 60 BPM, consciously holding the legato voice deep while bouncing the detached voice cleanly.',
          },
        ],
        guidedPractice:
          'Shadow Vibe’s dual-voice color tracker (blue soprano, gold bass) through the complete 16-bar Minuet at 80 BPM, then 92 BPM.',
        independentPractice:
          'Play the piece twice switching spotlight focus: once singing along with the right-hand soprano, and once singing along with the left-hand bass line.',
        shortAssessment:
          'Counterpoint Master Boss Check: Perform the complete 16-measure Bach Minuet study with crisp two-voice independence at 92 BPM.',
        completionCriteria:
          'Pass the Counterpoint Master Boss with at least 88% pitch, articulation, and tempo accuracy at 92 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_33',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 33,
      regionNumber: 9,
      regionName: 'Royal Concert Conservatory',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Seventh Chords, Pop/Jazz Comping & Melodic Improvisation',
      subtitle: 'Maj7, Min7 & Dom7 Voicings Over a Classic ii–V–I Progression',
      durationMinutes: 20,
      xpReward: 190,
      isBoss: false,
      concept: 'Four-note seventh chords, ii7–V7–Imaj7 voice leading, and pentatonic melodic improvisation',
      mentorDialogue:
        'Welcome to the Royal Conservatory! Add a single 7th note to a triad and watch classic harmony bloom into lush pop and jazz color!',
      practiceTarget: 'Dm7–G7–Cmaj7 comping progression with improvised right-hand melody',
      targetBpm: 86,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Voice Major 7th (Cmaj7), Minor 7th (Dm7), and Dominant 7th (G7) chords smoothly through a ii–V–I progression and improvise tasteful right-hand melodies over comped harmony.',
        stepByStepExplanation: [
          'Build the three essential seventh chords in C: Dm7 (D-F-A-C), G7 (G-B-D-F), and Cmaj7 (C-E-G-B), hearing the soulful pull of the 3rd and 7th guide tones.',
          'Practice sleek guide-tone voice leading in the left hand: Dm7 (D-F-A-C) -> G7 (D-F-G-B, moving just two top notes down by half/whole step) -> Cmaj7 (C-E-G-B).',
          'Add rhythmic comping grooves: strike chords on beat 1 and the syncopated "and" of beat 2 to create warm modern pop/jazz momentum.',
          'Improvise 2-bar question-and-answer right-hand melodies using the C Major Pentatonic (C-D-E-G-A) and chord tones, leaving space to breathe between motifs.',
        ],
        instrumentDemonstration:
          'Vibe comps a velvety Dm7–G7–Cmaj7–Am7 groove in the left hand while spinning a relaxed, swinging right-hand melodic solo.',
        practicalExercise:
          'Loop 8 measures of Dm7 | G7 | Cmaj7 | Am7 at 86 BPM: play 4 bars focusing on tight left-hand comping voicings, then 4 bars adding improvised right-hand motifs.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing nonstop random scale runs during improvisation with zero rhythmic motifs or rests.',
            correction: 'Play a short 3-to-4-note melody, pause for 2 beats to let the harmony ring, then echo or answer your own idea.',
          },
          {
            mistake: 'Voicing four-note seventh chords too low in the muddy bass octave below C3.',
            correction: 'Keep dense 4-note voicings centered around C3–C4 (or split root in bass and 3rd/7th in middle register) for shimmering clarity.',
          },
        ],
        guidedPractice:
          'Trade 2-bar improvisational solos back and forth with Vibe over the live Dm7–G7–Cmaj7 backing rhythm at 86 BPM.',
        independentPractice:
          'Transpose the ii7–V7–Imaj7 voice-leading progression into G Major (Am7–D7–Gmaj7) for 4 minutes to lock in harmonic muscle memory.',
        shortAssessment:
          'Perform 8 continuous bars of voice-led Dm7–G7–Cmaj7–Am7 comping paired with a rhythmically grounded improvised melody.',
        completionCriteria:
          'Achieve at least 82% harmonic voicing accuracy and steady rhythmic comping at 86 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_34',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 34,
      regionNumber: 9,
      regionName: 'Royal Concert Conservatory',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Fluent Sight-Reading Strategies & Key Signature Mastery',
      subtitle: 'Pre-Scan Checklists, Pattern Chunking & Reading in G, F & D Major',
      durationMinutes: 20,
      xpReward: 195,
      isBoss: false,
      concept: 'STARS pre-reading scan (Signature, Time, Accidentals, Rhythm, Shifts) and eyes-ahead fluency',
      mentorDialogue:
        'Great sight-readers do not read note by note — they spot chords, scales, and key signatures in instant chunks!',
      practiceTarget: 'First-sight Grand Staff pieces in G Major (1#), F Major (1b), and D Major (2#)',
      targetBpm: 76,
      passingAccuracy: 84,
      pedagogy: {
        learningObjective:
          'Apply a structured 20-second pre-scan protocol to sight-read unfamiliar two-hand Grand Staff excerpts fluently in G Major, F Major, and D Major without stopping.',
        stepByStepExplanation: [
          'Run the 20-second STARS Pre-Scan before touching the keys: Key Signature (F# in G, Bb in F, F#/C# in D), Time signature, Accidentals, hardest Rhythm bar, and Hand Shifts.',
          'Chunk visual shapes instead of reading individual dots: recognize blocked triads, broken chord outlines, and 5-finger scale runs as single visual units.',
          'Train "eyes-ahead reading": force your eyes to glance into the next measure while your hands finish the current bar.',
          'Maintain strict forward pulse at a comfortable sight-reading tempo — if a note slips, keep moving cleanly to the next downbeat.',
        ],
        instrumentDemonstration:
          'Vibe performs a live narrated 20-second scan of an unseen G Major piece, highlighting F# landmarks and chord blocks before sight-reading straight through.',
        practicalExercise:
          'Sight-read three progressive 8-measure excerpts in sequence: Excerpt A in G Major (F#), Excerpt B in F Major (Bb), and Excerpt C in D Major (F#, C#) at 76 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Forgetting the key signature accidental (playing F natural in G Major or B natural in F Major) mid-piece.',
            correction: 'Play the scale and tonic triad of the key once silently on the keys during your 20-second pre-scan to prime your fingers.',
          },
          {
            mistake: 'Stopping and stuttering backwards whenever a single wrong note happens.',
            correction: 'Treat sight-reading like accompanying a live vocalist — never break the barline pulse; prioritize rhythm and bass notes first.',
          },
        ],
        guidedPractice:
          'Complete two timed 20-second scans with Vibe’s look-ahead spotlight cursor before sight-reading each 8-bar excerpt.',
        independentPractice:
          'Sight-read one fresh 8-measure piece daily at 75% tempo without stopping, keeping your gaze fixed above the keyboard.',
        shortAssessment:
          'First-sight performance of an unseen 12-measure Grand Staff piece in F Major or G Major at 76 BPM.',
        completionCriteria:
          'Achieve at least 84% pitch, key-signature accidental, and uninterrupted pulse accuracy at 76 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_35',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 35,
      regionNumber: 9,
      regionName: 'Royal Concert Conservatory',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Concert Repertoire Interpretation & Stage Memory Preparation',
      subtitle: 'Structural Memory Anchors, Endurance Pacing & Artistry Polish',
      durationMinutes: 22,
      xpReward: 210,
      isBoss: false,
      concept: 'Multi-layered memorization (harmonic, visual, aural, tactile) and concert architectural pacing',
      mentorDialogue:
        'Muscle memory alone can slip under stage lights — let’s build rock-solid harmonic landmarks and expressive storytelling for your Grand Recital!',
      practiceTarget: 'Full concert piece sectional runs, memory recovery drills, and complete dress rehearsal',
      targetBpm: 84,
      passingAccuracy: 86,
      pedagogy: {
        learningObjective:
          'Prepare a complete multi-section concert repertoire piece for stage performance using structural memory checkpoints, deliberate tempo architecture, and expressive interpretation.',
        stepByStepExplanation: [
          'Divide your recital piece into 4 clearly labeled structural landmarks (Section A Theme, Section B Development, Climax Peak, Coda Resolution).',
          'Practice "cold-start memory checkpoints": begin cleanly from Landmark B, C, or D without playing from measure 1, ensuring instant recovery if a slip occurs onstage.',
          'Map the overarching dynamic architecture so you save your truest fortissimo (ff) for the single highest structural climax rather than peaking too early.',
          'Run a full simulation rehearsal: walk mentally to the bench, breathe calmly, count two silent bars, perform straight through, and hold the final resonance cleanly.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates cold-start landmark jumps and compares a flat mechanical run against an architecturally paced concert interpretation.',
        practicalExercise:
          'Execute cold starts from Landmarks B, C, and D cleanly, then run a complete uninterrupted dress rehearsal of the concert repertoire piece at 84 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Relying solely on automatic finger habits so a single distraction forces restarting from bar 1.',
            correction: 'Name the harmonic chord progression aloud at every landmark so your analytical and aural memory instantly rescue your fingers.',
          },
          {
            mistake: 'Accelerating unconsciously through exciting loud passages and losing clarity in the climax.',
            correction: 'Channel excitement into richer arm-weight tone depth rather than faster tempo; anchor your internal subdivision on every barline.',
          },
        ],
        guidedPractice:
          'Run Vibe’s Stage Spotlight Drill: respond to randomized landmark jump cues before completing a full concert dress rehearsal.',
        independentPractice:
          'Play the entire concert piece once at 70% slow-motion tempo from memory (the ultimate test of genuine deep memorization), then once at full concert tempo.',
        shortAssessment:
          'Successfully execute 3 randomized landmark cold starts plus one uninterrupted concert-tempo rehearsal run.',
        completionCriteria:
          'Achieve at least 86% accuracy across landmark recovery and full-piece dress rehearsal at 84 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_36',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 36,
      regionNumber: 9,
      regionName: 'Royal Concert Conservatory',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Final Piano Mastery Assessment & Grand Kingdom Recital',
      subtitle: 'Complete Concert Showcase Integrating Technique, Harmony, Counterpoint & Artistry',
      durationMinutes: 28,
      xpReward: 400,
      isBoss: true,
      isFinalPerformance: true,
      bossTitle: 'Grand Kingdom Laureate: Final Piano Mastery Recital',
      concept:
        'Comprehensive piano artistry uniting scales, inversions, syncopated pedaling, counterpoint, sight-reading, and concert performance',
      mentorDialogue:
        'The Royal Concert Hall awaits! Step onto the stage and unleash everything you mastered from Middle C to concert artistry — become a Piano Kingdom Laureate!',
      practiceTarget: 'Complete Final Piano Mastery Recital & Comprehensive Technique Evaluation',
      targetBpm: 88,
      passingAccuracy: 92,
      pedagogy: {
        learningObjective:
          'Demonstrate complete Piano Kingdom mastery across a multi-part final assessment combining harmonic minor/arpeggio technique, first-sight reading, and a full expressive concert recital performance.',
        stepByStepExplanation: [
          'Part 1 — Technical Command: Perform one crisp Harmonic Minor scale and two-octave arpeggio showcasing balanced hand dome, smooth thumb crossings, and even tone.',
          'Part 2 — Sight-Reading & Harmony: Read an 8-measure Grand Staff excerpt with voice-led inversions cleanly on the first attempt without breaking pulse.',
          'Part 3 — Grand Kingdom Concert Recital: Deliver your full multi-section recital piece integrating expressive Romantic voicing, syncopated damper pedaling, contrapuntal clarity, and dynamic storytelling.',
          'Close the concert with poised final cadence resonance and a serene two-hand release as the Royal Conservatory celebrates your graduation.',
        ],
        instrumentDemonstration:
          'Vibe performs a celebratory conservatory showcase highlighting seamless transitions from Baroque clarity to Romantic pedaled sweep and final triumphant chords.',
        practicalExercise:
          'Final Mastery Gauntlet: Complete all three assessment movements consecutively — Technical Warmup, Sight-Reading Check, and the Grand Kingdom Concert Recital at 88 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Holding breath and tightening shoulders during the final assessment run.',
            correction: 'Exhale steadily at every phrase cadence and trust the slow, structured preparation you built across all 36 lessons.',
          },
          {
            mistake: 'Rushing the final cadence or lifting the pedal prematurely before the final tonic chord blooms.',
            correction: 'Hold the final tonic resonance for four generous beats, letting every overtone shimmer cleanly before releasing.',
          },
        ],
        guidedPractice:
          'Complete a calm 2-minute pre-recital warmup with Vibe, then launch directly into the official Final Piano Mastery Assessment.',
        independentPractice:
          'Celebrate your Piano Kingdom Laureate status by recording your recital performance and exploring new classical, film, and jazz repertoire using your 36-lesson toolkit.',
        shortAssessment:
          'Final Piano Mastery Assessment: Comprehensive evaluation of technical fluency, sight-reading accuracy, pedaling/voicing artistry, and uninterrupted recital delivery.',
        completionCriteria:
          'Earn Piano Kingdom Laureate certification by achieving at least 92% overall mastery across the final assessment at 88 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
  ],
  nodeCoordinates: {
    // Region 1 · Piano Garden (Act I)
    1: { x: 380, y: 4040, isSpecial: true, landmarkNear: 'pianoPetalCottage' },
    2: { x: 430, y: 3930 },
    3: { x: 455, y: 3820 },
    4: { x: 340, y: 3710, isBoss: true, landmarkNear: 'fairyLeafCottage' },
    // Region 2 · Finger Forest (Act I)
    5: { x: 205, y: 3600, isSpecial: true, landmarkNear: 'wizardGhost' },
    6: { x: 175, y: 3490, isSpecial: true, landmarkNear: 'waterLilyLogCabin' },
    7: { x: 285, y: 3380 },
    8: { x: 425, y: 3270, isBoss: true, landmarkNear: 'ancientMusicTree' },
    // Region 3 · Melody Mountains (Act I)
    9: { x: 480, y: 3160 },
    10: { x: 410, y: 3050, isSpecial: true },
    11: { x: 260, y: 2940, landmarkNear: 'melodyMountains' },
    12: { x: 185, y: 2830, isBoss: true, landmarkNear: 'mountainSphinxArch' },
    // Region 4 · Rhythm River (Act II)
    13: { x: 265, y: 2720, landmarkNear: 'metronomeWatermill' },
    14: { x: 405, y: 2610, isSpecial: true },
    15: { x: 465, y: 2500, isSpecial: true },
    16: { x: 360, y: 2390, isBoss: true, landmarkNear: 'rhythmRiverBridge' },
    // Region 5 · Harmony Meadows (Act II)
    17: { x: 215, y: 2280, landmarkNear: 'harmonyMeadowConservatory' },
    18: { x: 170, y: 2170 },
    19: { x: 275, y: 2060 },
    20: { x: 420, y: 1950, isBoss: true, landmarkNear: 'meadowMuseGazebo' },
    // Region 6 · Grand Piano Castle (Act II)
    21: { x: 470, y: 1840, landmarkNear: 'castlePromenade' },
    22: { x: 375, y: 1730 },
    23: { x: 230, y: 1620 },
    24: { x: 180, y: 1510, isBoss: true, landmarkNear: 'grandPianoCastle' },
    // Region 7 · Romantic Terrace (Act III)
    25: { x: 260, y: 1400, landmarkNear: 'romanticRoseTerrace' },
    26: { x: 395, y: 1290 },
    27: { x: 460, y: 1180, isSpecial: true },
    28: { x: 350, y: 1070, isBoss: true, landmarkNear: 'nocturneMoonPavilion' },
    // Region 8 · Counterpoint Citadel (Act III)
    29: { x: 205, y: 960, landmarkNear: 'counterpointCitadel' },
    30: { x: 175, y: 850 },
    31: { x: 280, y: 740, isSpecial: true },
    32: { x: 420, y: 630, isBoss: true, landmarkNear: 'baroquePipeOrganSpire' },
    // Region 9 · Royal Concert Conservatory (Act III)
    33: { x: 455, y: 520, landmarkNear: 'conservatoryColonnade' },
    34: { x: 350, y: 410 },
    35: { x: 225, y: 300 },
    36: { x: 300, y: 190, isBoss: true, landmarkNear: 'royalConcertHall' },
  },
  nodeStyle: {
    shape: 'piano_key',
    accentBorder: '#F9C30C',
    numberColor: '#b45309',
    decorSymbol: '🎹',
  },
};
