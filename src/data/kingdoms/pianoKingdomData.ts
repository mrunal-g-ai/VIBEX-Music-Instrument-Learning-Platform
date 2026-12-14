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
      title: 'Sharps, Flats and Touch Sensitivity',
      subtitle: 'Black Keys (C♯ / D♭) and Soft vs Firm Touch Control',
      durationMinutes: 14,
      xpReward: 260,
      isBoss: false,
      concept: 'Sharp (♯) raises a note, flat (♭) lowers it; touch speed shapes volume',
      mentorDialogue: 'Sharp (♯) raises a pitch and flat (♭) lowers it — control volume smoothly through touch!',
      practiceTarget: 'Play a 5-note melody softly and loudly with touch control',
      targetBpm: 66,
      passingAccuracy: 75,
      pedagogy: {
        learningObjective:
          'Understand sharps (♯), flats (♭), enharmonic black keys like C♯/D♭, and soft vs firm touch sensitivity dynamics.',
        stepByStepExplanation: [
          'Sharp (♯) raises a note one half step right; flat (♭) lowers a note one half step left.',
          'Locate C♯ right of C and D♭ left of D on the same black key.',
          'Press gently for a soft (p) tone and firmly for a louder (f) tone without forcing.',
          'Perform the 5-note C–C♯–D–E–C phrase smoothly in both soft and firm dynamics.',
        ],
        instrumentDemonstration:
          'Vibe plays C–C♯–D–E–C softly first, then loudly with firm key weight.',
        practicalExercise:
          'Perform the 5-note black-key melody softly and then loudly using VIBEX touch velocity control.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Hitting the key harshly when playing loud.',
            correction: 'Use balanced arm weight rather than stiff finger slamming.',
          },
        ],
        guidedPractice:
          'Play C–C♯–D–E–C cleanly in Soft (p) mode, then switch to Firm (f) mode.',
        independentPractice:
          'Compare soft and firm tones on white and black keys across one octave.',
        shortAssessment:
          'Demonstrate smooth soft and loud dynamic contrast on C4–C♯4–D4–E4–C4.',
        completionCriteria:
          'Complete the sharp/flat & dynamic touch sequence cleanly.',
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
      title: 'The G Major Scale and F♯',
      subtitle: 'One Sharp Scale · RH & LH Separately',
      durationMinutes: 16,
      xpReward: 280,
      isBoss: true,
      bossTitle: 'Mountain Sphinx: G Major Scale & F♯ Challenge',
      concept: 'G A B C D E F♯ G using RH 1-2-3-1-2-3-4-5 and LH 5-4-3-2-1-3-2-1',
      mentorDialogue:
        'Mountain Sphinx test! Play G major cleanly with F♯ and smooth thumb-under crossings!',
      practiceTarget: 'Play one octave of G major with each hand separately',
      targetBpm: 68,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Play the one-octave G Major scale (G A B C D E F♯ G) smoothly with right hand and left hand separately.',
        stepByStepExplanation: [
          'Replace F natural with the black key F♯ right before top G.',
          'Right hand: play 1–2–3 on G–A–B, tuck thumb smoothly under onto C, then play 2–3–4–5 up to G.',
          'Left hand: play 5–4–3–2–1 on G–A–B–C–D, cross finger 3 over thumb onto E, then finish 2–1 on F♯–G.',
          'Keep both tone and timing steady across the crossing point.',
        ],
        instrumentDemonstration:
          'Vibe performs G major one octave with clear Grand Piano tone and finger numbers.',
        practicalExercise:
          'Practice Right Hand G major (1-2-3-1-2-3-4-5) and Left Hand G major (5-4-3-2-1-3-2-1).',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing F natural instead of F♯ near the top of the scale.',
            correction: 'Prepare finger 4 (RH) or finger 2 (LH) slightly forward toward the F♯ black key.',
          },
        ],
        guidedPractice:
          'Follow Vibe through G–A–B–C–D–E–F♯–G one hand at a time.',
        independentPractice:
          'Repeat each hand cleanly five times slowly before raising tempo.',
        shortAssessment:
          'Play one full octave of G major cleanly with smooth thumb/finger crossings.',
        completionCriteria:
          'Pass the G major scale drill at 85% pitch and fingering accuracy.',
        mediaStatus: 'interactive_synth_demo',
      },
    },

    // =========================================================================
    // ACT II · INTERMEDIATE & KEYBOARD SKILLS (Lessons 13–24 · Regions 4–6)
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
      title: 'Choosing Voices (Tones)',
      subtitle: 'Grand Piano, Strings, Flute & Organ Character',
      durationMinutes: 12,
      xpReward: 290,
      isBoss: false,
      concept: 'Selecting instrument voices changes melody timbre and phrasing character',
      mentorDialogue:
        'Try the same melody on Grand Piano, Strings, Flute, and Organ — hear how its personality transforms!',
      practiceTarget: 'Play one short melody using three different voices',
      targetBpm: 72,
      passingAccuracy: 75,
      pedagogy: {
        learningObjective:
          'Audition multiple synthesized voices (Grand Piano, Strings, Flute, Organ) and adapt touch to each tone character.',
        stepByStepExplanation: [
          'Play the short melody first with the crisp hammer sound of Grand Piano.',
          'Switch to sustained Strings, singing Flute, and drawbar Organ tones.',
          'Notice how sustained voices blend legatos while percussive tones highlight rhythm.',
          'Try playing the melody across at least three voices.',
        ],
        instrumentDemonstration:
          'VIBEX Web Audio synthesizer plays C4–E4–G4–E4–C4 in Piano, Strings, Flute, and Organ.',
        practicalExercise:
          'Switch between at least 3 voices above the keyboard and complete the short melody.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing detached staccato notes on Strings without letting them breathe.',
            correction: 'Hold keys slightly longer when using sustained Strings or Organ voices.',
          },
        ],
        guidedPractice:
          'Play the C–E–G–E–C phrase once on Grand Piano, once on Strings, and once on Flute or Organ.',
        independentPractice:
          'Experiment matching bright melodies to Piano/Flute and warm pads to Strings.',
        shortAssessment:
          'Complete the melody while testing at least three synthesized voices.',
        completionCriteria:
          'Play the melody cleanly across three voices.',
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
      title: 'Rhythm Styles and Tempo',
      subtitle: 'Pop, Rock, Waltz, March & Ballad Grooves at 70–80 BPM',
      durationMinutes: 14,
      xpReward: 300,
      isBoss: false,
      concept: 'Drum/bass style selection, 70–80 BPM tempo control, and Start/Stop groove locking',
      mentorDialogue:
        'Pick a 4/4 Pop or Rock style around 70–80 BPM and keep every note locked without rushing!',
      practiceTarget: 'Play a steady melody over a 70–80 BPM drum pattern',
      targetBpm: 75,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Select rhythm styles, set comfortable 70–80 BPM tempo, and perform a steady melody aligned to the drum pattern.',
        stepByStepExplanation: [
          'Select a simple 4/4 Pop or Rock rhythm pattern (or preview Waltz, March, and Ballad).',
          'Dial tempo smoothly to 70–80 BPM.',
          'Use Start/Stop Rhythm to feel Beat 1 kick before entering.',
          'Keep your melody steady without speeding up.',
        ],
        instrumentDemonstration:
          'Vibe starts the 4/4 Pop groove at 75 BPM and plays C–D–E–G–E–D–C cleanly on the beat.',
        practicalExercise:
          'Start the rhythm at 75 BPM and play the steady 7-note melody without rushing.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Speeding up ahead of the snare/kick groove on simple phrases.',
            correction: 'Listen for the snare backbeat on beats 2 and 4 to stay relaxed.',
          },
        ],
        guidedPractice:
          'Play along with the 75 BPM Pop rhythm for steady timing.',
        independentPractice:
          'Switch between Pop, Rock, Waltz, March, and Ballad to hear how meters change feel.',
        shortAssessment:
          'Complete the melody over the rhythm groove at 70–80 BPM.',
        completionCriteria:
          'Complete the rhythm-backed melody sequence cleanly.',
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
      title: 'Auto Accompaniment and Left-Hand Chords',
      subtitle: 'C Major, F Major, G Major & A Minor 4-Beat Backing',
      durationMinutes: 14,
      xpReward: 310,
      isBoss: false,
      concept: 'Left-hand chords trigger full bass and drum backing tracks',
      mentorDialogue:
        'Left-hand C, F, G, and Am chords bring the whole rhythm band alive! Hold each chord 4 beats.',
      practiceTarget: 'Hold C, F, G, and Am left-hand chords for 4 beats each',
      targetBpm: 76,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Trigger left-hand chords (C major, F major, G major, A minor) steadily over 4-beat measures with auto accompaniment.',
        stepByStepExplanation: [
          'Form each triad smoothly in the left hand: C–E–G, F–A–C, G–B–D, and A–C–E.',
          'Hold each chord smoothly across all four beats while the bass and drum groove plays.',
          'Move calmly to the next chord right before the next barline.',
          'Listen to how the backing harmony shifts seamlessly with each chord.',
        ],
        instrumentDemonstration:
          'VIBEX Auto Accompaniment simulator backs each left-hand chord with bass + drums.',
        practicalExercise:
          'Play C major, F major, G major, and A minor in the left hand cleanly for 4 beats each.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Releasing the chord too early before Beat 4 finishes.',
            correction: 'Keep fingers calm until the next beat 1 downbeat.',
          },
        ],
        guidedPractice:
          'Cycle C -> F -> G -> Am steadily with Vibe’s accompaniment groove.',
        independentPractice:
          'Look ahead to the next root key while holding beats 3 and 4.',
        shortAssessment:
          'Trigger all four left-hand chords steadily with accompaniment.',
        completionCriteria:
          'Complete C, F, G, and Am accompaniment progression cleanly.',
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
      title: 'Single-Finger and Fingered Chords',
      subtitle: 'C–F–G–C Using Single-Key & Full Triad Chord Modes',
      durationMinutes: 16,
      xpReward: 320,
      isBoss: true,
      bossTitle: 'River Siren: Chord Mode Mastery Challenge',
      concept: 'Single-finger chord (1 root key) vs Fingered chord (full triad voicing)',
      mentorDialogue:
        'River Siren challenge! Master both Single-Finger convenience and Fingered triad control across C–F–G–C!',
      practiceTarget: 'Play C–F–G–C in both Single-Finger and Fingered modes',
      targetBpm: 76,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Compare Single-Finger chord triggering and full Fingered triad playing across C–F–G–C.',
        stepByStepExplanation: [
          'In Single-Finger mode, pressing a single root key triggers the full auto-accompanied major chord.',
          'In Fingered mode, you shape the full triad notes (C–E–G, F–A–C, G–B–D) yourself.',
          'Practice switching modes to understand speed vs harmonic control.',
          'Play C–F–G–C cleanly in both modes.',
        ],
        instrumentDemonstration:
          'VIBEX Chord Mode simulator demonstrates Single-Finger vs Fingered C–F–G–C.',
        practicalExercise:
          'Toggle between Single-Finger and Fingered chord modes and play C–F–G–C cleanly.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Relying only on Single-Finger mode without learning real triad shapes.',
            correction: 'Use Single-Finger to lock in rhythm, then switch to Fingered mode for real triad shapes.',
          },
        ],
        guidedPractice:
          'Complete C–F–G–C in both variants cleanly.',
        independentPractice:
          'Check that Fingered chords keep fingers 5-3-1 cleanly balanced.',
        shortAssessment:
          'River Siren Boss: Perform C–F–G–C across both chord modes.',
        completionCriteria:
          'Complete C–F–G–C chord-mode drill accurately.',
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
      title: 'Syncro Start and Count-In',
      subtitle: 'Arm Syncro Start & 1-Bar Count-In for Beat 1 Entry',
      durationMinutes: 15,
      xpReward: 330,
      isBoss: false,
      concept: 'Syncro start launches backing on your first chord; Count-in cues 4 clicks',
      mentorDialogue:
        'Hit Syncro Start — the backing band launches the exact instant your left hand strikes Beat 1!',
      practiceTarget: 'Enter cleanly on Beat 1 using Syncro Start and Count-In',
      targetBpm: 76,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Launch rhythm accompaniment effortlessly on Beat 1 using Syncro Start and 1-bar Count-In clicks.',
        stepByStepExplanation: [
          'Select your rhythm style cleanly before touching the keys.',
          'Enable Syncro Start so the band waits poised for your first key strike.',
          'Optionally trigger a 1-bar Count-In (1-2-3-4) to feel tempo before Beat 1.',
          'Strike C on Beat 1 and follow cleanly through F–G–C.',
        ],
        instrumentDemonstration:
          'Vibe arms Syncro Start, counts "1-2-3-4", and enters on Beat 1 with zero hesitation.',
        practicalExercise:
          'Arm Syncro Start, optionally use Count-In, and launch C–F–G–C on Beat 1.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Fumbling between clicking Start and jumping back to the keyboard.',
            correction: 'Let Syncro Start launch the groove automatically when you press your first chord.',
          },
        ],
        guidedPractice:
          'Repeat Syncro Start entry on C3 until Beat 1 feels natural.',
        independentPractice:
          'Practice counting "1-2-3-4" aloud along with the Count-In clicks.',
        shortAssessment:
          'Perform a clean Syncro Start Beat 1 entry through C–F–G–C.',
        completionCriteria:
          'Complete the Syncro Start progression cleanly.',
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
      title: 'Split Mode and Layering',
      subtitle: 'Left Bass/Chords | Right Melody & Piano+Strings Layer',
      durationMinutes: 15,
      xpReward: 340,
      isBoss: false,
      concept: 'Split assigns chords/bass to LH & melody to RH; Layer stacks two voices',
      mentorDialogue:
        'Split separates left chords from right melody, while Layer blends Piano and Strings into lush orchestration!',
      practiceTarget: 'Play a melody over LH split chords, then try Piano+Strings Layer',
      targetBpm: 76,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Play two-hand accompaniment + melody in Split Mode (C3–B3 | C4–E5) and hear dual-voice Piano + Strings Layering.',
        stepByStepExplanation: [
          'Split Mode splits the keyboard at B3 | C4: left side plays chords/bass, right side plays melody.',
          'Layer (Dual Voice) stacks Piano and warm Strings together across every key.',
          'Play the right-hand melody over left-hand chords in Split Mode first.',
          'Switch to Layer Mode to hear Piano + Strings resonate simultaneously.',
        ],
        instrumentDemonstration:
          'VIBEX software synthesizer demonstrates Split Mode (C3–B3 bass/chords + C4–E5 melody) and Piano+Strings dual layering.',
        practicalExercise:
          'Complete the Split Mode two-hand phrase, then switch to Layer Mode and play with dual tone.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Crossing the right hand below C4 into the left-hand split chord zone.',
            correction: 'Keep left hand in C3–B3 and right hand from Middle C4 upward.',
          },
        ],
        guidedPractice:
          'Toggle Split and Layer modes smoothly to hear both setups.',
        independentPractice:
          'Balance left-hand accompaniment softly underneath a bright right-hand melody.',
        shortAssessment:
          'Perform both Split Mode and Piano+Strings Layer phrases.',
        completionCriteria:
          'Complete Split and Layer demonstrations cleanly.',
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
      title: 'Intros, Endings and Fills',
      subtitle: 'Musical Lead-Ins, Phrase Drum Fills & Clean Cadences',
      durationMinutes: 15,
      xpReward: 360,
      isBoss: false,
      concept: 'Arranger Intro starts cleanly, Fill adds transition energy, Ending resolves smoothly',
      mentorDialogue:
        'Use an Intro to welcome listeners, a Fill between phrases, and an Ending to finish cleanly!',
      practiceTarget: 'Play a 16-bar short song using an Intro, one Fill, and an Ending',
      targetBpm: 78,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Trigger software Intro, Fill-In, and Ending transitions musically around a structured melody phrase.',
        stepByStepExplanation: [
          'Intro plays a short musical lead-in before Beat 1 of the main verse.',
          'Fill-In drops a lively snare/crash drum break right at the end of a phrase.',
          'Ending creates a polished closing cadence on the final chord.',
          'Combine Intro + melody + Fill + Ending cleanly.',
        ],
        instrumentDemonstration:
          'VIBEX software arranger triggers a synthesized 4-beat Intro, phrase Fill break, and resolved Ending.',
        practicalExercise:
          'Press Intro, play the song phrase, trigger one Fill-In, and close with Ending.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Pressing Fill or Ending late after the downbeat has already passed.',
            correction: 'Tap Fill-In on Beat 3 or 4 of a bar so it flows naturally into the next phrase.',
          },
        ],
        guidedPractice:
          'Cue Intro, play C–D–E–G–E–D–C smoothly, fire one Fill, and tap Ending.',
        independentPractice:
          'Practice feeling 4-bar phrase lengths before pressing Fill-In.',
        shortAssessment:
          'Complete the phrase using software Intro, Fill-In, and Ending cues.',
        completionCriteria:
          'Play the phrase cleanly with Intro/Fill/Ending cues.',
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
      title: 'Your First Full Keyboard Performance',
      subtitle: 'Complete Performance: Voice, Chords, Rhythm, Fill & Dynamics',
      durationMinutes: 18,
      xpReward: 420,
      isBoss: true,
      bossTitle: 'Meadow Muse: Complete Electronic Keyboard Showcase',
      concept: 'Combine voice, rhythm, auto accompaniment, intro/fill/ending & touch dynamics',
      mentorDialogue:
        'Meadow Muse Grand Performance! Pick your favorite piece and perform cleanly from Intro to Ending!',
      practiceTarget: 'Perform one complete piece from intro to ending without stopping',
      targetBpm: 78,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Perform a complete song ("Ode to Joy", "Twinkle, Twinkle, Little Star", "Jingle Bells", or "When the Saints Go Marching In") uniting all 20 lessons.',
        stepByStepExplanation: [
          'Choose your preferred song, voice (Grand Piano, Strings, Flute, Organ, or Piano+Strings), and rhythm style.',
          'Launch cleanly with Intro or Syncro Start and balance Soft/Firm touch dynamics.',
          'Play left-hand accompaniment with right-hand melody steadily, add one Fill, and finish with Ending.',
          'Keep going cleanly without stopping.',
        ],
        instrumentDemonstration:
          'Vibe performs a full keyboard arrangement uniting voice selection, rhythm groove, split accompaniment, fill, and ending.',
        practicalExercise:
          'Perform any of the 4 song choices from Intro to Ending without stopping.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Stopping if one small note slips mid-song.',
            correction: 'Keep riding the rhythm groove smoothly through to the Ending.',
          },
        ],
        guidedPractice:
          'Perform your chosen song with Vibe backing at 78 BPM.',
        independentPractice:
          'Try performing the same song once in Grand Piano and once in Layered Piano+Strings.',
        shortAssessment:
          'Meadow Muse Boss: Perform one full song cleanly from Intro to Ending.',
        completionCriteria:
          'Complete one full keyboard performance song accurately.',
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
