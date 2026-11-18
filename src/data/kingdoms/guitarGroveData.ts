/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicalKingdomConfig } from '../../types/kingdomAdventure';

export const GUITAR_GROVE_CONFIG: MusicalKingdomConfig = {
  id: 'guitar_grove',
  instrument: 'guitar',
  name: 'Guitar Grove',
  tagline: 'The Enchanted Musical Forest',
  subtitle:
    'Wander beneath giant guitar-shaped trees, master fretboard navigation, open and barre chords, fingerstyle independence, modal soloing, and the woodland concert stage.',
  mentor: 'vibe',
  mentorName: 'Vibe',
  mentorTitle: 'Acoustic Guitar AI Mentor',
  palette: {
    primary: '#64A0F1', // Sky blue
    secondary: '#ECB0EB', // Lavender pink
    accent: '#C3F79F', // Lime green
    dark: '#2371BA', // Deep blue
    light: '#987FD5', // Purple
    highlight: '#4A9082', // Teal
    pathColor: '#ECB0EB',
    streamColor: '#64A0F1',
    groundColors: ['#2371BA', '#1c558c', '#13395e'],
    officialHexes: {
      lavenderPink: '#ECB0EB',
      purple: '#987FD5',
      skyBlue: '#64A0F1',
      deepBlue: '#2371BA',
      teal: '#4A9082',
      limeGreen: '#C3F79F',
    },
  },
  regions: [
    {
      regionNumber: 1,
      id: 'guitar_region_1',
      name: 'Fretted Clearing',
      subtitle: 'Meet Your Guitar',
      description:
        'Discover guitar anatomy, six acoustic strings (EADGBE), 4-point sitting balance, and pick grip.',
      icon: '🎸',
      accentColor: '#C3F79F',
      bossTitle: 'Fretboard Pioneer: 6-String Identification Challenge',
      bossSkill: 'Instant String Pitch Recognition & Clean Thumb Plucking',
      targetY: 3920,
      lessonIds: ['gg_01', 'gg_02', 'gg_03', 'gg_04'],
    },
    {
      regionNumber: 2,
      id: 'guitar_region_2',
      name: 'Spider Pine Woods',
      subtitle: 'Fretting Mechanics & Finger Walk',
      description:
        'Master perpendicular fingertip placement, the zero-buzz rule, and chromatic spider walk exercises.',
      icon: '🌲',
      accentColor: '#987FD5',
      bossTitle: 'Spider Walk Master: 4-Finger Dexterity Gauntlet',
      bossSkill: 'Zero-Buzz Fretting & Independent 1-2-3-4 Finger Isolation',
      targetY: 3480,
      lessonIds: ['gg_05', 'gg_06', 'gg_07', 'gg_08'],
    },
    {
      regionNumber: 3,
      id: 'guitar_region_3',
      name: 'Strumming Rapids',
      subtitle: 'Rhythm, Meter & Strumming Grooves',
      description:
        'Develop flexible wrist down-strums, alternating up-strums, and steady 4/4 meter locking.',
      icon: '🌊',
      accentColor: '#4A9082',
      bossTitle: 'Rhythm Strum Champion: Continuous Pulse Mastery',
      bossSkill: 'Steady Down-Up Strumming & Clean String Damping',
      targetY: 3040,
      lessonIds: ['gg_09', 'gg_10', 'gg_11', 'gg_12'],
    },
    {
      regionNumber: 4,
      id: 'guitar_region_4',
      name: 'Chord Canopy',
      subtitle: 'Open Chord Triads (Em, C, G, D)',
      description:
        'Arch your knuckles to unlock ringing chords: E Minor, C Major, G Major, and D Major.',
      icon: '🍃',
      accentColor: '#ECB0EB',
      bossTitle: 'Chord Transition Virtuoso: The G-C-D Rapid Shift',
      bossSkill: 'Flawless Chord Switching with Anchor Fingers at 60 BPM',
      targetY: 2600,
      lessonIds: ['gg_13', 'gg_14', 'gg_15', 'gg_16'],
    },
    {
      regionNumber: 5,
      id: 'guitar_region_5',
      name: 'Harmony Highlands',
      subtitle: 'Folk Grooves & Arpeggio Picking',
      description:
        'Explore fingerpicking patterns (P-I-M-A), 3/4 waltz strumming, and A Major & A Minor.',
      icon: '🏔️',
      accentColor: '#64A0F1',
      bossTitle: 'Fingerstyle Bard: Acoustic Ballad Recital',
      bossSkill: 'Fluid Right-Hand Thumb-Finger Separation & Dynamic Expression',
      targetY: 2160,
      lessonIds: ['gg_17', 'gg_18', 'gg_19', 'gg_20'],
    },
    {
      regionNumber: 6,
      id: 'guitar_region_6',
      name: 'Concert Grove Stage',
      subtitle: 'Act II Acoustic Performance',
      description:
        'Master power chords, the Minor Pentatonic scale, full song structure, and your Act II stage recital.',
      icon: '✨',
      accentColor: '#C3F79F',
      bossTitle: 'Acoustic Guitar Sovereign: Live Concert Showcase',
      bossSkill: 'Complete Song Performance with Confident Strumming & Dynamics',
      targetY: 1720,
      lessonIds: ['gg_21', 'gg_22', 'gg_23', 'gg_24'],
    },
    {
      regionNumber: 7,
      id: 'guitar_region_7',
      name: 'Barre Ridge Summit',
      subtitle: 'Barre Chords, Picking Agility & Travis Picking',
      description:
        'Conquer movable E-shape and A-shape barre chords, string-skipping picking precision, expressive legato, and alternating-thumb Travis picking.',
      icon: '⛰️',
      accentColor: '#987FD5',
      bossTitle: 'Travis Picking Virtuoso: Alternating Thumb Independence',
      bossSkill: 'Independent Steady Thumb Bass Against Syncopated Treble Melodies',
      targetY: 1280,
      lessonIds: ['gg_25', 'gg_26', 'gg_27', 'gg_28'],
    },
    {
      regionNumber: 8,
      id: 'guitar_region_8',
      name: 'Blues & Modal Canyon',
      subtitle: 'Fretboard Connections, Bends & Modal Soloing',
      description:
        'Connect pentatonic and blues boxes up the neck, dial in pitch-accurate bends and vibrato, lock into funk grooves, and improvise in Dorian and Mixolydian modes.',
      icon: '🌌',
      accentColor: '#64A0F1',
      bossTitle: 'Modal Improviser: Dorian & Mixolydian Lead Gauntlet',
      bossSkill: 'Expressive Phrasing Across Connected Fretboard Scale Positions',
      targetY: 840,
      lessonIds: ['gg_29', 'gg_30', 'gg_31', 'gg_32'],
    },
    {
      regionNumber: 9,
      id: 'guitar_region_9',
      name: 'Woodland Concert Amphitheater',
      subtitle: 'Extended Harmony, Chord-Melody & Grand Showcase',
      description:
        'Color your chords with Maj7, Min7, and Add9 voicings, weave solo chord-melody arrangements, master stage tone dynamics, and conquer the Final Guitar Mastery Assessment.',
      icon: '🏆',
      accentColor: '#ECB0EB',
      bossTitle: 'Woodland Guitar Laureate: Final Concert Mastery Showcase',
      bossSkill: 'Complete Guitarist Command Across Harmony, Fingerstyle & Improvisation',
      targetY: 360,
      lessonIds: ['gg_33', 'gg_34', 'gg_35', 'gg_36'],
    },
  ],
  lessons: [
    // =========================================================================
    // ACT I · BEGINNER (Lessons 1–12 · Regions 1–3)
    // =========================================================================
    {
      id: 'gg_01',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 1,
      regionNumber: 1,
      regionName: 'Fretted Clearing',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'Guitar Anatomy & Sound Production',
      subtitle: 'Headstock, Soundboard, Frets & Acoustic Resonance',
      durationMinutes: 10,
      xpReward: 50,
      isBoss: false,
      concept: 'How string vibration transfers through the bridge to the resonant soundboard',
      mentorDialogue:
        "Welcome to Guitar Grove! I'm Vibe. Let's look at the body, neck, and strings of your acoustic guitar!",
      practiceTarget: 'Explore strings 1 through 6 and soundboard resonance',
      targetBpm: 60,
      passingAccuracy: 70,
      pedagogy: {
        learningObjective:
          'Identify all essential acoustic guitar components (headstock, tuning pegs, nut, fretboard, frets, soundhole, saddle, bridge) and explain how plucked string energy amplifies through the soundboard.',
        stepByStepExplanation: [
          'Trace the three major zones of the guitar: Headstock (tuning machines), Neck (nut, fretboard, metal fretwires, position dots), and Body (soundboard top, soundhole, bridge, and saddle).',
          'Pluck the thick 6th string gently over the soundhole and place your free palm softly against the wooden top to feel the soundboard vibrating.',
          'Compare plucking directly over the soundhole (warm, round tone) versus closer to the bridge (bright, crisp metallic tone).',
          'Press lightly on any string at the 12th fret to feel how shortening the vibrating string length raises pitch higher.',
        ],
        instrumentDemonstration:
          'Vibe walks through the acoustic guitar video overview and plucks open strings near the soundhole and bridge to showcase acoustic resonance.',
        practicalExercise:
          'Pluck each of the six open strings from thickest (6th) to thinnest (1st) twice at 60 BPM, letting each string ring clearly for 4 full beats before touching the next.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Resting the strumming forearm tightly over the middle of the soundboard, muting acoustic resonance.',
            correction: 'Rest the forearm on the upper curved rim (bout) of the guitar body so the spruce top stays free to vibrate.',
          },
          {
            mistake: 'Snapping strings sharply upward away from the soundhole so they slap loudly against the frets.',
            correction: 'Brush cleanly across the string parallel to the soundboard for a pure, ringing wooden tone.',
          },
        ],
        guidedPractice:
          'Watch the anatomy demonstration and match Vibe’s 6-string resonance check from string 6 down to string 1 at 60 BPM.',
        independentPractice:
          'Point to and name 8 guitar parts aloud on your own instrument, then listen to the tonal contrast between soundhole plucking and bridge plucking.',
        shortAssessment:
          'Pluck all 6 open strings cleanly in order without fret slap and identify tone differences across plucking zones.',
        completionCriteria:
          'Achieve at least 70% clean open-string tone and steady beat accuracy at 60 BPM.',
        mediaStatus: 'video_available',
        videoUrl: '/assets/videos/guitar/lessons/lesson_1_1_01_what_is_a_guitar.mp4',
      },
    },
    {
      id: 'gg_02',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 2,
      regionNumber: 1,
      regionName: 'Fretted Clearing',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'Ergonomic Sitting & The 4 Points of Balance',
      subtitle: 'Chest, Thigh, Forearm & Headstock Angle',
      durationMinutes: 10,
      xpReward: 60,
      isBoss: false,
      concept:
        'The 4 points of balance: right thigh, chest, right forearm, and fretting hand freedom',
      mentorDialogue:
        'Never strangle the neck! Your guitar should rest securely against your body without your fretting hand supporting its weight.',
      practiceTarget: 'Achieve stable sitting posture without supporting neck with left hand',
      targetBpm: 60,
      passingAccuracy: 70,
      pedagogy: {
        learningObjective:
          'Hold the guitar securely using the 4-point balance system so the fretting hand stays completely free to glide up and down the neck without tension.',
        stepByStepExplanation: [
          'Sit on the front edge of an armless chair with knees bent at 90 degrees and spine tall and balanced.',
          'Set the guitar waist snugly onto your right thigh (casual position) or left thigh with a footstool (classical position) and pull the back lightly against your chest.',
          'Drape your right forearm calmly over the upper bout so the guitar stays completely stable even if you remove your left hand completely.',
          'Tilt the headstock slightly upward (about 15–20 degrees) and keep the soundboard nearly vertical rather than tipping it flat like a table to peek at strings.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates the "no-hands balance test" in the posture video, letting go of the neck while plucking open strings steadily.',
        practicalExercise:
          'Hold the guitar in balanced posture, lift your left hand off the neck for 4 beats while plucking open strings 6-5-4-3 with your right thumb, then lightly touch the neck without shifting the guitar.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Tilting the guitar face upward toward the ceiling to see the frets, twisting the left wrist painfully.',
            correction: 'Keep the soundboard nearly vertical and lean forward slightly from the hips to glance down at the side fret dots.',
          },
          {
            mistake: 'Letting the guitar neck sag downward below horizontal so the left hand has to prop it up.',
            correction: 'Angle the headstock gently upward and anchor the body securely with the right forearm and chest.',
          },
        ],
        guidedPractice:
          'Follow Vibe’s 4-point posture check and pluck 8 steady open-string beats at 60 BPM without shoulder hunching.',
        independentPractice:
          'Practice setting up your 4-point balance from standing to sitting three times in a row before each daily session.',
        shortAssessment:
          'Maintain balanced posture through an 8-bar open-string plucking drill with relaxed shoulders and free fretting hand.',
        completionCriteria:
          'Achieve at least 70% steady plucking accuracy at 60 BPM while maintaining hands-free body stability.',
        mediaStatus: 'video_available',
        videoUrl: '/assets/videos/guitar/lessons/lesson_1_1_04_hold_the_guitar.mp4',
      },
    },
    {
      id: 'gg_03',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 3,
      regionNumber: 1,
      regionName: 'Fretted Clearing',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'String Identification & Standard Tuning',
      subtitle: 'E-A-D-G-B-E: Eddie Ate Dynamite Good Bye Eddie',
      durationMinutes: 12,
      xpReward: 70,
      isBoss: false,
      concept: 'Standard 6-string tuning: thick 6th string E2 to thin 1st string E4',
      mentorDialogue:
        'Remember the mnemonic: Eddie Ate Dynamite, Good Bye Eddie! Strings 6 to 1.',
      practiceTarget: 'Pluck each open string in order and match pitch',
      targetBpm: 60,
      passingAccuracy: 75,
      pedagogy: {
        learningObjective:
          'Instantly match string numbers (6 down to 1) with standard tuning pitch names (E2-A2-D3-G3-B3-E4) and tune up into pitch accurately.',
        stepByStepExplanation: [
          'Remember string numbering is reverse of thickness: the thickest string closest to your face is String 6 (Low E2); the thinnest string closest to the floor is String 1 (High E4).',
          'Lock in the letter sequence from String 6 to String 1 using "Eddie Ate Dynamite, Good Bye Eddie" (E-A-D-G-B-E).',
          'Pluck each open string clearly and trace it to its matching tuning peg on the headstock so you never turn the wrong peg.',
          'When tuning, always approach the target pitch from slightly flat (below) tuning UP into pitch so the gear tension locks firmly.',
        ],
        instrumentDemonstration:
          'Vibe plays the six-strings video guide and rings each open string (E2, A2, D3, G3, B3, E4) with pitch-matching tuner highlights.',
        practicalExercise:
          'Pluck E-A-D-G-B-E ascending (strings 6 to 1) and E-B-G-D-A-E descending (strings 1 to 6) in half notes at 60 BPM while calling each string number and letter aloud.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Calling the thickest string "String 1" because it is closest to the eyes.',
            correction: 'Always count from the floor upward for string numbers (1 = thinnest high E, 6 = thickest low E).',
          },
          {
            mistake: 'Cranking a tuning peg rapidly while the string is silent, risking snapping a string.',
            correction: 'Pluck the string repeatedly while turning its verified peg in tiny quarter-turns until the pitch centers smoothly.',
          },
        ],
        guidedPractice:
          'Respond to Vibe’s string callouts ("String 4 D!", "String 2 B!", "String 6 Low E!") within 2 beats at 60 BPM.',
        independentPractice:
          'Quiz yourself daily: call out a random letter (G, D, B, A, High E, Low E) and pluck the matching open string cleanly on beat 1.',
        shortAssessment:
          'Accurately locate and pluck 12 randomized open-string prompts by both string number and letter name.',
        completionCriteria:
          'Achieve at least 75% accuracy identifying and plucking all six standard-tuned open strings at 60 BPM.',
        mediaStatus: 'video_available',
        videoUrl: '/assets/videos/guitar/lessons/lesson_1_1_03_six_strings.mp4',
      },
    },
    {
      id: 'gg_04',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 4,
      regionNumber: 1,
      regionName: 'Fretted Clearing',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'Plectrum Grip & Open String Plucking',
      subtitle: 'Hold the Pick Between Index & Thumb at 45° Angle',
      durationMinutes: 15,
      xpReward: 100,
      isBoss: true,
      bossTitle: 'Fretboard Pioneer: 6-String Identification Challenge',
      concept: 'Firm but relaxed pick hold with tiny tip exposure for clean string glide',
      mentorDialogue:
        'Boss Challenge! Pluck all 6 open strings in random sequence without looking down at your right hand!',
      practiceTarget: 'Random open string call-and-response drill',
      targetBpm: 60,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Hold a guitar plectrum securely with relaxed grip pressure and execute clean single-string downstrokes across all six strings without watching the picking hand.',
        stepByStepExplanation: [
          'Curl your right index finger gently like a trigger, rest the pick across the side pad of the first joint with the pointed tip perpendicular to the finger, and lay the flat pad of your thumb directly on top.',
          'Expose only 3–4mm of the pick tip so it glides smoothly over strings without catching or flipping sideways.',
          'Slightly angle the leading edge of the pick (15–30 degrees) so it slices cleanly across the string with crisp acoustic attack.',
          'Anchor the side of your wrist lightly near the bridge pins to feel string spacing spatially across strings 6 through 1 without staring down.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates exact thumb-and-index pick grip in the lesson video, then plays clean single-string patterns across E-A-D-G-B-E.',
        practicalExercise:
          'Fretboard Pioneer Boss Drill: Play 4 steady quarter-note downstrokes per string climbing 6 -> 1 -> 6, then execute a 12-note random open-string sequence at 60 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Pinching the pick between fingertips like holding a pencil, making it wobble and drop into the soundhole.',
            correction: 'Place the pick across the curled SIDE of the index finger and clamp flatly with the thumb pad like turning a key.',
          },
          {
            mistake: 'Squeezing the pick with a white-knuckle death grip that creates harsh clicking sounds.',
            correction: 'Hold just firmly enough that a friend could still slide it out with a gentle tug — relaxed grip produces warm tone.',
          },
        ],
        guidedPractice:
          'Complete Vibe’s 6-string pick control warmup and eyes-up Boss call-and-response sequence at 60 BPM.',
        independentPractice:
          'Practice plucking alternating string skips (6-4-5-3-4-2-3-1) at 60 BPM while looking straight ahead to lock in right-hand string-distance memory.',
        shortAssessment:
          'Fretboard Pioneer Boss Check: Execute a 16-note randomized open-string picking sequence cleanly with zero accidental neighbor-string hits.',
        completionCriteria:
          'Pass the Fretboard Pioneer Boss with at least 85% string accuracy and steady beat alignment at 60 BPM.',
        mediaStatus: 'video_available',
        videoUrl: '/assets/videos/guitar/lessons/lesson_1_1_05_hold_the_pick.mp4',
      },
    },
    {
      id: 'gg_05',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 5,
      regionNumber: 2,
      regionName: 'Spider Pine Woods',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'Fretting Mechanics & The Zero-Buzz Rule',
      subtitle: 'Finger Perpendicularity & Pressing Just Behind the Fretwire',
      durationMinutes: 12,
      xpReward: 70,
      isBoss: false,
      concept:
        'Placing fingertips directly behind the metal fretwire with tall curved knuckles to eliminate buzzing',
      mentorDialogue:
        'Enter the Spider Pine Woods! Always press right behind the metal fret wire, never directly on top or far behind!',
      practiceTarget: 'Single-fret clarity test on strings 1, 2, and 3',
      targetBpm: 60,
      passingAccuracy: 75,
      pedagogy: {
        learningObjective:
          'Produce clear, buzz-free fretted notes on strings 1–6 using minimal finger pressure placed directly behind the fretwire with a centered thumb behind the neck.',
        stepByStepExplanation: [
          'Place the pad of your left thumb vertically against the center-back spine of the guitar neck (opposite your middle finger), leaving open daylight under your palm.',
          'Curve your fretting finger like a bridge so the very tip (just below the fingernail) approaches the fretboard at a nearly 90-degree angle.',
          'Land your fingertip in the "sweet spot" — 1 to 2 millimeters immediately behind the metal fretwire toward the headstock — where minimum force yields maximum clarity.',
          'Run the "pressure threshold test": pluck the string while gently increasing pressure from a muted click until the exact instant a pure singing pitch rings out.',
        ],
        instrumentDemonstration:
          'Vibe shows proper left-hand thumb alignment in the lesson video and contrasts buzzy mid-fret fretting against crystal-clear sweet-spot fretting.',
        practicalExercise:
          'Play sweet-spot single notes on Fret 1, Fret 2, and Fret 3 across strings 1 (High E), 2 (B), and 3 (G) in half notes at 60 BPM, listening for zero metallic rattle.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Pressing right in the dead center or back edge of the fret space, causing harsh metallic buzzing.',
            correction: 'Slide your fingertip forward until you practically feel the ridge of the metal fretwire beside your skin.',
          },
          {
            mistake: 'Letting the palm wrap tightly against the bottom edge of the neck, flattening fingers onto neighboring strings.',
            correction: 'Drop the left thumb lower toward the midline of the neck back so your knuckles arch high and clear adjacent open strings.',
          },
        ],
        guidedPractice:
          'Match Vibe’s slow buzz-free tone test across frets 1–3 on treble strings 1, 2, and 3 at 60 BPM.',
        independentPractice:
          'Perform the pressure threshold test on every fret 1–4 of strings 1 and 6 to discover how little squeeze is actually needed for clean tone.',
        shortAssessment:
          'Play 12 prompted single-fret notes across strings 1, 2, and 3 with pure sustain and zero fret buzz.',
        completionCriteria:
          'Achieve at least 75% clean pitch recognition and buzz-free sustain at 60 BPM.',
        mediaStatus: 'video_available',
        videoUrl: '/assets/videos/guitar/lessons/lesson_1_1_08_left_hand_position.mp4',
      },
    },
    {
      id: 'gg_06',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 6,
      regionNumber: 2,
      regionName: 'Spider Pine Woods',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'The 1-2 Spider Finger Walk',
      subtitle: 'Index & Middle Finger Alternation on Frets 1 & 2',
      durationMinutes: 14,
      xpReward: 80,
      isBoss: false,
      concept: 'Independent finger lifting and planting with minimal tension',
      mentorDialogue:
        'Walk your fingers like little spider legs! Keep fingers curled like claws.',
      practiceTarget: 'Fret 1 and 2 chromatic walk on all 6 strings',
      targetBpm: 60,
      passingAccuracy: 75,
      pedagogy: {
        learningObjective:
          'Alternate fretting fingers 1 (index) and 2 (middle) cleanly across all six strings using minimal hover height and smooth finger-down economy of motion.',
        stepByStepExplanation: [
          'Assign one finger per fret: Finger 1 owns Fret 1 (or Fret 5 for a slightly easier starting stretch), Finger 2 owns the adjacent Fret 2 (or Fret 6).',
          'Play String 6 Fret 1 (finger 1), then leave finger 1 anchored lightly down while planting finger 2 onto Fret 2 for seamless legato continuity.',
          'Step smoothly across String 5, 4, 3, 2, and 1 playing 1-2 on every string, keeping idle fingers hovering less than 1 cm above the strings.',
          'Reverse downward from String 1 back to String 6 playing 2-1, releasing finger 2 right as the pick strikes finger 1’s note.',
        ],
        instrumentDemonstration:
          'Vibe performs the 1-2 chromatic spider walk across all 6 strings at 60 BPM with synchronized left-hand fretting and right-hand pick attacks.',
        practicalExercise:
          'Ascend Strings 6 -> 1 playing frets 1-2 on each string, then descend Strings 1 -> 6 playing frets 2-1 in steady quarter notes at 60 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Flinging unused fingers 3 and 4 far away from the fretboard whenever fingers 1 and 2 play.',
            correction: 'Keep all four fingertips softly curved directly over their own fret lanes at all times.',
          },
          {
            mistake: 'Picking the string slightly before the fretting finger finishes pressing down, creating a dead thud.',
            correction: 'Land the fingertip a tiny fraction before the pick glides through the string so every note blooms cleanly.',
          },
        ],
        guidedPractice:
          'Walk strings 6 -> 1 -> 6 with Vibe’s rhythmic metronome tracker at 60 BPM.',
        independentPractice:
          'Run the 1-2 walk starting at Fret 5 (easier spacing) twice, then shift down to Fret 1 twice with zero fret buzz.',
        shortAssessment:
          'Perform one complete 6-string ascending (1-2) and descending (2-1) spider walk cleanly at 60 BPM.',
        completionCriteria:
          'Achieve at least 75% clean fretted pitch and beat accuracy across all 6 strings at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_07',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 7,
      regionNumber: 2,
      regionName: 'Spider Pine Woods',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'Ring & Pinky Finger Reinforcement',
      subtitle: 'Fret 3 & 4 Isolation to Overcome the Tendon Link',
      durationMinutes: 15,
      xpReward: 80,
      isBoss: false,
      concept: 'Overcoming the anatomical connection between fingers 3 and 4',
      mentorDialogue:
        'Fingers 3 and 4 are stubborn buddies! Give your pinky extra knuckle height so it rings loud and clear.',
      practiceTarget: 'Fret 3 and 4 isolation drill across strings 1 to 4',
      targetBpm: 60,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Strengthen ring (finger 3) and pinky (finger 4) independence across frets 3 and 4 so every chord extension and scale run sounds clear without pinky collapse.',
        stepByStepExplanation: [
          'Angle the left palm slightly parallel to the neck rather than twisted away so the shorter pinky reaches Fret 4 comfortably without overstretching.',
          'Plant fingers 1 and 2 lightly on frets 1 and 2 as stabilizers while alternating finger 3 (Fret 3) and finger 4 (Fret 4) on String 1.',
          'Stand finger 4 cleanly on its bony fingertip pad directly behind Fret 4 — never let the pinky curl underneath the neck out of sight.',
          'Climb cleanly across Strings 1, 2, 3, and 4 using patterns 3-4-3-4 and 2-3-4-3 at slow, relaxed tempo.',
        ],
        instrumentDemonstration:
          'Vibe isolates frets 3 and 4 across strings 1–4 at 60 BPM, showing how subtle wrist angle puts the pinky right over Fret 4 effortlessly.',
        practicalExercise:
          'Play 4 cycles of frets 3-4-3-4 on String 1, String 2, String 3, and String 4, followed by a 2-3-4-3 triplet climb at 60 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Hiding the pinky curled underneath the neck while fingers 1-2-3 play.',
            correction: 'Keep the pinky poised right above Fret 4 like a ready soldier — never let it drop below the fretboard edge.',
          },
          {
            mistake: 'Laying the pinky flat sideways on the string so it buzzes weakly.',
            correction: 'Shift the left elbow slightly forward toward your torso so the pinky curves naturally down on its tip.',
          },
        ],
        guidedPractice:
          'Follow Vibe’s 3-4 independence ladder across strings 1 through 4 at 60 BPM, pausing to shake out hand fatigue between rounds.',
        independentPractice:
          'Spend 3 focused minutes daily playing 3-4-3-4 at Fret 5 (frets 7 & 8) and then at Fret 1 (frets 3 & 4) for clear tone.',
        shortAssessment:
          'Execute a 4-string ring-and-pinky isolation test (frets 3 and 4 on strings 1–4) with zero muted pinky notes.',
        completionCriteria:
          'Achieve at least 80% clear pitch accuracy on ring and pinky fretted notes at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_08',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 8,
      regionNumber: 2,
      regionName: 'Spider Pine Woods',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'The Complete 1-2-3-4 Chromatic Spider Walk',
      subtitle: 'Four-Fret Synchronized Alternate Picking',
      durationMinutes: 18,
      xpReward: 120,
      isBoss: true,
      bossTitle: 'Spider Walk Master: 4-Finger Dexterity Gauntlet',
      concept:
        'Ascending and descending 1-2-3-4 patterns across all 6 strings with alternate down-up picking',
      mentorDialogue:
        'Spider Walk Master challenge! Play 1-2-3-4 across all 6 strings cleanly with zero fret buzz at 60 BPM!',
      practiceTarget: '6-string full chromatic spider walk',
      targetBpm: 60,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Perform the complete 4-finger chromatic spider walk (1-2-3-4 ascending, 4-3-2-1 descending) across all six strings synchronized with alternating down-up pick strokes.',
        stepByStepExplanation: [
          'Assign fingers 1-2-3-4 to frets 1-2-3-4 on String 6 and pair each fret with strict alternate picking: Fret 1 (Down), Fret 2 (Up), Fret 3 (Down), Fret 4 (Up).',
          'Keep fingers 1, 2, and 3 resting lightly down as you climb to finger 4 on the same string, then move finger 1 cleanly to the next string while 2-3-4 release smoothly.',
          'At the top of String 1 (Fret 4), reverse cleanly down 4-3-2-1 across every string back to String 6 Fret 1 without breaking the beat.',
          'Keep every single note equal in volume and buzz-free — clarity and synchronization always beat sloppy speed.',
        ],
        instrumentDemonstration:
          'Vibe runs the full 48-note chromatic spider walk (Strings 6 -> 1 ascending, Strings 1 -> 6 descending) at 60 BPM with synchronized D-U-D-U pick indicators.',
        practicalExercise:
          'Spider Walk Master Gauntlet: Execute all 6 strings ascending (1-2-3-4) and all 6 strings descending (4-3-2-1) in continuous quarter notes with alternate picking at 60 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Breaking alternate picking whenever crossing to a new string (using two downstrokes in a row).',
            correction: 'Lock in the repeating grid: beats 1 & 3 are ALWAYS Down, beats 2 & 4 are ALWAYS Up across every string change.',
          },
          {
            mistake: 'Pausing half a beat between String 4 and String 3 while repositioning the whole hand.',
            correction: 'Prepare finger 1 over the next string as soon as finger 4 strikes Fret 4 so the string crossing flows seamlessly.',
          },
        ],
        guidedPractice:
          'Complete the 6-string spider walk alongside Vibe’s D-U-D-U metronome guide at 54 BPM, then full 60 BPM Boss speed.',
        independentPractice:
          'Use the 1-2-3-4 spider walk as your permanent 2-minute warmup before every guitar session, gradually shifting across neck positions.',
        shortAssessment:
          'Spider Walk Master Boss Check: Complete an uninterrupted 6-string ascending and descending 1-2-3-4 chromatic run at 60 BPM.',
        completionCriteria:
          'Pass the Spider Walk Master Boss with at least 85% pitch, cleanliness, and rhythmic accuracy at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_09',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 9,
      regionNumber: 3,
      regionName: 'Strumming Rapids',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'Down-Strum Mechanics & Wrist Relaxation',
      subtitle: 'The Gravity Drop Across Strings 6 to 1',
      durationMinutes: 12,
      xpReward: 70,
      isBoss: false,
      concept: 'Using forearm rotation and loose wrist rather than rigid arm stroking',
      mentorDialogue:
        'Welcome to Strumming Rapids! Brush through all 6 strings like water flowing downhill — keep your wrist loose like turning a doorknob.',
      practiceTarget: 'Quarter-note down-strums on open strings at 60 BPM',
      targetBpm: 60,
      passingAccuracy: 75,
      pedagogy: {
        learningObjective:
          'Execute smooth, musical quarter-note down-strums across all six strings using relaxed wrist-and-forearm rotation with unified chime rather than clunky string-by-string raking.',
        stepByStepExplanation: [
          'Shake your strumming hand like flicking water droplets off your fingertips to feel the loose, effortless wrist rotation needed for great strumming.',
          'Slightly tilt the pick’s back edge upward on down-strums so the tip brushes cleanly across strings 6 through 1 without snagging on the thick wound bass strings.',
          'Sweep in a compact arc just past String 1 and return smoothly upward in the air ("air upstroke") to stay perfectly synchronized with the 4/4 pulse.',
          'Listen for a unified, shimmering acoustic sweep on beats 1, 2, 3, and 4 at 60 BPM.',
        ],
        instrumentDemonstration:
          'Vibe performs 8 measures of steady quarter-note down-strums over an open Em/open-string strum groove, showing the pendulum air-return motion.',
        practicalExercise:
          'Play 8 bars of steady quarter-note down-strums (4 beats per bar), giving Beat 1 a gentle warm accent and keeping Beats 2-3-4 relaxed and crisp at 60 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Pumping the entire elbow and upper arm stiffly up and down like chopping wood.',
            correction: 'Anchor the elbow loosely against the upper guitar bout and let 70% of the strum come from gentle forearm twist and wrist flick.',
          },
          {
            mistake: 'Digging half the pick deep between the strings so it gets stuck on String 4.',
            correction: 'Skim lightly across the top surface of the strings with just the 3mm tip of the pick.',
          },
        ],
        guidedPractice:
          'Strum steady quarter-note down-strokes along with Vibe’s 8-bar acoustic drum pulse at 60 BPM.',
        independentPractice:
          'Practice strumming soft (p) for 2 bars and full (mf) for 2 bars without speeding up, proving wrist control over dynamics.',
        shortAssessment:
          'Perform 8 uninterrupted measures of even quarter-note down-strums locked to a 60 BPM metronome.',
        completionCriteria:
          'Achieve at least 75% rhythmic timing and balanced 6-string strum clarity at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_10',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 10,
      regionNumber: 3,
      regionName: 'Strumming Rapids',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'The Up-Strum & Plectrum Angle',
      subtitle: 'Gliding Up Across Treble Strings (1, 2, 3, 4)',
      durationMinutes: 14,
      xpReward: 80,
      isBoss: false,
      concept: 'Angle the pick slightly upward so it brushes treble strings effortlessly',
      mentorDialogue:
        'On the up-strum, only graze the thinnest 3 or 4 strings. It adds sweet acoustic shimmer!',
      practiceTarget: 'Down-Up alternate strumming patterns in 4/4',
      targetBpm: 60,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Execute smooth, shimmering up-strums across the treble strings (1–3/4) and integrate continuous eighth-note Down-Up alternating strums cleanly in 4/4 meter.',
        stepByStepExplanation: [
          'Keep your strumming hand moving in a nonstop pendulum: Down on every numbered beat (1, 2, 3, 4) and Up on every "and" (&).',
          'Angle the pick slightly downward on the upstroke so its angled edge glides smoothly back across Strings 1, 2, and 3 without catching.',
          'Aim intentionally for only the thinnest 3 or 4 strings on up-strums — hitting all 6 strings upward sounds heavy and clunky.',
          'Practice alternating 1 bar of quarter downs ("1 2 3 4") with 1 bar of eighth down-ups ("1 & 2 & 3 & 4 &") without changing hand pendulum speed.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates bright treble up-strums contrasted against full 6-string down-strums, locking into a flowing "1 2 & 3 4 &" groove.',
        practicalExercise:
          'Play 4 bars of continuous eighth-note D-U-D-U-D-U-D-U, then 4 bars of mixed pattern D - D-U - D - D-U ("1, 2-and, 3, 4-and") at 60 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Trying to drag the pick upward across all 6 strings so the up-strum snags on the thick low E string.',
            correction: 'Keep up-strums light and compact across strings 1, 2, and 3 for bright acoustic sparkle.',
          },
          {
            mistake: 'Freezing the hand after a downstroke and then rushing a jerky upstroke late.',
            correction: 'Count "1-and-2-and-3-and-4-and" aloud and keep the wrist swinging like a ticking windshield wiper.',
          },
        ],
        guidedPractice:
          'Lock into Vibe’s 8-bar Down-Up alternating strum engine at 60 BPM, watching the live down/up arrow strip.',
        independentPractice:
          'Practice muted-string rhythm strumming (lightly touch strings with left hand) for 4 minutes to hear crystal-clear down/up timing.',
        shortAssessment:
          'Perform an 8-measure Down-Up strumming sequence switching seamlessly between quarter notes and eighth-note subdivisions.',
        completionCriteria:
          'Achieve at least 80% rhythmic subdivision accuracy on Down-Up strumming at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_11',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 11,
      regionNumber: 3,
      regionName: 'Strumming Rapids',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'The Classic Folk Strum (D - D - U - U - D - U)',
      subtitle: 'The Universal Rhythm Engine of Acoustic Music',
      durationMinutes: 16,
      xpReward: 90,
      isBoss: false,
      concept: '1, 2-and, (3)-and, 4-and ghost stroke mechanics',
      mentorDialogue:
        'This is the most famous guitar strum in the world: Down, Down-Up, Miss-Up, Down-Up! Keep your hand swinging like a pendulum.',
      practiceTarget: 'Play 8 bars of Island/Folk strum without stopping',
      targetBpm: 68,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Master the universal syncopated Folk/Island strumming pattern (D – D – U – [miss] – U – D – U) using a continuous ghost-stroke pendulum.',
        stepByStepExplanation: [
          'Map every eighth-note slot in 4/4: 1(D)  &(miss)  2(D)  &(U)  3(MISS-GHOST)  &(U)  4(D)  &(U).',
          'The secret magic happens on Beat 3: your right hand MUST swing downward past the strings without touching them (the "ghost stroke") so it is already positioned below String 1 for the syncopated Up on "3-and"!',
          'Say the rhythm chant aloud before touching the guitar: "DOWN, DOWN-UP, (miss)-UP, DOWN-UP" while swinging your right arm steadily.',
          'Loop 8 unbroken measures so the syncopated bounce on "3-and" feels completely natural and infectious.',
        ],
        instrumentDemonstration:
          'Vibe performs the Classic Folk/Island strum slow at 55 BPM (highlighting the Beat 3 air-miss) and then full groove at 68 BPM.',
        practicalExercise:
          'Mute the strings gently with your left hand and play 4 bars of D – D-U – (miss)-U – D-U, then release onto open strings/Em for 8 continuous bars at 68 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Stopping the strumming hand dead on Beat 3 instead of swinging downward through the air, causing reversed strum directions.',
            correction: 'Exaggerate the Beat 3 air-drop past the strings while saying "MISS" aloud so the pendulum never breaks.',
          },
          {
            mistake: 'Rushing straight from "2-and" into "3-and" and dropping a beat out of the measure.',
            correction: 'Keep counting "1 & 2 & 3 & 4 &" steadily aloud so Beat 3’s silent space stays full-width.',
          },
        ],
        guidedPractice:
          'Play 8 continuous bars of the Classic Folk Strum with Vibe’s ghost-stroke visual pendulum at 60 BPM, then 68 BPM.',
        independentPractice:
          'Hold a conversation or hum a melody while keeping the D – D-U – U – D-U hand motion looping on autopilot for 2 full minutes.',
        shortAssessment:
          'Execute 8 unbroken measures of the Classic Folk Strum locked accurately to 68 BPM with proper Beat 3 syncopation.',
        completionCriteria:
          'Achieve at least 80% rhythmic groove accuracy on the 8-bar Folk Strum at 68 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_12',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 12,
      regionNumber: 3,
      regionName: 'Strumming Rapids',
      actNumber: 1,
      actName: 'Act I · Beginner',
      difficulty: 'beginner',
      title: 'String Damping & Percussive Chops',
      subtitle: 'Palm Muting & Left-Hand Release Accents',
      durationMinutes: 18,
      xpReward: 140,
      isBoss: true,
      bossTitle: 'Rhythm Strum Champion: Continuous Pulse Mastery',
      concept: 'Tight rhythm control combining open strums with percussive palm mutes',
      mentorDialogue:
        'Rhythm Strum Champion challenge! Lock in with the metronome and execute crisp percussive chops on beats 2 and 4!',
      practiceTarget: '16-measure rhythm groove with metronome',
      targetBpm: 75,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Combine resonant strumming with crisp right-hand percussive chops ("chucks") on backbeats 2 and 4 and light bridge palm-muting to drive an energetic acoustic groove.',
        stepByStepExplanation: [
          'Form the acoustic percussive chop ("chuck"): as your pick sweeps downward on Beat 2 or Beat 4, simultaneously drop the fleshy outer edge of your right palm gently onto the strings right near the bridge.',
          'Listen for a crisp snare-drum-like "chk!" sound rather than a loud wood slap or ringing harmonic buzz.',
          'Practice right-hand bridge palm muting (resting the karate-chop side of the palm right where the strings cross the white saddle) for warm, punchy damped bass strums.',
          'Integrate backbeat chops into a 4/4 groove: Beat 1 (Full Down), Beat 2 (Percussive Chop), Beat 2-& (Up), Beat 3-& (Up), Beat 4 (Percussive Chop), Beat 4-& (Up).',
        ],
        instrumentDemonstration:
          'Vibe plays a vibrant 16-measure campfire groove at 75 BPM alternating ringing open strums, crisp Beat 2 & 4 snare-like chops, and palm-muted verse pulses.',
        practicalExercise:
          'Rhythm Strum Champion Gauntlet: Perform 8 bars of standard Folk Strum transitioning cleanly into 8 bars of Backbeat Chop Groove without missing a beat at 75 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Resting the palm too far forward over the soundhole, completely killing pitch instead of creating warm palm mute.',
            correction: 'Slide your palm edge back until it rests right on the metal/bone saddle ridge, then nudge forward just 3mm.',
          },
          {
            mistake: 'Slapping the top wood violently on percussive chops and losing pick grip.',
            correction: 'Let the palm cushion mute the strings softly as the pick brushes across them in one compact synchronized motion.',
          },
        ],
        guidedPractice:
          'Lock in with Vibe’s 16-bar rhythm Boss groove at 66 BPM first, then step up to full 75 BPM.',
        independentPractice:
          'Alternate 2 bars ringing Folk Strum and 2 bars Backbeat Chop Strum for 4 minutes to make dynamic rhythm switching instantaneous.',
        shortAssessment:
          'Act I Capstone / Rhythm Strum Champion Boss: Complete an uninterrupted 16-measure rhythmic strumming and percussive chop showcase at 75 BPM.',
        completionCriteria:
          'Pass the Rhythm Strum Champion Boss with at least 85% rhythmic precision at 75 BPM to unlock Act II.',
        mediaStatus: 'interactive_synth_demo',
      },
    },

    // =========================================================================
    // ACT II · INTERMEDIATE (Lessons 13–24 · Regions 4–6)
    // =========================================================================
    {
      id: 'gg_13',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 13,
      regionNumber: 4,
      regionName: 'Chord Canopy',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'Your First Chords: E Minor & E Major',
      subtitle: 'Two-Finger & Three-Finger Acoustic Powerhouses',
      durationMinutes: 14,
      xpReward: 80,
      isBoss: false,
      concept:
        'Em uses middle and ring fingers on strings 5 and 4; E adds index on string 3 fret 1',
      mentorDialogue:
        'Look up at Chord Canopy! E Minor is moody and deep, while adding your index finger brings sunshine to E Major.',
      practiceTarget: 'Clean ringing Em and E chords across all 6 strings',
      targetBpm: 60,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Fret, arpeggiate cleanly, and switch smoothly between 6-string E Minor (0-2-2-0-0-0) and E Major (0-2-2-1-0-0) open chords with zero muted strings.',
        stepByStepExplanation: [
          'Build E Minor using Finger 2 on String 5 Fret 2 (B) and Finger 3 on String 4 Fret 2 (E), keeping knuckles arched high so Strings 6, 3, 2, and 1 ring completely open.',
          'Run the "6-string arpeggio clarity check": pluck strings 6-5-4-3-2-1 individually and verify every single note rings bright without buzzing.',
          'Transform E Minor into sunny E Major simply by dropping Finger 1 onto String 3 Fret 1 (G#) while keeping Fingers 2 and 3 anchored rock-solid.',
          'Switch cleanly back and forth between Em (4 beats) and E Major (4 beats), hearing the emotional shift from minor shadow to major light.',
        ],
        instrumentDemonstration:
          'Vibe strums and arpeggiates Em and E Major across all 6 strings, highlighting the single half-step note (G vs G#) that transforms chord mood.',
        practicalExercise:
          'Play 8 measures alternating 1 bar Em and 1 bar E Major using steady quarter-note strums at 60 BPM, performing a 6-string single-note clarity check at the end.',
        commonMistakesAndCorrections: [
          {
            mistake: 'The underside of Finger 3 touching open String 3 (G) during Em, causing a dull thud.',
            correction: 'Roll the wrist slightly forward and arch the third knuckle taller so String 3 vibrates freely underneath.',
          },
          {
            mistake: 'Lifting Fingers 2 and 3 off the fretboard every time you add Finger 1 for E Major.',
            correction: 'Keep Fingers 2 and 3 glued down as anchor pillars — only Finger 1 needs to lift and land!',
          },
        ],
        guidedPractice:
          'Strum the Em <-> E Major progression alongside Vibe’s chord-clarity meter for 8 measures at 60 BPM.',
        independentPractice:
          'Practice "one-minute chord changes" between Em and E Major, aiming for at least 30 clean buzz-free switches in 60 seconds.',
        shortAssessment:
          'Perform 8 alternating bars of Em and E Major plus a clean 6-string arpeggio verification of each chord.',
        completionCriteria:
          'Achieve at least 80% clean 6-string chord recognition and steady switch timing at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_14',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 14,
      regionNumber: 4,
      regionName: 'Chord Canopy',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'The C Major Chord: The Golden Diagonal',
      subtitle: 'Three-Finger Staircase Across Strings 2, 4 & 5',
      durationMinutes: 16,
      xpReward: 90,
      isBoss: false,
      concept:
        'Arching fingers tall so string 1 (high E) and string 3 (open G) ring crystal clear',
      mentorDialogue:
        'C Major is the king of folk chords! Arch your knuckles high so your index finger doesn’t mute the open high E string.',
      practiceTarget: 'Strum C Major from string 5 downward with zero buzz',
      targetBpm: 60,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Form a resonant 5-string open C Major chord (x-3-2-0-1-0) with clean string-5 bass targeting and seamless transitions to and from E Minor.',
        stepByStepExplanation: [
          'Build the Golden Diagonal from bass to treble: Finger 3 on String 5 Fret 3 (C), Finger 2 on String 4 Fret 2 (E), open String 3 (G), Finger 1 on String 2 Fret 1 (C), and open String 1 (E).',
          'Start your strum cleanly from String 5 (skipping thick String 6, or gently grazing String 6 with the tip of Finger 3 to mute it).',
          'Angle the left wrist slightly toward the headstock so all three fingers stretch smoothly across three frets without touching neighboring open strings.',
          'Use Finger 2 on String 4 Fret 2 as your magical pivot anchor to switch seamlessly between E Minor and C Major.',
        ],
        instrumentDemonstration:
          'Vibe arpeggiates strings 5-4-3-2-1 of C Major clearly, then demonstrates the single-anchor pivot transition between C Major and Em.',
        practicalExercise:
          'Perform the 5-string C Major clarity check twice, then play 8 measures alternating | C (4 beats) | Em (4 beats) | using quarter strums and Folk Strum at 60 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Index Finger 1 collapsing slightly against open String 1 (High E), muting the sparkling top note.',
            correction: 'Stand Finger 1 straight up on its bony tip and curl the palm open slightly below the neck so String 1 rings free.',
          },
          {
            mistake: 'Strumming all 6 strings loudly so open low E2 muddies the C root bass.',
            correction: 'Aim your down-strum entry point specifically at String 5 so C3 anchors the harmony cleanly.',
          },
        ],
        guidedPractice:
          'Practice the anchor-finger C <-> Em progression with Vibe for 8 measures at 60 BPM.',
        independentPractice:
          'Lift your entire hand off the neck, tap your knee, and land all three C Major fingers simultaneously ("air-shape landing") 15 times.',
        shortAssessment:
          'Execute a 5-string clean C Major arpeggio plus an 8-measure C <-> Em strumming loop with zero high-E muting.',
        completionCriteria:
          'Achieve at least 80% clean 5-string chord pitch and rhythmic transition accuracy at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_15',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 15,
      regionNumber: 4,
      regionName: 'Chord Canopy',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'G Major & D Major Chords',
      subtitle: 'The 3-Finger Mountain & The Treble Triangle',
      durationMinutes: 16,
      xpReward: 90,
      isBoss: false,
      concept: 'G Major reaches across all 6 strings; D Major centers on strings 4, 3, 2, 1',
      mentorDialogue:
        'Keep your ring finger locked on fret 3 as an anchor between G and D chords — it makes switching lightning fast!',
      practiceTarget: 'Master G and D shapes and individual string check',
      targetBpm: 60,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Play clear 6-string G Major (3-2-0-0-3-3 or 3-2-0-0-0-3) and 4-string D Major (x-x-0-2-3-2) chords with accurate bass-string targeting and ring-finger anchor switching.',
        stepByStepExplanation: [
          'Form 4-finger G Major: Finger 2 on String 6 Fret 3 (G), Finger 1 on String 5 Fret 2 (B), open Strings 4 & 3, Finger 3 on String 2 Fret 3 (D), and Finger 4 on String 1 Fret 3 (G).',
          'Form the Treble Triangle D Major: open String 4 (D), Finger 1 on String 3 Fret 2 (A), Finger 3 on String 2 Fret 3 (D), and Finger 2 on String 1 Fret 2 (F#).',
          'Keep Finger 3 permanently anchored on String 2 Fret 3 as you pivot smoothly between G Major and D Major — zero hand-hunting required!',
          'Adjust right-hand strum width deliberately: sweep all 6 strings on G Major, and tighten cleanly to Strings 4-3-2-1 on D Major.',
        ],
        instrumentDemonstration:
          'Vibe arpeggiates G Major (6 strings) and D Major (4 strings), demonstrating how keeping Finger 3 glued to String 2 Fret 3 accelerates transitions.',
        practicalExercise:
          'Play an arpeggiated clarity test on G and D, then strum 8 bars alternating | G (4 beats) | D (4 beats) | at 60 BPM targeting exact bass roots.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Strumming thick Strings 6 and 5 on D Major, muddying the bright D chord with low E and A.',
            correction: 'Start your D Major down-strum deliberately from open String 4 (D) downward.',
          },
          {
            mistake: 'Ring Finger 3 leaning down onto String 1 Fret 2 during D Major, choking the F# top note.',
            correction: 'Arch Finger 3 straight up on its tip right behind Fret 3 so String 1 rings bright and clear.',
          },
        ],
        guidedPractice:
          'Switch smoothly between G Major and D Major along with Vibe’s anchor-finger highlight at 60 BPM.',
        independentPractice:
          'Run a 60-second G <-> D chord-change sprint aiming for 25+ clean transitions while keeping Finger 3 anchored on String 2 Fret 3.',
        shortAssessment:
          'Arpeggiate G and D cleanly and execute 8 continuous bars of G <-> D transitions at 60 BPM.',
        completionCriteria:
          'Achieve at least 80% chord clarity and on-time beat-1 switch accuracy at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_16',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 16,
      regionNumber: 4,
      regionName: 'Chord Canopy',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'The G - C - D Golden Progression',
      subtitle: 'Smooth Chord Transitions with Anchor Fingers',
      durationMinutes: 20,
      xpReward: 160,
      isBoss: true,
      bossTitle: 'Chord Transition Virtuoso: The G-C-D Rapid Shift',
      concept:
        'Switching between G, C, and D chords on beat 1 without hesitating or breaking rhythm',
      mentorDialogue:
        'Boss Challenge! Perform continuous 4-bar cycles of G, C, and D with our Island strum at 65 BPM!',
      practiceTarget: 'Continuous G-C-D progression with metronome',
      targetBpm: 65,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Perform uninterrupted multi-bar G–C–D–G (and G–Em–C–D) open chord progressions paired with the Classic Folk Strum at 65 BPM without breaking right-hand momentum.',
        stepByStepExplanation: [
          'Use the "Beat 4-and lift trick": release your left-hand fingers cleanly on the very last light up-strum ("4-and") while your right hand keeps swinging nonstop, giving a full split-second to land the new chord cleanly on Beat 1.',
          'Never stop your strumming arm while your left hand searches for frets — the strumming hand is the unstoppable locomotive of acoustic guitar!',
          'Pre-visualize the next chord shape on Beat 3 of the current measure so all fingers move as one synchronized unit instead of one finger at a time.',
          'Cycle smoothly through the 4-bar progression | G | C | D | G | and the 4-chord pop loop | G | Em | C | D | at 65 BPM.',
        ],
        instrumentDemonstration:
          'Vibe performs 16 bars of G–C–D–G and G–Em–C–D with the Island Folk Strum at 65 BPM, highlighting the subtle "4-and" transition release.',
        practicalExercise:
          'Chord Transition Virtuoso Boss Drill: Play 4 continuous cycles (16 measures) of | G | C | D | G | with Classic Folk Strum at 65 BPM without stopping once.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Freezing the right strumming hand at the end of every bar while placing the next chord finger by finger.',
            correction: 'Commit to keeping the right hand swinging on the metronome even if a chord lands a millisecond rough; the left hand will rapidly catch up.',
          },
          {
            mistake: 'Landing the C Major index finger first and trailing the ring finger late on Beat 2.',
            correction: 'Lead every chord landing with the lowest bass finger first (Finger 3 on C, Finger 2 on G) so Beat 1 always rings rich.',
          },
        ],
        guidedPractice:
          'Play the full G–C–D progression along with Vibe’s acoustic band track at 58 BPM, then full 65 BPM Boss tempo.',
        independentPractice:
          'Practice the hardest single switch (C -> D or D -> G) in isolation for 2 minutes before running 4 full uninterrupted cycles.',
        shortAssessment:
          'Chord Transition Virtuoso Boss Check: Deliver 16 unbroken measures of G–C–D–G with Folk Strum locked to 65 BPM.',
        completionCriteria:
          'Pass the Chord Transition Virtuoso Boss with at least 85% chord clarity and unbroken tempo accuracy at 65 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_17',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 17,
      regionNumber: 5,
      regionName: 'Harmony Highlands',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'A Minor & A Major Chords',
      subtitle: 'The 5-String Warm Harmonies',
      durationMinutes: 15,
      xpReward: 90,
      isBoss: false,
      concept: 'Am shares the exact finger shape of E Major shifted down one string',
      mentorDialogue:
        'Welcome to Harmony Highlands! Notice how Am is just E Major shifted down one string! That is the secret geometry of guitar.',
      practiceTarget: 'Switch smoothly between C Major and A Minor',
      targetBpm: 65,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Play clean 5-string A Minor (x-0-2-2-1-0) and A Major (x-0-2-2-2-0) open chords and execute effortless 1-finger pivot transitions between C Major and A Minor.',
        stepByStepExplanation: [
          'Form A Minor by taking the exact E Major finger shape and shifting every finger one string toward the floor: Finger 2 on String 4 Fret 2, Finger 3 on String 3 Fret 2, Finger 1 on String 2 Fret 1, strumming from open String 5 (A).',
          'Discover the effortless C <-> Am pivot: Fingers 1 and 2 stay completely glued in place! Only Finger 3 moves between String 5 Fret 3 (C) and String 3 Fret 2 (Am).',
          'Form compact A Major (x-0-2-2-2-0) using fingers 1-2-3 tucked snugly behind Fret 2 (or 2-1-3 triangular stack) while keeping open String 1 (High E) ringing cleanly.',
          'Combine the chords into a rich folk ballad progression: | C | Am | Em | G | and | A | D | E | A |.',
        ],
        instrumentDemonstration:
          'Vibe arpeggiates Am and A Major from String 5 downward, highlighting the single-finger pivot between C Major and A Minor.',
        practicalExercise:
          'Play 8 measures of | C | Am | C | Am | focusing on keeping Fingers 1 & 2 stationary, followed by 8 measures of | A | D | E | A | at 65 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Cramming all three A Major fingers straight in a vertical line so Finger 1 sits far back from Fret 2 and buzzes.',
            correction: 'Angle the fingers slightly diagonally (or try the ergonomic 2-1-3 stack with Finger 1 nestled on String 3) so all three tips hug Fret 2.',
          },
          {
            mistake: 'Accidentally hitting thick String 6 on Am or A Major, muddying the clean A bass root.',
            correction: 'Aim your pick cleanly at open String 5 (A) and optionally lightly touch String 6 with your thumb over the top edge.',
          },
        ],
        guidedPractice:
          'Strum the Harmony Highlands folk progression (C–Am–G–D and A–D–E–A) with Vibe at 65 BPM.',
        independentPractice:
          'Practice 30 rapid C <-> Am transitions in 60 seconds without lifting Fingers 1 or 2 off the fretboard.',
        shortAssessment:
          'Perform clean 5-string clarity checks on Am and A Major followed by an 8-measure C–Am–D–G progression at 65 BPM.',
        completionCriteria:
          'Achieve at least 80% clean 5-string voicing and transition timing accuracy at 65 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_18',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 18,
      regionNumber: 5,
      regionName: 'Harmony Highlands',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: '3/4 Time & The Acoustic Waltz',
      subtitle: 'Bass Note Strike Followed by Two Treble Brushes',
      durationMinutes: 16,
      xpReward: 90,
      isBoss: false,
      concept: 'Boom-Chik-Chik rhythm: hit root bass on beat 1, strum treble on 2 and 3',
      mentorDialogue:
        'Feel the swaying dance in 3/4 time: Boom-chuck-chuck, Boom-chuck-chuck!',
      practiceTarget: 'Play 3/4 acoustic waltz in G and C Major',
      targetBpm: 75,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Internalize 3/4 waltz meter and execute classic "bass-strum-strum" acoustic accompaniment with accurate chord-root bass picking on Beat 1.',
        stepByStepExplanation: [
          'Count three steady beats per measure ("1 - 2 - 3 | 1 - 2 - 3"), feeling a warm swaying lift on Beat 1 and gentle lightness on Beats 2 and 3.',
          'Target each chord’s exact root bass note on Beat 1 with a crisp single-string pick stroke: String 6 for G & Em, String 5 for C & Am, String 4 for D.',
          'Follow immediately on Beats 2 and 3 with light, airy downward brushes across the treble strings (1–3/4) to create the classic "Boom-Chik-Chik" waltz bounce.',
          'String together an 8-measure Highland Waltz progression: | G | G | C | C | D | D | G | G |.',
        ],
        instrumentDemonstration:
          'Vibe performs a warm 3/4 acoustic waltz through G, C, Em, and D at 75 BPM, lighting up the exact Beat-1 bass string target on every bar.',
        practicalExercise:
          'Play 12 uninterrupted measures of 3/4 Boom-Chik-Chik waltz cycling | G | C | D | G | Em | C | D | G | at 75 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Strumming all 6 strings with identical loud force on all three beats, losing the delicate waltz lilt.',
            correction: 'Isolate the single resonant bass root on Beat 1 and play Beats 2 and 3 softly across only the upper treble strings.',
          },
          {
            mistake: 'Accidentally adding an extra 4th beat pause while switching chords in 3/4 time.',
            correction: 'Count "ONE-two-three, ONE-two-three" aloud continuously so every measure stays strictly three beats wide.',
          },
        ],
        guidedPractice:
          'Sway along with Vibe’s 3/4 Highland Waltz backing cello and percussion track at 75 BPM.',
        independentPractice:
          'Practice alternating Beat-1 root bass strings cleanly (G: string 6 -> C: string 5 -> D: string 4) without looking down at your picking hand.',
        shortAssessment:
          'Perform an 8-measure 3/4 acoustic waltz progression with accurate Beat-1 root bass isolation and airy treble beats 2-3.',
        completionCriteria:
          'Achieve at least 80% bass-root accuracy and steady 3/4 waltz meter precision at 75 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_19',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 19,
      regionNumber: 5,
      regionName: 'Harmony Highlands',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'Introduction to Fingerstyle (P-I-M-A)',
      subtitle: 'Thumb on Bass, Index, Middle & Ring on Treble',
      durationMinutes: 18,
      xpReward: 100,
      isBoss: false,
      concept: 'Pulgar (thumb), Indice (index), Medio (middle), Anular (ring) finger mechanics',
      mentorDialogue:
        'Set your pick aside! Let your right-hand fingers pluck strings individually like harp chimes.',
      practiceTarget: 'P-I-M-A arpeggio pattern on C and Em chords',
      targetBpm: 60,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Establish classical/folk right-hand P-I-M-A fingerstyle home assignment and perform smooth, harp-like broken chord arpeggios across Em, C, G, and Am.',
        stepByStepExplanation: [
          'Assign every right-hand finger to its permanent home strings: Thumb (P = Pulgar) manages bass Strings 6, 5, and 4; Index (I) owns String 3; Middle (M) owns String 2; Ring (A) owns String 1.',
          'Position the thumb slightly forward toward the neck relative to the curled fingers so P and I form a clean "X" clearance when crossing past each other.',
          'Pluck smoothly from the big base knuckle inward toward the palm ("closing into a gentle fist") rather than yanking strings upward toward the ceiling.',
          'Practice the foundational 4-note and 6-note harp arpeggios: P – I – M – A and P – I – M – A – M – I over Em and C Major.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates closeup right-hand P-I-M-A placement over the soundhole, playing shimmering arpeggios across Em -> C -> G -> D.',
        practicalExercise:
          'Play 8 measures of steady P-I-M-A-M-I arpeggios cycling | Em (P=6) | C (P=5) | G (P=6) | D (P=4) | at 60 BPM with every note ringing into the next.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Using only the thumb or index finger to chase every string across the guitar.',
            correction: 'Discipline each treble finger to stay strictly assigned to its home string (I=3, M=2, A=1) so speed and clarity double naturally.',
          },
          {
            mistake: 'Bouncing the whole right wrist away from the soundhole after every plucked note.',
            correction: 'Keep the right hand poised peacefully floating over the strings and move exclusively from the finger joints.',
          },
        ],
        guidedPractice:
          'Follow Vibe’s color-coded P-I-M-A finger tracker across 8 measures of Em–C–G–D at 60 BPM.',
        independentPractice:
          'Practice P-I-M-A and P-A-M-I (reverse) on open strings for 3 minutes daily until right-hand finger assignment feels effortless.',
        shortAssessment:
          'Execute an 8-measure P-I-M-A arpeggio progression across Em, C, G, and D with exact thumb bass-string switching.',
        completionCriteria:
          'Achieve at least 80% arpeggio note clarity and even rhythmic pulse at 60 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_20',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 20,
      regionNumber: 5,
      regionName: 'Harmony Highlands',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'House of the Rising Sun Arpeggio',
      subtitle: '6/8 Rolling Fingerstyle Ballad Recital',
      durationMinutes: 20,
      xpReward: 180,
      isBoss: true,
      bossTitle: 'Fingerstyle Bard: Acoustic Ballad Recital',
      concept: '6/8 arpeggio progression moving through Am, C, D, F, Am, E, Am',
      mentorDialogue:
        'Fingerstyle Bard challenge! Perform the rolling acoustic arpeggios of this legendary folk classic with pure singing tone!',
      practiceTarget: 'Full 8-measure fingerstyle ballad performance',
      targetBpm: 65,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Perform the iconic 6/8 rolling folk ballad arpeggio progression (Am – C – D – Fmaj7/F – Am – C – E – E) with continuous let-ring sustain and expressive dynamic phrasing.',
        stepByStepExplanation: [
          'Feel the rolling 6/8 compound meter ("1-2-3, 4-5-6") where every measure rolls smoothly upward on beats 1-2-3-4 and cascades downward on beats 5-6 (P – I – M – A – M – I).',
          'Map each chord’s Beat-1 bass anchor cleanly: Am (String 5), C (String 5), D (String 4), Fmaj7 (String 4 Fret 3), and E Major (String 6).',
          'Keep all fretting fingers pressed down throughout all six eighth notes of each measure so the individual notes blend into a shimmering harp chord.',
          'Shape the 8-bar ballad dynamically: start intimate and brooding on Am, swell warmly through D and F, and build dramatic intensity on the E Major turnaround.',
        ],
        instrumentDemonstration:
          'Vibe performs the complete 8-measure 6/8 folk ballad recital at 65 BPM with sparkling treble sustain and dynamic contour.',
        practicalExercise:
          'Fingerstyle Bard Boss Recital: Play two complete 8-bar cycles of | Am | C | D | Fmaj7 | Am | C | E | E | -> Am resolution using seamless 6/8 P-I-M-A-M-I arpeggios at 65 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Lifting the chord fingers too early on beat 5, choking the warm chord resonance before the next bar.',
            correction: 'Hold every note through beat 6 and time your swift chord shift right into the next Beat-1 thumb bass pluck.',
          },
          {
            mistake: 'Playing 6/8 with choppy robotic accents on every single pluck instead of feeling two flowing waves per measure (1-2-3, 4-5-6).',
            correction: 'Give gentle weight to Beat 1 (thumb bass) and a subtle singing lift to Beat 4 (high treble apex).',
          },
        ],
        guidedPractice:
          'Rehearse the 8-bar progression slowly at 56 BPM with Vibe, then deliver the full Fingerstyle Bard performance at 65 BPM.',
        independentPractice:
          'Isolate the D -> Fmaj7 -> Am transition for 3 minutes so the Beat-1 bass shift never creates a rhythmic hiccup.',
        shortAssessment:
          'Fingerstyle Bard Boss Check: Deliver two full uninterrupted 8-bar verses of the 6/8 arpeggio ballad at 65 BPM.',
        completionCriteria:
          'Pass the Fingerstyle Bard Boss with at least 85% note clarity, sustain, and 6/8 flow accuracy at 65 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_21',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 21,
      regionNumber: 6,
      regionName: 'Concert Grove Stage',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'Power Chords & Movable Shapes',
      subtitle: 'Root-5th Powerhouses on Strings 6 & 5',
      durationMinutes: 16,
      xpReward: 100,
      isBoss: false,
      concept: 'Movable 2-finger power chord shape: E5, G5, A5, C5',
      mentorDialogue:
        'We have climbed to the Concert Grove Stage! Power chords can slide up and down the neck to play any rock song!',
      practiceTarget: 'Slide power chords along frets 3, 5, 7, and 8',
      targetBpm: 75,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Build and slide movable 2- and 3-finger Root-5th power chords (E5, G5, A5, C5, D5) up and down Strings 6 and 5 with clean unused-string muting.',
        stepByStepExplanation: [
          'Understand power chord geometry: a 5-chord contains ONLY the Root and Perfect 5th (plus optional octave), making it neither major nor minor — pure driving punch!',
          'Form G5 on String 6: Finger 1 on String 6 Fret 3 (G), Finger 3 on String 5 Fret 5 (D), and optional Finger 4 on String 4 Fret 5 (G octave).',
          'Rest the fleshy underside of Finger 1 lightly across unused Strings 3, 2, and 1 so they stay completely muted even during energetic rock strumming.',
          'Slide this single frozen hand shape horizontally up the neck to create A5 (Fret 5), B5 (Fret 7), C5 (Fret 8), or drop it onto String 5 for C5 (Fret 3) and D5 (Fret 5).',
        ],
        instrumentDemonstration:
          'Vibe rocks a driving 8-bar power chord riff (G5 -> A5 -> C5 -> D5 -> E5) at 75 BPM, demonstrating crisp palm-muted eighth-note chugs.',
        practicalExercise:
          'Play 8 measures of driving eighth-note downstrokes moving across G5 (Fret 3), A5 (Fret 5), C5 (Fret 8), and D5 (String 5 Fret 5) at 75 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Allowing open high strings (G, B, E) to ring dissonantly while strumming a movable power chord.',
            correction: 'Flatten Finger 1 gently across the unused treble strings so only your fretted Root-5th-Octave strings ring loudly.',
          },
          {
            mistake: 'Letting the finger spacing collapse inward when sliding up from Fret 3 to Fret 8.',
            correction: 'Keep the two-fret interval locked calmly as you relax pressure slightly during the glide and re-clamp squarely behind the target frets.',
          },
        ],
        guidedPractice:
          'Lock into Vibe’s rock rhythm drum track cycling G5–C5–D5–A5 power chords at 75 BPM.',
        independentPractice:
          'Memorize the natural note names along String 6 (F=1, G=3, A=5, B=7, C=8, D=10, E=12) so you can find any power chord instantly.',
        shortAssessment:
          'Perform an 8-measure movable power-chord progression across Strings 6 and 5 with clean muting and tight rhythm.',
        completionCriteria:
          'Achieve at least 80% pitch, string-muting, and eighth-note rhythm accuracy at 75 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_22',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 22,
      regionNumber: 6,
      regionName: 'Concert Grove Stage',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'Minor Pentatonic Scale (Box 1)',
      subtitle: 'The Foundation of All Guitar Solos & Melodies',
      durationMinutes: 18,
      xpReward: 110,
      isBoss: false,
      concept:
        'A Minor Pentatonic box shape on frets 5 and 8: 5-8, 5-7, 5-7, 5-7, 5-8, 5-8',
      mentorDialogue:
        'This 5-note scale is the secret to all guitar solos from blues to rock! Memorize the box pattern.',
      practiceTarget: 'Ascend and descend Box 1 pentatonic cleanly',
      targetBpm: 70,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Memorize and perform the complete two-octave A Minor Pentatonic Box 1 pattern (Frets 5–8) ascending, descending, and in simple 4-note melodic phrases with strict alternate picking.',
        stepByStepExplanation: [
          'Anchor Finger 1 firmly at Fret 5 across all six strings — every single string starts on Fret 5 (Index)!',
          'Map the exact 2-notes-per-string box shape from String 6 to String 1: 5-8 (1-4), 5-7 (1-3), 5-7 (1-3), 5-7 (1-3), 5-8 (1-4), 5-8 (1-4).',
          'Highlight the three A Root note anchors inside Box 1: String 6 Fret 5, String 4 Fret 7, and String 1 Fret 5 — resolving phrases onto these roots makes every lick sound musical.',
          'Practice ascending and descending with continuous Down-Up alternate picking before crafting short 3-to-5-note melodic call-and-response riffs.',
        ],
        instrumentDemonstration:
          'Vibe plays A Minor Pentatonic Box 1 cleanly up and down at 70 BPM, then plays three catchy melodic licks resolving onto the A root notes.',
        practicalExercise:
          'Ascend and descend A Minor Pentatonic Box 1 twice in steady eighth notes, then play 4 bars of 3-note melodic sequences over an Am backing pulse at 70 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Reaching for Fret 8 with Finger 3 instead of using Finger 4 (pinky), throwing the hand out of position.',
            correction: 'Keep Finger 1 on Fret 5, Finger 3 on Fret 7, and Finger 4 cleanly on Fret 8 for effortless 1-finger-per-fret alignment.',
          },
          {
            mistake: 'Playing up and down the scale endlessly without ever pausing on a root note.',
            correction: 'End your short phrases clearly on String 4 Fret 7 (A) or String 1 Fret 5 (A) and let the note breathe.',
          },
        ],
        guidedPractice:
          'Play Box 1 ascending, descending, and call-and-response solo motifs alongside Vibe at 70 BPM.',
        independentPractice:
          'Shift the exact Box 1 shape down to Fret 3 (G Minor Pentatonic) and up to Fret 7 (B Minor Pentatonic) to experience movable scale freedom.',
        shortAssessment:
          'Perform two clean ascending/descending runs of A Minor Pentatonic Box 1 plus one 4-bar melodic phrase resolving on an A root.',
        completionCriteria:
          'Achieve at least 80% scale pitch, fingering discipline, and alternate-picking timing at 70 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_23',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 23,
      regionNumber: 6,
      regionName: 'Concert Grove Stage',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'Complete Song Structure: Intro, Verse & Chorus',
      subtitle: 'Dynamic Transitions & Arrangement Continuity',
      durationMinutes: 20,
      xpReward: 130,
      isBoss: false,
      concept:
        'Managing volume and strumming intensity between quiet verses and explosive choruses',
      mentorDialogue:
        'A real song tells a story! Build up from gentle verse strumming to energetic chorus power.',
      practiceTarget: 'Perform complete song arrangement with verse-chorus transitions',
      targetBpm: 75,
      passingAccuracy: 80,
      pedagogy: {
        learningObjective:
          'Arrange and perform a complete multi-section acoustic song (Intro, Verse, Pre-Chorus build, Chorus, Outro) using deliberate texture and dynamic contrast.',
        stepByStepExplanation: [
          'Map the four textural gears of acoustic song arrangement: Intro (clean fingerpicked arpeggios), Verse (soft palm-muted down-strums), Pre-Chorus (crescendo eighth-note build), and Chorus (full open Folk Strum with confident volume).',
          'Plan seamless section handoffs on Beat 4 of the transition measure so you switch smoothly from hushed palm-muting straight into an explosive open Beat-1 chorus chord.',
          'Hold steady 75 BPM tempo across all dynamic gears — energetic choruses should grow BIGGER in strum depth, NEVER faster in tempo!',
          'Finish with a controlled Outro decrescendo landing on a resonant final G Major chord held cleanly for 4 full beats.',
        ],
        instrumentDemonstration:
          'Vibe performs a complete 24-measure acoustic song arrangement (Intro -> Verse -> Pre-Chorus -> Chorus -> Outro) showing dramatic dynamic lift without tempo drift.',
        practicalExercise:
          'Play the complete Concert Grove Song Arrangement: 4-bar Intro (G–Em arpeggio), 8-bar palm-muted Verse (G–Em–C–D), 4-bar Pre-Chorus build (Am–C–D–D), and 8-bar open Chorus (G–D–Em–C) at 75 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing Intro, Verse, and Chorus at identical maximum volume so the chorus has nowhere to lift.',
            correction: 'Hold the Verse intentionally gentle (40% volume, palm muted) so unleashing the open Chorus feels exhilarating.',
          },
          {
            mistake: 'Speeding up by 10 BPM the instant the louder Chorus arrives.',
            correction: 'Anchor your internal foot tap strictly on Beats 1-2-3-4 across the Pre-Chorus build right into Chorus Beat 1.',
          },
        ],
        guidedPractice:
          'Run the full dynamic song arrangement along with Vibe’s multi-section stage cue markers at 75 BPM.',
        independentPractice:
          'Practice just the 2-bar Verse -> Chorus dynamic shift five times until the volume bloom feels natural and locked to tempo.',
        shortAssessment:
          'Perform the full Intro–Verse–Pre-Chorus–Chorus song arrangement continuously with clear dynamic shifts at 75 BPM.',
        completionCriteria:
          'Achieve at least 80% chord accuracy, transition smoothness, and steady tempo across all sections at 75 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_24',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 24,
      regionNumber: 6,
      regionName: 'Concert Grove Stage',
      actNumber: 2,
      actName: 'Act II · Intermediate',
      difficulty: 'intermediate',
      title: 'Grand Concert Performance Showcase',
      subtitle: 'Full Acoustic Guitar Concert Recital on the Forest Stage',
      durationMinutes: 25,
      xpReward: 250,
      isBoss: true,
      bossTitle: 'Acoustic Guitar Sovereign: Live Concert Showcase',
      concept:
        'Master performance combining chords, rhythm strumming, melodic fills, and confident stage presence',
      mentorDialogue:
        'The crowd is cheering! Step onto the Concert Grove Stage and deliver your Act II milestone performance with heart and rhythm!',
      practiceTarget: 'Full acoustic concert recital evaluation',
      targetBpm: 80,
      passingAccuracy: 90,
      pedagogy: {
        learningObjective:
          'Perform an uninterrupted Act II Capstone acoustic concert piece uniting fingerpicked intro, dynamic strummed verse/chorus, pentatonic melodic fill, and confident ending at 80 BPM.',
        stepByStepExplanation: [
          'Check standard E-A-D-G-B-E tuning, settle into relaxed 4-point sitting balance, and count one calm silent bar at 80 BPM before striking Beat 1.',
          'Deliver the fingerstyle/arpeggiated opening cleanly, then engage the acoustic band groove across the palm-muted Verse and full Folk-Strum Chorus.',
          'Step forward smoothly for the 4-bar Minor Pentatonic melodic fill before dropping back seamlessly into the final anthemic Chorus.',
          'Ring out the concluding tonic chord with rich acoustic sustain and poised stillness as the Concert Grove Stage erupts in applause.',
        ],
        instrumentDemonstration:
          'Vibe delivers the full Act II Concert Grove Showcase at 80 BPM combining fingerstyle texture, crisp strumming dynamics, and a soaring pentatonic bridge.',
        practicalExercise:
          'Concert Stage Dress Rehearsal: Perform the complete 32-measure Act II showcase piece start-to-finish at 80 BPM with zero restarts.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Tensing up the strumming wrist under performance pressure, causing pick slips mid-chorus.',
            correction: 'Take a deep exhale on the transition bar before the chorus and keep your wrist sweeping loose and elastic.',
          },
          {
            mistake: 'Stopping to replay a buzzed chord instead of recovering gracefully on the next beat.',
            correction: 'Real concert musicians ride the groove forward — never break the 80 BPM beat; lock straight onto the next downbeat.',
          },
        ],
        guidedPractice:
          'Run one tempo-check warmup with Vibe at 72 BPM, then launch into the live Act II Concert Grove Showcase at 80 BPM.',
        independentPractice:
          'Perform the full showcase twice straight through without stopping, checking tuning and tone consistency between takes.',
        shortAssessment:
          'Act II Capstone / Acoustic Guitar Sovereign Boss: Uninterrupted live concert showcase integrating chords, rhythm dynamics, and pentatonic lead at 80 BPM.',
        completionCriteria:
          'Pass the Acoustic Guitar Sovereign Act II Boss with at least 90% accuracy at 80 BPM to unlock Act III · Advanced.',
        mediaStatus: 'interactive_synth_demo',
      },
    },

    // =========================================================================
    // ACT III · ADVANCED (Lessons 25–36 · Regions 7–9)
    // =========================================================================
    {
      id: 'gg_25',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 25,
      regionNumber: 7,
      regionName: 'Barre Ridge Summit',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Movable E-Shape & A-Shape Barre Chord Navigation Up the Neck',
      subtitle: 'F Major, Bm & Unlocking Every Major/Minor Chord Across All 12 Frets',
      durationMinutes: 20,
      xpReward: 160,
      isBoss: false,
      concept: 'Index finger as a movable capo supporting E-shape (6th-string root) and A-shape (5th-string root) barres',
      mentorDialogue:
        'Welcome to Act III on Barre Ridge! Master just two movable barre shapes and you unlock every major and minor chord in all of music!',
      practiceTarget: 'Clean F Major, G Major (3rd fret), Bm, and Cm barre chord progressions',
      targetBpm: 72,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Execute buzz-free movable 6th-string E-shape (F, G, A, Fm, Gm) and 5th-string A-shape (B, C, Bm, Cm) barre chords using bony-edge index roll and balanced arm leverage rather than painful thumb squeezing.',
        stepByStepExplanation: [
          'Roll your straight index finger slightly sideways toward the headstock so the firmer bony thumb-side edge — not the squishy flat pad — presses directly behind the fretwire.',
          'Practice the "pull-back leverage secret": gently pull the fretting arm backward toward your torso while bracing the guitar body with your right forearm — this produces effortless fret pressure without cramping your left thumb.',
          'Build E-shape Major (F at Fret 1: 1-3-3-2-1-1, sliding up to G at Fret 3 and A at Fret 5) and lift Finger 2 to instantly transform any E-shape Major into Minor (Fm, Gm, Am).',
          'Build A-shape Minor (Bm at Fret 2: x-2-4-4-3-2, sliding to Cm at Fret 3) and A-shape Major (C at Fret 3: x-3-5-5-5-x), practicing smooth E-shape <-> A-shape transitions.',
        ],
        instrumentDemonstration:
          'Vibe performs an arpeggiated 6-string buzz-check on F Major (Fret 1) and Bm (Fret 2), then glides effortlessly through F -> G -> Am -> Bm -> C up the neck.',
        practicalExercise:
          'Start at Fret 5 (A Major E-shape -> Dm A-shape, lower string tension), verify every string rings clearly, then walk down to Fret 1–3 playing | F | G | Am | Bm | at 72 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Trying to crush the neck using pure thumb pinch strength, causing palm fatigue in 20 seconds.',
            correction: 'Use balanced back-arm pull against your right forearm counterweight and rest the index finger right up against the metal fretwire.',
          },
          {
            mistake: 'Muting String 2 (B) inside F Major because the finger joint crease lands right over the string.',
            correction: 'Nudge the index finger 2–3 millimeters higher or lower vertically so firm bone bridges directly across String 2.',
          },
        ],
        guidedPractice:
          'Cycle Vibe’s 8-bar movable barre workout (F – G – Bm – C) at 64 BPM, then 72 BPM, checking clarity after each bar.',
        independentPractice:
          'Practice 3-minute bursts of E-shape and A-shape barre shifts at Fret 5 and Fret 3 daily — stop and shake out immediately if thumb fatigue begins.',
        shortAssessment:
          'Arpeggiate F Major and B Minor cleanly with zero dead strings, then perform an 8-measure movable barre chord progression at 72 BPM.',
        completionCriteria:
          'Achieve at least 82% clean barre voicing and rhythmic transition accuracy at 72 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_26',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 26,
      regionNumber: 7,
      regionName: 'Barre Ridge Summit',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Precision Alternate Picking & String-Skipping Agility',
      subtitle: 'Pick Slanting, Compact Motion & Clean Inside/Outside Crossings',
      durationMinutes: 18,
      xpReward: 165,
      isBoss: false,
      concept: 'Minimal-arc alternate picking (D-U-D-U) across adjacent and skipped strings',
      mentorDialogue:
        'Speed is simply tiny, relaxed movement! Trim your pick arc down to millimeters and leap cleanly across skipped strings.',
      practiceTarget: '16th-note alternate picking scale patterns and 1-string skipping etude',
      targetBpm: 88,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Develop crisp, relaxed alternate picking accuracy across rapid multi-string runs and wide string-skipping intervals without snagging or excessive arm swing.',
        stepByStepExplanation: [
          'Minimize pick travel distance: keep the tip within 4–5mm of the string on both sides of the stroke so high-speed alternate picking stays effortless.',
          'Use subtle downward or upward pick-slanting (escape angle) so the pick naturally lifts clear above the string plane on every string-change stroke.',
          'Synchronize left and right hands on 3-notes-per-string scale fragments and wide string-skipping arpeggios (e.g., String 6 -> String 4 -> String 5 -> String 3).',
          'Practice in "speed bursts" (4 crisp fast notes followed by a relaxed pause) to train clean neural synchronization without tension buildup.',
        ],
        instrumentDemonstration:
          'Vibe performs an agile string-skipping melodic arpeggio etude at 88 BPM, contrasting wide sloppy picking against compact surgical wrist motion.',
        practicalExercise:
          'Execute 4 bars of strict D-U-D-U pentatonic 4-note groupings followed by 4 bars of string-skipping intervals (Strings 6-4-5-3-4-2-3-1) at 88 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Tensing up the forearm muscles as tempo rises, locking the wrist into stiff jerky twitches.',
            correction: 'Drop tempo 15% the instant stiffness appears; play lightly so the pick glides like silk across the strings.',
          },
          {
            mistake: 'Hitting the skipped middle string accidentally during wide string leaps.',
            correction: 'Keep the palm anchored lightly behind the bridge as a tactile spatial GPS so your wrist knows exact inter-string distances.',
          },
        ],
        guidedPractice:
          'Climb incrementally with Vibe’s alternate-picking agility trainer from 72 BPM -> 80 BPM -> 88 BPM.',
        independentPractice:
          'Run 2 minutes of strict D-U-D-U string skipping across Am and C triads daily using a metronome and zero excess wrist swing.',
        shortAssessment:
          'Perform an uninterrupted 8-measure alternate picking and string-skipping etude cleanly at 88 BPM.',
        completionCriteria:
          'Achieve at least 82% pitch accuracy and synchronized picking timing at 88 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_27',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 27,
      regionNumber: 7,
      regionName: 'Barre Ridge Summit',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Expressive Legato — Hammer-Ons, Pull-Offs & Slides in Musical Phrases',
      subtitle: 'Fluid Vocal Phrasing with Left-Hand Articulation',
      durationMinutes: 18,
      xpReward: 170,
      isBoss: false,
      concept: 'Percussive hammer-ons, micro-pluck pull-offs, and pitch-accurate fretboard slides',
      mentorDialogue:
        'Make your guitar sing like a human voice! Hammer-ons, pull-offs, and slides connect notes with liquid smoothness.',
      practiceTarget: 'Melodic legato phrases combining hammer-ons, pull-offs, trills, and slides',
      targetBpm: 80,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Execute even-volume hammer-ons, crisp snapping pull-offs, and target-accurate fretboard slides seamlessly inside melodic phrases and chord embellishments.',
        stepByStepExplanation: [
          'Hammer-On: Pick the lower note cleanly, then bring the higher fretting finger down swiftly like a tiny piano hammer right behind the target fretwire so the hammered note matches picked volume.',
          'Pull-Off: Pre-anchor the lower finger firmly FIRST, then pluck slightly downward off the string with the upper fingertip (not lifting straight up!) so the lower pitch rings boldly.',
          'Slides: Keep steady downward contact pressure against the fretboard while gliding smoothly from start fret to destination fret (e.g., String 3 Fret 5 -> Fret 7) — lock eyes on the destination fret before sliding.',
          'Weave all three techniques into expressive folk/rock embellishments (e.g., G Major chord hammer-on fills and A Minor pentatonic vocal legato runs).',
        ],
        instrumentDemonstration:
          'Vibe plays a vocal acoustic lead phrase showcasing even-volume hammer-on/pull-off triplets (5h7p5) and silky 2-fret slides (7/9\\7) at 80 BPM.',
        practicalExercise:
          'Play 4 bars of Hammer-On/Pull-Off chains across A Minor Pentatonic (5h8p5, 5h7p5) followed by 4 bars of connected slides (5/7, 7/9, 9\\7) in steady rhythm at 80 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Lifting the finger straight upward on a pull-off, causing the second note to die silently.',
            correction: 'Flick the fingertip slightly downward parallel to the fretboard like plucking the string with your left hand.',
          },
          {
            mistake: 'Rushing hammered notes faster than the metronome beat ("crushing the rhythm").',
            correction: 'Give hammered and pulled notes the exact same rhythmic slot as picked notes by counting steady eighth/triplet beats.',
          },
        ],
        guidedPractice:
          'Echo Vibe’s 4 expressive legato call-and-response vocal phrases at 80 BPM, matching note volume and smooth slide arrival.',
        independentPractice:
          'Practice silent left-hand-only hammer-ons and pull-offs (no picking hand!) for 2 minutes to build crystal-clear left-hand tone strength.',
        shortAssessment:
          'Perform an 8-measure melodic legato etude integrating hammer-ons, pull-offs, and slides with balanced tone and tempo.',
        completionCriteria:
          'Achieve at least 82% legato pitch clarity and steady rhythmic phrasing at 80 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_28',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 28,
      regionNumber: 7,
      regionName: 'Barre Ridge Summit',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Fingerstyle Travis Picking & Alternating Thumb Independence',
      subtitle: 'Steady Alternating Bass Engine Against Syncopated Treble Melodies',
      durationMinutes: 22,
      xpReward: 225,
      isBoss: true,
      bossTitle: 'Travis Picking Virtuoso: Alternating Thumb Independence',
      concept: 'Constant quarter-note alternating thumb bass (root–fifth) supporting syncopated I/M treble melody',
      mentorDialogue:
        'Barre Ridge Boss! Split your right hand into a two-piece band — an unstoppable alternating thumb bassline underneath a dancing treble melody!',
      practiceTarget: '16-measure Travis Picking fingerstyle piece across C, G, Am, and F/Dm',
      targetBpm: 84,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Achieve genuine right-hand thumb-versus-finger independence by performing a complete 16-measure Travis Picking pattern (steady alternating thumb bass paired with syncopated treble notes) cleanly at 84 BPM.',
        stepByStepExplanation: [
          'Lock the thumb (P) alone into a hypnotic quarter-note boom-chick bass engine: on C Major alternate String 5 – String 4 – String 5 – String 4; on G Major alternate String 6 – String 4; on Am alternate String 5 – String 4.',
          'Add light bridge palm-muting on the bass strings so the alternating thumb thumps warmly like an upright bass while treble strings chime brightly above.',
          'Layer the iconic Dust-in-the-Wind / Landslide Travis pattern on top: Pinch (P+M on Beat 1), I on "1-&", P on Beat 2, M on "2-&", P on Beat 3, I on "3-&", P on Beat 4, M on "4-&".',
          'Practice slowly at 56 BPM until the thumb runs completely on subconscious autopilot, freeing your ears to shape the syncopated treble melody.',
        ],
        instrumentDemonstration:
          'Vibe performs a 16-measure acoustic Travis Picking masterpiece across C – G/B – Am – G – F – C – Dm – G at 84 BPM with separated thumb/treble visual rails.',
        practicalExercise:
          'Travis Picking Virtuoso Study: Run 4 bars thumb-only alternating bass, 4 bars adding Beat-1 pinches, then perform the full 16-measure syncopated Travis Picking piece at 84 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Allowing the thumb’s steady quarter-note rhythm to stumble whenever a syncopated treble finger plucks on an "and" beat.',
            correction: 'Drill thumb-only alternating bass while speaking aloud until it is completely automatic before adding treble off-beats.',
          },
          {
            mistake: 'Thumb and Index colliding on adjacent strings because the hand is angled too flat.',
            correction: 'Keep the thumb positioned slightly closer to the fretboard than the index finger so P and I pass cleanly in separate lanes.',
          },
        ],
        guidedPractice:
          'Build the pattern layer-by-layer with Vibe (Thumb -> Pinch -> Full Syncopated Pattern) stepping from 64 BPM up to 84 BPM.',
        independentPractice:
          'Loop C -> Am -> F -> G Travis picking for 5 uninterrupted minutes daily, focusing on warm muted bass contrast against ringing treble.',
        shortAssessment:
          'Travis Picking Virtuoso Boss Check: Perform the complete 16-measure Travis Picking composition cleanly at 84 BPM.',
        completionCriteria:
          'Pass the Travis Picking Virtuoso Boss with at least 88% bass-independence and treble melody accuracy at 84 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_29',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 29,
      regionNumber: 8,
      regionName: 'Blues & Modal Canyon',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Pentatonic & Blues Scale Box Connections Across the Fretboard',
      subtitle: 'Linking Boxes 1, 2 & 4 with Horizontal Diagonal Slides and the Blue Note (b5)',
      durationMinutes: 20,
      xpReward: 180,
      isBoss: false,
      concept: 'Connecting adjacent pentatonic shapes horizontally plus adding the expressive flat-5th blue note',
      mentorDialogue:
        'Break out of the Box 1 cage! One clean diagonal slide unlocks the entire length of the guitar fretboard!',
      practiceTarget: 'Connected A Minor Blues diagonal run spanning Frets 3 to 12',
      targetBpm: 82,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Connect Minor Pentatonic Boxes 1, 2, and 5 seamlessly up and down the fretboard using horizontal diagonal slides and flavor melodic lines with the flattened-5th (b5) blues note.',
        stepByStepExplanation: [
          'Add the soulful "Blue Note" (b5 — Eb in A Minor) to Box 1 at String 5 Fret 6 and String 3 Fret 8, treating it as a spicy passing tone resolving swiftly to D or E.',
          'Map the "Super Diagonal Pentatonic Highway" in A Minor spanning 3 octaves: String 6 (3-5 slide to 7), String 5 (5-7), String 4 (5-7 slide to 9), String 3 (7-9), String 2 (8-10 slide to 12), String 1 (10-12).',
          'Recognize how Box 1’s rightmost notes (Frets 7–8) ARE Box 2’s leftmost notes (Frets 7–10), stitching the neck together like puzzle pieces.',
          'Improvise short blues call-and-response licks that start in Box 1 (Fret 5), slide cleanly into Box 2 (Fret 8–10), and resolve warmly onto an A root.',
        ],
        instrumentDemonstration:
          'Vibe glides seamlessly from Fret 3 up to Fret 12 across the A Minor Blues highway over a 12-bar blues groove, highlighting the glowing b5 blue notes.',
        practicalExercise:
          'Play the full 3-octave Diagonal Pentatonic Highway ascending and descending twice, then perform an 8-measure connected Box 1 -> Box 2 Blues phrase at 82 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Landing and camping awkwardly on the dissonant b5 blue note as a phrase ending.',
            correction: 'Use the b5 as an expressive passing tension note that slides or pulls swiftly into the 4th (D) or 5th (E).',
          },
          {
            mistake: 'Getting visually lost during horizontal shifts between Box 1 and Box 2.',
            correction: 'Track the A root octaves (String 6 Fret 5 -> String 4 Fret 7 -> String 2 Fret 10) as bright glowing anchor landmarks.',
          },
        ],
        guidedPractice:
          'Navigate the Fret 3-to-12 Blues Highway along with Vibe’s animated fretboard map over a 12-bar A Blues backing track at 82 BPM.',
        independentPractice:
          'Restrict yourself for 3 minutes to improvising using ONLY Strings 2 and 3 horizontally from Fret 5 to Fret 12 to cement lateral fretboard vision.',
        shortAssessment:
          'Execute the connected 3-octave diagonal blues scale run and a 4-bar Box 1 -> Box 2 melodic transition cleanly at 82 BPM.',
        completionCriteria:
          'Achieve at least 82% pitch accuracy, smooth box-shift slides, and blues phrasing timing at 82 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_30',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 30,
      regionNumber: 8,
      regionName: 'Blues & Modal Canyon',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Pitch-Accurate String Bending & Controlled Finger Vibrato',
      subtitle: 'Half-Step & Whole-Step Bends with Reinforced Fingers and Vocal Vibrato',
      durationMinutes: 20,
      xpReward: 185,
      isBoss: false,
      concept: 'Wrist-rotation string bending to exact target pitch and rhythmic vocal vibrato oscillation',
      mentorDialogue:
        'A guitarist’s true signature fingerprint is their vibrato and bends! Always hear the target pitch in your ear before pushing the string!',
      practiceTarget: 'Half-step/whole-step target pitch bends and sustained vocal vibrato phrases',
      targetBpm: 76,
      passingAccuracy: 84,
      pedagogy: {
        learningObjective:
          'Execute pitch-accurate half-step and whole-step string bends using multi-finger reinforcement and wrist rotation, finishing sustained melody notes with even, vocal finger vibrato.',
        stepByStepExplanation: [
          'Always reinforce bending fingers: when bending String 3 Fret 7 (D -> E) with Finger 3, place Fingers 1 and 2 right behind it on Frets 5 and 6 to share the string tension effortlessly.',
          'Rotate from the wrist and forearm like turning a doorknob — never push exclusively with weak isolated finger joints — and curl the left thumb lightly over the top edge of the neck as a counter-pivot.',
          'Train dead-center bend intonation: first fret and listen to the target pitch (e.g., Fret 9 E), memorize its exact sound, then drop back to Fret 7 (D) and bend smoothly until it matches Fret 9 pitch perfectly.',
          'Add controlled finger vibrato on held notes: wait half a beat for the pure pitch to establish, then oscillate smoothly and rhythmically in time with the pulse.',
        ],
        instrumentDemonstration:
          'Vibe plays reference target pitches followed by pitch-matched half-step, whole-step, and pre-bend releases with real-time pitch-cents tuning feedback.',
        practicalExercise:
          'Perform the Intonation Bend Ladder on Strings 2 and 3 (play reference pitch -> bend to match pitch on whole-step D->E and G->A, and half-step bends), finishing each sustained note with 2 beats of controlled vibrato at 76 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Stopping the bend slightly flat (under-pitch) or pushing wildly sharp without listening.',
            correction: 'Always play the target fretted note first to calibrate your ear, then lock onto the pitch-center meter cleanly.',
          },
          {
            mistake: 'Allowing the neighboring lower string to slip under the bending fingernail and ring noisily on release.',
            correction: 'Keep the tip of Finger 1 slightly touching the adjacent upper string and let the right palm gently damp unplayed bass strings.',
          },
        ],
        guidedPractice:
          'Match Vibe’s live bend-pitch tuner targets across 8 soulful blues-rock vocal phrases at 76 BPM.',
        independentPractice:
          'Practice matching whole-step bends on Strings 3, 2, and 1 at Frets 7, 8, and 10 eyes-closed, verifying intonation against the fretted target note.',
        shortAssessment:
          'Execute 6 prompted half-step and whole-step bends within tight pitch tolerance plus 4 sustained vibrato phrases.',
        completionCriteria:
          'Achieve at least 84% pitch-center accuracy on bends and smooth rhythmic vibrato control at 76 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_31',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 31,
      regionNumber: 8,
      regionName: 'Blues & Modal Canyon',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Syncopated Funk & Percussion Palm-Muting Grooves',
      subtitle: '16th-Note Scratch Strumming, Left-Hand Staccato Releases & Pocket Tightness',
      durationMinutes: 18,
      xpReward: 185,
      isBoss: false,
      concept: 'Continuous 16th-note pendulum (1-e-&-a), dead-note ghost scratches, and crisp left-hand pressure stabs',
      mentorDialogue:
        'Lock into the pocket! Funk guitar turns your instrument into the tightest drum kit in the entire band!',
      practiceTarget: '16th-note syncopated funk groove with crisp ghost scratches and chord stabs',
      targetBpm: 92,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Maintain a relentless, relaxed 16th-note right-hand pendulum while triggering razor-sharp syncopated chord stabs and percussive dead-note "chicka-chicka" scratches using left-hand pressure control.',
        stepByStepExplanation: [
          'Lock the right wrist into a continuous 16th-note motor counting "1-e-&-a, 2-e-&-a, 3-e-&-a, 4-e-&-a": numbered beats and "&" are always Downstrokes; "e" and "a" are always Upstrokes.',
          'Master left-hand squeeze-and-release gating: press a compact 3-string E9 or Am7 chord down ONLY on the exact 16th-note accent you want to ring, then instantly relax finger pressure (keeping skin touching the strings!) to produce crisp dead-note scratches on every other slot.',
          'Keep funk chord voicings lean and punchy on the top 3 or 4 treble strings (e.g., Am7 at Fret 5: x-x-5-5-5-5; D9 at Fret 5: x-5-4-5-5-5) so they slice cleanly through the mix.',
          'Accent syncopated off-beats (e.g., Beat 1, "2-a", "3-&", "4-e") with razor-tight pocket feel against the snare drum.',
        ],
        instrumentDemonstration:
          'Vibe lays down a razor-tight 16th-note funk groove in A Minor / E9 at 92 BPM, visually separating ringing chord stabs from percussive dead-note scratches.',
        practicalExercise:
          'Play 8 continuous bars of 16th-note funk groove over compact Am7 and D9 voicings, alternating crisp staccato chord hits with steady percussive ghost scratches at 92 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Lifting left-hand fingers completely off the strings during rests so unwanted open strings ring loudly.',
            correction: 'Release pressure ONLY until strings lift off the frets while keeping fingertips resting lightly against the strings to mute cleanly.',
          },
          {
            mistake: 'Strumming all 6 heavy bass strings during fast 16th-note funk grooves, making the pocket sluggish.',
            correction: 'Focus compact wrist flicks squarely on Strings 1, 2, 3, and 4 for sparkling rhythmic precision.',
          },
        ],
        guidedPractice:
          'Jam along with Vibe’s bass-and-drums funk pocket loop starting at 78 BPM and stepping cleanly up to 92 BPM.',
        independentPractice:
          'Practice 2 minutes of pure muted 16th-note ghost scratches accentuating just Beat 1, then just the "e", then just the "&", then just the "a" to build total 16th-note control.',
        shortAssessment:
          'Perform an uninterrupted 8-measure syncopated 16th-note funk groove with clean dead-note muting and sharp staccato stabs at 92 BPM.',
        completionCriteria:
          'Achieve at least 82% 16th-note pocket alignment and clean muted/ringing contrast at 92 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_32',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 32,
      regionNumber: 8,
      regionName: 'Blues & Modal Canyon',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Modal Soloing & Improvisation (Dorian & Mixolydian Melodies)',
      subtitle: 'Color Tones (Natural 6th & Flat 7th) Over Live Grooves',
      durationMinutes: 22,
      xpReward: 230,
      isBoss: true,
      bossTitle: 'Modal Improviser: Dorian & Mixolydian Lead Gauntlet',
      concept: 'Target-note modal phrasing: A Dorian (natural 6th F#) and G Mixolydian (flat 7th F)',
      mentorDialogue:
        'Blues & Modal Canyon Boss! Hear how one signature modal color note transforms a standard pentatonic solo into Santana-style Dorian fire or classic Mixolydian rock!',
      practiceTarget: '16-measure modal improvisation integrating A Dorian and G Mixolydian color tones',
      targetBpm: 90,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Distinguish Dorian and Mixolydian modal moods by ear and improvise expressive, phrase-structured guitar solos targeting signature modal color tones (natural 6th in Dorian, flat 7th in Mixolydian) combined with bends, slides, and vibrato.',
        stepByStepExplanation: [
          'Unlock A Dorian effortlessly from A Minor Pentatonic: simply add the Major 2nd (B) and the signature bright Natural 6th (F# — String 4 Fret 4 / String 2 Fret 7) over an Am7 -> D7 groove.',
          'Unlock G Mixolydian effortlessly from G Major: lower the 7th degree by a half step to the bluesy Flat 7th (F natural — String 4 Fret 3 / String 2 Fret 6) over a G -> F -> C classic rock vamp.',
          'Avoid "scale running": build every solo from memorable 2-bar vocal motifs featuring rhythmic space, a bent apex note, intentional target-tone landings, and singing vibrato.',
          'Connect Box 1 and Box 2 horizontally so your modal improvisation climbs smoothly from warm mid-neck storytelling to a soaring high-register peak.',
        ],
        instrumentDemonstration:
          'Vibe performs an 8-bar A Dorian solo (highlighting F# over Am7–D7) followed by an 8-bar G Mixolydian solo (highlighting F natural over G–F–C) at 90 BPM.',
        practicalExercise:
          'Modal Improviser Gauntlet: Solo cleanly across 8 bars of A Dorian vamp (Am7 | D7) targeting F# and A roots, then shift seamlessly into 8 bars of G Mixolydian vamp (G | F | C | G) targeting F and G roots at 90 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing random scale notes rapidly without highlighting the modal color tone or chord changes.',
            correction: 'Deliberately land and sustain F# right as the D7 chord arrives in A Dorian — feel how that single note illuminates the entire harmony!',
          },
          {
            mistake: 'Forgetting rhythmic phrasing and leaving zero breathing pauses between licks.',
            correction: 'Play a crisp 4-to-6-note motif, leave 2 full beats of open space for the groove to breathe, then answer your own phrase.',
          },
        ],
        guidedPractice:
          'Trade 4-bar modal improvisations with Vibe over the A Dorian and G Mixolydian canyon jam tracks at 90 BPM.',
        independentPractice:
          'Sing a short 4-note modal phrase out loud first, then immediately find and play that exact melody on your guitar with expressive bends and vibrato.',
        shortAssessment:
          'Modal Improviser Boss Check: Deliver a 16-measure modal lead performance hitting required Dorian/Mixolydian color targets with bends, slides, and vibrato at 90 BPM.',
        completionCriteria:
          'Pass the Modal Improviser Boss with at least 88% modal pitch accuracy, phrasing clarity, and groove timing at 90 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_33',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 33,
      regionNumber: 9,
      regionName: 'Woodland Concert Amphitheater',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Extended Harmony — Major 7th, Minor 7th & Add9 Voicings',
      subtitle: 'Lush Acoustic Color Chords (Cmaj7, Am7, Cadd9, Em9 & Gmaj7)',
      durationMinutes: 20,
      xpReward: 190,
      isBoss: false,
      concept: 'Open and movable 7th and 9th chord extensions that add shimmer and sophisticated harmonic depth',
      mentorDialogue:
        'Welcome to the Woodland Amphitheater! Replace plain triads with Maj7, Min7, and Add9 voicings and hear your guitar bloom like a grand studio record!',
      practiceTarget: 'Lush extended chord progression (Cmaj7 – Am7 – Fmaj7 – G6/Cadd9) with dynamic fingerpicking and strumming',
      targetBpm: 76,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Voice and transition smoothly through sparkling open and movable Major 7th (Cmaj7, Fmaj7, Gmaj7), Minor 7th (Am7, Dm7, Em7), and Add9 (Cadd9, Dadd9/Dsus2) chords with refined voice-leading.',
        stepByStepExplanation: [
          'Transform basic open chords with tiny finger lifts/additions: lift Finger 1 off C Major for dreamy Cmaj7 (x-3-2-0-0-0); lift Finger 3 off Am for warm Am7 (x-0-2-0-1-0); add Ring Finger 3 on String 2 Fret 3 for shimmering Cadd9 (x-3-2-0-3-3).',
          'Master lush movable jazz/neo-soul shell voicings up the neck: 6th-string Maj7 (e.g., Gmaj7: 3-x-4-4-3-x) and Min7 (e.g., Am7: 5-x-5-5-5-x) with crisp interior string muting.',
          'Compare playing a plain | C | Am | F | G | progression versus its extended harmonic twin | Cmaj7 | Am9 | Fmaj7 | G13 | to hear the immediate cinematic warmth.',
          'Practice voicing chords softly with balanced thumb-plus-three-finger plucks ("block chords") as well as airy acoustic strums.',
        ],
        instrumentDemonstration:
          'Vibe performs an atmospheric 8-measure neo-folk/jazz progression cycling Cmaj7 -> Am7 -> Dm9 -> Gmaj7 -> Cadd9 with crystalline overtone clarity.',
        practicalExercise:
          'Play 8 measures of open extended chords (| Cmaj7 | Am7 | Fmaj7 | Cadd9 – G6 |) followed by 4 measures of movable shell voicings (Gmaj7 – Em7 – Am7 – D9) at 76 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Allowing the muted interior String 5 to ring dissonantly inside movable 6th-string Maj7/Min7 shapes.',
            correction: 'Let the underside pad of your root bass finger gently rest against String 5 so only the pure 4-note extended chord sings.',
          },
          {
            mistake: 'Strumming delicate Major 7th chords too aggressively so the close half-step interval sounds harsh.',
            correction: 'Use gentle feathered strums or simultaneous P-I-M-A block plucks so the shimmering 7th and 9th intervals glow softly.',
          },
        ],
        guidedPractice:
          'Follow Vibe’s chord-voicing diagrams through an 8-bar extended harmony ballad at 76 BPM.',
        independentPractice:
          'Re-harmonize one song you learned in Act II by swapping standard C, G, Am, and D chords for Cadd9, Gmaj7, Am7, and Dsus2.',
        shortAssessment:
          'Cleanly voice and transition through an 8-measure extended Maj7 / Min7 / Add9 progression with zero muted top color tones.',
        completionCriteria:
          'Achieve at least 82% clean extended chord voicing and rhythmic smoothness at 76 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_34',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 34,
      regionNumber: 9,
      regionName: 'Woodland Concert Amphitheater',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Solo Chord-Melody Arrangement & Polyphonic Fingerpicking',
      subtitle: 'Weaving Bassline, Inner Harmony & Singing Top Melody on One Guitar',
      durationMinutes: 22,
      xpReward: 200,
      isBoss: false,
      concept: 'Three-layer solo guitar arrangement: bass root (P), inner chord fill (I/M), and projected top-voice melody (A/M)',
      mentorDialogue:
        'Now you become a complete solo orchestra! Let your thumb carry the bass while your ring finger sings the lead melody cleanly above the chords!',
      practiceTarget: '12-measure solo chord-melody fingerstyle arrangement',
      targetBpm: 72,
      passingAccuracy: 84,
      pedagogy: {
        learningObjective:
          'Perform a complete solo polyphonic chord-melody guitar arrangement uniting bass roots, warm inner harmony, and a clearly projected top-string melody line simultaneously.',
        stepByStepExplanation: [
          'Identify the three simultaneous musical layers in a solo guitar score: Bass Foundation (Thumb P), Harmonic Cushion (Index I & Middle M), and Singing Lead Melody (Ring A or top active finger).',
          'Practice the "melody-only skeletal pass" first: play ONLY the top melody notes with your exact chord-melody left-hand fingerings so you hear the sung tune clearly.',
          'Add the Beat-1 bass roots underneath the melody, keeping bass notes ringing seamlessly while upper fingers step through melody pitches.',
          'Voice the melody louder than the inner accompaniment by giving the melody-bearing finger (typically A or M) a slightly deeper, fuller rest-stroke or focused weight.',
        ],
        instrumentDemonstration:
          'Vibe performs a lyrical 12-measure Woodland Chord-Melody arrangement at 72 BPM, highlighting the glowing top melody voice floating cleanly above bass and harmony.',
        practicalExercise:
          'Rehearse the 12-measure Chord-Melody piece in three progressive layers: (1) Melody only, (2) Melody + Bass roots, and (3) Full 3-voice polyphonic arrangement at 72 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing inner accompaniment notes louder than the melody so the listener loses the tune.',
            correction: 'Keep Index (I) inner harmonic notes soft like a whisper while projecting Ring (A) melody notes boldly.',
          },
          {
            mistake: 'Cutting off the Beat-1 bass root prematurely whenever reaching for a higher melody fret.',
            correction: 'Choose efficient left-hand fingerings (such as using Finger 4 for treble melody extensions) so your bass finger remains anchored through the measure.',
          },
        ],
        guidedPractice:
          'Build all three polyphonic layers step-by-step alongside Vibe’s color-coded voice tracker at 64 BPM, then 72 BPM.',
        independentPractice:
          'Hum or sing the melody line out loud while playing the full chord-melody arrangement to guarantee lyrical phrasing and breathing.',
        shortAssessment:
          'Perform the complete 12-measure solo chord-melody piece cleanly with distinct melody projection and unbroken bass sustain.',
        completionCriteria:
          'Achieve at least 84% polyphonic note clarity, melody projection, and tempo stability at 72 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_35',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 35,
      regionNumber: 9,
      regionName: 'Woodland Concert Amphitheater',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Full-Song Concert Dynamics, Tone Shaping & Stage Endurance',
      subtitle: 'Sul Ponticello/Tasto Tone Palette, Micro-Relaxation & Rehearsal Run-Throughs',
      durationMinutes: 22,
      xpReward: 210,
      isBoss: false,
      concept: 'Right-hand tonal color zones, endurance tension release, and full-length concert pacing',
      mentorDialogue:
        'Great concert guitarists paint with tone color! Shift your right hand between warm fretboard sweetness and crisp bridge sparkle while pacing your stamina for the grand finale!',
      practiceTarget: 'Full multi-section concert dress rehearsal integrating tone zones and dynamic endurance',
      targetBpm: 84,
      passingAccuracy: 86,
      pedagogy: {
        learningObjective:
          'Shape acoustic tone expressively using right-hand plucking zones (warm sul tasto over the fretboard vs crisp sul ponticello near the bridge) and sustain relaxed endurance across a full concert piece.',
        stepByStepExplanation: [
          'Explore the three tonal color zones along the string: Sul Tasto (over the end of the fretboard — warm, flute-like, intimate), Normale (over the soundhole — rich balanced resonance), and Sul Ponticello (near the bridge — bright, metallic, dramatic).',
          'Schedule "micro-relaxation checkpoints" inside your concert piece (e.g., on open strings or held final chords) where your left hand releases pinch tension for half a second to sustain stamina across multi-minute performances.',
          'Map structural rehearsal landmarks (A: Fingerstyle Intro, B: Barre/Extended Harmony Verse, C: Syncopated Groove & Modal Solo, D: Chord-Melody Finale) and practice cold-starting cleanly from any landmark.',
          'Complete a full uninterrupted concert-pace dress rehearsal prioritizing poise, dynamic range (pp to ff), and graceful slip recovery.',
        ],
        instrumentDemonstration:
          'Vibe performs the same 4-bar phrase in sul tasto, normale, and sul ponticello tonal zones, then models a poised full-length dress rehearsal with smooth section transitions.',
        practicalExercise:
          'Execute cold starts from Landmarks B, C, and D, then perform a complete uninterrupted concert dress rehearsal showcasing all three tone zones and dynamic peaks at 84 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Gripping barre chords tightly straight through open transitions, causing forearm burn before the final chorus.',
            correction: 'Release left-hand pressure to zero during every open beat or rest — relaxed recovery beats raw grip endurance every time.',
          },
          {
            mistake: 'Playing the entire concert piece in one monochromatic tonal spot over the soundhole.',
            correction: 'Glide the right hand toward the neck for tender verses and shift slightly toward the bridge for bright, cutting melodic solos.',
          },
        ],
        guidedPractice:
          'Complete Vibe’s Tone Palette & Landmark Jump drill followed by a timed full concert dress rehearsal at 84 BPM.',
        independentPractice:
          'Record one full start-to-finish concert take without stopping; listen back critically for dynamic contrast, tuning stability, and rhythmic poise.',
        shortAssessment:
          'Pass 3 randomized landmark cold starts plus one uninterrupted full concert dress rehearsal at 84 BPM.',
        completionCriteria:
          'Achieve at least 86% accuracy, tonal control, and uninterrupted endurance across the full dress rehearsal at 84 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'gg_36',
      instrument: 'guitar',
      kingdomId: 'guitar_grove',
      lessonNumber: 36,
      regionNumber: 9,
      regionName: 'Woodland Concert Amphitheater',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Final Guitar Mastery Assessment & Woodland Concert Showcase',
      subtitle: 'Complete Concert Finale Uniting Barre Harmony, Fingerstyle, Modal Soloing & Chord-Melody',
      durationMinutes: 28,
      xpReward: 400,
      isBoss: true,
      isFinalPerformance: true,
      bossTitle: 'Woodland Guitar Laureate: Final Concert Mastery Showcase',
      concept:
        'Comprehensive guitar mastery combining movable barre/extended chords, Travis picking, expressive bends/vibrato, modal improvisation, and solo chord-melody',
      mentorDialogue:
        'The Woodland Amphitheater lanterns are glowing! Step center stage and unleash every skill from open strings to barre chords, Travis picking, and soaring modal solos — claim your Guitar Grove Laureate crown!',
      practiceTarget: 'Complete Final Guitar Mastery Assessment & Woodland Concert Showcase',
      targetBpm: 88,
      passingAccuracy: 92,
      pedagogy: {
        learningObjective:
          'Demonstrate complete Guitar Grove mastery across a three-part final concert assessment uniting movable barre/extended chord fluency, fingerstyle Travis/chord-melody independence, and expressive modal improvisation.',
        stepByStepExplanation: [
          'Movement 1 — Harmonic & Rhythm Command: Perform an uninterrupted 8-bar progression uniting movable E/A-shape barre chords, extended Maj7/Add9 voicings, and crisp 16th-note syncopated groove dynamics.',
          'Movement 2 — Fingerstyle & Chord-Melody Artistry: Deliver an expressive polyphonic Travis-picking / chord-melody centerpiece showcasing independent alternating bass and projected singing treble tone.',
          'Movement 3 — Expressive Modal Lead & Grand Finale: Improvise a structured 8-bar Dorian/Mixolydian melodic solo across connected fretboard boxes with pitch-accurate bends, legato slides, and vocal vibrato before landing the grand finale chord.',
          'Hold the final shimmering extended chord cleanly as the Woodland Concert Amphitheater erupts in a standing ovation.',
        ],
        instrumentDemonstration:
          'Vibe performs the celebratory Woodland Concert Laureate Showcase blending sparkling acoustic chord-melody, tight percussive rhythm, and a soaring modal lead finale.',
        practicalExercise:
          'Final Guitar Mastery Gauntlet: Perform all three showcase movements consecutively in one continuous live assessment session at 88 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Rushing the opening fingerstyle movement out of concert excitement.',
            correction: 'Take two calm breaths, feel the steady 88 BPM pulse in your foot, and let the opening phrase sing unhurriedly.',
          },
          {
            mistake: 'Forgetting to tune carefully before stepping onto the final concert stage.',
            correction: 'Verify crisp E-A-D-G-B-E tuning across all six strings before Movement 1 so every extended Maj7 chord and whole-step bend shimmers in pure harmony.',
          },
        ],
        guidedPractice:
          'Run a relaxed 2-minute spider-walk and chord-clarity warmup with Vibe, then launch directly into the Final Guitar Mastery Assessment.',
        independentPractice:
          'Celebrate earning Woodland Guitar Laureate status by arranging your favorite song using your complete 36-lesson toolkit of barre chords, fingerstyle, and modal lead.',
        shortAssessment:
          'Final Guitar Mastery Assessment: Comprehensive evaluation of barre/extended harmony, fingerstyle independence, modal solo intonation, and full concert artistry.',
        completionCriteria:
          'Earn Guitar Grove Laureate certification by achieving at least 92% overall mastery across the Final Concert Showcase at 88 BPM.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
  ],
  nodeCoordinates: {
    // Region 1 · Fretted Clearing (Act I)
    1: { x: 380, y: 4040, isSpecial: true, landmarkNear: 'guitarSoundholeCabin' },
    2: { x: 430, y: 3930 },
    3: { x: 455, y: 3820 },
    4: { x: 340, y: 3710, isBoss: true, landmarkNear: 'tuningPegPines' },
    // Region 2 · Spider Pine Woods (Act I)
    5: { x: 205, y: 3600, isSpecial: true, landmarkNear: 'spiderPines' },
    6: { x: 175, y: 3490, isSpecial: true, landmarkNear: 'guitarStringBridge' },
    7: { x: 285, y: 3380 },
    8: { x: 425, y: 3270, isBoss: true, landmarkNear: 'fretboardCanopyTree' },
    // Region 3 · Strumming Rapids (Act I)
    9: { x: 480, y: 3160 },
    10: { x: 410, y: 3050, isSpecial: true },
    11: { x: 260, y: 2940, landmarkNear: 'strummingRapids' },
    12: { x: 185, y: 2830, isBoss: true, landmarkNear: 'rapidsRhythmWaterfall' },
    // Region 4 · Chord Canopy (Act II)
    13: { x: 265, y: 2720, landmarkNear: 'chordCanopyLodge' },
    14: { x: 405, y: 2610, isSpecial: true },
    15: { x: 465, y: 2500, isSpecial: true },
    16: { x: 360, y: 2390, isBoss: true, landmarkNear: 'canopyBridgeOverlook' },
    // Region 5 · Harmony Highlands (Act II)
    17: { x: 215, y: 2280, landmarkNear: 'harmonyHighlandsCamp' },
    18: { x: 170, y: 2170 },
    19: { x: 275, y: 2060 },
    20: { x: 420, y: 1950, isBoss: true, landmarkNear: 'fingerstyleBardGlade' },
    // Region 6 · Concert Grove Stage (Act II)
    21: { x: 470, y: 1840, landmarkNear: 'backstageAmpPillars' },
    22: { x: 375, y: 1730 },
    23: { x: 230, y: 1620 },
    24: { x: 180, y: 1510, isBoss: true, landmarkNear: 'concertGroveStage' },
    // Region 7 · Barre Ridge Summit (Act III)
    25: { x: 260, y: 1400, landmarkNear: 'barreRidgeTrailhead' },
    26: { x: 395, y: 1290 },
    27: { x: 460, y: 1180, isSpecial: true },
    28: { x: 350, y: 1070, isBoss: true, landmarkNear: 'travisSummitLookout' },
    // Region 8 · Blues & Modal Canyon (Act III)
    29: { x: 205, y: 960, landmarkNear: 'bluesModalCanyon' },
    30: { x: 175, y: 850 },
    31: { x: 280, y: 740, isSpecial: true },
    32: { x: 420, y: 630, isBoss: true, landmarkNear: 'modalEchoCaverns' },
    // Region 9 · Woodland Concert Amphitheater (Act III)
    33: { x: 455, y: 520, landmarkNear: 'amphitheaterLanternWalk' },
    34: { x: 350, y: 410 },
    35: { x: 225, y: 300 },
    36: { x: 300, y: 190, isBoss: true, landmarkNear: 'woodlandConcertAmphitheater' },
  },
  nodeStyle: {
    shape: 'fretboard_pick',
    accentBorder: '#64A0F1',
    numberColor: '#2371BA',
    decorSymbol: '🎸',
  },
};
