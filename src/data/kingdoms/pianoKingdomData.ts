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
      description: 'Play the C Major scale, finger thumb-tucks, intervals, and expressive acoustic phrasing.',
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
      subtitle: 'Five-Finger Pattern & Stepwise Exercise (RH)',
      durationMinutes: 12,
      xpReward: 160,
      isBoss: false,
      concept: 'Right hand C–D–E–F–G–F–E–D–C (1–2–3–4–5–4–3–2–1) and stepwise pattern E–D–C–D–E–E–E (3–2–1–2–3–3–3)',
      mentorDialogue:
        'Step into Finger Forest! Keep your right thumb on Middle C and follow the finger numbers smoothly.',
      practiceTarget: 'Play a smooth right-hand melodic exercise using fingers 1–5',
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
      subtitle: 'Two-Hand Coordination & Contrary Motion Study',
      durationMinutes: 16,
      xpReward: 250,
      isBoss: false,
      concept: 'Combine LH C–G bass pulse with RH C–D–E–F–G–F–E–D melodic motion',
      mentorDialogue:
        'Master both hands separately first, then combine slowly with relaxed, balanced weight!',
      practiceTarget: 'Play a two-hand coordination exercise steadily',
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
      title: 'Sharps, Flats and Touch Control',
      subtitle: 'Black Keys (C♯ / D♭) and Soft (p) vs Loud (f) Touch',
      durationMinutes: 14,
      xpReward: 260,
      isBoss: false,
      concept: 'Sharp (♯) raises a note, flat (♭) lowers it; touch control shapes acoustic volume',
      mentorDialogue: 'Sharp (♯) raises a pitch and flat (♭) lowers it — control volume smoothly through key weight!',
      practiceTarget: 'Play a 5-note exercise softly and loudly with touch control',
      targetBpm: 66,
      passingAccuracy: 75,
      pedagogy: {
        learningObjective:
          'Understand sharps (♯), flats (♭), enharmonic black keys like C♯/D♭, and soft (p) vs loud (f) acoustic piano touch.',
        stepByStepExplanation: [
          'Sharp (♯) raises a note one half step right; flat (♭) lowers a note one half step left.',
          'Locate C♯ right of C and D♭ left of D on the same black key.',
          'Press gently for a soft (p) piano tone and with firm arm weight for a loud (f) tone.',
          'Perform C–C♯–D–E–C smoothly with both soft and loud touch.',
        ],
        instrumentDemonstration:
          'Vibe plays C–C♯–D–E–C softly first, then loudly with natural acoustic piano resonance.',
        practicalExercise:
          'Play the five-note black-key phrase softly (p), then firmly (f).',
        commonMistakesAndCorrections: [
          {
            mistake: 'Stiffly striking keys when playing loud.',
            correction: 'Use relaxed forearm weight rather than stiff finger tension.',
          },
        ],
        guidedPractice:
          'Play C–C♯–D–E–C cleanly in Soft (p) touch, then Loud (f) touch.',
        independentPractice:
          'Compare soft and loud tones across white and black keys.',
        shortAssessment:
          'Demonstrate controlled soft and loud dynamics on C4–C♯4–D4–E4–C4.',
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
          'Keep natural piano tone and timing steady across every crossing.',
        ],
        instrumentDemonstration:
          'Vibe performs G major one octave with clear acoustic piano tone and finger numbers.',
        practicalExercise:
          'Practice Right Hand G major (1-2-3-1-2-3-4-5) and Left Hand G major (5-4-3-2-1-3-2-1).',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing F natural instead of F♯ near the top of the scale.',
            correction: 'Prepare finger 4 (RH) or finger 2 (LH) slightly forward toward F♯.',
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
    // ACT II · ACOUSTIC PIANO TECHNIQUE & EXPRESSION (Lessons 13–24)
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
      title: 'Piano Tone, Legato and Staccato',
      subtitle: 'Connected Smooth Touch vs Light Crisp Detachment',
      durationMinutes: 12,
      xpReward: 290,
      isBoss: false,
      concept: 'Controlling acoustic piano resonance with legato connection and staccato release',
      mentorDialogue:
        'Connect notes smoothly for warm legato singing, or bounce lightly from the wrist for crisp staccato!',
      practiceTarget: 'Play a melodic pattern with legato and staccato touch',
      targetBpm: 72,
      passingAccuracy: 75,
      pedagogy: {
        learningObjective:
          'Contrast connected legato weight transfer with crisp detached staccato articulation on an acoustic piano.',
        stepByStepExplanation: [
          'Play C–D–E–G–E–C smoothly by holding one key until the next finger lands (legato).',
          'Switch to staccato: tap and release lightly from the wrist for short, crisp notes.',
          'Keep shoulders and forearms relaxed in both touches.',
          'Listen closely to the clarity of each natural piano tone.',
        ],
        instrumentDemonstration:
          'Vibe performs C4–D4–E4–G4–E4–C4 first legato, then staccato on acoustic piano.',
        practicalExercise:
          'Complete the five-note pattern in both Legato and Staccato variants.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing staccato by jabbing from a stiff arm.',
            correction: 'Keep fingertips close to the keys and spring gently upward from the knuckle.',
          },
        ],
        guidedPractice:
          'Compare Legato and Staccato phrases cleanly with steady fingerings 1–2–3–5.',
        independentPractice:
          'Practice alternating 4 bars legato with 4 bars staccato.',
        shortAssessment:
          'Play the six-note phrase smoothly in both articulations.',
        completionCriteria:
          'Complete both Legato and Staccato exercises cleanly.',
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
      title: 'Steady Rhythm and Tempo Control',
      subtitle: 'Acoustic Metronome Alignment at 72–80 BPM',
      durationMinutes: 14,
      xpReward: 300,
      isBoss: false,
      concept: 'Maintaining an even 4/4 tempo pulse without rushing or dragging',
      mentorDialogue:
        'Use the metronome tick at 72 BPM and land every note squarely on the pulse!',
      practiceTarget: 'Keep a steady exercise aligned to an acoustic metronome click',
      targetBpm: 72,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Maintain steady tempo control at 72–80 BPM using a calm acoustic metronome pulse.',
        stepByStepExplanation: [
          'Start the metronome click at 72 BPM and count "1–2–3–4" before playing.',
          'Keep fingers relaxed and close to the keys to avoid rushing.',
          'Match every keystroke cleanly to the beat click.',
          'Finish on the final 2-beat half note without accelerating.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates C–D–E–G–E–D–C locked cleanly to a 72 BPM metronome.',
        practicalExercise:
          'Turn on the 72 BPM metronome click and play the steady 7-note pattern.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Speeding up on easy ascending patterns.',
            correction: 'Count every beat evenly in your head alongside the click.',
          },
        ],
        guidedPractice:
          'Play along with the 72 BPM click cleanly.',
        independentPractice:
          'Gradually test 72, 76, and 80 BPM with even tone.',
        shortAssessment:
          'Complete the sequence smoothly at steady tempo.',
        completionCriteria:
          'Complete the tempo-control drill accurately.',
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
      title: 'Left-Hand Chord Progressions',
      subtitle: 'C Major, F Major, G Major & A Minor Triads (4 Beats Each)',
      durationMinutes: 14,
      xpReward: 310,
      isBoss: false,
      concept: 'Sustained left-hand chords moving smoothly through C, F, G, and A minor',
      mentorDialogue:
        'Anchor your left hand calmly through C, F, G, and Am chords — hold each triad smoothly for four full beats.',
      practiceTarget: 'Hold C, F, G, and Am left-hand chords cleanly for 4 beats each',
      targetBpm: 72,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Play root-position left-hand triads (C major, F major, G major, A minor) smoothly for four beats each.',
        stepByStepExplanation: [
          'Shape each triad cleanly in the left hand: C–E–G, F–A–C, G–B–D, and A–C–E.',
          'Keep the wrist relaxed as you hold each chord for four steady counts.',
          'Move calmly to the next triad without jarring arm jumps.',
          'Listen for balanced, warm acoustic resonance across all three chord tones.',
        ],
        instrumentDemonstration:
          'Vibe performs C, F, G, and A minor left-hand triads for four beats each.',
        practicalExercise:
          'Play C major, F major, G major, and A minor in the left hand cleanly.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Collapsing the fifth finger when holding root-position triads.',
            correction: 'Support finger 5 with natural curved arch and balanced wrist height.',
          },
        ],
        guidedPractice:
          'Move smoothly through C -> F -> G -> Am.',
        independentPractice:
          'Check that every triad tone speaks simultaneously.',
        shortAssessment:
          'Play all four left-hand triads cleanly.',
        completionCriteria:
          'Complete C, F, G, and Am progression accurately.',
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
      title: 'Blocked Chords and Arpeggios',
      subtitle: 'C–F–G–C Solid Triads & Rolling Three-Note Patterns',
      durationMinutes: 16,
      xpReward: 320,
      isBoss: true,
      bossTitle: 'River Siren: Triad & Arpeggio Challenge',
      concept: 'Playing triads both together (blocked) and one note at a time (arpeggio)',
      mentorDialogue:
        'River Siren test! Play chords blocked as one rich sound and broken smoothly as flowing arpeggios!',
      practiceTarget: 'Play C–F–G–C in both blocked and broken arpeggio forms',
      targetBpm: 72,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Execute C, F, and G major triads cleanly in both solid blocked form and flowing 1–3–5 broken arpeggios.',
        stepByStepExplanation: [
          'Press all three triad notes together evenly for Blocked Chords.',
          'Roll smoothly from bottom to top (1–3–5) for Broken Arpeggios.',
          'Keep wrist motion supple and flowing from root to fifth.',
          'Complete both the Blocked Chords and Broken Arpeggios exercises.',
        ],
        instrumentDemonstration:
          'Vibe performs blocked C–F–G–C triads followed by broken C–E–G, F–A–C, and G–B–D arpeggios.',
        practicalExercise:
          'Switch between Blocked Chords and Broken Arpeggios and complete both cleanly.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing arpeggio fingers stiffly without subtle wrist rotation.',
            correction: 'Let the wrist glide slightly right as fingers 1–3–5 play sequentially.',
          },
        ],
        guidedPractice:
          'Complete both Blocked Chords and Broken Arpeggios cleanly.',
        independentPractice:
          'Practice both forms hands separately before combining.',
        shortAssessment:
          'River Siren Boss: Perform blocked chords and broken arpeggios.',
        completionCriteria:
          'Complete blocked and broken chord patterns accurately.',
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
      title: 'Strong Downbeats and Lead-In Counting',
      subtitle: 'Counting One Full 4/4 Bar Aloud Before Beat 1',
      durationMinutes: 15,
      xpReward: 330,
      isBoss: false,
      concept: 'Preparing rhythm internally with a four-beat lead-in before landing Beat 1',
      mentorDialogue:
        'Count a steady "1 – 2 – 3 – 4" aloud first so your fingers enter confidently right on Beat 1!',
      practiceTarget: 'Count a 4-beat lead-in and enter cleanly on Beat 1 across C–F–G–C',
      targetBpm: 72,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Establish an accurate internal pulse with a 1-bar count-in ("1–2–3–4") before launching Beat 1 cleanly.',
        stepByStepExplanation: [
          'Listen to four steady clicks (1–2–3–4) before touching the first key.',
          'Place fingers gently over C–E–G during beats 3 and 4.',
          'Drop calmly into Beat 1 on C major, then progress cleanly through F, G, and C.',
          'Maintain steady Beat 1 downbeats on every barline.',
        ],
        instrumentDemonstration:
          'Vibe counts four metronome clicks and lands cleanly on Beat 1 through C–F–G–C.',
        practicalExercise:
          'Start the metronome click, count four beats aloud, and enter on Beat 1.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Hesitating on Beat 1 because fingers were not positioned in advance.',
            correction: 'Prepare your hand silently over C major while counting beats 3 and 4.',
          },
        ],
        guidedPractice:
          'Practice clean Beat 1 entries through C–F–G–C.',
        independentPractice:
          'Count aloud without rushing beats 3 and 4.',
        shortAssessment:
          'Enter cleanly on Beat 1 after a steady four-beat count-in.',
        completionCriteria:
          'Complete the downbeat counting progression accurately.',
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
      title: 'Two-Hand Balance: Harmony and Melody',
      subtitle: 'Gentle Left-Hand Support Under Singing Right-Hand Line',
      durationMinutes: 15,
      xpReward: 340,
      isBoss: false,
      concept: 'Acoustic voicing balance: soft left-hand bass/harmony under singing right-hand melody',
      mentorDialogue:
        'Keep your left hand gentle and warm so your right-hand melody sings clearly above!',
      practiceTarget: 'Coordinate soft left-hand harmony with singing right-hand melody',
      targetBpm: 74,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Voicing control between both hands: quiet left-hand accompaniment supporting a clear, expressive right-hand line.',
        stepByStepExplanation: [
          'Keep left hand calm and soft on C3 and G3 bass notes.',
          'Let fingers 1–5 of the right hand carry a clear, singing melodic tone.',
          'Strike synchronized Beat 1 intervals cleanly together.',
          'Listen to how musical clarity improves when melody stands above accompaniment.',
        ],
        instrumentDemonstration:
          'Vibe plays the two-hand balance study with gentle LH harmony and singing RH melody.',
        practicalExercise:
          'Practice the right-hand singing line alone first, then combine with soft left-hand support.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing both hands at the same heavy loudness.',
            correction: 'Release slightly more natural arm weight into the right hand while keeping the left hand light.',
          },
        ],
        guidedPractice:
          'Complete both the two-hand voicing study and right-hand solo check.',
        independentPractice:
          'Record or listen carefully to ensure the melody clearly leads.',
        shortAssessment:
          'Play the balanced two-hand study cleanly.',
        completionCriteria:
          'Complete the two-hand balance exercise accurately.',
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
      title: 'Musical Phrases and Clean Cadences',
      subtitle: 'Shaping Phrase Rise, Breath & G–C Harmonic Resolution',
      durationMinutes: 15,
      xpReward: 360,
      isBoss: false,
      concept: 'Phrase shaping, natural wrist breath, and clean dominant-to-tonic cadence resolution',
      mentorDialogue:
        'Shape every phrase like a graceful musical sentence, breathing at the peak and landing calmly on the final C cadence!',
      practiceTarget: 'Play a shaped phrase cleanly through its G–C closing cadence',
      targetBpm: 74,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Shape an expressive acoustic piano phrase through its melodic rise, wrist breath, and final harmonic cadence.',
        stepByStepExplanation: [
          'Begin gently on C4+C3 and build softly up toward G4.',
          'Take a light wrist breath before resolving D4+G3 down to C4+C3.',
          'Hold the final cadence cleanly until the sound fades smoothly.',
          'Maintain steady beat alignment throughout.',
        ],
        instrumentDemonstration:
          'Vibe plays the phrasing study smoothly with a graceful final G–C cadence.',
        practicalExercise:
          'Perform the complete 7-step phrased progression smoothly from start to final cadence.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Cutting off the closing tonic chord abruptly.',
            correction: 'Hold the final C4+C3 cadence steadily for two full beats with relaxed fingers.',
          },
        ],
        guidedPractice:
          'Follow the phrase arch smoothly through the final cadence.',
        independentPractice:
          'Lift gracefully at the end of the cadence with a relaxed wrist.',
        shortAssessment:
          'Perform the phrased motif cleanly through the final cadence.',
        completionCriteria:
          'Complete the musical phrasing and cadence exercise accurately.',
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
      title: 'Your First Acoustic Piano Piece',
      subtitle: 'Two-Hand Acoustic Etude: Scales, Harmony, Phrasing & Dynamics',
      durationMinutes: 18,
      xpReward: 420,
      isBoss: true,
      bossTitle: 'Meadow Muse: Acoustic Piano Recital Showcase',
      concept: 'Combine LH C/F/G harmony, RH legato phrasing, controlled dynamics & steady tempo',
      mentorDialogue:
        'Meadow Muse Capstone! Bring together everything you have learned in one smooth, expressive acoustic performance!',
      practiceTarget: 'Perform a complete two-hand acoustic piano etude steadily',
      targetBpm: 76,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Perform a complete two-hand acoustic piano recital etude uniting chord harmony, legato phrasing, and soft/loud dynamics.',
        stepByStepExplanation: [
          'Position left hand over low C–G harmony and right hand over Middle C–G.',
          'Begin cleanly, shape the phrase smoothly through F and G harmony, and resolve cleanly to C.',
          'Test both soft (p) and loud (f) dynamic expression.',
          'Play smoothly from start to finish without stopping.',
        ],
        instrumentDemonstration:
          'Vibe performs both recital etudes smoothly on acoustic piano.',
        practicalExercise:
          'Complete Study I (Two-Hand Legato Etude) and Study II (Arpeggiated Harmony Study).',
        commonMistakesAndCorrections: [
          {
            mistake: 'Pausing mid-etude before moving left-hand harmonies.',
            correction: 'Keep your eyes slightly ahead of the next beat so both hands land together calmly.',
          },
        ],
        guidedPractice:
          'Perform Study I calmly from opening Beat 1 through the closing cadence.',
        independentPractice:
          'Practice Study I softly (p), then firmly (f) to refine dynamic control.',
        shortAssessment:
          'Meadow Muse Capstone: Perform the two-hand acoustic recital etude smoothly.',
        completionCriteria:
          'Complete the Lesson 20 acoustic recital etude accurately.',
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
      title: 'Chord Inversions',
      subtitle: 'C Major Root (C–E–G), 1st Inv (E–G–C) & 2nd Inv (G–C–E)',
      durationMinutes: 15,
      xpReward: 440,
      isBoss: false,
      concept: 'Inversions rearrange chord notes without changing chord name to reduce hand jumps',
      mentorDialogue:
        'Rearranging C–E–G into E–G–C and G–C–E keeps your left hand smooth and effortless!',
      practiceTarget: 'Play C major in all three positions with the left hand',
      targetBpm: 68,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Play C major in root position (C–E–G), 1st inversion (E–G–C), and 2nd inversion (G–C–E) smoothly with the left hand.',
        stepByStepExplanation: [
          'Play C major root position: C–E–G.',
          'Move bottom C up an octave to form 1st inversion: E–G–C.',
          'Move E up an octave to form 2nd inversion: G–C–E.',
          'Notice how keeping inversions close reduces unnecessary hand jumps.',
        ],
        instrumentDemonstration:
          'Vibe performs C major in Root, 1st Inversion, and 2nd Inversion.',
        practicalExercise:
          'Play C major Root, 1st Inversion, and 2nd Inversion cleanly with the left hand.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Confusing finger spacing between 1st and 2nd inversions.',
            correction: 'Use LH 5–3–1 on root/1st and 5–2–1 on 2nd inversion where C sits cleanly in the middle.',
          },
        ],
        guidedPractice:
          'Cycle C Root -> 1st Inv -> 2nd Inv -> Root calmly.',
        independentPractice:
          'Practice each inversion four beats per position with relaxed wrists.',
        shortAssessment:
          'Play all three C major positions accurately.',
        completionCriteria:
          'Complete C major inversions accurately.',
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
      title: 'Smooth Chord Changes',
      subtitle: 'Voice Leading Across C → F → G → C With Minimal Movement',
      durationMinutes: 16,
      xpReward: 450,
      isBoss: false,
      concept: 'Keep shared tones anchored while shifting only the moving chord notes',
      mentorDialogue: 'Leave shared notes in place so your hand glides effortlessly through C–F–G–C!',
      practiceTarget: 'Change between C, F, G, and C with minimal hand movement',
      targetBpm: 68,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Connect C → F → G → C smoothly using closest chord inversions and shared-tone voice leading.',
        stepByStepExplanation: [
          'Start on C (G3–C4–E4) or C4–E4–G4.',
          'Keep shared note C4 anchored while moving the remaining two fingers onto F (A3–C4–F4 or C4–F4–A4).',
          'Step smoothly to G (G3–B3–D4 or B3–D4–G4) and return cleanly to C.',
          'Observe which finger stays still during each transition.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates minimal-motion voice leading through C → F → G → C.',
        practicalExercise:
          'Play both Left-Hand and Right-Hand voice-led C → F → G → C progressions.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Jumping back to root position on every chord.',
            correction: 'Anchor the common note and shift only the remaining fingers.',
          },
        ],
        guidedPractice:
          'Cycle C → F → G → C smoothly with minimal wrist travel.',
        independentPractice:
          'Check that common tones stay relaxed and anchored.',
        shortAssessment:
          'Play smooth C → F → G → C voice leading without jumping.',
        completionCriteria:
          'Complete the voice-leading progression accurately.',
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
      title: 'Arpeggios',
      subtitle: 'One-Octave C Major Arpeggio (C–E–G–C · 1–2–3–5)',
      durationMinutes: 18,
      xpReward: 460,
      isBoss: false,
      concept: 'Playing broken chord tones C–E–G–C smoothly one octave with flexible wrist rotation',
      mentorDialogue:
        'Roll smoothly across C–E–G–C using 1–2–3–5 in the right hand and 5–3–2–1 in the left!',
      practiceTarget: 'Play a one-octave C major arpeggio with each hand and together',
      targetBpm: 72,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Perform a one-octave C major arpeggio (C–E–G–C ascending & descending) cleanly with each hand and together.',
        stepByStepExplanation: [
          'Right hand fingering: 1 on C4, 2 on E4, 3 on G4, 5 on C5.',
          'Left hand fingering: 5 on C3, 3 on E3, 2 on G3, 1 on C4.',
          'Let your wrist glide slightly horizontally instead of stretching wide.',
          'Practise each hand separately, then combine slowly an octave apart.',
        ],
        instrumentDemonstration:
          'Vibe performs one-octave C major arpeggios cleanly RH, LH, and hands together.',
        practicalExercise:
          'Complete Right Hand, Left Hand, and Both Hands arpeggio variants.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Pinning finger 1 to C while reaching C5.',
            correction: 'Release earlier keys smoothly as the arm glides forward.',
          },
        ],
        guidedPractice:
          'Play C–E–G–C–G–E–C smoothly at steady tempo.',
        independentPractice:
          'Keep wrist supple across the octave leap.',
        shortAssessment:
          'Perform a clean one-octave C major arpeggio.',
        completionCriteria:
          'Complete the C major arpeggio exercise accurately.',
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
      title: 'More Major Scales',
      subtitle: 'D Major (F♯, C♯), F Major (B♭) & B♭ Major (B♭, E♭)',
      durationMinutes: 20,
      xpReward: 480,
      isBoss: true,
      bossTitle: 'Grand Sovereign: Major Scales & Key Signatures',
      concept: 'Fluent major scales across D (2 sharps), F (1 flat), and B♭ (2 flats)',
      mentorDialogue:
        'Grand Sovereign challenge! Play D, F, and B♭ major scales evenly with confident sharps and flats!',
      practiceTarget: 'Play D, F, and B♭ major scales slowly and evenly',
      targetBpm: 72,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Play one-octave D major (F♯, C♯), F major (B♭), and B♭ major (B♭, E♭) scales with accurate fingerings.',
        stepByStepExplanation: [
          'D Major uses F♯ and C♯ (RH 1–2–3–1–2–3–4–5).',
          'F Major uses B♭ (RH passes thumb under finger 4: 1–2–3–4–1–2–3–4).',
          'B♭ Major uses B♭ and E♭ (RH 3–1–2–3–1–2–3–4).',
          'Practise each scale slowly and evenly before raising tempo.',
        ],
        instrumentDemonstration:
          'Vibe plays D major, F major, and B♭ major clearly one octave.',
        practicalExercise:
          'Practice all three major scale variants smoothly.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Using C-major thumb-under on F major.',
            correction: 'On F major RH, pass thumb under finger 4 after B♭ onto C4.',
          },
        ],
        guidedPractice:
          'Work calmly through D, F, and B♭ major.',
        independentPractice:
          'Notice how each key shape sits naturally under the hand.',
        shortAssessment:
          'Perform D, F, and B♭ major one octave.',
        completionCriteria:
          'Pass D, F, and B♭ major scale drills.',
        mediaStatus: 'interactive_synth_demo',
      },
    },

    // =========================================================================
    // ACT III · INTERMEDIATE MASTERY (Lessons 25–30) & ADVANCED (31–36)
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
      title: 'Seventh Chords',
      subtitle: 'Four-Note Harmony: C7, G7 & Dm7 Resolution',
      durationMinutes: 18,
      xpReward: 490,
      isBoss: false,
      concept: 'Adding the seventh creates tension that resolves cleanly home (C → G7 → C)',
      mentorDialogue:
        'Adding a fourth note creates rich seventh-chord color — hear how strongly G7 resolves back to C!',
      practiceTarget: 'Play C–G7–C and explore C7, G7, and Dm7',
      targetBpm: 72,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Build four-note seventh chords (C7 = C–E–G–B♭, G7 = G–B–D–F, Dm7 = D–F–A–C) and hear G7 → C resolution.',
        stepByStepExplanation: [
          'Add a seventh above the triad: C7 (C–E–G–B♭), G7 (G–B–D–F), Dm7 (D–F–A–C).',
          'Notice how F inside G7 creates pull back down to E inside C major.',
          'Strike C → G7 → C cleanly and listen to the tension and resolution.',
          'Explore all three seventh chords in the second variant.',
        ],
        instrumentDemonstration:
          'Vibe performs C → G7 → C followed by C7, G7, and Dm7 voicings.',
        practicalExercise:
          'Play C–G7–C and C7–G7–Dm7 cleanly.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing B natural instead of B♭ in C7.',
            correction: 'C7 uses lowered B♭; Cmaj7 uses natural B.',
          },
        ],
        guidedPractice:
          'Listen closely as G7 resolves home to C.',
        independentPractice:
          'Keep fingers curved so all four notes speak evenly.',
        shortAssessment:
          'Play C–G7–C and C7/G7/Dm7 chords accurately.',
        completionCriteria:
          'Complete the seventh chords drill accurately.',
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
      title: 'The ii–V–I Progression',
      subtitle: 'Dm7 → G7 → Cmaj7 Across Keys of C, F & G Major',
      durationMinutes: 18,
      xpReward: 510,
      isBoss: false,
      concept: 'The core ii–V–I cadence moving smoothly across C, F, and G major',
      mentorDialogue:
        'The ii–V–I progression (Dm7 → G7 → Cmaj7) flows naturally in every major key — try it in C, F, and G!',
      practiceTarget: 'Play a smooth ii–V–I progression in at least two keys',
      targetBpm: 72,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Play ii–V–I seventh-chord progressions cleanly across C (Dm7–G7–Cmaj7), F (Gm7–C7–Fmaj7), and G (Am7–D7–Gmaj7).',
        stepByStepExplanation: [
          'In C major: ii is Dm7 (D–F–A–C), V is G7 (G–B–D–F), I is Cmaj7 (C–E–G–B).',
          'Transpose the relationship into F major: Gm7 → C7 → Fmaj7.',
          'Transpose into G major: Am7 → D7 → Gmaj7.',
          'Hear the smooth voice resolution into the final major-seventh tonic chord.',
        ],
        instrumentDemonstration:
          'Vibe performs ii–V–I cleanly in C, F, and G major.',
        practicalExercise:
          'Practice ii–V–I across at least two key variants.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Forgetting key accidentals in F (B♭) or G (F♯).',
            correction: 'Double check B♭ inside Gm7/C7 and F♯ inside D7/Gmaj7.',
          },
        ],
        guidedPractice:
          'Move calmly from ii to V to I in C, F, and G.',
        independentPractice:
          'Pause briefly between chords to listen to the seventh resolution.',
        shortAssessment:
          'Play ii–V–I smoothly in at least two keys.',
        completionCriteria:
          'Complete ii–V–I progressions accurately.',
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
      title: 'Sustain Pedal Technique',
      subtitle: 'Clean Damper Pedal Changes on Every Harmony Change',
      durationMinutes: 20,
      xpReward: 520,
      isBoss: false,
      concept: 'Play chord first, press damper pedal immediately after, lift & re-press at chord change',
      mentorDialogue:
        'Press the sustain pedal right after playing the chord, and clear it cleanly on every harmony change so notes never smear!',
      practiceTarget: 'Play C–Am–F–G–C with clear sustain pedal changes',
      targetBpm: 68,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Understand acoustic damper sustain pedal mechanics and clear pedal cleanly whenever harmony changes.',
        stepByStepExplanation: [
          'Strike the chord cleanly first, then press the damper pedal smoothly.',
          'Lift and re-press the pedal right as the next chord arrives.',
          'Never hold the pedal blindly across changing harmonies — that creates muddy sound.',
          'Test Pedal Down vs Pedal Up through C–Am–F–G–C.',
        ],
        instrumentDemonstration:
          'Vibe plays C–Am–F–G–C showing how clean pedal clears keep resonance clear.',
        practicalExercise:
          'Toggle Sustain Pedal Down and play C–Am–F–G–C cleanly.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Holding the pedal down continuously across all chords.',
            correction: 'Reset the pedal cleanly at every harmonic change.',
          },
        ],
        guidedPractice:
          'Cycle C → Am → F → G → C with deliberate pedal clears.',
        independentPractice:
          'Listen closely for blurred chords when clearing late.',
        shortAssessment:
          'Play the chord progression with clean pedal changes.',
        completionCriteria:
          'Complete the sustain pedal chord sequence accurately.',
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
      title: 'Playing Dynamics and Expression',
      subtitle: 'Piano (p), Forte (f), Crescendo (<) & Diminuendo (>)',
      durationMinutes: 22,
      xpReward: 540,
      isBoss: true,
      bossTitle: 'Romantic Virtuoso: Dynamics & Expression',
      concept: 'Gradual crescendo swells and diminuendo tapers controlled by relaxed finger weight',
      mentorDialogue:
        'Romantic Boss! Shape every phrase from whisper-soft piano (p) through warm forte (f) and back cleanly!',
      practiceTarget: 'Play a phrased study with p, crescendo, f, and diminuendo',
      targetBpm: 72,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Control piano (p), forte (f), crescendo (<), and diminuendo (>) smoothly through finger weight and wrist balance.',
        stepByStepExplanation: [
          'Begin gently at piano (p) with relaxed fingertips.',
          'Gradually increase arm weight (crescendo <) toward the phrase peak at G4 forte (f).',
          'Taper weight smoothly back (diminuendo >) into the final piano resolution.',
          'Keep both chords and melody balanced throughout.',
        ],
        instrumentDemonstration:
          'Vibe performs the p < f > p dynamic wave smoothly across both hands.',
        practicalExercise:
          'Play the dynamic expression study listening for clear soft-to-loud-to-soft shading.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Jumping suddenly from very soft to harsh banging.',
            correction: 'Increase arm weight steadily step by step on each rising note.',
          },
        ],
        guidedPractice:
          'Shape p → crescendo → f → diminuendo smoothly.',
        independentPractice:
          'Repeat once softly (p) and once with wide dynamic swell.',
        shortAssessment:
          'Perform the expressive dynamics exercise cleanly.',
        completionCriteria:
          'Pass Romantic Virtuoso dynamics assessment.',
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
      title: 'Playing by Ear and Improvising',
      subtitle: 'Pentatonic Patterns (C–D–E–G–A) · Quarter & Eighth Phrases',
      durationMinutes: 18,
      xpReward: 560,
      isBoss: false,
      concept: 'Listening, echoing simple patterns, and creating short original C–D–E–G–A melodies on piano',
      mentorDialogue:
        'C, D, E, G, and A always blend smoothly together! Listen carefully, echo simple shapes, and invent your own 8-note phrase.',
      practiceTarget: 'Echo a short pattern and create an original 8-note C–D–E–G–A melody',
      targetBpm: 76,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Listen for pitch contour across C, D, E, G, and A and improvise simple quarter-note and eighth-note phrases on acoustic piano.',
        stepByStepExplanation: [
          'Explore the five notes C–D–E–G–A on the right hand.',
          'First echo the C–D–E–G–A–G–E–C motif by ear.',
          'Switch to Create Your Own Melody and invent an 8-note phrase mixing quarter and eighth rhythms.',
          'Leave brief breathing space at the end of each short phrase.',
        ],
        instrumentDemonstration:
          'Vibe plays clean piano-only C–D–E–G–A motifs with natural phrase rests.',
        practicalExercise:
          'Complete the Ear Echo motif and invent an 8-note melody in Create Your Own Melody mode.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing non-stop without clear phrase endings.',
            correction: 'Pause on C4 or G4 to let each musical idea settle naturally.',
          },
        ],
        guidedPractice:
          'Play C–D–E–G–A patterns by ear, then improvise freely.',
        independentPractice:
          'Sing your short motif aloud before playing it back on the keys.',
        shortAssessment:
          'Create and play a short original C–D–E–G–A piano melody.',
        completionCriteria:
          'Complete ear echo and 8-note improvisation cleanly.',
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
      title: 'Intermediate Piano Technique',
      subtitle: 'Inversions, Arpeggios, 7th Chords, Pedal & Expressive Dynamics',
      durationMinutes: 20,
      xpReward: 600,
      isBoss: false,
      concept: 'Uniting close LH harmony, arpeggios, seventh-chord tension, sustain pedal & dynamic expression',
      mentorDialogue:
        'Bring together inversions, flowing arpeggios, G7 → C resolution, clean pedal, and expressive dynamics in one complete intermediate etude!',
      practiceTarget: 'Complete the intermediate two-hand technique etude cleanly',
      targetBpm: 76,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Combine chord inversions, arpeggios, seventh-chord resolution (G7 → C), damper pedal, and expressive dynamics in one structured piece.',
        stepByStepExplanation: [
          'Open softly (p) with C arpeggio over LH C root harmony and pedal.',
          'Build smoothly through close F inversion toward the bright C5 peak.',
          'Sound G7 tension and resolve cleanly home to C major with calm pedal clear.',
          'Keep both hands balanced and relaxed throughout.',
        ],
        instrumentDemonstration:
          'Vibe performs the full intermediate acoustic etude combining every technique from Lessons 21–29.',
        practicalExercise:
          'Perform all 8 steps of the two-hand intermediate etude with sustain pedal and dynamics.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Letting the sustain pedal blur G7 into the final C resolution.',
            correction: 'Lift and re-press the pedal cleanly right as C4 + C3 lands.',
          },
        ],
        guidedPractice:
          'Practise slowly hands together from opening arpeggio through G7 → C cadence.',
        independentPractice:
          'Refine dynamic rise and clean pedal resets on each harmony shift.',
        shortAssessment:
          'Perform the complete intermediate piano exercise accurately.',
        completionCriteria:
          'Complete Lesson 30 intermediate etude accurately.',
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
