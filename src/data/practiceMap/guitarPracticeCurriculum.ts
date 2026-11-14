/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PracticeMapChapter } from '../../types/practiceMapCurriculum';

export const GUITAR_PRACTICE_CHAPTERS: PracticeMapChapter[] = [
  // ==========================================================================
  // LEVEL 1: ABSOLUTE BEGINNER
  // ==========================================================================
  {
    id: 'g_ch_anatomy',
    instrument: 'guitar',
    level: 'level_1',
    order: 1,
    title: 'Chapter 1: Anatomy, Posture & First Contact',
    subtitle: 'From headstock to bridge: building zero-effort balance',
    description: 'Master acoustic resonance, ergonomic seated balance, string tuning, and right-hand pick grip.',
    prerequisites: [],
    lessons: [
      {
        id: 'G1.1.1',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_anatomy',
        chapterTitle: 'Chapter 1: Anatomy, Posture & First Contact',
        lessonNumber: '1.1',
        title: 'Guitar Anatomy: The Acoustic Blueprint',
        subtitle: 'From headstock to bridge: understanding acoustic resonance',
        estimatedMinutes: 12,
        sourceReference: 'Guitar Curriculum Level 1 (Week 1, Day 1–2)',
        learningObjectives: [
          'Identify the 3 primary sections: Headstock, Neck, and Body',
          'Understand how the bridge transfers string vibration into the soundboard cavity',
          'Name the 6 tuning machine pegs and their respective strings',
          'Locate the Nut, Fret Wires, and Soundhole on your own instrument',
        ],
        prerequisites: [],
        detailedTheory:
          'Sound begins when a plucked string vibrates at a specific frequency. That vibration travels over the bone Nut at fret zero and across the Saddle into the Bridge. The wooden Soundboard (top) acts as a natural mechanical diaphragm, displacing air inside the hollow resonant cavity and projecting rich acoustic sound outward through the Soundhole.',
        importantConcepts: [
          {
            term: 'Soundboard (Top)',
            definition: 'The wooden face of the acoustic guitar that vibrates to amplify string motion into audible sound waves.',
          },
          {
            term: 'Nut & Saddle',
            definition: 'The two critical bone or synthetic contact points that determine the vibrating scale length of each string.',
          },
          {
            term: 'Fret Wires',
            definition: 'Metal strips embedded in the fretboard that stop the string at exact mathematical intervals (semitones).',
          },
        ],
        diagram: {
          type: 'schematic',
          title: 'Acoustic Guitar Structural Anatomy',
          caption: 'Orthographic schematic showing Headstock, Neck with Fret Wires, Soundboard, Bridge, and 6 String Paths.',
          keyElements: ['Headstock & 6 Pegs', 'Bone Nut', 'Fret Wires 1–20', 'Soundhole Rosette', 'Bridge & Bridge Pins'],
          asciiDiagram:
            '[Headstock: 6 Pegs] === [Nut] ===| 1 | 2 | 3 | 4 | [Neck] === [Soundhole (Body)] === [Bridge & Pins]',
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Rest on Thigh',
            instruction: 'Rest the waist of the guitar body on your right thigh while seated upright.',
            mechanicalCue: 'Keep the back of the guitar flat against your lower chest without tipping backward.',
            visualFocus: 'Ensure the soundhole faces directly forward toward your listener.',
          },
          {
            stepNumber: 2,
            title: 'Trace Low E',
            instruction: 'Trace the low 6th string with your index finger from bridge pin to peg 1 on the headstock.',
            mechanicalCue: 'Notice how the string sits cleanly in its dedicated nut slot without binding.',
            visualFocus: 'Inspect the winding post on the headstock.',
          },
          {
            stepNumber: 3,
            title: 'Feel Soundboard Resonance',
            instruction: 'Gently pluck open string 6 and place your palm against the soundboard wood.',
            mechanicalCue: 'Feel the rapid mechanical oscillation spreading through the spruce or cedar top.',
            visualFocus: 'Observe how the vibration sustains naturally.',
          },
        ],
        guidedExercise: {
          prompt: 'Pluck each open string from 6 to 1 and recite the names aloud: E - A - D - G - B - E',
          targetTempoBpm: 60,
          repetitions: 4,
          audioFrequencyHz: 82.41,
        },
        independentExercise: {
          prompt: 'Name and touch each part of the guitar from memory: Headstock, Nut, Fret 5, Soundhole, Bridge.',
          dailyGoalMinutes: 5,
          repetitions: 10,
        },
        commonMistakes: [
          {
            mistake: 'Tilting the guitar face-up toward the ceiling to look at fingers',
            rootCause: 'Lack of spatial awareness, forcing the fretting wrist into a painful 90-degree bend',
            visualIndicator: 'Guitar soundhole pointing at ceiling rather than forward',
            tactileFix: 'Sit tall, look over the top edge of the fretboard, and rely on side dot markers rather than tilting.',
          },
        ],
        quiz: [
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
        lessonSummary: {
          keyTakeaways: [
            'The guitar has 3 main parts: Headstock, Neck, and Body.',
            'Sound is created by string vibration amplified naturally by the wooden hollow body.',
            'Standard tuning is E - A - D - G - B - E from thickest (6th) to thinnest (1st).',
          ],
          muscleMemoryAnchor: 'Keep guitar resting vertically against your ribcage without tipping back.',
        },
        practiceHomework: {
          dailyDrill: 'Pluck each open string 4 times in rhythm while naming the notes aloud.',
          targetRepetitions: 5,
          reviewFrequency: 'Daily before every practice session',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.1.2',
        },
      },
      {
        id: 'G1.1.2',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_anatomy',
        chapterTitle: 'Chapter 1: Anatomy, Posture & First Contact',
        lessonNumber: '1.2',
        title: 'Ergonomic Sitting Posture & Body Alignment',
        subtitle: 'Casual vs Classical seated positions: zero-effort spinal balance',
        estimatedMinutes: 12,
        sourceReference: 'Guitar Curriculum Level 1 (Week 1, Day 2–3)',
        learningObjectives: [
          'Compare the Casual (right leg) and Classical (left leg with footstool) positions',
          'Maintain a straight spine with relaxed, level shoulders',
          'Elevate the headstock to approximately 30° to reduce fretting wrist flexion',
        ],
        prerequisites: ['G1.1.1'],
        detailedTheory:
          'Good posture is the primary defense against tendonitis and carpal tunnel syndrome. In the Casual position, the guitar rests on the right thigh with the headstock elevated at 30°. In the Classical position, the guitar rests on the left thigh elevated by a footstool, providing the fretting wrist with unmatched biomechanical access across all frets.',
        importantConcepts: [
          {
            term: 'Headstock Angle',
            definition: 'Keeping the headstock at shoulder level creates a straight, neutral wrist angle for effortless finger reach.',
          },
          {
            term: 'Neutral Wrist',
            definition: 'A wrist that aligns straight with the forearm without extreme flexion or extension.',
          },
        ],
        diagram: {
          type: 'schematic',
          title: 'Sitting Posture & Wrist Alignment',
          caption: 'Biomechanical schematic contrasting upright spine with slouched back and bent wrist.',
          keyElements: ['Upright Spine (90°)', 'Shoulders Relaxed', 'Headstock at 30° Angle', 'Footstool Support'],
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Sit Forward',
            instruction: 'Sit on the front half of a firm, armless chair with feet flat on the floor.',
            mechanicalCue: 'Do not lean back against the chair spine; support yourself with core muscles.',
            visualFocus: 'Knees level or slightly above hips.',
          },
          {
            stepNumber: 2,
            title: 'Position Guitar',
            instruction: 'Place the guitar waist securely on your thigh and angle the neck upward at 30°.',
            mechanicalCue: 'The headstock should be at approximately eye level.',
            visualFocus: 'Check neck angle in a mirror.',
          },
          {
            stepNumber: 3,
            title: 'Drop Shoulders',
            instruction: 'Roll shoulders back and down to release trapped trapezius tension.',
            mechanicalCue: 'Breathe deeply into your belly and let arms hang weightlessly.',
            visualFocus: 'Level collarbones.',
          },
        ],
        guidedExercise: {
          prompt: 'Sit in playing position for 60 seconds with relaxed shoulders and neutral wrist.',
          targetTempoBpm: 60,
          repetitions: 3,
        },
        independentExercise: {
          prompt: 'Check posture in front of a mirror daily: spine upright, headstock elevated 30°.',
          dailyGoalMinutes: 5,
          repetitions: 5,
        },
        commonMistakes: [
          {
            mistake: 'Slouching forward over the guitar neck, creating lower back strain',
            rootCause: 'Trying to look closely at frets with neck bent forward',
            visualIndicator: 'Curved C-shaped spine and dropped headstock',
            tactileFix: 'Bring the guitar up to you rather than bending your body down to the guitar.',
          },
        ],
        quiz: [
          {
            id: 'g_pos_q1',
            prompt: 'At approximately what angle should the guitar neck be elevated for healthy fretting ergonomics?',
            options: ['0° (Completely horizontal)', '30° upward', 'Pointing down at floor', '90° vertical'],
            correctIndex: 1,
            explanation: 'Elevating the headstock at roughly 30° brings the lower frets closer to eye level and keeps the fretting wrist in a neutral, strain-free alignment.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'Sit on the front half of a chair with feet flat on the floor.',
            'Keep headstock elevated at 30° to maintain a neutral wrist.',
            'Never bend body over the instrument; bring guitar to your chest.',
          ],
          muscleMemoryAnchor: 'Tall spine, relaxed shoulders, headstock at eye level.',
        },
        practiceHomework: {
          dailyDrill: '3 sets of posture calibration: stand up, sit down, settle guitar, check mirror.',
          targetRepetitions: 3,
          reviewFrequency: 'Daily routine',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.1.3',
        },
      },
      {
        id: 'G1.1.3',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_anatomy',
        chapterTitle: 'Chapter 1: Anatomy, Posture & First Contact',
        lessonNumber: '1.3',
        title: 'The 4 Points of Balance: Squeeze-Free Holding',
        subtitle: 'Supporting the guitar body without clenching the fretting hand',
        estimatedMinutes: 12,
        sourceReference: 'Guitar Curriculum Level 1 (Week 1, Day 3–4)',
        learningObjectives: [
          'Locate the 4 acoustic balance points: Right Thigh, Right Forearm, Sternum, Fretting Thumb',
          'Ensure the left fretting hand is 100% weightless and free to glide',
          'Execute the "hands-free guitar balance" check without dropping the instrument',
        ],
        prerequisites: ['G1.1.2'],
        detailedTheory:
          'A beginner guitarist often clutches the neck with the left hand to keep the instrument from falling. This paralyzes finger movement. By anchoring the guitar body between your right thigh, your lower chest/sternum, and the gentle downward drape of your right forearm, the instrument remains rock-solid without any left hand support.',
        importantConcepts: [
          {
            term: 'Forearm Counterbalance',
            definition: 'Resting the right forearm on the upper bout secures the guitar body against your ribs like a gentle lever.',
          },
          {
            term: 'Weightless Fretting Hand',
            definition: 'The left hand touches the neck only to stop strings; it never supports the physical weight of the instrument.',
          },
        ],
        diagram: {
          type: 'schematic',
          title: 'The 4 Balance Points Diagram',
          caption: 'Body contact map showing Right Thigh, Sternum, Right Forearm, and Fretting Thumb.',
          keyElements: ['1. Right Thigh', '2. Sternum / Lower Ribs', '3. Right Forearm Drape', '4. Floating Left Hand'],
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Anchor Thigh & Ribs',
            instruction: 'Rest the waist on your thigh and pull the back gently against your ribs.',
            mechanicalCue: 'Keep the soundboard perpendicular to the floor.',
            visualFocus: 'Guitar securely nestled against your torso.',
          },
          {
            stepNumber: 2,
            title: 'Drape Right Forearm',
            instruction: 'Drape your right forearm across the upper curved bout of the soundboard.',
            mechanicalCue: 'Let arm gravity hold the guitar snug; do not push hard.',
            visualFocus: 'Right hand hovering naturally over the soundhole.',
          },
          {
            stepNumber: 3,
            title: 'The Hands-Free Test',
            instruction: 'Remove your left hand completely from the neck; wave your left fingers in the air.',
            mechanicalCue: 'The guitar must remain completely steady without wobbling or slipping.',
            visualFocus: 'Left hand completely free in the air.',
          },
        ],
        guidedExercise: {
          prompt: 'Perform the 10-second hands-free balance check 3 times.',
          targetTempoBpm: 60,
          repetitions: 3,
        },
        independentExercise: {
          prompt: 'Hold guitar with the 4 balance points, wave left hand, then gently place thumb behind fret 2.',
          dailyGoalMinutes: 5,
          repetitions: 5,
        },
        commonMistakes: [
          {
            mistake: 'Squeezing the neck like a baseball bat with the left palm web',
            rootCause: 'Fear of the guitar slipping out of position',
            visualIndicator: 'White knuckles and left palm pressed flat against bottom of neck',
            tactileFix: 'Hold the guitar body firmly with right forearm so left hand is 100% weightless.',
          },
        ],
        quiz: [
          {
            id: 'g_bal_q1',
            prompt: 'Should your fretting (left) hand support the physical weight of the guitar neck?',
            options: ['Yes, always', 'No, never; the body balance points support the instrument', 'Only when playing chords', 'Only when standing'],
            correctIndex: 1,
            explanation: 'The fretting hand must remain completely weightless so fingers can move with agility and speed across the fingerboard.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'Guitar is supported by right thigh, right forearm, and chest.',
            'Left hand never holds the weight of the instrument.',
            'Zero neck clutching allows effortless finger independence.',
          ],
          muscleMemoryAnchor: 'Forearm hugs the bout; left hand is light as a feather.',
        },
        practiceHomework: {
          dailyDrill: '3 sets of the hands-free balance test before every practice session.',
          targetRepetitions: 3,
          reviewFrequency: 'Daily warm-up',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.1.4',
        },
      },
      {
        id: 'G1.1.4',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_anatomy',
        chapterTitle: 'Chapter 1: Anatomy, Posture & First Contact',
        lessonNumber: '1.4',
        title: 'Precision Tuning: The Standard E-A-D-G-B-E Guide',
        subtitle: 'Peg mechanics, pitch recognition, and tuning UP into pitch',
        estimatedMinutes: 15,
        sourceReference: 'Guitar Curriculum Level 1 (Week 1, Day 4–5)',
        learningObjectives: [
          'Memorize the 6 string frequencies: E2 (82.4 Hz), A2 (110 Hz), D3 (146.8 Hz), G3 (196 Hz), B3 (246.9 Hz), E4 (329.6 Hz)',
          'Always tune UP into pitch to eliminate mechanical gear slack',
          'Use the VIBEX Audio Tuner to achieve ±5 cents accuracy',
        ],
        prerequisites: ['G1.1.1'],
        detailedTheory:
          'Tuning pegs contain worm-gear mechanisms with tiny mechanical tolerances. When you tune downward, gear backlash allows the string to slip flat on the first hard pick stroke. To lock pitch permanently, tune slightly flat first, then turn the peg slowly UP into pitch so the gear teeth stay locked under string tension.',
        importantConcepts: [
          {
            term: 'Cents',
            definition: 'A logarithmic unit of pitch measurement where 100 cents equals 1 semitone. Good intonation is within ±5 cents.',
          },
          {
            term: 'Gear Backlash',
            definition: 'Loose mechanical play in tuning machine gears that causes tuning slippage if tuned downward.',
          },
        ],
        diagram: {
          type: 'schematic',
          title: 'Tuning Peg Map & Standard String Frequencies',
          caption: 'Headstock schematic showing string routing to pegs 1 through 6 with target frequencies.',
          keyElements: ['E2: 82.41 Hz', 'A2: 110.00 Hz', 'D3: 146.83 Hz', 'G3: 196.00 Hz', 'B3: 246.94 Hz', 'E4: 329.63 Hz'],
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Pluck Low E',
            instruction: 'Pluck open 6th string and watch the tuner needle or cents display.',
            mechanicalCue: 'Strike cleanly with a medium pick stroke; let the note sustain.',
            visualFocus: 'Note E2 displayed on tuner.',
          },
          {
            stepNumber: 2,
            title: 'Tune Upward',
            instruction: 'If sharp, tune below target pitch first, then slowly turn peg counter-clockwise UP into pitch.',
            mechanicalCue: 'Listen to the rising frequency until the needle locks at 0 cents.',
            visualFocus: 'Green sweet-spot indicator.',
          },
          {
            stepNumber: 3,
            title: 'Tune Remaining Strings',
            instruction: 'Repeat sequentially across strings 5 (A), 4 (D), 3 (G), 2 (B), and 1 (high E).',
            mechanicalCue: 'Tune each string twice, as adjusting tension can slightly shift neighboring strings.',
            visualFocus: 'All 6 strings verified green.',
          },
        ],
        guidedExercise: {
          prompt: 'Tune all 6 strings using the VIBEX Audio Tuner to within ±5 cents.',
          targetTempoBpm: 60,
          repetitions: 1,
          audioFrequencyHz: 82.41,
        },
        independentExercise: {
          prompt: 'Practice detuning string 2 slightly flat and tuning back up to B3 (246.9 Hz) by ear.',
          dailyGoalMinutes: 5,
          repetitions: 5,
        },
        commonMistakes: [
          {
            mistake: 'Turning the wrong peg while plucking a different string until the string snaps',
            rootCause: 'Not tracing the physical string from the nut to its exact headstock post',
            visualIndicator: 'String pitch does not change despite turning peg',
            tactileFix: 'Always trace the string with your index finger from bridge pin to peg before turning.',
          },
        ],
        quiz: [
          {
            id: 'g_tune_q1',
            prompt: 'Why should you always tune UP into pitch rather than down?',
            options: [
              'Because tuning down makes the guitar louder',
              'To eliminate gear slack and prevent the string from slipping flat',
              'Because guitar strings cannot be tuned down',
              'To make the string thinner',
            ],
            correctIndex: 1,
            explanation: 'Tuning UP into pitch tightens the tuning machine gears against string tension, locking the peg and preventing slip.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'Standard tuning: E - A - D - G - B - E from low to high.',
            'Always tune UP into pitch to eliminate gear backlash.',
            'Trace the string to the correct peg before turning.',
          ],
          muscleMemoryAnchor: 'Trace the string, drop flat, tune up into the green.',
        },
        practiceHomework: {
          dailyDrill: 'Tune your guitar at the beginning of every single practice session without exception.',
          targetRepetitions: 1,
          reviewFrequency: 'Daily routine',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.1.5',
        },
      },
      {
        id: 'G1.1.5',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_anatomy',
        chapterTitle: 'Chapter 1: Anatomy, Posture & First Contact',
        lessonNumber: '1.5',
        title: 'Right-Hand Pick Grip & Rest Strokes',
        subtitle: 'Holding the plectrum with relaxed precision for clean string attack',
        estimatedMinutes: 12,
        sourceReference: 'Guitar Curriculum Level 1 (Week 1, Day 5)',
        learningObjectives: [
          'Hold the pick between index finger side pad and thumb flat pad with ~5mm tip exposed',
          'Execute clean downward and upward pick strokes with relaxed wrist rotation',
          'Alternate pick open strings with steady metronome pulse at 60 BPM',
        ],
        prerequisites: ['G1.1.4'],
        detailedTheory:
          'The pick should be held firmly enough not to rotate, but loosely enough to flex when contacting a string. Gripping with excessive tension stiffens the wrist, creating harsh scraping sounds. The primary stroke is driven by gentle forearm/wrist rotation, like turning a doorknob.',
        importantConcepts: [
          {
            term: 'Pick Exposure',
            definition: 'Leaving approximately 5mm of pick point exposed gives optimal control and tone.',
          },
          {
            term: 'Wrist Rotation',
            definition: 'Rotational motion of the forearm and wrist that propels the pick through strings without stiff elbow pumping.',
          },
        ],
        diagram: {
          type: 'schematic',
          title: 'Right-Hand Pick Grip Schematic',
          caption: 'Close-up illustration of pick held between index knuckle side and thumb pad.',
          keyElements: ['Thumb Pad Contact', 'Index Side Pad Support', '5mm Pick Tip Exposed', 'Relaxed Wrist Angle'],
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Make a Loose Fist',
            instruction: 'Curl your right index finger into a loose "C" shape with thumb pointing out.',
            mechanicalCue: 'Keep finger joints completely soft and tension-free.',
            visualFocus: 'Curved index finger profile.',
          },
          {
            stepNumber: 2,
            title: 'Place Pick',
            instruction: 'Place pick on the side pad of index finger; clamp down lightly with thumb pad.',
            mechanicalCue: 'The point of the pick should extend perpendicular to the thumb.',
            visualFocus: 'Approximately 5mm of point visible.',
          },
          {
            stepNumber: 3,
            title: 'Pick Open Strings',
            instruction: 'Rest the pick on string 6 and push smoothly downward to strike.',
            mechanicalCue: 'Keep wrist supple; let the pick glide across the string.',
            visualFocus: 'Clean tone ringing at 82.4 Hz.',
          },
        ],
        guidedExercise: {
          prompt: 'Pick each open string 4 times down, 4 times up at 60 BPM: 6-5-4-3-2-1.',
          targetTempoBpm: 60,
          repetitions: 2,
          audioFrequencyHz: 82.41,
        },
        independentExercise: {
          prompt: 'Alternate picking drill: Down-Up on strings 6, 5, 4, 3, 2, 1 at 70 BPM.',
          dailyGoalMinutes: 5,
          repetitions: 5,
        },
        commonMistakes: [
          {
            mistake: 'Holding the pick with fingertips like a pincushion or pencil',
            rootCause: 'Habitual writing grip instead of guitar plectrum grip',
            visualIndicator: 'Pick wobbles, flips, or flies out of fingers',
            tactileFix: 'Place pick flat on the side of index finger, then anchor thumb on top.',
          },
        ],
        quiz: [
          {
            id: 'g_pick_q1',
            prompt: 'How much of the pick point should ideally extend beyond your fingers?',
            options: ['None (buried in fingers)', 'About 5 millimeters', '2 inches', 'The entire pick'],
            correctIndex: 1,
            explanation: 'Leaving roughly 5mm exposed provides enough clearance to strike cleanly while keeping leverage tight and stable.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'Hold pick between side of index finger and pad of thumb.',
            'Keep wrist relaxed; drive picking from gentle wrist rotation.',
            'Alternate picking (down-up) is the engine of speed.',
          ],
          muscleMemoryAnchor: '5mm exposed, supple wrist, turn the doorknob.',
        },
        practiceHomework: {
          dailyDrill: '5 minutes of alternate picking on open strings with metronome at 60–80 BPM.',
          targetRepetitions: 5,
          reviewFrequency: 'Daily warm-up',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.2.1',
        },
      },
    ],
  },

  // ==========================================================================
  // GUITAR CHAPTER 2: DEXTERITY, SPIDER WALK & E MINOR
  // ==========================================================================
  {
    id: 'g_ch_spider_em',
    instrument: 'guitar',
    level: 'level_1',
    order: 2,
    title: 'Chapter 2: Dexterity, Spider Walk & E Minor',
    subtitle: 'Finger independence, 1mm fret wire rule, and E Minor',
    description: 'Eliminate buzzing with curved knuckles, train finger independence with the spider walk, and play E Minor.',
    prerequisites: ['g_ch_anatomy'],
    lessons: [
      {
        id: 'G1.2.1',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_spider_em',
        chapterTitle: 'Chapter 2: Dexterity, Spider Walk & E Minor',
        lessonNumber: '2.1',
        title: 'The Daily Spider Walk: 1-2-3-4 Chromatic Coordination',
        subtitle: 'Building finger independence, knuckle arch, and 1mm fret wire accuracy',
        estimatedMinutes: 15,
        sourceReference: 'Guitar Curriculum Level 1 (Daily Conditioning Drill)',
        learningObjectives: [
          'Assign fingers 1, 2, 3, and 4 to frets 1, 2, 3, and 4 respectively',
          'Keep fingers curved on their tips perpendicular to the fingerboard',
          'Keep previously placed fingers held down as subsequent fingers fret',
          'Synchronize alternate picking (down-up-down-up) with fret finger drops at 60 BPM',
        ],
        prerequisites: ['G1.1.1', 'G1.1.5'],
        detailedTheory:
          'Finger independence requires training the flexor digitorum profundus tendons to fire without sympathetic contractions in neighboring fingers. By anchoring finger 1 while dropping finger 2, and keeping fingers 1 and 2 anchored while dropping finger 3, the connective fascia stretches safely. Placing each fingertip within 1mm behind the fret wire requires minimum physical pressure to produce a pure, resonant tone.',
        importantConcepts: [
          {
            term: 'One-Finger-Per-Fret',
            definition: 'The fundamental fretboard rule assigning Index to Fret 1, Middle to Fret 2, Ring to Fret 3, Pinky to Fret 4.',
          },
          {
            term: 'The 1mm Rule',
            definition: 'Placing fingertips directly behind the fret wire requires 70% less pressure to produce clean sound than fretting in the middle.',
          },
        ],
        diagram: {
          type: 'fretboard',
          title: 'Spider Walk 1-2-3-4 Progression',
          caption: 'Fingerboard map showing frets 1, 2, 3, 4 with fingers 1, 2, 3, 4 anchored sequentially on string 6.',
          keyElements: ['Fret 1 (Finger 1)', 'Fret 2 (Finger 2)', 'Fret 3 (Finger 3)', 'Fret 4 (Finger 4)'],
          asciiDiagram: 'String 6 (Low E): |---1---|---2---|---3---|---4---| (D U D U)',
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Thumb Position',
            instruction: 'Position your left thumb flat against the middle back of the guitar neck, opposite fret 2.',
            mechanicalCue: 'Keep space between the palm and the neck; never choke the neck with the palm web.',
            visualFocus: 'Thumb parallel to fret wires on the centerline of the neck.',
          },
          {
            stepNumber: 2,
            title: 'Drop Finger 1',
            instruction: 'Place index finger (1) on string 6 fret 1, exactly 1mm behind the fret wire, and pick down.',
            mechanicalCue: 'Curve the knuckle high; land straight on the hard fingertip pad.',
            visualFocus: 'Note F1 ringing with zero buzz.',
          },
          {
            stepNumber: 3,
            title: 'Drop Finger 2',
            instruction: 'While keeping finger 1 pressed down, drop middle finger (2) onto fret 2 and pick up.',
            mechanicalCue: 'Do NOT allow finger 1 to lift or fly away from the fingerboard.',
            visualFocus: 'Both fingers 1 and 2 firmly planted.',
          },
          {
            stepNumber: 4,
            title: 'Drop Fingers 3 & 4',
            instruction: 'Add ring finger (3) on fret 3 (pick down), then pinky (4) on fret 4 (pick up).',
            mechanicalCue: 'All four fingers remain planted simultaneously across frets 1 to 4.',
            visualFocus: 'Four cleanly arched fingers spanning frets 1 to 4.',
          },
        ],
        guidedExercise: {
          prompt: 'Execute the 1-2-3-4 Spider sequence at 60 BPM. Hold every finger down until all 4 land.',
          targetTempoBpm: 60,
          repetitions: 4,
          audioFrequencyHz: 87.31,
        },
        independentExercise: {
          prompt: 'Daily Spider Routine: Run 1-2-3-4 on string 6, string 5, string 4, string 3, string 2, string 1 and reverse.',
          dailyGoalMinutes: 10,
          repetitions: 10,
          targetBpm: 60,
        },
        commonMistakes: [
          {
            mistake: 'Flying fingers: lifting fingers 1 and 2 into the air when finger 3 or 4 frets',
            rootCause: 'Lack of flexor tendon isolation, allowing tension to yank unused fingers away',
            visualIndicator: 'Index and middle fingers hovering more than 2 inches away from strings',
            tactileFix: 'Mentally visualize pinning each finger like a thumbtack into the wood.',
          },
        ],
        quiz: [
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
        ],
        lessonSummary: {
          keyTakeaways: [
            'Spider Walk builds neuromuscular finger independence and eliminates buzzing.',
            'Keep knuckles high and arched, landing strictly on hard fingertips.',
            'Hold prior fingers anchored to the wood as subsequent fingers drop.',
          ],
          muscleMemoryAnchor: 'Thumb in center of neck, curved fingers, 1mm behind each fret wire.',
        },
        practiceHomework: {
          dailyDrill: '5 minutes of Spider Walk ascending and descending across all 6 strings at 60 BPM.',
          targetRepetitions: 5,
          reviewFrequency: 'Daily warm-up',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.2.2',
        },
      },
      {
        id: 'G1.2.2',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_spider_em',
        chapterTitle: 'Chapter 2: Dexterity, Spider Walk & E Minor',
        lessonNumber: '2.2',
        title: 'Finger Placement & The Zero-Buzz Rule',
        subtitle: 'The physics of mechanical leverage behind fret wires',
        estimatedMinutes: 12,
        sourceReference: 'Guitar Curriculum Level 1 (Week 1, Day 6)',
        learningObjectives: [
          'Demonstrate the difference between middle-of-fret buzzing and behind-the-wire clarity',
          'Eliminate finger damping on adjacent strings using knuckle arch clearance',
          'Test individual string ring for 100% clarity',
        ],
        prerequisites: ['G1.2.1'],
        detailedTheory:
          'When you fret a string, the string bends over the metal fret crown. If your finger is far back near the previous fret wire, the string vibrates loosely against the target fret, creating a harsh metallic buzz. Placing your finger 1mm right behind the target wire firmly seats the string on the metal crown with minimum physical pressure.',
        importantConcepts: [
          {
            term: 'Fret Crown',
            definition: 'The rounded top of the metal fret wire that determines the active vibrating string length.',
          },
          {
            term: 'Knuckle Arch',
            definition: 'Bending the distal and proximal finger joints into tall arches prevents the finger belly from muting adjacent strings.',
          },
        ],
        diagram: {
          type: 'schematic',
          title: 'Fret Wire Leverage & Vibration Mechanics',
          caption: 'Side view showing fingertip placement directly behind fret wire vs back of fret.',
          keyElements: ['1mm Sweet Spot', 'Back of Fret (Buzz Zone)', 'On Top of Fret (Dead Tone)', 'Curved Knuckle Arch'],
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Test Back of Fret',
            instruction: 'Place index finger near the back of fret 3 on string 1; pluck and notice metallic buzz.',
            mechanicalCue: 'Feel how hard you have to press to stop the buzz.',
            visualFocus: 'Fingertip far away from fret wire 3.',
          },
          {
            stepNumber: 2,
            title: 'Slide to Sweet Spot',
            instruction: 'Slide your finger forward until it sits 1mm right behind fret wire 3.',
            mechanicalCue: 'Press with only half the pressure; pluck again.',
            visualFocus: 'Pure bell-like note G4 ringing without buzz.',
          },
          {
            stepNumber: 3,
            title: 'Check Daylight',
            instruction: 'Look underneath your curved finger knuckle from the side.',
            mechanicalCue: 'Verify visible daylight between your finger underside and the fretboard.',
            visualFocus: 'Clear space over open string 2.',
          },
        ],
        guidedExercise: {
          prompt: 'Fret note G on string 1 fret 3; pluck 4 times with zero buzz and zero damping.',
          targetTempoBpm: 60,
          repetitions: 4,
          audioFrequencyHz: 392.0,
        },
        independentExercise: {
          prompt: 'Run the zero-buzz test on frets 1, 3, 5 across strings 1, 2, 3.',
          dailyGoalMinutes: 5,
          repetitions: 5,
        },
        commonMistakes: [
          {
            mistake: 'Fingertips landing directly on top of the metal fret crown, producing a dead thud',
            rootCause: 'Overshooting the fret space',
            visualIndicator: 'Finger pad smothering the metal wire crown',
            tactileFix: 'Pull back 1mm behind the wire so the string vibrates cleanly from the metal edge.',
          },
        ],
        quiz: [
          {
            id: 'g_zb_q1',
            prompt: 'Where is the optimal place to position your finger inside a fret space?',
            options: ['On top of the metal crown', '1 millimeter directly behind the fret wire', 'At the back of the fret', 'In the exact center'],
            correctIndex: 1,
            explanation: 'Placing the fingertip 1mm behind the fret wire gives maximum mechanical leverage, stopping buzz with the least pressure.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            '1mm behind the fret wire gives buzz-free tone with minimum effort.',
            'Never fret on top of the wire or at the far back.',
            'Tall knuckle arches keep neighboring strings ringing openly.',
          ],
          muscleMemoryAnchor: 'Hug the metal wire, arch the knuckles tall.',
        },
        practiceHomework: {
          dailyDrill: 'Zero-buzz test on 5 random notes daily.',
          targetRepetitions: 5,
          reviewFrequency: 'Daily routine',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.2.3',
        },
      },
      {
        id: 'G1.2.3',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_spider_em',
        chapterTitle: 'Chapter 2: Dexterity, Spider Walk & E Minor',
        lessonNumber: '2.3',
        title: 'Master E Minor (Em): Your First 2-Finger Chord',
        subtitle: 'Deep, resonant minor harmony with 2 fingers and 6 ringing strings',
        estimatedMinutes: 15,
        sourceReference: 'Guitar Curriculum Level 1 (Week 1, Day 5–7)',
        learningObjectives: [
          'Position middle finger (2) on 5th string 2nd fret and ring finger (3) on 4th string 2nd fret',
          'Maintain arched knuckles to keep open strings 3, 2, and 1 ringing clearly',
          'Execute a smooth, unified 6-string down-strum in 4/4 time',
          'Perform chord formation, release, and reformation drills within 3 seconds',
        ],
        prerequisites: ['G1.1.1', 'G1.2.2'],
        detailedTheory:
          'An E Minor triad consists of Root (E), Minor 3rd (G), and Perfect 5th (B). In standard guitar tuning, pressing string 5 at fret 2 gives B, and string 4 at fret 2 gives E. Strumming all 6 strings sounds E2 - B2 - E3 - G3 - B3 - E4, providing massive acoustic depth.',
        importantConcepts: [
          {
            term: 'Triad Harmony',
            definition: 'A 3-note chord built from root, third, and fifth. E Minor contains notes E, G, and B.',
          },
          {
            term: 'Chord Flash Drill',
            definition: 'A practice technique of forming a chord, strumming, releasing completely, and reforming to build rapid muscle memory.',
          },
        ],
        diagram: {
          type: 'fretboard',
          title: 'E Minor (Em) Chord Box Diagram',
          caption: 'Standard 6-string chord box showing frets 1, 2, 3 with dots on string 5 fret 2 and string 4 fret 2.',
          keyElements: ['String 6: Open (O)', 'String 5: Fret 2 (Finger 2)', 'String 4: Fret 2 (Finger 3)', 'Strings 3, 2, 1: Open (O)'],
          asciiDiagram: 'e|---0---|\nB|---0---|\nG|---0---|\nD|---2---| (Finger 3)\nA|---2---| (Finger 2)\nE|---0---|',
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Place Finger 2',
            instruction: 'Place middle finger (2) on string 5 at the 2nd fret, right behind the wire.',
            mechanicalCue: 'Curve the knuckle high so the underside does not drag on string 4.',
            visualFocus: 'Fingertip touching perpendicular to the fretboard.',
          },
          {
            stepNumber: 2,
            title: 'Place Finger 3',
            instruction: 'Tuck ring finger (3) directly underneath on string 4 at the 2nd fret.',
            mechanicalCue: 'Stack both fingers neatly inside the 2nd fret space right behind the wire.',
            visualFocus: 'Ensure ring finger does not lean against the open 3rd string.',
          },
          {
            stepNumber: 3,
            title: 'Arpeggiate',
            instruction: 'Pluck each string individually from 6 to 1 to test for zero buzz or dead damping.',
            mechanicalCue: 'Listen for: Low E, B, E, G, B, High E.',
            visualFocus: 'Clear daylight visible underneath arched knuckles.',
          },
          {
            stepNumber: 4,
            title: 'Full Strum',
            instruction: 'Sweep your pick smoothly across all 6 strings in one steady downward stroke.',
            mechanicalCue: 'Keep the right wrist relaxed like brushing crumbs off a table.',
            visualFocus: 'All 6 strings vibrating in harmonic resonance.',
          },
        ],
        guidedExercise: {
          prompt: 'Strum E Minor on beat 1, hold for 4 counts, then strum again: 1-2-3-4',
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 82.41,
        },
        independentExercise: {
          prompt: 'Chord Flash Drill: Form Em, strum, release hand, shake out fingers, reform within 3 seconds.',
          dailyGoalMinutes: 10,
          repetitions: 15,
          targetBpm: 60,
        },
        commonMistakes: [
          {
            mistake: 'Ring finger collapsing flat and muting the open G (3rd) string into a dull thud',
            rootCause: 'Wrist dropped too low beneath the neck, flattening finger arches',
            visualIndicator: 'Ring finger belly physically touching the 3rd string',
            tactileFix: 'Bring wrist slightly forward under neck and stand fingers tall on their tips like ballerina shoes on pointe.',
          },
        ],
        quiz: [
          {
            id: 'g_em_q1',
            prompt: 'Which two strings are pressed with fingers in the standard E Minor chord?',
            options: ['Strings 1 & 2', 'Strings 5 & 4', 'Strings 6 & 5', 'Strings 3 & 2'],
            correctIndex: 1,
            explanation: 'In the E Minor chord, finger 2 frets string 5 at fret 2, and finger 3 frets string 4 at fret 2.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'E Minor uses 2 fingers on fret 2 of strings 5 and 4.',
            'Knuckles must be arched high to keep open strings 3, 2, and 1 ringing clearly.',
            'Strum smoothly across all 6 strings.',
          ],
          muscleMemoryAnchor: 'Form fingers 2 and 3 as a single synchronized pair landing together.',
        },
        practiceHomework: {
          dailyDrill: '10 repetitions of the Chord Flash Drill: form Em, strum, release, reform.',
          targetRepetitions: 10,
          reviewFrequency: 'Daily routine',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.2.4',
        },
      },
      {
        id: 'G1.2.4',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_spider_em',
        chapterTitle: 'Chapter 2: Dexterity, Spider Walk & E Minor',
        lessonNumber: '2.4',
        title: 'Song Study: Knockin\' on Heaven\'s Door',
        subtitle: '4/4 steady downstrokes with open acoustic chords',
        estimatedMinutes: 15,
        sourceReference: 'Guitar Curriculum Level 1 (First Song Study)',
        learningObjectives: [
          'Maintain steady 4/4 downstroke rhythm at 65 BPM',
          'Anticipate chord transitions 1 beat ahead without halting the pick stroke',
          'Play 4-measure song cycle with clean chord resonance',
        ],
        prerequisites: ['G1.2.3'],
        detailedTheory:
          'Playing a song in time requires keeping the right-hand rhythm engine continuous. If your fretting fingers are a split-second late, never stop the strumming hand! Keep the rhythm going and let the left hand land on the beat.',
        importantConcepts: [
          {
            term: 'Rhythm Engine',
            definition: 'The principle that the strumming hand keeps strict time regardless of minor fretting hand imperfections.',
          },
          {
            term: 'Anticipatory Placement',
            definition: 'Moving fretting fingers toward the target chord slightly ahead of the downbeat to prevent pauses.',
          },
        ],
        diagram: {
          type: 'notation',
          title: 'Knockin\' on Heaven\'s Door Progression',
          caption: '4/4 Bar Chart: | G (4 beats) | D (4 beats) | Am (4 beats) | Am (4 beats) |',
          keyElements: ['Bar 1: G', 'Bar 2: D', 'Bar 3: Am', 'Bar 4: Am'],
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Count 4/4',
            instruction: 'Tap your foot and count aloud: "1, 2, 3, 4" with the metronome at 65 BPM.',
            mechanicalCue: 'Lock into the groove before playing any chords.',
            visualFocus: 'Foot tapping evenly.',
          },
          {
            stepNumber: 2,
            title: 'Strum on Every Beat',
            instruction: 'Strum down on every beat (4 downstrokes per measure) over E Minor.',
            mechanicalCue: 'Keep stroke relaxed from the wrist.',
            visualFocus: 'Consistent volume and tone.',
          },
          {
            stepNumber: 3,
            title: 'Loop Progression',
            instruction: 'Play 4 measures continuously without stopping between cycles.',
            mechanicalCue: 'Breathe steadily and relax jaw muscles.',
            visualFocus: 'Seamless measure turnarounds.',
          },
        ],
        guidedExercise: {
          prompt: 'Play 4 continuous measures of steady 4/4 downstrokes over Em at 65 BPM.',
          targetTempoBpm: 65,
          repetitions: 4,
          audioFrequencyHz: 82.41,
        },
        independentExercise: {
          prompt: 'Practice 5 complete cycles of the 4/4 ballad rhythm without halting.',
          dailyGoalMinutes: 10,
          repetitions: 5,
        },
        commonMistakes: [
          {
            mistake: 'Pausing the strumming arm between measures to search for the chord shape',
            rootCause: 'Visual dependence rather than tactile muscle memory',
            visualIndicator: 'Right hand freezing in mid-air at the barline',
            tactileFix: 'Keep the right arm swinging like a clock pendulum even if only open strings sound.',
          },
        ],
        quiz: [
          {
            id: 'g_song_q1',
            prompt: 'What should your strumming hand do if your fretting hand is slightly late to a chord change?',
            options: [
              'Stop and wait for the fretting hand',
              'Keep the steady strumming rhythm going without pausing',
              'Throw the pick away',
              'Start the song over from measure 1',
            ],
            correctIndex: 1,
            explanation: 'Music is time; keeping the rhythm going allows your ear and muscle memory to adapt and lock in without breaking the song.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'The right hand is the rhythm clock; keep it swinging continuously.',
            'Anticipate chord changes one beat before the barline.',
            'Consistent downstrokes anchor acoustic folk and rock ballads.',
          ],
          muscleMemoryAnchor: 'Foot taps, arm swings, never stop the pulse.',
        },
        practiceHomework: {
          dailyDrill: 'Play 4 cycles of 4/4 ballad strumming at 65 BPM daily.',
          targetRepetitions: 4,
          reviewFrequency: 'Daily song practice',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.2.5',
        },
      },
      {
        id: 'G1.2.5',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_spider_em',
        chapterTitle: 'Chapter 2: Dexterity, Spider Walk & E Minor',
        lessonNumber: '2.5',
        title: 'Song Study: Tum Hi Ho (Simplified Acoustic)',
        subtitle: 'Minor chord emotional cadence and gentle dynamic control',
        estimatedMinutes: 15,
        sourceReference: 'Guitar Curriculum Level 1 (Hindi Song Study)',
        learningObjectives: [
          'Control soft dynamic strumming (piano to mezzo-forte)',
          'Experience the poignant mood of minor harmony in Bollywood ballads',
          'Play steady 4-beat measures with clean string separation',
        ],
        prerequisites: ['G1.2.3', 'G1.2.4'],
        detailedTheory:
          'Indian film ballads often use minor tonal centers (such as Em or Am) to convey deep yearning and devotion. Strumming lightly with the thumb pad or soft pick attack brings out the warm acoustic resonance without overwhelming vocal melodies.',
        importantConcepts: [
          {
            term: 'Dynamic Control',
            definition: 'Varying the loudness of strumming strokes to create emotional expression.',
          },
          {
            term: 'Hypnotic Groove',
            definition: 'A repeating acoustic cadence that locks listener attention through relaxed dynamic consistency.',
          },
        ],
        diagram: {
          type: 'notation',
          title: 'Tum Hi Ho Progression Blueprint',
          caption: '| Em (4 beats) | Em (4 beats) | Em (4 beats) | Em (4 beats) |',
          keyElements: ['Soft Dynamic Strum', 'Clean Bass Resonance', 'Em Harmonic Mood'],
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Set Soft Dynamics',
            instruction: 'Strum Em with a light brush of the pick, focusing on warmth rather than volume.',
            mechanicalCue: 'Hold the pick very softly between thumb and index.',
            visualFocus: 'Gentle string deflection.',
          },
          {
            stepNumber: 2,
            title: 'Count & Strum',
            instruction: 'Play: Down on 1, Down on 2, Down on 3, Down on 4 at 60 BPM.',
            mechanicalCue: 'Emphasize the deep low E string bass resonance on beat 1.',
            visualFocus: 'Low E vibrating warmly.',
          },
          {
            stepNumber: 3,
            title: 'Sustain Cadence',
            instruction: 'Let the final Em chord ring out fully at the end of the phrase.',
            mechanicalCue: 'Feel the acoustic decay sustain naturally.',
            visualFocus: 'Soundboard vibrating.',
          },
        ],
        guidedExercise: {
          prompt: 'Play 4 measures of soft acoustic Em strumming at 60 BPM.',
          targetTempoBpm: 60,
          repetitions: 4,
          audioFrequencyHz: 82.41,
        },
        independentExercise: {
          prompt: 'Practice dynamic contrast: 2 measures soft (piano), 2 measures medium (mezzo-forte).',
          dailyGoalMinutes: 10,
          repetitions: 5,
        },
        commonMistakes: [
          {
            mistake: 'Strumming too aggressively, creating a harsh percussive clatter instead of emotional warmth',
            rootCause: 'Gripping pick with excessive force and stiffening forearm',
            visualIndicator: 'Strings slap loudly against frets',
            tactileFix: 'Hold pick so softly that it bends slightly when touching the strings.',
          },
        ],
        quiz: [
          {
            id: 'g_tum_q1',
            prompt: 'How can you achieve a warm, soft acoustic strumming tone on the guitar?',
            options: [
              'Hitting the strings as hard as possible with a thick pick',
              'Holding the pick loosely and brushing strings gently from a relaxed wrist',
              'Detuning all the strings',
              'Playing only with your elbow',
            ],
            correctIndex: 1,
            explanation: 'A relaxed grip and gentle wrist brush allow the pick to glide across strings, creating warm, rich acoustic resonance.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'Minor chords convey poignant emotional depth in songwriting.',
            'Light pick attack produces warm, velvety acoustic tone.',
            'Emphasizing the bass root on beat 1 anchors the song groove.',
          ],
          muscleMemoryAnchor: 'Soft pick brush, resonant bass note on beat 1.',
        },
        practiceHomework: {
          dailyDrill: '5 minutes of soft, meditative Em strumming over a 60 BPM metronome.',
          targetRepetitions: 5,
          reviewFrequency: 'Daily evening practice',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.3.1',
        },
      },
    ],
  },

  // ==========================================================================
  // GUITAR CHAPTER 3: THE 3 CORE CHORDS (C, G, D)
  // ==========================================================================
  {
    id: 'g_ch_c_g_d',
    instrument: 'guitar',
    level: 'level_1',
    order: 3,
    title: 'Chapter 3: The 3 Core Chords (C, G, D)',
    subtitle: 'The foundational triad of acoustic songwriting',
    description: 'Learn C Major diagonal cascade, G Major resonance, D Major triangle shape, and pivot transitions.',
    prerequisites: ['g_ch_spider_em'],
    lessons: [
      {
        id: 'G1.3.1',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_c_g_d',
        chapterTitle: 'Chapter 3: The 3 Core Chords (C, G, D)',
        lessonNumber: '3.1',
        title: 'Master C Major (C): The 3-Fret Diagonal Stair-Step',
        subtitle: 'The quintessential acoustic songwriting chord with 5 ringing strings',
        estimatedMinutes: 15,
        sourceReference: 'Guitar Curriculum Level 1 (Week 2: Core Chords)',
        learningObjectives: [
          'Form the 3-fret diagonal stair-step: Index (B1), Middle (D2), Ring (A3)',
          'Keep knuckles arched to allow open strings 3 (G) and 1 (high E) to ring freely',
          'Mute the low 6th string with the tip of the ring finger or pick from string 5 downward',
          'Execute clean 5-string arpeggio test with zero buzzing or damping',
        ],
        prerequisites: ['G1.1.1', 'G1.2.3'],
        detailedTheory:
          'A C Major triad consists of Root (C), Major 3rd (E), and Perfect 5th (G). In the open position, pressing string 5 at fret 3 gives low Root C3. Pressing string 4 at fret 2 gives E3. The open 3rd string gives G3. Pressing string 2 at fret 1 gives C4. The open 1st string gives high E4. Strumming strings 5 through 1 creates the classic C - E - G - C - E acoustic voicing.',
        importantConcepts: [
          {
            term: 'Diagonal Staircase',
            definition: 'The visual alignment of fingers 1, 2, and 3 across frets 1, 2, and 3 on strings 2, 4, and 5.',
          },
          {
            term: 'Thumb Muting',
            definition: 'Resting the ring fingertip lightly against string 6 to silence unwanted low bass dissonance.',
          },
        ],
        diagram: {
          type: 'fretboard',
          title: 'C Major Chord Box Diagram',
          caption: 'Chord box showing Index on string 2 fret 1, Middle on string 4 fret 2, Ring on string 5 fret 3.',
          keyElements: ['String 6: Muted (X)', 'String 5: Fret 3 (Finger 3)', 'String 4: Fret 2 (Finger 2)', 'String 3: Open (O)', 'String 2: Fret 1 (Finger 1)', 'String 1: Open (O)'],
          asciiDiagram: 'e|---0---|\nB|---1---| (Finger 1)\nG|---0---|\nD|---2---| (Finger 2)\nA|---3---| (Finger 3 - Root)\nE|---X---| (Mute with ring tip)',
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Place Index 1',
            instruction: 'Place index finger (1) on string 2 (B string) at fret 1, right behind the wire.',
            mechanicalCue: 'Keep the knuckle arched high so the belly does not collapse against the open 1st string.',
            visualFocus: 'Index finger curled like a small archway over string 1.',
          },
          {
            stepNumber: 2,
            title: 'Place Middle 2',
            instruction: 'Reach middle finger (2) over to string 4 (D string) at fret 2.',
            mechanicalCue: 'Stand on the fingertip pad without flattening against the open 3rd string.',
            visualFocus: 'Middle finger perched cleanly inside fret 2.',
          },
          {
            stepNumber: 3,
            title: 'Place Ring 3 & Mute 6',
            instruction: 'Stretch ring finger (3) up to string 5 (A string) at fret 3 (the C root note).',
            mechanicalCue: 'Let the soft top flesh of your ring finger lightly touch string 6 to mute it naturally.',
            visualFocus: 'Three fingers forming a diagonal line across frets 1, 2, and 3.',
          },
          {
            stepNumber: 4,
            title: 'Arpeggio Check',
            instruction: 'Pluck each string individually from 5 down to 1: C - E - G - C - E.',
            mechanicalCue: 'Listen for pure, bell-like sustain on all 5 strings with zero dead clicks.',
            visualFocus: 'All 5 strings vibrating simultaneously.',
          },
        ],
        guidedExercise: {
          prompt: 'Strum C Major on count 1, hold for 4 counts, then strum again: 1 - 2 - 3 - 4',
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 130.81,
        },
        independentExercise: {
          prompt: 'Chord Transition Drill: Switch between Em and C Major every 4 beats at 60 BPM.',
          dailyGoalMinutes: 10,
          repetitions: 15,
          targetBpm: 60,
        },
        commonMistakes: [
          {
            mistake: 'Index finger collapsing flat and muting the open high E (1st) string into a dull thud',
            rootCause: 'Wrist dropped too low beneath the guitar neck, flattening proximal finger joints',
            visualIndicator: 'Index finger underside physically resting on top of string 1',
            tactileFix: 'Push the left wrist slightly forward under the neck to pop knuckles into tall arches.',
          },
        ],
        quiz: [
          {
            id: 'g_c_q1',
            prompt: 'Which string holds the Root note (C) in the standard open C Major chord?',
            options: ['String 6 (Low E)', 'String 5 (A string, 3rd fret)', 'String 4 (D string)', 'String 1 (High E)'],
            correctIndex: 1,
            explanation: 'In the open C Major chord, the lowest root note C3 is located on String 5 at the 3rd fret.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'C Major is formed by a 3-fret diagonal stair-step across strings 2, 4, and 5.',
            'Keep knuckles arched high so strings 3 and 1 ring openly and cleanly.',
            'Strum 5 strings downward starting from string 5 (A string).',
          ],
          muscleMemoryAnchor: 'Ring finger on 5th string fret 3 anchors the diagonal staircase.',
        },
        practiceHomework: {
          dailyDrill: '10 repetitions of the Em to C Major chord transition drill at 60 BPM.',
          targetRepetitions: 10,
          reviewFrequency: 'Daily practice routine',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.3.2',
        },
      },
      {
        id: 'G1.3.2',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_c_g_d',
        chapterTitle: 'Chapter 3: The 3 Core Chords (C, G, D)',
        lessonNumber: '3.2',
        title: 'Master G Major (G): Resonant 3-Finger & 4-Finger Voicings',
        subtitle: 'Massive 6-string acoustic resonance, bass foundation, and the rock pivot finger',
        estimatedMinutes: 15,
        sourceReference: 'Guitar Curriculum Level 1 (Week 2: Core Chords)',
        learningObjectives: [
          'Master the traditional 3-finger open G Major chord (Middle on 6, Index on 5, Ring on 1)',
          'Learn the modern 4-finger rock voicing with ring finger on string 2 fret 3 (D)',
          'Keep index finger curved to avoid dampening open strings 4, 3, and 2',
          'Practice smooth transition between C Major and G Major using shared wrist pivot',
        ],
        prerequisites: ['G1.1.1', 'G1.3.1'],
        detailedTheory:
          'A G Major triad is formed by G (Root), B (Major 3rd), and D (Perfect 5th). In standard 3-finger G, string 6 fret 3 gives low G2, string 5 fret 2 gives B2, open strings 4, 3, and 2 give D3, G3, and B3, and string 1 fret 3 gives high G4. In the 4-finger rock voicing, adding finger 3 on string 2 fret 3 replaces the B3 with D4, reinforcing the 5th and creating a locked pivot anchor for rapid transitions to Cadd9, D, and Em7.',
        importantConcepts: [
          {
            term: '4-Finger Rock G',
            definition: 'A voicing featuring fingers 3 and 4 anchored on the 3rd fret of strings 2 and 1, creating a locked pivot for chord transitions.',
          },
          {
            term: 'Pivot Finger',
            definition: 'A finger that stays glued to the same fret and string across two different chords, eliminating hand jumping.',
          },
        ],
        diagram: {
          type: 'fretboard',
          title: 'G Major (Traditional & 4-Finger Rock Voicings)',
          caption: 'Dual chord diagrams showing 3-finger open G and 4-finger rock G.',
          keyElements: ['String 6: Fret 3 (Finger 2)', 'String 5: Fret 2 (Finger 1)', 'Strings 4 & 3: Open (O)', 'String 2: Fret 3 (Finger 3 in Rock G)', 'String 1: Fret 3 (Finger 4)'],
          asciiDiagram: 'e|---3---| (Finger 4)\nB|---3---| (Finger 3 in Rock G)\nG|---0---|\nD|---0---|\nA|---2---| (Finger 1)\nE|---3---| (Finger 2 - Root)',
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Place Middle 2',
            instruction: 'Place middle finger (2) on string 6 at fret 3 (low G root note).',
            mechanicalCue: 'Stand tall on the fingertip right behind fret wire 3.',
            visualFocus: 'Middle finger anchored on the thickest string.',
          },
          {
            stepNumber: 2,
            title: 'Place Index 1',
            instruction: 'Place index finger (1) on string 5 at fret 2.',
            mechanicalCue: 'Curve the knuckle so the underside does not touch open string 4 (D).',
            visualFocus: 'Space visible beneath index knuckle.',
          },
          {
            stepNumber: 3,
            title: 'Place Treble Fingers',
            instruction: 'Stretch pinky (4) [and ring 3 in rock G] onto string 1 fret 3 [and string 2 fret 3].',
            mechanicalCue: 'Stand perpendicular on the tip right behind fret wire 3.',
            visualFocus: 'Pinky curled cleanly without leaning against string 2.',
          },
          {
            stepNumber: 4,
            title: 'Full Strum',
            instruction: 'Strum firmly across all 6 strings in one sweeping downward pick motion.',
            mechanicalCue: 'Feel the immense bass and treble resonance ring together in harmony.',
            visualFocus: 'All 6 strings vibrating in clean acoustic resonance.',
          },
        ],
        guidedExercise: {
          prompt: 'Strum G Major across all 6 strings, let ring for 4 counts, then repeat: 1 - 2 - 3 - 4',
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 98.0,
        },
        independentExercise: {
          prompt: 'The Classic G-C Shift: Alternate between G Major and C Major every 4 beats at 60 BPM.',
          dailyGoalMinutes: 10,
          repetitions: 15,
          targetBpm: 60,
        },
        commonMistakes: [
          {
            mistake: 'Index finger collapsing and accidentally muting the open D (4th) string',
            rootCause: 'Fingertip angled too flatly across the fretboard rather than arched on tip',
            visualIndicator: 'D string sounds with a muffled click instead of ringing cleanly',
            tactileFix: 'Curl index finger high like an arched bridge over the 4th string.',
          },
        ],
        quiz: [
          {
            id: 'g_g_q1',
            prompt: 'How many strings are strummed when playing the standard open G Major chord?',
            options: ['4 strings', '5 strings', 'All 6 strings', 'Only 3 strings'],
            correctIndex: 2,
            explanation: 'G Major is a full 6-string chord; all six strings are strummed from the low 6th string to the high 1st string.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'G Major uses all 6 strings for maximum acoustic fullness.',
            'Middle finger on string 6 fret 3 anchors the deep bass root.',
            'Arched knuckles prevent muting open middle strings 4, 3, and 2.',
          ],
          muscleMemoryAnchor: 'Middle finger 2 and index 1 land together as a synchronized bass pair.',
        },
        practiceHomework: {
          dailyDrill: '10 repetitions of the G to C chord switch at 60 BPM without pausing between strums.',
          targetRepetitions: 10,
          reviewFrequency: 'Daily practice drill',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.3.3',
        },
      },
      {
        id: 'G1.3.3',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_c_g_d',
        chapterTitle: 'Chapter 3: The 3 Core Chords (C, G, D)',
        lessonNumber: '3.3',
        title: 'Master D Major (D): The Compact High Triangle',
        subtitle: 'Bright treble harmony, 4-string strumming discipline, and pivot mechanics',
        estimatedMinutes: 15,
        sourceReference: 'Guitar Curriculum Level 1 (Week 2: Core Chords)',
        learningObjectives: [
          'Form the compact triangle: Index on string 3 fret 2, Ring on string 2 fret 3, Middle on string 1 fret 2',
          'Strum strictly across the top 4 strings (strings 4, 3, 2, and 1) starting from open D',
          'Mute strings 6 and 5 with the left thumb draped lightly over the top edge of the neck',
          'Master the G to D and C to D pivot transitions without lifting ring finger 3',
        ],
        prerequisites: ['G1.1.1', 'G1.3.1', 'G1.3.2'],
        detailedTheory:
          'A D Major triad is built from D (Root), F# (Major 3rd), and A (Perfect 5th). In standard open tuning, the low 6th string (E) and 5th string (A) create muddy dissonant intervals against the bright D root. Therefore, the chord is voiced across the top 4 strings: open 4th string provides Root D3 (146.83 Hz), string 3 fret 2 provides A3, string 2 fret 3 provides D4, and string 1 fret 2 provides F#4.',
        importantConcepts: [
          {
            term: 'Triangle Formation',
            definition: 'The compact 3-finger shape on frets 2 and 3 of strings 1, 2, and 3 forming an equilateral triangle.',
          },
          {
            term: 'Top 4 Strings',
            definition: 'Strumming only strings 4, 3, 2, and 1 to preserve harmonic purity over the D root note.',
          },
        ],
        diagram: {
          type: 'fretboard',
          title: 'D Major Chord Box Diagram',
          caption: 'Chord diagram showing Index on string 3 fret 2, Middle on string 1 fret 2, Ring on string 2 fret 3.',
          keyElements: ['String 6: Muted (X)', 'String 5: Muted (X)', 'String 4: Open Root (O)', 'String 3: Fret 2 (Finger 1)', 'String 2: Fret 3 (Finger 3)', 'String 1: Fret 2 (Finger 2)'],
          asciiDiagram: 'e|---2---| (Finger 2 - F#)\nB|---3---| (Finger 3 - D)\nG|---2---| (Finger 1 - A)\nD|---0---| (Open D Root)\nA|---X---|\nE|---X---|',
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Place Index 1',
            instruction: 'Place index finger (1) on string 3 (G string) at fret 2.',
            mechanicalCue: 'Stand right on the fingertip pad directly behind fret wire 2.',
            visualFocus: 'Note A3 sounding pure and clean.',
          },
          {
            stepNumber: 2,
            title: 'Place Middle 2',
            instruction: 'Place middle finger (2) on string 1 (high E string) at fret 2.',
            mechanicalCue: 'Index and middle fingers share fret 2 on opposite outer strings.',
            visualFocus: 'Middle finger arched perpendicular to the fretboard.',
          },
          {
            stepNumber: 3,
            title: 'Place Ring 3',
            instruction: 'Slot ring finger (3) between them on string 2 (B string) at fret 3.',
            mechanicalCue: 'This forms the compact triangular vertex pointing toward the body.',
            visualFocus: 'The three fingers forming a tight equilateral triangle.',
          },
          {
            stepNumber: 4,
            title: 'Strum 4 Strings',
            instruction: 'Strum strings 4, 3, 2, and 1 cleanly from the open D string downward.',
            mechanicalCue: 'Keep pick stroke compact; do NOT strike strings 6 or 5.',
            visualFocus: 'Four strings ringing in bright, sparkling treble harmony.',
          },
        ],
        guidedExercise: {
          prompt: 'Strum D Major across top 4 strings: count 1 - 2 - 3 - 4',
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 146.83,
        },
        independentExercise: {
          prompt: 'The G - C - D Song Progression: Strum G for 4 beats, C for 4 beats, D for 4 beats at 60 BPM.',
          dailyGoalMinutes: 10,
          repetitions: 15,
          targetBpm: 60,
        },
        commonMistakes: [
          {
            mistake: 'Strumming low strings 6 and 5 causing a dissonant, muddy rumble',
            rootCause: 'Lack of right-hand picking control, sweeping blindly across all 6 strings',
            visualIndicator: 'Thick bass strings vibrating aggressively during D chord',
            tactileFix: 'Drape left thumb lightly over top edge of neck to rest on strings 6 and 5 to mute them.',
          },
        ],
        quiz: [
          {
            id: 'g_d_q1',
            prompt: 'How many strings are strummed in the standard open D Major chord?',
            options: ['All 6 strings', 'Top 4 strings (strings 4 through 1)', '5 strings', 'Only 2 strings'],
            correctIndex: 1,
            explanation: 'The open D Major chord is voiced strictly across the top 4 strings (strings 4, 3, 2, and 1), anchored by the open D string root.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'D Major forms a compact triangle on frets 2 and 3 of strings 1, 2, and 3.',
            'Strum strictly across the top 4 strings; mute strings 6 and 5.',
            'Ring finger on string 2 fret 3 acts as the master pivot when changing to G.',
          ],
          muscleMemoryAnchor: 'Form the triangle as a single locked unit landing simultaneously.',
        },
        practiceHomework: {
          dailyDrill: 'Play the G - C - D - G progression 10 times consecutively at 60 BPM.',
          targetRepetitions: 10,
          reviewFrequency: 'Daily practice routine',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.3.4',
        },
      },
      {
        id: 'G1.3.4',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_c_g_d',
        chapterTitle: 'Chapter 3: The 3 Core Chords (C, G, D)',
        lessonNumber: '3.4',
        title: 'Chord Transitions Lab: G - C - D Pivots',
        subtitle: 'Eliminating hesitation between the primary acoustic triads',
        estimatedMinutes: 15,
        sourceReference: 'Guitar Curriculum Level 1 (Week 2, Day 5)',
        learningObjectives: [
          'Use ring finger (3) as an anchor pivot between G and D',
          'Keep middle (2) and ring (3) fingers moving as a synchronized pair between C and G',
          'Execute the 60-Second Chord Transition Test (aim for > 30 clean changes per minute)',
        ],
        prerequisites: ['G1.3.1', 'G1.3.2', 'G1.3.3'],
        detailedTheory:
          'Hesitation during chord changes occurs when a guitarist moves fingers one-by-one. In master technique, fingers leave the old chord together, shape the new chord in mid-air, and land on the fretboard simultaneously on the beat.',
        importantConcepts: [
          {
            term: 'Mid-Air Chord Formation',
            definition: 'Pre-shaping the target chord in the air during the hand transit before touching the strings.',
          },
          {
            term: '60-Second Switch Test',
            definition: 'A benchmark drill counting the number of complete, buzz-free chord transitions completed in one minute.',
          },
        ],
        diagram: {
          type: 'schematic',
          title: 'Pivot Finger Architecture: G ↔ D ↔ C',
          caption: 'Transition flow showing shared finger 3 anchor on string 2 fret 3.',
          keyElements: ['Ring Finger Pivot (String 2 Fret 3)', 'Mid-Air Shape Formation', 'Simultaneous Touchdown'],
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Form G Rock',
            instruction: 'Form the 4-finger G chord with ring finger 3 on string 2 fret 3.',
            mechanicalCue: 'Feel ring finger 3 glued firmly to the fretboard.',
            visualFocus: 'Ring finger stable anchor.',
          },
          {
            stepNumber: 2,
            title: 'Pivot to D',
            instruction: 'Keep ring finger 3 planted! Lift fingers 1 and 2 and slot them into D Major.',
            mechanicalCue: 'Ring finger never leaves the wood; it acts as a compass hinge.',
            visualFocus: 'Zero hand lifting or displacement.',
          },
          {
            stepNumber: 3,
            title: 'Shift to C',
            instruction: 'Slide ring finger to string 5 fret 3 while index lands on B1 and middle on D2.',
            mechanicalCue: 'Land all three fingers at the exact same instant.',
            visualFocus: 'Simultaneous chord landing.',
          },
        ],
        guidedExercise: {
          prompt: 'Execute G to D switches for 60 seconds with steady metronome at 60 BPM.',
          targetTempoBpm: 60,
          repetitions: 10,
        },
        independentExercise: {
          prompt: '60-Second Speed Test: Count total clean switches between G and C in 1 minute.',
          dailyGoalMinutes: 10,
          repetitions: 5,
        },
        commonMistakes: [
          {
            mistake: 'Placing fingers down one at a time (staggered landing), making the chord change late',
            rootCause: 'Lack of mid-air shape visualization',
            visualIndicator: 'Index lands, then middle, then ring in slow motion',
            tactileFix: 'Squeeze the chord shape lightly in the air before landing on the strings.',
          },
        ],
        quiz: [
          {
            id: 'g_piv_q1',
            prompt: 'What is the fastest way to switch chords cleanly in rhythm?',
            options: [
              'Placing fingers one by one starting with the pinky',
              'Pre-shaping the chord in mid-air and landing all fingers simultaneously',
              'Looking away from the guitar and guessing',
              'Stopping the metronome before each change',
            ],
            correctIndex: 1,
            explanation: 'Forming the chord shape in mid-air allows all fingers to land simultaneously on beat 1 without hesitation.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'Anchor pivot fingers where available (e.g. finger 3 between G and D).',
            'Form chord shapes in mid-air and land all fingers simultaneously.',
            'Track your progress using the 60-Second Chord Switch drill.',
          ],
          muscleMemoryAnchor: 'Glued pivot finger, mid-air shape, simultaneous landing.',
        },
        practiceHomework: {
          dailyDrill: '2 minutes of G-D switches, 2 minutes of G-C switches, 2 minutes of C-D switches daily.',
          targetRepetitions: 6,
          reviewFrequency: 'Daily workout',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.3.5',
        },
      },
      {
        id: 'G1.3.5',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_c_g_d',
        chapterTitle: 'Chapter 3: The 3 Core Chords (C, G, D)',
        lessonNumber: '3.5',
        title: 'Songs: A Horse with No Name & Tera Ban Jaunga',
        subtitle: 'Dual-repertoire song study applying the 3 core chords',
        estimatedMinutes: 15,
        sourceReference: 'Guitar Curriculum Level 1 (Dual Repertoire)',
        learningObjectives: [
          'Play A Horse with No Name using the Em to D6/9 two-chord acoustic groove',
          'Play Tera Ban Jaunga acoustic chorus using C - G - Em - D cadence',
          'Synchronize continuous 4/4 strumming with vocal cadence',
        ],
        prerequisites: ['G1.3.4'],
        detailedTheory:
          'Songs are the ultimate testing ground for chord vocabulary. A Horse with No Name relies on subtle 2-finger shifts between Em and F#m/E. Tera Ban Jaunga features the universal pop/Bollywood progression: C - G - Em - D, creating emotional lift and resolution.',
        importantConcepts: [
          {
            term: 'Cadence',
            definition: 'A sequence of chords that brings a musical phrase to a satisfying resolution.',
          },
          {
            term: 'Tonal Resolution',
            definition: 'The natural harmonic tension and release cycle returning home to the tonic chord.',
          },
        ],
        diagram: {
          type: 'notation',
          title: 'Tera Ban Jaunga Chorus Progression',
          caption: '| C (4 beats) | G (4 beats) | Em (4 beats) | D (4 beats) |',
          keyElements: ['Bar 1: C Major', 'Bar 2: G Major', 'Bar 3: E Minor', 'Bar 4: D Major'],
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Play C to G',
            instruction: 'Play C Major for 4 beats, then pivot to G Major for 4 beats.',
            mechanicalCue: 'Keep right arm swinging evenly in 4/4 time.',
            visualFocus: 'Smooth barline transition.',
          },
          {
            stepNumber: 2,
            title: 'Play Em to D',
            instruction: 'Transition from G to Em for 4 beats, then to D Major for 4 beats.',
            mechanicalCue: 'Drop index and middle on fret 2 for Em, then form triangle for D.',
            visualFocus: 'Bright D resolution.',
          },
          {
            stepNumber: 3,
            title: 'Cycle 4 Times',
            instruction: 'Loop the full 4-bar progression 4 times continuously without hesitation.',
            mechanicalCue: 'Sing or hum the melody along with the chords.',
            visualFocus: 'Continuous musical groove.',
          },
        ],
        guidedExercise: {
          prompt: 'Play complete 4-bar progression: C - G - Em - D at 65 BPM with the metronome.',
          targetTempoBpm: 65,
          repetitions: 4,
          audioFrequencyHz: 130.81,
        },
        independentExercise: {
          prompt: 'Play through both songs from memory with steady strumming at 70 BPM.',
          dailyGoalMinutes: 10,
          repetitions: 5,
        },
        commonMistakes: [
          {
            mistake: 'Slowing down before the D chord because the triangle shape feels unfamiliar',
            rootCause: 'Lack of isolated D chord repetition',
            visualIndicator: 'Tempo drops significantly in bar 4',
            tactileFix: 'Isolate the Em to D shift for 1 minute before playing the full song.',
          },
        ],
        quiz: [
          {
            id: 'g_rep1_q1',
            prompt: 'In the progression C - G - Em - D, which chord resolves the 4-measure phrase back to the beginning?',
            options: ['C Major', 'D Major', 'G Major', 'Em'],
            correctIndex: 1,
            explanation: 'D Major acts as the dominant tension chord (V) that pulls strongly back to the tonic C or G at the start of the next cycle.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'C - G - Em - D powers hundreds of legendary songs across pop and Bollywood.',
            'Maintain continuous rhythm even during challenging chord transitions.',
            'Singing or humming while playing deepens musical phrasing and memory.',
          ],
          muscleMemoryAnchor: 'C (staircase) → G (wide) → Em (pair) → D (triangle).',
        },
        practiceHomework: {
          dailyDrill: 'Play the full C - G - Em - D song cycle 5 times daily at 70 BPM.',
          targetRepetitions: 5,
          reviewFrequency: 'Daily song repertoire',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.4.1',
        },
      },
    ],
  },

  // ==========================================================================
  // GUITAR CHAPTER 4: STRUMMING PATTERNS & OPEN CHORD FAMILY
  // ==========================================================================
  {
    id: 'g_ch_open_strum',
    instrument: 'guitar',
    level: 'level_1',
    order: 4,
    title: 'Chapter 4: Strumming Patterns & The Open Chord Family',
    subtitle: 'Folk D-D-U-U-D rhythm, A Major, E Major, Am & F mini-barre',
    description: 'Lock in rhythmic 4/4 pendulum strumming, expand your chord vocabulary, and play complete songs.',
    prerequisites: ['g_ch_c_g_d'],
    lessons: [
      {
        id: 'G1.4.1',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_open_strum',
        chapterTitle: 'Chapter 4: Strumming Patterns & The Open Chord Family',
        lessonNumber: '4.1',
        title: 'A Major & E Major Open Chords',
        subtitle: 'The 3-in-a-row stack and the full 6-string major powerhouse',
        estimatedMinutes: 15,
        sourceReference: 'Guitar Curriculum Level 1 (Week 3, Day 1–2)',
        learningObjectives: [
          'Stack fingers 1, 2, and 3 inside the 2nd fret of strings 4, 3, and 2 for A Major',
          'Add index finger on string 3 fret 1 to the Em shape to create E Major',
          'Strum 5 strings for A Major (root on A) and all 6 strings for E Major',
        ],
        prerequisites: ['G1.2.3', 'G1.3.1'],
        detailedTheory:
          'A Major (A-C#-E) requires squeezing three fingertips neatly into the single narrow space of fret 2. E Major (E-G#-B) adds G# on string 3 fret 1 to the E Minor shape, transforming the sad minor mood into a triumphant, driving major sound.',
        importantConcepts: [
          {
            term: 'Major vs Minor 3rd',
            definition: 'Raising the 3rd by one semitone (from G to G#) transforms E Minor into E Major.',
          },
          {
            term: 'Subdivided Metric Grid',
            definition: 'Internalizing eighth-note counts (1-and, 2-and, 3-and, 4-and) as a continuous physical groove.',
          },
        ],
        diagram: {
          type: 'fretboard',
          title: 'A Major & E Major Chord Diagrams',
          caption: 'A Major (3 fingers on fret 2) and E Major (Em + index on G string fret 1).',
          keyElements: ['A Major: 5 Strings (x-0-2-2-2-0)', 'E Major: 6 Strings (0-2-2-1-0-0)'],
          asciiDiagram: 'A Maj: e|-0-| B|-2-| G|-2-| D|-2-| A|-0-| E|-X-|\nE Maj: e|-0-| B|-0-| G|-1-| D|-2-| A|-2-| E|-0-|',
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Form A Major',
            instruction: 'Stack fingers 1, 2, and 3 vertically on strings 4, 3, and 2 inside fret 2.',
            mechanicalCue: 'Stagger fingers slightly if your fingertips are wide; strum 5 strings.',
            visualFocus: 'Three fingertips crowded neatly behind fret wire 2.',
          },
          {
            stepNumber: 2,
            title: 'Form E Major',
            instruction: 'Form Em (fingers 2 and 3 on strings 5 and 4 fret 2), then place index on string 3 fret 1.',
            mechanicalCue: 'Arch index knuckle high so open strings 1 and 2 ring clearly.',
            visualFocus: 'Index finger on the G# note.',
          },
          {
            stepNumber: 3,
            title: 'Strum Comparison',
            instruction: 'Strum Em, then add index to hear E Major; observe the emotional transformation.',
            mechanicalCue: 'Listen to the mood shift from melancholy to bright.',
            visualFocus: 'All 6 strings ringing.',
          },
        ],
        guidedExercise: {
          prompt: 'Switch between E Major and A Major every 4 beats at 60 BPM.',
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 82.41,
        },
        independentExercise: {
          prompt: 'Practice the classic rock shift: E Major to A Major for 5 minutes daily.',
          dailyGoalMinutes: 10,
          repetitions: 10,
        },
        commonMistakes: [
          {
            mistake: 'Fingers spilling over fret wire 2 in A Major, causing buzzing on the 1st or 2nd string',
            rootCause: 'Trying to place fingers in a perfectly straight line instead of angled slightly',
            visualIndicator: 'Finger 3 touching or crossing over metal fret wire 2',
            tactileFix: 'Angle your left wrist slightly so fingers tuck in diagonally.',
          },
        ],
        quiz: [
          {
            id: 'g_ae_q1',
            prompt: 'What single finger addition turns E Minor into E Major?',
            options: [
              'Index finger on string 3 fret 1',
              'Pinky on string 1 fret 3',
              'Thumb on string 6 fret 2',
              'Lifting all fingers',
            ],
            correctIndex: 0,
            explanation: 'Placing index finger on string 3 fret 1 raises the minor 3rd (G) to major 3rd (G#), creating E Major.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'A Major stacks 3 fingers in fret 2 across strings 4, 3, and 2.',
            'E Major adds index on string 3 fret 1 to the Em shape.',
            'A Major is 5 strings; E Major is all 6 strings.',
          ],
          muscleMemoryAnchor: 'A is 3-in-a-row; E is Em + index on fret 1.',
        },
        practiceHomework: {
          dailyDrill: '10 switches between A Major and E Major at 60 BPM.',
          targetRepetitions: 10,
          reviewFrequency: 'Daily routine',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.4.2',
        },
      },
      {
        id: 'G1.4.2',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_open_strum',
        chapterTitle: 'Chapter 4: Strumming Patterns & The Open Chord Family',
        lessonNumber: '4.2',
        title: 'The Golden Strumming Pattern: D-D-U-U-D Folk Ballad',
        subtitle: 'The universal 4/4 syncopated acoustic groove powering hundreds of hit songs',
        estimatedMinutes: 15,
        sourceReference: 'Guitar Curriculum Level 1 (Week 3: Rhythm & Strumming)',
        learningObjectives: [
          'Maintain an unbroken right-arm pendulum swinging down on beats and up on "&"',
          'Execute the D - D - U - U - D rhythm cleanly in 4/4 time at 70 BPM',
          'Incorporate the ghost downstroke on beat 3 without striking the strings',
          'Apply the strumming pattern across an Em to G chord progression',
        ],
        prerequisites: ['G1.1.1', 'G1.2.3', 'G1.3.2'],
        detailedTheory:
          'In 4/4 time, each measure contains 4 quarter-note beats, subdivided into 8 eighth notes: 1 & 2 & 3 & 4 &. The right hand maintains continuous pendulum oscillation: down on every beat (1, 2, 3, 4) and up on every "&". To produce the D-D-U-U-D pattern: Down on 1, Down on 2, ghost down on 3 (pass over strings without touching), Up on the "&" of 3, Down on 4, and Up on the "&" of 4. By ghosting beat 3, the rhythmic syncopation breathes naturally.',
        importantConcepts: [
          {
            term: 'Pendulum Principle',
            definition: 'The strumming arm moves constantly up and down like a clock pendulum, striking strings only on designated rhythm pulses.',
          },
          {
            term: 'Ghost Stroke',
            definition: 'A stroke where the hand moves in rhythm through the air without touching the strings.',
          },
        ],
        diagram: {
          type: 'schematic',
          title: 'D-D-U-U-D Pendulum Strumming Rhythm Schematic',
          caption: 'Timeline diagram showing 8 subdivisions with Down strokes on 1, 2, Up on & of 3, Down on 4, Up on & of 4.',
          keyElements: ['Beat 1: Down', 'Beat 2: Down', 'Beat 3: Ghost Down (Pass)', 'Beat 3&: Up', 'Beat 4: Down', 'Beat 4&: Up'],
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Muted String Pendulum',
            instruction: 'Mute all strings with fretting hand and practice the pendulum swing with right hand.',
            mechanicalCue: 'Oscillate forearm from elbow and wrist like a relaxed clock pendulum.',
            visualFocus: 'Continuous rhythmic motion: 1 & 2 & 3 & 4 &.',
          },
          {
            stepNumber: 2,
            title: 'Say Aloud',
            instruction: 'Say aloud while swinging: "DOWN, DOWN, [miss], UP, DOWN, UP".',
            mechanicalCue: 'On the word "[miss]", let pick travel downward without contacting strings.',
            visualFocus: 'Right hand continuing without halting.',
          },
          {
            stepNumber: 3,
            title: 'Add Em Chord',
            instruction: 'Form E Minor and apply the pattern at 60 BPM with the metronome.',
            mechanicalCue: 'Angle pick slightly up on downstrokes, slightly down on upstrokes.',
            visualFocus: 'Pick gliding smoothly across strings.',
          },
          {
            stepNumber: 4,
            title: 'Continuous Loop',
            instruction: 'Loop the pattern 4 times consecutively without stopping at the barline.',
            mechanicalCue: 'The transition from the final "&" upstroke to beat 1 downstroke is one continuous loop.',
            visualFocus: 'Locked, effortless acoustic groove.',
          },
        ],
        guidedExercise: {
          prompt: 'Play D-D-U-U-D over E Minor along with the 70 BPM metronome.',
          targetTempoBpm: 70,
          repetitions: 8,
          audioFrequencyHz: 82.41,
        },
        independentExercise: {
          prompt: 'Play 4 measures of Em, then 4 measures of G using D-D-U-U-D at 75 BPM.',
          dailyGoalMinutes: 10,
          repetitions: 10,
          targetBpm: 75,
        },
        commonMistakes: [
          {
            mistake: 'Stopping the right arm completely on beat 3 instead of ghosting the downstroke',
            rootCause: 'Freezing the arm breaks pendulum momentum, making the subsequent upstroke late and jerky',
            visualIndicator: 'Right hand pauses in mid-air over the strings',
            tactileFix: 'Keep the right arm swinging continuously like a grandfather clock pendulum.',
          },
        ],
        quiz: [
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
            explanation: 'On beat 3, the right arm continues its steady downward swing but intentionally misses the strings, setting up the syncopated upstroke.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'D-D-U-U-D is the universal acoustic strumming pattern in 4/4 time.',
            'Continuous right-arm pendulum keeps timing locked without hesitation.',
            'Ghost the downstroke on beat 3 to create the classic syncopated feel.',
          ],
          muscleMemoryAnchor: 'Down, Down, [miss], Up, Down, Up — never stop the swinging arm.',
        },
        practiceHomework: {
          dailyDrill: '5 minutes of D-D-U-U-D over muted strings followed by 5 minutes over G Major.',
          targetRepetitions: 5,
          reviewFrequency: 'Daily rhythm maintenance',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.4.3',
        },
      },
      {
        id: 'G1.4.3',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_open_strum',
        chapterTitle: 'Chapter 4: Strumming Patterns & The Open Chord Family',
        lessonNumber: '4.3',
        title: 'A Minor (Am) & The Am-to-C Pivot',
        subtitle: 'The 1-finger move connecting minor and major tonal centers',
        estimatedMinutes: 15,
        sourceReference: 'Guitar Curriculum Level 1 (Week 3, Day 3)',
        learningObjectives: [
          'Form A Minor: Index on B1, Middle on D2, Ring on G2',
          'Notice that Am is the exact same shape as E Major, moved down one string set',
          'Execute the lightning-fast 1-finger shift between Am and C Major (move only ring finger)',
        ],
        prerequisites: ['G1.3.1', 'G1.4.1'],
        detailedTheory:
          'A Minor (A-C-E) shares a profound physical and harmonic relationship with C Major. The fingerings for Am (x-0-2-2-1-0) and C Major (x-3-2-0-1-0) are nearly identical: fingers 1 and 2 stay in the exact same positions on B1 and D2! Moving only ring finger 3 between G2 (Am) and A3 (C) allows instant chord changes without removing your hand from the fretboard.',
        importantConcepts: [
          {
            term: 'Common Tone / Anchor Finger',
            definition: 'Fingers that remain planted in identical locations across chord changes, maximizing switching speed.',
          },
          {
            term: 'Relative Minor',
            definition: 'The minor key sharing the exact same key signature and notes as its relative major (A Minor & C Major).',
          },
        ],
        diagram: {
          type: 'fretboard',
          title: 'Am to C Major Pivot Mechanics',
          caption: 'Fingers 1 and 2 stay planted; only ring finger 3 moves.',
          keyElements: ['Index on B1 (Anchor)', 'Middle on D2 (Anchor)', 'Ring moves: G2 (Am) ↔ A3 (C)'],
          asciiDiagram: 'Am: e|-0-| B|-1-| G|-2-| D|-2-| A|-0-| E|-X-|\n C: e|-0-| B|-1-| G|-0-| D|-2-| A|-3-| E|-X-|',
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Form Am',
            instruction: 'Form A Minor: index on string 2 fret 1, middle on string 4 fret 2, ring on string 3 fret 2.',
            mechanicalCue: 'Strum 5 strings from the open A string.',
            visualFocus: 'Note A minor ringing with rich warmth.',
          },
          {
            stepNumber: 2,
            title: 'The 1-Finger Shift',
            instruction: 'Keep index 1 and middle 2 glued down! Lift only ring finger 3 and place it on string 5 fret 3.',
            mechanicalCue: 'You are now in C Major with zero hand readjustment.',
            visualFocus: 'Ring finger on the C root note.',
          },
          {
            stepNumber: 3,
            title: 'Shift Back',
            instruction: 'Lift only ring finger 3 and drop it back onto string 3 fret 2 to return to Am.',
            mechanicalCue: 'Repeat back and forth: Am ↔ C ↔ Am ↔ C.',
            visualFocus: 'Effortless 1-finger hinge.',
          },
        ],
        guidedExercise: {
          prompt: 'Switch between Am and C Major every 2 beats at 60 BPM. Move only ring finger 3.',
          targetTempoBpm: 60,
          repetitions: 10,
          audioFrequencyHz: 110.0,
        },
        independentExercise: {
          prompt: 'Count total Am-to-C switches in 60 seconds (aim for > 40 clean switches).',
          dailyGoalMinutes: 10,
          repetitions: 5,
        },
        commonMistakes: [
          {
            mistake: 'Lifting the entire hand off the fretboard to change between Am and C',
            rootCause: 'Treating Am and C as completely unrelated shapes rather than shared fingerings',
            visualIndicator: 'All 3 fingers fly into the air',
            tactileFix: 'Glue index and middle fingers to the wood; only lift ring finger 3.',
          },
        ],
        quiz: [
          {
            id: 'g_am_c_q1',
            prompt: 'How many fingers need to move when switching between A Minor and C Major?',
            options: ['All 3 fingers', 'Only 1 finger (Ring finger 3)', '2 fingers', 'None'],
            correctIndex: 1,
            explanation: 'Fingers 1 and 2 remain anchored in the exact same positions on B1 and D2; only ring finger 3 shifts between strings 3 and 5.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'Am and C Major share 2 anchor fingers (Index on B1, Middle on D2).',
            'Moving only ring finger 3 creates instant, seamless chord changes.',
            'Am uses 5 strings with open A root.',
          ],
          muscleMemoryAnchor: 'Keep 1 and 2 glued down; ring finger hinges like a pendulum.',
        },
        practiceHomework: {
          dailyDrill: '2 minutes of isolated Am-to-C switching at 60 BPM daily.',
          targetRepetitions: 5,
          reviewFrequency: 'Daily workout',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.4.4',
        },
      },
      {
        id: 'G1.4.4',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_open_strum',
        chapterTitle: 'Chapter 4: Strumming Patterns & The Open Chord Family',
        lessonNumber: '4.4',
        title: 'F Major Mini-Barre & The 4-String Shape',
        subtitle: 'Conquering the beginner\'s biggest hurdle with the 2-string index flat',
        estimatedMinutes: 15,
        sourceReference: 'Guitar Curriculum Level 1 (Week 3, Day 4)',
        learningObjectives: [
          'Barre strings 1 and 2 at fret 1 using the flat pad of index finger (1)',
          'Add middle on string 3 fret 2 and ring on string 4 fret 3 to complete Fmini',
          'Strum strictly across strings 4 through 1 with clean treble clarity',
        ],
        prerequisites: ['G1.3.1', 'G1.4.3'],
        detailedTheory:
          'The full F Major barre chord is notoriously difficult for beginners. The F Mini-Barre (x-x-3-2-1-1) allows you to play the essential F chord without struggling with a full 6-string barre. By slightly rolling the index finger onto its outer bony edge across strings 1 and 2 at fret 1, you cleanly clamp both strings with minimal fatigue.',
        importantConcepts: [
          {
            term: 'Mini-Barre',
            definition: 'Using one finger pad to press two adjacent strings simultaneously at the same fret.',
          },
          {
            term: 'Bony Edge Technique',
            definition: 'Rolling the index finger slightly toward the headstock to use the firmer side edge rather than the soft fleshy underside.',
          },
        ],
        diagram: {
          type: 'fretboard',
          title: 'F Major Mini-Barre Diagram',
          caption: 'Index barres strings 1 & 2 at fret 1; Middle on G2; Ring on D3.',
          keyElements: ['String 4: Fret 3 (Finger 3 - Root F)', 'String 3: Fret 2 (Finger 2 - A)', 'Strings 2 & 1: Fret 1 (Index Mini-Barre)'],
          asciiDiagram: 'e|===1===| (Index Barre)\nB|===1===| (Index Barre)\nG|---2---| (Finger 2)\nD|---3---| (Finger 3 - Root F)\nA|---X---|\nE|---X---|',
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Place Mini-Barre',
            instruction: 'Lay index finger across strings 1 and 2 at fret 1, rolled slightly onto its side edge.',
            mechanicalCue: 'Keep finger flat across the first two strings right behind fret wire 1.',
            visualFocus: 'Index clamping strings 1 and 2.',
          },
          {
            stepNumber: 2,
            title: 'Add Middle 2 & Ring 3',
            instruction: 'Place middle finger on string 3 fret 2 and ring finger on string 4 fret 3.',
            mechanicalCue: 'Stand middle and ring fingers on their tips to avoid muting strings 1 and 2.',
            visualFocus: 'Clear space beneath middle knuckle.',
          },
          {
            stepNumber: 3,
            title: 'Pluck 4 Strings',
            instruction: 'Pluck strings 4, 3, 2, 1 individually: F - A - C - F.',
            mechanicalCue: 'Listen for all 4 notes ringing cleanly with zero dead thuds.',
            visualFocus: 'Four ringing strings.',
          },
        ],
        guidedExercise: {
          prompt: 'Pluck all 4 strings of Fmini individually, then strum down: count 1 - 2 - 3 - 4.',
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 174.61,
        },
        independentExercise: {
          prompt: 'Practice shifting between C Major and Fmini every 4 beats at 60 BPM.',
          dailyGoalMinutes: 10,
          repetitions: 10,
        },
        commonMistakes: [
          {
            mistake: 'High E (1st) string sounds dead or buzzy in Fmini',
            rootCause: 'Using the soft crease of the index finger joint rather than the bony edge',
            visualIndicator: 'String 1 falls into the groove of the knuckle joint',
            tactileFix: 'Slide index finger slightly higher or lower so firm bone presses string 1.',
          },
        ],
        quiz: [
          {
            id: 'g_f_q1',
            prompt: 'Which part of the index finger provides the cleanest clamping force for a mini-barre?',
            options: [
              'The soft fleshy underside pad',
              'The firmer outer bony side edge (rolled slightly toward headstock)',
              'The fingernail tip',
              'The back of the finger',
            ],
            correctIndex: 1,
            explanation: 'Rolling the index finger slightly onto its side edge utilizes firmer bone rather than soft pad flesh, requiring less effort to clamp strings cleanly.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'Fmini uses index across strings 1 and 2 at fret 1.',
            'Roll index slightly onto its bony side edge for clean clamp.',
            'Strum strictly top 4 strings (strings 4 through 1).',
          ],
          muscleMemoryAnchor: 'Bony edge on strings 1 & 2, middle and ring arched tall.',
        },
        practiceHomework: {
          dailyDrill: '10 repetitions of C to Fmini transition at 60 BPM.',
          targetRepetitions: 10,
          reviewFrequency: 'Daily workout',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G1.4.5',
        },
      },
      {
        id: 'G1.4.5',
        instrument: 'guitar',
        level: 'level_1',
        chapterId: 'g_ch_open_strum',
        chapterTitle: 'Chapter 4: Strumming Patterns & The Open Chord Family',
        lessonNumber: '4.5',
        title: 'Songs: Let It Be & Tujh Mein Rab Dikhta Hai',
        subtitle: 'The iconic 4-chord pop progression with folk strumming',
        estimatedMinutes: 15,
        sourceReference: 'Guitar Curriculum Level 1 (Level 1 Capstone)',
        learningObjectives: [
          'Play the world-famous C - G - Am - F progression with D-D-U-U-D strumming',
          'Smoothly integrate the Fmini chord into continuous song accompaniment',
          'Perform a complete 2-minute Level 1 acoustic graduation playthrough',
        ],
        prerequisites: ['G1.4.2', 'G1.4.3', 'G1.4.4'],
        detailedTheory:
          'The I - V - vi - IV progression (C - G - Am - F in the key of C) is the most celebrated chord sequence in modern music history. Powering "Let It Be", "With or Without You", "Tujh Mein Rab Dikhta Hai", and over 100 Billboard hits, mastering this sequence completes your Level 1 foundation.',
        importantConcepts: [
          {
            term: 'The 4 Chords of Pop (I-V-vi-IV)',
            definition: 'The progression that underpins the greatest songwriting masterworks across Western pop and Indian cinema.',
          },
          {
            term: 'Curriculum Capstone',
            definition: 'A comprehensive musical exercise synthesizing all technical competencies learned in Level 1.',
          },
        ],
        diagram: {
          type: 'notation',
          title: 'The 4-Chord Pop Progression Chart',
          caption: '| C (1 bar) | G (1 bar) | Am (1 bar) | F (1 bar) | (D-D-U-U-D Strumming)',
          keyElements: ['Bar 1: C Major', 'Bar 2: G Major', 'Bar 3: A Minor', 'Bar 4: F Major'],
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: 'Review 4 Chords',
            instruction: 'Review each chord shape: C (staircase), G (wide rock), Am (stack), F (mini-barre).',
            mechanicalCue: 'Test each chord for buzz-free clarity.',
            visualFocus: 'Clean finger shapes.',
          },
          {
            stepNumber: 2,
            title: 'Apply Strumming',
            instruction: 'Apply D-D-U-U-D over each chord at 65 BPM.',
            mechanicalCue: 'Keep the pendulum swinging during transitions.',
            visualFocus: 'Steady 4/4 meter.',
          },
          {
            stepNumber: 3,
            title: 'Full Capstone Playthrough',
            instruction: 'Play through 4 complete cycles of C - G - Am - F without stopping.',
            mechanicalCue: 'Congratulations! You have completed Level 1: Absolute Beginner.',
            visualFocus: 'Seamless song flow.',
          },
        ],
        guidedExercise: {
          prompt: 'Play 4 complete cycles of C - G - Am - F using D-D-U-U-D at 70 BPM.',
          targetTempoBpm: 70,
          repetitions: 4,
          audioFrequencyHz: 130.81,
        },
        independentExercise: {
          prompt: 'Level 1 Capstone Performance: Record yourself playing C - G - Am - F for 2 minutes continuously.',
          dailyGoalMinutes: 15,
          repetitions: 5,
        },
        commonMistakes: [
          {
            mistake: 'Pausing before the F chord, breaking the song flow',
            rootCause: 'Anticipation anxiety about the mini-barre',
            visualIndicator: 'Right hand freezes at bar 4',
            tactileFix: 'Keep the strumming hand moving; even a 3-string F chord keeps the song alive.',
          },
        ],
        quiz: [
          {
            id: 'g_cap1_q1',
            prompt: 'What are the four chords of the famous pop progression in the key of C Major?',
            options: ['C - G - Am - F', 'Em - D - G - C', 'A - B - C - D', 'E - A - D - G'],
            correctIndex: 0,
            explanation: 'The classic I - V - vi - IV progression in C Major is C Major, G Major, A Minor, and F Major.',
          },
        ],
        lessonSummary: {
          keyTakeaways: [
            'C - G - Am - F is the foundation of hundreds of global and Bollywood hits.',
            'D-D-U-U-D pendulum strumming provides seamless acoustic accompaniment.',
            'You have mastered all core open chords and are ready for Level 2!',
          ],
          muscleMemoryAnchor: 'C → G → Am → F — the universal acoustic language.',
        },
        practiceHomework: {
          dailyDrill: 'Play the Level 1 graduation song cycle daily to maintain fluid open chord mastery.',
          targetRepetitions: 5,
          reviewFrequency: 'Daily repertoire',
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: 'G2.1.1',
        },
      },
    ],
  },
  {
    id: "g_ch_bm_travis",
    instrument: "guitar",
    level: "level_2",
    order: 5,
    title: "Chapter 5: B Minor Barre & Travis Fingerpicking",
    subtitle: "Conquering the 5th-string barre and independent alternating bass",
    description: "Develop left-hand barre clamping endurance with Bm, and unlock acoustic independence with the P-I-M-A-M-I Travis picking pattern.",
    prerequisites: ["g_ch_open_strum"],
    lessons: [
      {
        id: "G2.1.1",
        lessonNumber: "5.1",
        title: "The B Minor Barre Chord Architecture",
        subtitle: "5th-string barre clamping physics and fret wire alignment",
        estimatedMinutes: 18,
        sourceReference: "Guitar Level 2 (Month 2, Day 1-5)",
        learningObjectives: [
          "Execute Bm barre shape across strings 5 to 1 at fret 2",
          "Angle index finger on bony outer edge",
          "Position fingers 2, 3, 4 without muting adjacent strings",
          "Transition between G, D, and Bm at 60 BPM"
        ],
        prerequisites: [
          "G1.4.5"
        ],
        detailedTheory: "The B Minor (Bm) chord is the foundational minor barre chord in contemporary acoustic music. Derived from the open A Minor shape transposed two frets higher, your index finger acts as a movable bone nut across strings 5 through 1 at the 2nd fret. By slightly rolling the index finger toward the headstock onto its firmer lateral edge, you eliminate string buzzing in the knuckle creases.",
        importantConcepts: [
          {
            term: "Outer Edge Barre",
            definition: "Using the bony lateral side of the index finger."
          },
          {
            term: "Thumb Counter-Pressure",
            definition: "Placing the fretting thumb behind neck centerline opposite finger 2."
          }
        ],
        diagram: {
          type: "fretboard",
          title: "B Minor Barre Chord Box",
          caption: "Index barre at fret 2 strings 1-5; Finger 2 on B string fret 3; Fingers 3 & 4 on D & G strings fret 4.",
          keyElements: [
            "Index barre fret 2",
            "Middle fret 3",
            "Ring & Pinky fret 4"
          ],
          asciiDiagram: "e|---2---\\nB|---3---\\nG|---4---\\nD|---4---\\nA|---2---\\nE|---X---"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Form Core",
            instruction: "Place fingers 3 and 4 on fret 4, finger 2 on fret 3.",
            mechanicalCue: "Arch knuckles high.",
            visualFocus: "Check string 1 clearance."
          },
          {
            stepNumber: 2,
            title: "Lay Index Barre",
            instruction: "Lay index finger across fret 2, rolling slightly outward.",
            mechanicalCue: "Stay within 1mm of fret wire.",
            visualFocus: "Mute 6th string with tip."
          },
          {
            stepNumber: 3,
            title: "Test Notes",
            instruction: "Arpeggiate strings 5 through 1.",
            mechanicalCue: "Pull gently from shoulder.",
            visualFocus: "Zero buzzing on strings 2 and 1."
          }
        ],
        guidedExercise: {
          prompt: "Cycle Bm -> D -> G at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 123.47
        },
        independentExercise: {
          prompt: "Barre clamping endurance drill: 60s hold, 30s rest, 5 sets.",
          dailyGoalMinutes: 15,
          repetitions: 5,
          targetBpm: 60
        },
        commonMistakes: [
          {
            mistake: "Buzzing 2nd or 1st string",
            rootCause: "Creases in knuckle landing on string.",
            visualIndicator: "Flat index finger.",
            tactileFix: "Rotate index 15 degrees toward headstock."
          }
        ],
        quiz: [
          {
            id: "g2_1_1_q1",
            prompt: "Where is the root note of 5th-string Bm barre located?",
            options: [
              "5th string 2nd fret",
              "6th string 2nd fret",
              "1st string open",
              "4th string open"
            ],
            correctIndex: 0,
            explanation: "The note B is at the 2nd fret of the 5th (A) string."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Roll index to bony edge.",
            "Pull with arm rather than pinching thumb.",
            "Expands acoustic vocabulary."
          ],
          muscleMemoryAnchor: "Roll the index finger onto its bone."
        },
        practiceHomework: {
          dailyDrill: "20 clean transitions between G and Bm.",
          targetRepetitions: 20,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "G2.1.2"
        },
        instrument: "guitar",
        level: "level_2",
        chapterId: "g_ch_bm_travis",
        chapterTitle: "Chapter 5: B Minor Barre & Travis Fingerpicking"
      },
      {
        id: "G2.1.2",
        lessonNumber: "5.2",
        title: "Travis Fingerpicking Pattern (P-I-M-A-M-I)",
        subtitle: "Independent alternating bass line with syncopated treble melody",
        estimatedMinutes: 20,
        sourceReference: "Guitar Level 2 (Month 2, Fingerpicking)",
        learningObjectives: [
          "Assign thumb (P) to bass strings and I-M-A to strings 3, 2, 1",
          "Execute continuous P-I-M-A-M-I pattern",
          "Maintain steady alternating thumb pulse",
          "Apply pattern across G, C, and Em chords"
        ],
        prerequisites: [
          "G2.1.1"
        ],
        detailedTheory: "Travis picking creates the illusion of two musicians playing simultaneously: a driving, rhythmic bass pulse played by the thumb (P) and an intricate syncopated melody played by the fingers (I, M, A). Decoupling the thumb is the master key to acoustic fingerstyle independence.",
        importantConcepts: [
          {
            term: "P-I-M-A",
            definition: "Pulgar (Thumb), Indice (Index), Medio (Middle), Anular (Ring)."
          },
          {
            term: "Alternating Bass",
            definition: "Thumb toggles between root and fifth on beats 1, 2, 3, 4."
          }
        ],
        diagram: {
          type: "schematic",
          title: "P-I-M-A Fingerpicking Assignment",
          caption: "Thumb on 6/5/4; Index on 3; Middle on 2; Ring on 1.",
          keyElements: [
            "P=Bass",
            "I=G string",
            "M=B string",
            "A=High E string"
          ],
          asciiDiagram: "Thumb (P) -> Bass | I -> String 3 | M -> String 2 | A -> String 1"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Anchor Wrist",
            instruction: "Form open dome with right hand.",
            mechanicalCue: "Thumb forward of index.",
            visualFocus: "Hand relaxed."
          },
          {
            stepNumber: 2,
            title: "Isolate Thumb",
            instruction: "Play alternating bass on strings 6 and 4.",
            mechanicalCue: "Thumb moves from base joint.",
            visualFocus: "Wrist still."
          },
          {
            stepNumber: 3,
            title: "Weave Fingers",
            instruction: "Add I, M, A notes between bass pulses.",
            mechanicalCue: "Pull inward toward palm.",
            visualFocus: "Even 8th notes."
          }
        ],
        guidedExercise: {
          prompt: "Play Travis pattern on C chord at 50 BPM.",
          targetTempoBpm: 50,
          repetitions: 8,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice G -> Em -> C -> D with Travis picking for 15 minutes.",
          dailyGoalMinutes: 15,
          repetitions: 6,
          targetBpm: 60
        },
        commonMistakes: [
          {
            mistake: "Thumb and index colliding",
            rootCause: "Wrist twisted inward.",
            visualIndicator: "Thumb underneath index.",
            tactileFix: "Move thumb forward toward neck."
          }
        ],
        quiz: [
          {
            id: "g2_1_2_q1",
            prompt: "In P-I-M-A, which finger does 'M' denote?",
            options: [
              "Medio (Middle)",
              "Index",
              "Thumb",
              "Pinky"
            ],
            correctIndex: 0,
            explanation: "M stands for Medio, which is the middle finger."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Thumb establishes independent bass.",
            "Fingers weave treble lines.",
            "Cornerstone of acoustic folk."
          ],
          muscleMemoryAnchor: "Thumb leads the pulse; fingers weave the tapestry."
        },
        practiceHomework: {
          dailyDrill: "10 minutes of Travis picking over C and G at 60 BPM.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "G2.1.3"
        },
        instrument: "guitar",
        level: "level_2",
        chapterId: "g_ch_bm_travis",
        chapterTitle: "Chapter 5: B Minor Barre & Travis Fingerpicking"
      },
      {
        id: "G2.1.3",
        lessonNumber: "5.3",
        title: "Syncopated Acoustic Strumming & Upbeats",
        subtitle: "Accenting the 16th-note grid and mastering percussive chucks",
        estimatedMinutes: 16,
        sourceReference: "Guitar Level 2 (Month 2, Strumming)",
        learningObjectives: [
          "Subdivide 4/4 into 16th notes",
          "Execute percussive palm slap (chuck) on 2 and 4",
          "Play dynamic upbeats without breaking arm swing",
          "Control soft vs loud accents"
        ],
        prerequisites: [
          "G2.1.2"
        ],
        detailedTheory: "Syncopation shifts rhythmic accents to normally unstressed pulses. To achieve tight syncopation, the right arm keeps swinging non-stop in a 16th-note pendulum. Striking the bridge with the palm heel creates an acoustic snare chuck that anchors the rhythm.",
        importantConcepts: [
          {
            term: "Percussive Chuck",
            definition: "Muting strings with palm heel while pick strikes downward."
          },
          {
            term: "Ghost Strum",
            definition: "Arm motion in rhythm where pick intentionally misses the strings."
          }
        ],
        diagram: {
          type: "schematic",
          title: "16th-Note Grid with Chuck on 2 & 4",
          caption: "Beat: 1 e + a | 2 e + a (CHUCK) | 3 e + a | 4 e + a (CHUCK)",
          keyElements: [
            "1=Down",
            "+=Up",
            "2=Chuck",
            "3=Ghost",
            "+=Up",
            "4=Chuck"
          ],
          asciiDiagram: "1 e + a | 2 e + a | 3 e + a | 4 e + a\\nD   U   | [CHUCK] |   U D U | [CHUCK]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Mute & Swing",
            instruction: "Mute strings with left hand and swing arm loosely.",
            mechanicalCue: "Loose wrist.",
            visualFocus: "Continuous swing."
          },
          {
            stepNumber: 2,
            title: "Palm Chuck",
            instruction: "Slap bridge strings on beats 2 and 4.",
            mechanicalCue: "Crisp acoustic snap.",
            visualFocus: "Immediate dampening."
          },
          {
            stepNumber: 3,
            title: "Add Upbeats",
            instruction: "Brush top strings on upbeats.",
            mechanicalCue: "Light pick touch.",
            visualFocus: "Even subdivision."
          }
        ],
        guidedExercise: {
          prompt: "Play syncopated pattern with chuck at 75 BPM.",
          targetTempoBpm: 75,
          repetitions: 10,
          audioFrequencyHz: 196.0
        },
        independentExercise: {
          prompt: "Loop G - D - Em - C with syncopated rhythm for 15 minutes.",
          dailyGoalMinutes: 15,
          repetitions: 8,
          targetBpm: 80
        },
        commonMistakes: [
          {
            mistake: "Arm stops before chuck",
            rootCause: "Isolating motions instead of pendulum.",
            visualIndicator: "Hand freezing.",
            tactileFix: "Keep hand swinging continuously."
          }
        ],
        quiz: [
          {
            id: "g2_1_3_q1",
            prompt: "Which beats typically take the percussive palm chuck in 4/4 pop/rock?",
            options: [
              "Beats 2 and 4",
              "Beats 1 and 3",
              "Beat 1 only",
              "Every upbeat"
            ],
            correctIndex: 0,
            explanation: "Beats 2 and 4 simulate the snare drum backbeat."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Pendulum arm drives the groove.",
            "Palm chuck adds snare dynamics.",
            "Syncopation creates driving energy."
          ],
          muscleMemoryAnchor: "Swing the arm; snap on 2 and 4."
        },
        practiceHomework: {
          dailyDrill: "15 minutes muted strumming with chucks.",
          targetRepetitions: 15,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "G2.2.1"
        },
        instrument: "guitar",
        level: "level_2",
        chapterId: "g_ch_bm_travis",
        chapterTitle: "Chapter 5: B Minor Barre & Travis Fingerpicking"
      },
    ],
  },
  {
    id: "g_ch_pentatonic_solos",
    instrument: "guitar",
    level: "level_2",
    order: 6,
    title: "Chapter 6: Minor Pentatonic Scale & Expressive Articulations",
    subtitle: "Box 1 mechanics, hammer-ons, pull-offs, and first improvised solos",
    description: "Unlock fretboard lead playing with the A Minor Pentatonic Box 1, fluid hammer-ons and pull-offs, expressive slides, and authentic phrasing.",
    prerequisites: ["g_ch_bm_travis"],
    lessons: [
      {
        id: "G2.2.1",
        lessonNumber: "6.1",
        title: "A Minor Pentatonic Box 1 Mechanics",
        subtitle: "Two notes per string across all six strings at the 5th fret",
        estimatedMinutes: 18,
        sourceReference: "Guitar Level 2 (Month 3, Pentatonic)",
        learningObjectives: [
          "Fret all 12 notes of Box 1 at fret 5",
          "Enforce strict finger assignments",
          "Alternate pick with down-up strokes",
          "Locate root A notes on strings 6, 4, 1"
        ],
        prerequisites: [
          "G2.1.3"
        ],
        detailedTheory: "The Minor Pentatonic scale contains 5 notes per octave: 1, b3, 4, 5, b7. In A Minor, these notes are A, C, D, E, G. Box 1 maps symmetrically across all 6 strings at frets 5-8, making it the most iconic lead guitar pattern.",
        importantConcepts: [
          {
            term: "Pentatonic Formula",
            definition: "1 - b3 - 4 - 5 - b7. No semitones ensures consonant, melodic leads."
          },
          {
            term: "Box 1 Anchor",
            definition: "Index anchored across the 5th fret."
          }
        ],
        diagram: {
          type: "fretboard",
          title: "A Minor Pentatonic Box 1",
          caption: "Frets 5-8. Roots A on 6th string fret 5, 4th string fret 7, 1st string fret 5.",
          keyElements: [
            "Fret 5 index",
            "Strings 6, 2, 1 use frets 5 & 8",
            "Strings 5, 4, 3 use frets 5 & 7"
          ],
          asciiDiagram: "e|--5--8--\\nB|--5--8--\\nG|--5--7--\\nD|--5--7--\\nA|--5--7--\\nE|--5--8--"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Set Hand",
            instruction: "Anchor index on fret 5 low E.",
            mechanicalCue: "Thumb behind neck center.",
            visualFocus: "Fingers hover above frets 5-8."
          },
          {
            stepNumber: 2,
            title: "Ascend Scale",
            instruction: "Alternate pick up through all strings.",
            mechanicalCue: "Strict Down-Up pick motion.",
            visualFocus: "Minimal finger lift."
          },
          {
            stepNumber: 3,
            title: "Descend to Root",
            instruction: "Descend back down and land on root A.",
            mechanicalCue: "Hear the tonal resolution.",
            visualFocus: "Clean fret contact."
          }
        ],
        guidedExercise: {
          prompt: "Play Box 1 ascending and descending at 60 BPM in eighth notes.",
          targetTempoBpm: 60,
          repetitions: 6,
          audioFrequencyHz: 220.0
        },
        independentExercise: {
          prompt: "Metronome speed building at 70, 85, 100 BPM for 15 minutes.",
          dailyGoalMinutes: 15,
          repetitions: 8,
          targetBpm: 85
        },
        commonMistakes: [
          {
            mistake: "Skipping pinky on fret 8",
            rootCause: "Weak 4th finger.",
            visualIndicator: "Pinky curled underneath neck.",
            tactileFix: "Force pinky engagement on strings 6, 2, 1."
          }
        ],
        quiz: [
          {
            id: "g2_2_1_q1",
            prompt: "How many notes per octave exist in the pentatonic scale?",
            options: [
              "5 notes",
              "7 notes",
              "12 notes",
              "6 notes"
            ],
            correctIndex: 0,
            explanation: "Penta means five; 5 notes per octave."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Box 1 spans frets 5 to 8.",
            "Roots on strings 6, 4, 1.",
            "Alternate picking builds speed."
          ],
          muscleMemoryAnchor: "5-8, 5-7, 5-7, 5-7, 5-8, 5-8."
        },
        practiceHomework: {
          dailyDrill: "Run Box 1 ten times cleanly without looking.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "G2.2.2"
        },
        instrument: "guitar",
        level: "level_2",
        chapterId: "g_ch_pentatonic_solos",
        chapterTitle: "Chapter 6: Minor Pentatonic Scale & Expressive Articulations"
      },
      {
        id: "G2.2.2",
        lessonNumber: "6.2",
        title: "Hammer-Ons, Pull-Offs & Expressive Slides",
        subtitle: "Fluid legato articulations and fretboard connecting",
        estimatedMinutes: 18,
        sourceReference: "Guitar Level 2 (Month 3, Legato)",
        learningObjectives: [
          "Execute hammer-ons with fingertip velocity",
          "Perform downward pull-offs for loud attack",
          "Slide from Box 1 to Box 2 on G string (frets 7 to 9)",
          "Combine articulations into vocal phrases"
        ],
        prerequisites: [
          "G2.2.1"
        ],
        detailedTheory: "Legato playing connects notes smoothly without picking every note. A hammer-on strikes sharply with finger velocity. A pull-off is a downward flick that plucks the string off the fretboard. Sliding from fret 7 to 9 on the G string connects Box 1 to Box 2 seamlessly.",
        importantConcepts: [
          {
            term: "Hammer-On",
            definition: "Striking the fretboard with finger speed to sound a note without picking."
          },
          {
            term: "Glissando Slide",
            definition: "Sliding along string under continuous pressure to glide pitch."
          }
        ],
        diagram: {
          type: "fretboard",
          title: "Box 1 to Box 2 Slide on G String",
          caption: "Slide finger 3 from fret 7 to 9 on G string.",
          keyElements: [
            "Fret 7 to 9 slide",
            "Hammer-on 5 to 7",
            "Pull-off 7 to 5"
          ],
          asciiDiagram: "G|--5h7p5--===[SLIDE]===>9--|"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Hammer Drill",
            instruction: "Pick 5th fret G, hammer finger 3 onto 7th fret.",
            mechanicalCue: "Hit right behind fret wire.",
            visualFocus: "Finger drops like a dart."
          },
          {
            stepNumber: 2,
            title: "Pull-Off Drill",
            instruction: "Flick finger 3 downward toward floor to sound fret 5.",
            mechanicalCue: "Pluck downward.",
            visualFocus: "Finger 1 remains anchored."
          },
          {
            stepNumber: 3,
            title: "Slide to Box 2",
            instruction: "Slide finger 3 from fret 7 to 9.",
            mechanicalCue: "Maintain constant downward pressure.",
            visualFocus: "Eye the 9th fret wire before moving."
          }
        ],
        guidedExercise: {
          prompt: "Loop 5h7p5 -> slide to 9 on G string at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 246.94
        },
        independentExercise: {
          prompt: "Practice legato phrasing across top 3 strings for 15 minutes.",
          dailyGoalMinutes: 15,
          repetitions: 8,
          targetBpm: 70
        },
        commonMistakes: [
          {
            mistake: "Losing volume on pull-offs",
            rootCause: "Lifting finger straight up.",
            visualIndicator: "No downward flick.",
            tactileFix: "Flick fingertip downward toward next string."
          }
        ],
        quiz: [
          {
            id: "g2_2_2_q1",
            prompt: "What ensures a loud, clear pull-off?",
            options: [
              "Flicking the fingertip slightly downward",
              "Lifting straight up",
              "Picking harder with the plectrum",
              "Holding your breath"
            ],
            correctIndex: 0,
            explanation: "A slight downward flick acts as a miniature pluck."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Hammer-ons use fingertip speed.",
            "Pull-offs use downward flicking.",
            "Slides connect fretboard positions."
          ],
          muscleMemoryAnchor: "Drop like a hammer, flick like a pluck."
        },
        practiceHomework: {
          dailyDrill: "30 legato cycles daily across G and B strings.",
          targetRepetitions: 30,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "G3.1.1"
        },
        instrument: "guitar",
        level: "level_2",
        chapterId: "g_ch_pentatonic_solos",
        chapterTitle: "Chapter 6: Minor Pentatonic Scale & Expressive Articulations"
      },
    ],
  },
  {
    id: "g_ch_reggae_arpeggio",
    instrument: "guitar",
    level: "level_3",
    order: 7,
    title: "Chapter 7: Classical PIMA Arpeggios & Reggae Skank",
    subtitle: "Fingerstyle arpeggio cadences, reggae chops, and seventh chords",
    description: "Master Spanish Giuliani arpeggios, crisp reggae skank rhythm with left-hand release muting, and enrich your harmony with Major 7th, Minor 7th, and Dominant 7th chords.",
    prerequisites: ["g_ch_pentatonic_solos"],
    lessons: [
      {
        id: "G3.1.1",
        lessonNumber: "7.1",
        title: "Classical PIMA Fingerstyle Cadence",
        subtitle: "Mauro Giuliani's 120 right-hand studies and arpeggio flow",
        estimatedMinutes: 20,
        sourceReference: "Guitar Level 3 (Month 5, Classical Arpeggios)",
        learningObjectives: [
          "Execute Mauro Giuliani arpeggio formula: P-I-M-A-M-I and P-M-I-A",
          "Maintain rest stroke tone production with pulgar (thumb)",
          "Balance volume across bass notes and treble arpeggios",
          "Perform a 4-chord classical Romanza cadence in E Minor"
        ],
        prerequisites: [
          "G2.2.2"
        ],
        detailedTheory: "Mauro Giuliani's 120 studies are the gold standard for right-hand classical finger dexterity. In this lesson, we develop pure, unhurried tone production. The thumb (P) strikes with follow-through (rest stroke or controlled free stroke), while fingers I, M, and A pluck upward with relaxed curvature.",
        importantConcepts: [
          {
            term: "Tirando (Free Stroke)",
            definition: "Plucking the string without resting on the adjacent string."
          },
          {
            term: "Apoyando (Rest Stroke)",
            definition: "Plucking with thumb and coming to rest on the next string for bold acoustic projection."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Giuliani Arpeggio Right-Hand Trajectory",
          caption: "Thumb downward; I, M, A curved upward toward palm.",
          keyElements: [
            "P=Bass 6/5",
            "I=String 3",
            "M=String 2",
            "A=String 1"
          ],
          asciiDiagram: "P (Down) -> I (Up) -> M (Up) -> A (Up) -> M (Up) -> I (Up)"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Set Spanish Hand Position",
            instruction: "Elevate guitar neck 35 degrees; arch right wrist.",
            mechanicalCue: "No flat wrist.",
            visualFocus: "Thumb crosses ahead of index."
          },
          {
            stepNumber: 2,
            title: "Slow P-I-M-A-M-I",
            instruction: "Pluck Em chord with fluid 6-note arpeggio.",
            mechanicalCue: "Each pluck has equal acoustic volume.",
            visualFocus: "Minimal hand motion."
          },
          {
            stepNumber: 3,
            title: "Cadence Resolution",
            instruction: "Resolve to B7 chord and finish with a gentle thumb brush.",
            mechanicalCue: "Let chord ring.",
            visualFocus: "Full resonance."
          }
        ],
        guidedExercise: {
          prompt: "Play Giuliani arpeggio across Em - Am - B7 - Em at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 164.81
        },
        independentExercise: {
          prompt: "Practice 15 minutes daily focusing on perfect dynamic balance between bass and melody.",
          dailyGoalMinutes: 15,
          repetitions: 6,
          targetBpm: 72
        },
        commonMistakes: [
          {
            mistake: "Treble notes louder than bass",
            rootCause: "Snapping fingers outward away from guitar.",
            visualIndicator: "Hand jerking outward.",
            tactileFix: "Pull fingers gently toward the palm center."
          }
        ],
        quiz: [
          {
            id: "g3_1_1_q1",
            prompt: "In classical guitar terminology, what does 'Tirando' mean?",
            options: [
              "Free stroke without resting on adjacent string",
              "Rest stroke coming to rest on next string",
              "Strumming with a pick",
              "Tapping the fretboard"
            ],
            correctIndex: 0,
            explanation: "Tirando is the classical free stroke."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Giuliani arpeggios build right-hand independence.",
            "Thumb drives the harmonic bass foundation.",
            "Arched wrist produces clean acoustic tone."
          ],
          muscleMemoryAnchor: "P strokes down, fingers curve up."
        },
        practiceHomework: {
          dailyDrill: "Run Giuliani arpeggio pattern 20 times over Em and Am.",
          targetRepetitions: 20,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "G3.1.2"
        },
        instrument: "guitar",
        level: "level_3",
        chapterId: "g_ch_reggae_arpeggio",
        chapterTitle: "Chapter 7: Classical PIMA Arpeggios & Reggae Skank"
      },
      {
        id: "G3.1.2",
        lessonNumber: "7.2",
        title: "The Reggae Skank & Seventh Chords",
        subtitle: "Offbeat chopping rhythm and Maj7, m7, Dom7 chord extensions",
        estimatedMinutes: 18,
        sourceReference: "Guitar Level 3 (Month 5, Rhythm & Extensions)",
        learningObjectives: [
          "Strum sharp reggae skanks on upbeats (the '&' of beats 1, 2, 3, 4)",
          "Use left-hand finger release for immediate staccato cut-offs",
          "Form Cmaj7, Am7, D7, and G7 chords",
          "Combine offbeat skank with jazz-pop chords"
        ],
        prerequisites: [
          "G3.1.1"
        ],
        detailedTheory: "Reggae rhythm is defined by the 'skank'—a sharp, percussive chop that lands squarely on the offbeats. Rather than muting with the right hand, the left-hand fretting fingers release pressure immediately after striking, choking the strings instantly into a snappy staccato. Seventh chords add rich harmonic color.",
        importantConcepts: [
          {
            term: "Left-Hand Release Mute",
            definition: "Relaxing fretting finger clamp pressure without lifting fingers off strings."
          },
          {
            term: "Major 7th Chord",
            definition: "Root, Major 3rd, 5th, Major 7th (e.g. Cmaj7: C-E-G-B), creating a lush, dreamy sound."
          }
        ],
        diagram: {
          type: "fretboard",
          title: "Cmaj7 and G7 Chord Diagrams",
          caption: "Cmaj7 (open): x-3-2-0-0-0. G7: 3-2-0-0-0-1.",
          keyElements: [
            "Cmaj7: Open B string adds major 7th",
            "G7: 1st fret high E adds dominant 7th F"
          ],
          asciiDiagram: "Cmaj7: x|3|2|0|0|0|   G7: 3|2|0|0|0|1|"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Form Cmaj7",
            instruction: "Fret C Major but lift index finger to let the B string ring open.",
            mechanicalCue: "Hear the sweet major 7th dissonance.",
            visualFocus: "Open B string."
          },
          {
            stepNumber: 2,
            title: "The Skank Strum",
            instruction: "Strike down on the '&' of beat 1, then immediately release finger pressure.",
            mechanicalCue: "Pressure: Press -> Strike -> Relax.",
            visualFocus: "Zero string ringing after chop."
          },
          {
            stepNumber: 3,
            title: "Loop with G7",
            instruction: "Switch to G7 on the next measure and repeat the chop.",
            mechanicalCue: "Keep arm moving on beats 1 and 2.",
            visualFocus: "Chop on offbeats."
          }
        ],
        guidedExercise: {
          prompt: "Play offbeat skank on Cmaj7 -> Am7 -> Dm7 -> G7 at 70 BPM.",
          targetTempoBpm: 70,
          repetitions: 8,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice left-hand release muting for 15 minutes until chops are 100% airtight.",
          dailyGoalMinutes: 15,
          repetitions: 8,
          targetBpm: 75
        },
        commonMistakes: [
          {
            mistake: "Strings ring out after chop",
            rootCause: "Holding finger pressure too long.",
            visualIndicator: "Chord sustains past the eighth note.",
            tactileFix: "Release fretting tension the split-second the pick hits."
          }
        ],
        quiz: [
          {
            id: "g3_1_2_q1",
            prompt: "How is the percussive staccato chop achieved in reggae guitar playing?",
            options: [
              "By releasing left-hand finger pressure immediately after striking",
              "By turning the amplifier volume to zero",
              "By picking only with the thumb",
              "By detuning strings"
            ],
            correctIndex: 0,
            explanation: "Releasing left-hand tension dampens the string vibration instantly."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Left-hand release creates airtight staccato rhythm.",
            "Seventh chords add sophisticated jazz-pop flavor.",
            "Skank locks with the offbeat groove."
          ],
          muscleMemoryAnchor: "Press, chop, release: crisp offbeats."
        },
        practiceHomework: {
          dailyDrill: "Perform the 4-chord skank cycle for 10 minutes daily with metronome.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "G3.2.1"
        },
        instrument: "guitar",
        level: "level_3",
        chapterId: "g_ch_reggae_arpeggio",
        chapterTitle: "Chapter 7: Classical PIMA Arpeggios & Reggae Skank"
      },
    ],
  },
  {
    id: "g_ch_movable_barre",
    instrument: "guitar",
    level: "level_3",
    order: 8,
    title: "Chapter 8: Movable Barre Chords & The CAGED System",
    subtitle: "Root-6 & Root-5 barres across the neck and the 5 CAGED shapes",
    description: "Unlock every chord anywhere on the neck. Master the E-shape Root-6 barre, A-shape Root-5 barre, and connect the entire fretboard with the CAGED system.",
    prerequisites: ["g_ch_reggae_arpeggio"],
    lessons: [
      {
        id: "G3.2.1",
        lessonNumber: "8.1",
        title: "Root-6 & Root-5 Movable Barre Shapes",
        subtitle: "Transposing major and minor chords across all 12 frets",
        estimatedMinutes: 20,
        sourceReference: "Guitar Level 3 (Month 6, Barre Chords)",
        learningObjectives: [
          "Map Root-6 Major (E-shape) and Minor (Em-shape) barres across frets 1 to 10",
          "Map Root-5 Major (A-shape) and Minor (Am-shape) barres across frets 1 to 10",
          "Instantly locate F, G, A, Bb, C, D chords on the neck",
          "Develop effortless shifting between Root-6 and Root-5 positions"
        ],
        prerequisites: [
          "G3.1.2"
        ],
        detailedTheory: "Barre chords are completely movable shapes. The E Major chord moved up 1 fret becomes F Major; moved to fret 3 it becomes G Major; at fret 5 it is A Major. The Root-5 A Major shape moved to fret 3 is C Major; at fret 5 it is D Major. Mastering root note locations on strings 6 and 5 unlocks every chord in music.",
        importantConcepts: [
          {
            term: "Root-6 Barre",
            definition: "E-shape barre with root note on the 6th (low E) string."
          },
          {
            term: "Root-5 Barre",
            definition: "A-shape barre with root note on the 5th (A) string."
          }
        ],
        diagram: {
          type: "fretboard",
          title: "Root-6 vs Root-5 Barre Shapes",
          caption: "Root-6 at fret 3 = G Major. Root-5 at fret 3 = C Major.",
          keyElements: [
            "6th string fret 3 = G",
            "5th string fret 3 = C",
            "Full 6-string clamp"
          ],
          asciiDiagram: "Root-6 G: [3 5 5 4 3 3]  |  Root-5 C: [x 3 5 5 5 3]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Set Root-6 G Major",
            instruction: "Barre fret 3 across all 6 strings; form E-shape on frets 4 and 5.",
            mechanicalCue: "Thumb behind 2nd finger.",
            visualFocus: "Low G root note on 6th string."
          },
          {
            stepNumber: 2,
            title: "Shift to Root-5 C Major",
            instruction: "Shift index to 3rd fret 5th string; barre frets 5 on strings 4, 3, 2.",
            mechanicalCue: "Ring finger barres 3 strings.",
            visualFocus: "5th string C root note."
          },
          {
            stepNumber: 3,
            title: "I-IV-V Cadence",
            instruction: "Play G (fret 3) -> C (fret 3) -> D (fret 5) using barre chords.",
            mechanicalCue: "Smooth position shifts.",
            visualFocus: "Track root notes."
          }
        ],
        guidedExercise: {
          prompt: "Cycle G -> C -> D -> G using Root-6 and Root-5 barres at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 196.0
        },
        independentExercise: {
          prompt: "Practice transposing pop songs into any key using movable barre chords for 15 minutes.",
          dailyGoalMinutes: 15,
          repetitions: 6,
          targetBpm: 70
        },
        commonMistakes: [
          {
            mistake: "Muting high E string in A-shape barre",
            rootCause: "Ring finger collapsing onto string 1.",
            visualIndicator: "String 1 goes 'thud'.",
            tactileFix: "Bend ring finger knuckle or barre only strings 4, 3, 2."
          }
        ],
        quiz: [
          {
            id: "g3_2_1_q1",
            prompt: "If you play an E-shape barre chord with index at the 5th fret, what chord are you playing?",
            options: [
              "A Major",
              "G Major",
              "C Major",
              "F Major"
            ],
            correctIndex: 0,
            explanation: "The 5th fret on the low E string is the note A, making it an A Major chord."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Movable barres unlock all 12 keys effortlessly.",
            "Root-6 references the low E string; Root-5 references the A string.",
            "Essential foundation for rock and pop mastery."
          ],
          muscleMemoryAnchor: "Find the root, drop the shape."
        },
        practiceHomework: {
          dailyDrill: "15 minutes shifting between Root-6 and Root-5 chords across the fretboard.",
          targetRepetitions: 15,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "G3.2.2"
        },
        instrument: "guitar",
        level: "level_3",
        chapterId: "g_ch_movable_barre",
        chapterTitle: "Chapter 8: Movable Barre Chords & The CAGED System"
      },
      {
        id: "G3.2.2",
        lessonNumber: "8.2",
        title: "The CAGED System: Connecting the 5 Fretboard Shapes",
        subtitle: "Unifying open chord shapes into a seamless neck-wide network",
        estimatedMinutes: 22,
        sourceReference: "Guitar Level 3 (Month 6, CAGED System)",
        learningObjectives: [
          "Understand the sequence: C -> A -> G -> E -> D across the fretboard",
          "Play a C Major chord in all 5 positions from fret 0 to fret 12",
          "Connect chord shapes to their corresponding pentatonic boxes",
          "Navigate the entire guitar neck with 100% spatial orientation"
        ],
        prerequisites: [
          "G3.2.1"
        ],
        detailedTheory: "The CAGED system reveals that the entire guitar fretboard is organized around 5 overlapping open chord shapes: C, A, G, E, and D. Every major chord can be played in each of these 5 shapes as you ascend the neck. Position 1 (C shape) connects to Position 2 (A shape), which connects to Position 3 (G shape), and so forth, creating an unbreakable mental map of the fretboard.",
        importantConcepts: [
          {
            term: "CAGED Sequence",
            definition: "The cyclic order of the 5 shapes: C-A-G-E-D-C-A..."
          },
          {
            term: "Arpeggio Overlay",
            definition: "Visualizing chord tones within the corresponding scale box."
          }
        ],
        diagram: {
          type: "schematic",
          title: "The 5 CAGED Positions of C Major",
          caption: "Pos 1: Open C | Pos 2: Fret 3 (A-shape) | Pos 3: Fret 5 (G-shape) | Pos 4: Fret 8 (E-shape) | Pos 5: Fret 10 (D-shape)",
          keyElements: [
            "All play C Major chord",
            "Covers frets 0 to 12",
            "Root note locations match"
          ],
          asciiDiagram: "C-shape (0-3) -> A-shape (3-5) -> G-shape (5-8) -> E-shape (8-10) -> D-shape (10-12)"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Play Open C",
            instruction: "Play standard open C Major (Position 1).",
            mechanicalCue: "Hear the acoustic reference.",
            visualFocus: "Root on 5th string fret 3."
          },
          {
            stepNumber: 2,
            title: "Play A-Shape C",
            instruction: "Barre fret 3, play A-shape at fret 5.",
            mechanicalCue: "Root is same 5th string fret 3.",
            visualFocus: "Smooth connection."
          },
          {
            stepNumber: 3,
            title: "Ascend through E & D Shapes",
            instruction: "Continue through E-shape at fret 8, D-shape at fret 10.",
            mechanicalCue: "Hear identical harmony in higher registers.",
            visualFocus: "Fretboard connects as one."
          }
        ],
        guidedExercise: {
          prompt: "Ascend and descend all 5 C Major CAGED shapes at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 6,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Map the 5 CAGED shapes for G Major and D Major across the neck daily.",
          dailyGoalMinutes: 20,
          repetitions: 5,
          targetBpm: 70
        },
        commonMistakes: [
          {
            mistake: "Treating shapes as isolated boxes",
            rootCause: "Not looking at shared fret wires between shapes.",
            visualIndicator: "Hesitating when changing positions.",
            tactileFix: "Identify the overlapping root note that binds two shapes together."
          }
        ],
        quiz: [
          {
            id: "g3_2_2_q1",
            prompt: "Which CAGED shape immediately follows the 'A shape' as you move up the neck?",
            options: [
              "G shape",
              "E shape",
              "D shape",
              "C shape"
            ],
            correctIndex: 0,
            explanation: "In the C-A-G-E-D sequence, G follows A."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "CAGED connects the entire fretboard from nut to 12th fret.",
            "Any chord exists in 5 distinct neck locations.",
            "Unlocks complete fretboard freedom for Level 4!"
          ],
          muscleMemoryAnchor: "C - A - G - E - D: the master map."
        },
        practiceHomework: {
          dailyDrill: "Cycle all 5 positions of C Major and A Major daily.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "G4.1.1"
        },
        instrument: "guitar",
        level: "level_3",
        chapterId: "g_ch_movable_barre",
        chapterTitle: "Chapter 8: Movable Barre Chords & The CAGED System"
      },
    ],
  },
  {
    id: "g_ch_bending_blues",
    instrument: "guitar",
    level: "level_4",
    order: 9,
    title: "Chapter 9: Pitch Bending & The 12-Bar Blues Vocabulary",
    subtitle: "Wrist-driven whole-step bends, the blue note, and 12-bar turnarounds",
    description: "Master whole-step and half-step string bending with multi-finger reinforcement, add the gritty flat-five blue note, and solo authentically over a 12-bar blues progression.",
    prerequisites: ["g_ch_movable_barre"],
    lessons: [
      {
        id: "G4.1.1",
        lessonNumber: "9.1",
        title: "Half-Step & Full-Step Pitch Bending with Wrist Leverage",
        subtitle: "Multi-finger reinforcement and pitch accuracy targeting",
        estimatedMinutes: 20,
        sourceReference: "Guitar Level 4 (Month 7, Pitch Bending)",
        learningObjectives: [
          "Execute full-step (2-fret) bend on G string fret 7 to match pitch of fret 9",
          "Reinforce ring finger with index and middle fingers behind it",
          "Generate bending power through forearm rotation (doorknob motion)",
          "Eliminate under-bending or over-bending pitch inaccuracy"
        ],
        prerequisites: [
          "G3.2.2"
        ],
        detailedTheory: "String bending is the most expressive technique in electric and acoustic guitar playing. Rather than pushing with isolated finger joints (which causes strain and pitch instability), power is generated by rotating the entire forearm and wrist like turning a key in a lock. Fingers 1 and 2 sit behind finger 3 to provide triple-finger reinforcement.",
        importantConcepts: [
          {
            term: "Pitch Matching",
            definition: "Plucking the target fret first as an audio reference before bending to match it perfectly."
          },
          {
            term: "Forearm Leverage",
            definition: "Using the large forearm muscles to twist the neck rather than pushing with fingers."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Triple-Finger Bending Architecture",
          caption: "Fret 7 G string: Finger 1 on fret 5, Finger 2 on fret 6, Finger 3 on fret 7 all push upward.",
          keyElements: [
            "Ring finger frets target",
            "Index & middle reinforce",
            "Wrist turns like doorknob"
          ],
          asciiDiagram: "G|---5(1)---6(2)---7(3)====[PUSH UP TO PITCH OF FRET 9]====>"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Play Reference Pitch",
            instruction: "Play 9th fret on G string (note E) and listen closely to its pitch.",
            mechanicalCue: "Memorize the pitch in your inner ear.",
            visualFocus: "Listen to the frequency."
          },
          {
            stepNumber: 2,
            title: "Stack 3 Fingers",
            instruction: "Place fingers 1, 2, 3 at frets 5, 6, 7 on G string.",
            mechanicalCue: "Fingers glued together as a solid unit.",
            visualFocus: "Thumb hooked over top of neck for counter-leverage."
          },
          {
            stepNumber: 3,
            title: "Rotate Wrist & Bend",
            instruction: "Rotate forearm clockwise to push string upward until pitch reaches E.",
            mechanicalCue: "Forearm rotates; fingers remain arched.",
            visualFocus: "Zero pitch wobble at the apex."
          }
        ],
        guidedExercise: {
          prompt: "Play reference note 9 on G, then bend fret 7 to match pitch 10 times at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 10,
          audioFrequencyHz: 329.63
        },
        independentExercise: {
          prompt: "Practice full-step and half-step bends on B and G strings for 15 minutes daily with pitch tuner verification.",
          dailyGoalMinutes: 15,
          repetitions: 8,
          targetBpm: 60
        },
        commonMistakes: [
          {
            mistake: "Bending flat (under-bending)",
            rootCause: "Not bending far enough or pushing with weak fingers.",
            visualIndicator: "String not pushed far enough across fretboard.",
            tactileFix: "Hook thumb over neck top and rotate forearm with conviction."
          }
        ],
        quiz: [
          {
            id: "g4_1_1_q1",
            prompt: "Where does the physical power for a stable, pitch-accurate guitar bend come from?",
            options: [
              "Rotating the forearm and wrist like turning a key",
              "Pushing only with the tip of the ring finger",
              "Squeezing hard with the thumb",
              "Pulling the elbow backward"
            ],
            correctIndex: 0,
            explanation: "Forearm rotation provides effortless mechanical leverage."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Wrist rotation generates clean bending power.",
            "Always stack 3 fingers for pitch stability.",
            "Match pitch to reference fret for perfect intonation."
          ],
          muscleMemoryAnchor: "Lock fingers, turn the key."
        },
        practiceHomework: {
          dailyDrill: "20 pitch-verified bends daily on G and B strings.",
          targetRepetitions: 20,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "G4.1.2"
        },
        instrument: "guitar",
        level: "level_4",
        chapterId: "g_ch_bending_blues",
        chapterTitle: "Chapter 9: Pitch Bending & The 12-Bar Blues Vocabulary"
      },
      {
        id: "G4.1.2",
        lessonNumber: "9.2",
        title: "Blues Scale & 12-Bar Form Turnarounds",
        subtitle: "Adding the flat-five blue note and mastering the 12-bar shuffle",
        estimatedMinutes: 22,
        sourceReference: "Guitar Level 4 (Month 8, Blues Solos)",
        learningObjectives: [
          "Incorporate the flat-five (b5) 'blue note' into A Minor Pentatonic Box 1",
          "Execute standard 12-bar blues shuffle rhythm: I (A7) - IV (D7) - V (E7)",
          "Play classic blues turnaround lick resolving to the Dominant V chord",
          "Combine bends, vibrato, and blue notes into expressive 12-bar solos"
        ],
        prerequisites: [
          "G4.1.1"
        ],
        detailedTheory: "The Blues scale adds a single note to the minor pentatonic: the diminished fifth (b5), located at the 6th fret of the G string and 8th fret of the low E/A strings in A. This tension note produces the characteristic 'crying' blues grit. Combined with the 12-bar blues progression (4 bars of I, 2 of IV, 2 of I, 1 of V, 1 of IV, 1 of I, 1 of V turnaround), you possess the foundation of American roots music.",
        importantConcepts: [
          {
            term: "Blue Note (b5)",
            definition: "The chromatic note between the 4th and 5th scale degrees that adds poignant blues tension."
          },
          {
            term: "12-Bar Turnaround",
            definition: "A 2-measure lick in bars 11 and 12 that sets up the return to the top of the form."
          }
        ],
        diagram: {
          type: "fretboard",
          title: "A Blues Scale with Blue Note (b5)",
          caption: "Blue notes located at G string fret 8 (Eb) and A string fret 6.",
          keyElements: [
            "1 - b3 - 4 - b5 - 5 - b7",
            "G string: 5 - 7 - 8 (Eb)",
            "A string: 5 - 6 (Eb) - 7"
          ],
          asciiDiagram: "G|---5---(4)-------7---(5)---8---(b5 Blue Note)---\\nD|---5---(b7)------7---(1 Root)-----------------\\nA|---5---(4)---6---(b5)---7---(5)---------------"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Fret the Blue Note",
            instruction: "Play A on D string (fret 7), C on G (fret 5), D (fret 7), and chromatic Eb (fret 8).",
            mechanicalCue: "Slide or bend into Eb with attitude.",
            visualFocus: "Feel the biting dissonance."
          },
          {
            stepNumber: 2,
            title: "Play the Shuffle Rhythm",
            instruction: "Play A5/A6 shuffle on strings 6 and 5 in a swinging dotted-eighth rhythm.",
            mechanicalCue: "Loose picking wrist on downstrokes.",
            visualFocus: "Solid backbeat pulse."
          },
          {
            stepNumber: 3,
            title: "Execute the Turnaround",
            instruction: "On bar 11-12, play descending chromatic 6ths resolving to E7 chord.",
            mechanicalCue: "End on V chord beat 4.",
            visualFocus: "Prepares restart of 12-bar cycle."
          }
        ],
        guidedExercise: {
          prompt: "Solo over 12-bar blues in A at 85 BPM using bends and blue notes.",
          targetTempoBpm: 85,
          repetitions: 4,
          audioFrequencyHz: 220.0
        },
        independentExercise: {
          prompt: "Improvise 3 full choruses of 12-bar blues daily with backing track.",
          dailyGoalMinutes: 20,
          repetitions: 4,
          targetBpm: 90
        },
        commonMistakes: [
          {
            mistake: "Lingering too long on the blue note",
            rootCause: "Treating b5 as a resting chord tone rather than a passing tension.",
            visualIndicator: "Solo sounds sour and unresolved.",
            tactileFix: "Always resolve the b5 quickly down to 4 or up to 5."
          }
        ],
        quiz: [
          {
            id: "g4_1_2_q1",
            prompt: "In the key of A Blues, what specific pitch is the flat-five (b5) 'blue note'?",
            options: [
              "E flat (Eb / D#)",
              "B flat (Bb)",
              "F sharp (F#)",
              "C natural"
            ],
            correctIndex: 0,
            explanation: "A is 1, D is 4, Eb is b5, E is 5."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "The b5 blue note injects instant soul and attitude.",
            "12-bar blues structure provides timeless musical structure.",
            "Turnarounds seamlessly loop choruses."
          ],
          muscleMemoryAnchor: "Touch the blue note; resolve to the root."
        },
        practiceHomework: {
          dailyDrill: "Perform 2 full 12-bar blues solo choruses daily.",
          targetRepetitions: 2,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "G4.2.1"
        },
        instrument: "guitar",
        level: "level_4",
        chapterId: "g_ch_bending_blues",
        chapterTitle: "Chapter 9: Pitch Bending & The 12-Bar Blues Vocabulary"
      },
    ],
  },
  {
    id: "g_ch_modes_speed",
    instrument: "guitar",
    level: "level_4",
    order: 10,
    title: "Chapter 10: Modal Harmony & 3-Note-Per-String Speed",
    subtitle: "Dorian, Mixolydian, and 3NPS alternate picking velocity at 120+ BPM",
    description: "Unlock modal flavors with D Dorian and G Mixolydian, adopt symmetrical 3-Note-Per-String fretboard layouts, and break through picking speed barriers with metronome synchronization.",
    prerequisites: ["g_ch_bending_blues"],
    lessons: [
      {
        id: "G4.2.1",
        lessonNumber: "10.1",
        title: "Dorian & Mixolydian Modal Phrasing",
        subtitle: "Dorian minor with major 6th and Mixolydian dominant funk",
        estimatedMinutes: 20,
        sourceReference: "Guitar Level 4 (Month 10, Modal Theory)",
        learningObjectives: [
          "Construct D Dorian mode (D-E-F-G-A-B-C) with its signature natural 6th (B)",
          "Construct G Mixolydian mode (G-A-B-C-D-E-F) with its flat 7th (F)",
          "Solo over Dm7 groove highlighting the Dorian character note",
          "Apply Mixolydian phrasing over funk and classic rock vamps"
        ],
        prerequisites: [
          "G4.1.2"
        ],
        detailedTheory: "Modes are rotations of the major scale that create distinct emotional colors. Dorian (the 2nd mode) is a minor scale with a brighter natural 6th, famous in Santana, Pink Floyd, and Bollywood fusion. Mixolydian (the 5th mode) is a major scale with a bluesy flat 7th, essential for southern rock, Grateful Dead, and funky grooves.",
        importantConcepts: [
          {
            term: "Characteristic Note",
            definition: "The specific interval that distinguishes a mode from standard major or minor (e.g. Major 6th in Dorian)."
          },
          {
            term: "Modal Vamp",
            definition: "A 1-chord or 2-chord looping groove that establishes modal harmony."
          }
        ],
        diagram: {
          type: "fretboard",
          title: "D Dorian Fretboard Box at Fret 10",
          caption: "Root D on 6th string fret 10; Characteristic Natural 6th B on B string fret 12.",
          keyElements: [
            "D-E-F-G-A-B-C",
            "Root D at fret 10",
            "Natural 6th B at fret 12"
          ],
          asciiDiagram: "e|--10--12--13--\\nB|--10--12(B 6th)--13--\\nG|--10--12--\\nD|--10--12(D Root)--\\nA|--10--12--\\nE|--10(D Root)--12--13--"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Fret Dorian Scale",
            instruction: "Ascend D Dorian starting at 10th fret low E string.",
            mechanicalCue: "Smooth alternate picking.",
            visualFocus: "Spot the natural 6th note B."
          },
          {
            stepNumber: 2,
            title: "Highlight Characteristic Note",
            instruction: "Over a Dm7 vamp, bend or slide directly into the note B.",
            mechanicalCue: "Notice how it lifts the somber minor mood into hope.",
            visualFocus: "Hold with vibrato."
          },
          {
            stepNumber: 3,
            title: "Mixolydian Comparison",
            instruction: "Switch to G Mixolydian over G7 and emphasize the flat 7th (F).",
            mechanicalCue: "Hear the bluesy major twang.",
            visualFocus: "Contrast with Dorian."
          }
        ],
        guidedExercise: {
          prompt: "Improvise over Dm7 Dorian backing track at 90 BPM for 8 measures.",
          targetTempoBpm: 90,
          repetitions: 4,
          audioFrequencyHz: 293.66
        },
        independentExercise: {
          prompt: "Practice modal interchange exercises daily for 15 minutes.",
          dailyGoalMinutes: 15,
          repetitions: 5,
          targetBpm: 90
        },
        commonMistakes: [
          {
            mistake: "Playing Dorian like natural minor",
            rootCause: "Accidentally playing the flat 6th (Bb) instead of natural 6th (B).",
            visualIndicator: "Sounds sad and classical rather than Dorian jazz-rock.",
            tactileFix: "Target the natural 6th (B) on the B string fret 12."
          }
        ],
        quiz: [
          {
            id: "g4_2_1_q1",
            prompt: "What interval makes Dorian mode sound uniquely distinct from standard natural minor?",
            options: [
              "A major 6th (natural 6th)",
              "A flat 2nd",
              "A major 7th",
              "A diminished 5th"
            ],
            correctIndex: 0,
            explanation: "The natural major 6th gives Dorian its bright, hopeful minor character."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Dorian combines minor mood with bright major 6th lift.",
            "Mixolydian provides dominant blues-rock energy.",
            "Modal target notes define modern improvisational sophistication."
          ],
          muscleMemoryAnchor: "Target the 6th in Dorian; target the b7 in Mixolydian."
        },
        practiceHomework: {
          dailyDrill: "15 minutes modal jamming over Dorian backing track.",
          targetRepetitions: 15,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "G4.2.2"
        },
        instrument: "guitar",
        level: "level_4",
        chapterId: "g_ch_modes_speed",
        chapterTitle: "Chapter 10: Modal Harmony & 3-Note-Per-String Speed"
      },
      {
        id: "G4.2.2",
        lessonNumber: "10.2",
        title: "3-Note-Per-String Scales & Picking Velocity at 120+ BPM",
        subtitle: "Symmetrical shapes and micro-movement synchronization",
        estimatedMinutes: 22,
        sourceReference: "Guitar Level 4 (Month 11, Speed Mechanics)",
        learningObjectives: [
          "Map 3-Note-Per-String (3NPS) major scale across all 6 strings",
          "Synchronize pick stroke with fretting finger arrival within 5 milliseconds",
          "Employ two-way pickslanting for smooth string hopping",
          "Reach 120 BPM in sixteenth notes with zero forearm tension"
        ],
        prerequisites: [
          "G4.2.1"
        ],
        detailedTheory: "3-Note-Per-String (3NPS) scales standardize the fretboard: every string contains exactly 3 notes. This mathematical symmetry allows picking hands to develop automatic picking patterns (Down-Up-Down on string 1, Up-Down-Up on string 2). Picking speed is not muscular strain; it is micro-movement efficiency and left-right hand synchronization.",
        importantConcepts: [
          {
            term: "Hand Synchronization",
            definition: "The exact simultaneous arrival of pick strike and fretting finger contact on the string."
          },
          {
            term: "Pickslanting",
            definition: "Angling the pick slightly downward or upward so it escapes the string plane cleanly."
          }
        ],
        diagram: {
          type: "fretboard",
          title: "G Major 3-Note-Per-String Scale Shape",
          caption: "3 notes per string: Frets 3-5-7 on strings 6 & 5; Frets 4-5-7 on strings 4 & 3; Frets 5-7-8 on strings 2 & 1.",
          keyElements: [
            "Strict 3 notes per string",
            "Fingers 1-2-4 or 1-3-4",
            "Alternate picking D-U-D U-D-U"
          ],
          asciiDiagram: "e|--5--7--8--\\nB|--5--7--8--\\nG|--4--5--7--\\nD|--4--5--7--\\nA|--3--5--7--\\nE|--3--5--7--"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Fingering Symmetry",
            instruction: "Fret strings 6 and 5 using fingers 1, 2, 4 on frets 3, 5, 7.",
            mechanicalCue: "Keep fingers relaxed and spaced evenly.",
            visualFocus: "Index anchors at fret 3."
          },
          {
            stepNumber: 2,
            title: "String Crossing Pickslant",
            instruction: "Angle pick slightly upward as you cross to string 5.",
            mechanicalCue: "Pick escapes above string plane without catching.",
            visualFocus: "Minimal pick displacement (<3mm)."
          },
          {
            stepNumber: 3,
            title: "Speed Burst Drill",
            instruction: "Play 6 notes at 120 BPM in 16th notes, then rest 2 beats.",
            mechanicalCue: "Short controlled sprint; evaluate tension.",
            visualFocus: "Relax shoulders completely."
          }
        ],
        guidedExercise: {
          prompt: "Run 3NPS scale in 16th notes with metronome at 100, 110, 120 BPM.",
          targetTempoBpm: 110,
          repetitions: 6,
          audioFrequencyHz: 392.0
        },
        independentExercise: {
          prompt: "Perform 15 minutes of burst speed drills daily across all 6 strings.",
          dailyGoalMinutes: 15,
          repetitions: 8,
          targetBpm: 120
        },
        commonMistakes: [
          {
            mistake: "Picking motion too large",
            rootCause: "Using elbow flapping instead of compact wrist oscillation.",
            visualIndicator: "Pick moving more than 1 cm away from strings.",
            tactileFix: "Keep pick tip within 2mm of the string at all times."
          }
        ],
        quiz: [
          {
            id: "g4_2_2_q1",
            prompt: "What is the primary technical advantage of 3-Note-Per-String scale systems?",
            options: [
              "Predictable, symmetrical picking mechanics across every string",
              "Fewer notes to memorize",
              "No need to tune strings",
              "Plays automatically without picking"
            ],
            correctIndex: 0,
            explanation: "Every string having 3 notes creates uniform, symmetrical picking patterns."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "3NPS unlocks blazing fretboard velocity.",
            "Left-right synchronization is the secret to clean speed.",
            "You have conquered Level 4: Intermediate!"
          ],
          muscleMemoryAnchor: "Small pick motions, micro-relaxation, flawless sync."
        },
        practiceHomework: {
          dailyDrill: "Ascend and descend 3NPS scale 10 times at 120 BPM cleanly.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "G5.1.1"
        },
        instrument: "guitar",
        level: "level_4",
        chapterId: "g_ch_modes_speed",
        chapterTitle: "Chapter 10: Modal Harmony & 3-Note-Per-String Speed"
      },
    ],
  },
  {
    id: "g_ch_virtuoso",
    instrument: "guitar",
    level: "level_5",
    order: 11,
    title: "Chapter 11: Virtuoso Techniques: Sweeps, Tapping & Polyrhythms",
    subtitle: "Economy picking, sweep arpeggios, two-hand tapping, and 3:2 cross-rhythms",
    description: "Enter the realm of technical mastery: fluid 3-string and 5-string sweep arpeggios, two-hand fretboard tapping, and complex metric polyrhythms.",
    prerequisites: ["g_ch_modes_speed"],
    lessons: [
      {
        id: "G5.1.1",
        lessonNumber: "11.1",
        title: "Sweep Picking: 3-String & 5-String Major/Minor Triads",
        subtitle: "Fluid directional pick glide with fretting finger roll-off muting",
        estimatedMinutes: 24,
        sourceReference: "Guitar Level 5 (Month 12, Sweep Picking)",
        learningObjectives: [
          "Execute single continuous downward push across strings 3, 2, 1",
          "Roll fretting fingers to mute immediately after sounding each note",
          "Perform ascending and descending 5-string A Minor sweep arpeggio",
          "Synchronize turnaround hammer-on/pull-off at the top string"
        ],
        prerequisites: [
          "G4.2.2"
        ],
        detailedTheory: "Sweep picking plays arpeggios at blinding speeds by moving the pick across adjacent strings in one continuous, sweeping stroke—like a broom brushing the floor—rather than alternate picking each note. The true challenge is in the fretting hand: each finger must lift or roll immediately after sounding so that only ONE note resonates at any instant.",
        importantConcepts: [
          {
            term: "Continuous Pick Sweep",
            definition: "A single fluid rake across strings in one direction."
          },
          {
            term: "Finger Rolling Mute",
            definition: "Collapsing or lifting the fretting finger to stop string sustain immediately."
          }
        ],
        diagram: {
          type: "fretboard",
          title: "5-String A Minor Sweep Arpeggio Shape",
          caption: "Frets 12-17. Downward sweep across strings 5 to 1; pull-off at 17 to 12; upward sweep back.",
          keyElements: [
            "A-C-E triad notes",
            "Down-sweep strings 5, 4, 3, 2, 1",
            "Up-sweep strings 1, 2, 3, 4, 5"
          ],
          asciiDiagram: "e|--12h17p12--------------------\\nB|-----------13--------------13-\\nG|--------------14--------14----\\nD|-----------------14--14-------\\nA|--12---------------15---------\\nE|------------------------------"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "The 3-String Mini Sweep",
            instruction: "Sweep downward through G (fret 9), B (fret 10), high E (fret 8).",
            mechanicalCue: "Pick falls through strings using gravity.",
            visualFocus: "Pick never pauses between strings."
          },
          {
            stepNumber: 2,
            title: "Fret Hand Roll-Off",
            instruction: "Lift each fretting finger the millisecond the pick moves to the next string.",
            mechanicalCue: "Never let notes bleed into a chord strum.",
            visualFocus: "Hear crisp staccato arpeggio notes."
          },
          {
            stepNumber: 3,
            title: "The Top Turnaround",
            instruction: "Pick high E (fret 12), hammer to 17, pull off to 12, then reverse pick sweep upward.",
            mechanicalCue: "Upward sweep uses gentle wrist flexion.",
            visualFocus: "Fluid continuous loop."
          }
        ],
        guidedExercise: {
          prompt: "Perform 5-string Am sweep arpeggio at 70 BPM in triplets, accelerating to 100 BPM.",
          targetTempoBpm: 80,
          repetitions: 8,
          audioFrequencyHz: 440.0
        },
        independentExercise: {
          prompt: "Practice slow, clean sweep mechanics with zero string bleed for 20 minutes daily.",
          dailyGoalMinutes: 20,
          repetitions: 8,
          targetBpm: 90
        },
        commonMistakes: [
          {
            mistake: "Chord bleeding (ringing like a strum)",
            rootCause: "Holding chord shape down with fretting fingers.",
            visualIndicator: "Multiple notes ringing simultaneously.",
            tactileFix: "Release every finger immediately after its note sounds."
          }
        ],
        quiz: [
          {
            id: "g5_1_1_q1",
            prompt: "Why must fretting fingers roll off strings immediately during sweep picking?",
            options: [
              "To prevent notes from bleeding together into a chord strum",
              "To make the pick move faster",
              "To save guitar string wear",
              "To change tuning"
            ],
            correctIndex: 0,
            explanation: "Sweep picking requires individual arpeggiated notes, not ringing chords."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Sweep picking is one continuous picking stroke.",
            "Left-hand muting creates crisp arpeggio definition.",
            "Mastery opens neoclassical and virtuoso repertoire."
          ],
          muscleMemoryAnchor: "One pick glide; roll the fingers."
        },
        practiceHomework: {
          dailyDrill: "15 minutes clean sweep arpeggio drills at 80 BPM.",
          targetRepetitions: 15,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "G5.1.2"
        },
        instrument: "guitar",
        level: "level_5",
        chapterId: "g_ch_virtuoso",
        chapterTitle: "Chapter 11: Virtuoso Techniques: Sweeps, Tapping & Polyrhythms"
      },
      {
        id: "G5.1.2",
        lessonNumber: "11.2",
        title: "Two-Hand Fretboard Tapping & Polyrhythms (3:2, 4:3)",
        subtitle: "Piano-style tapping arpeggios and cross-rhythm metric tension",
        estimatedMinutes: 22,
        sourceReference: "Guitar Level 5 (Month 14, Tapping & Polyrhythms)",
        learningObjectives: [
          "Tap high fretboard notes cleanly with right index or middle finger",
          "Pull-off tapped note to fretted notes without loss of acoustic energy",
          "Execute extended arpeggio cascades spanning 3 octaves",
          "Perform 3 against 2 and 4 against 3 polyrhythmic tapping patterns"
        ],
        prerequisites: [
          "G5.1.1"
        ],
        detailedTheory: "Two-hand fretboard tapping turns the guitar neck into a dual-manual keyboard. The right hand taps firmly onto frets in higher registers and pulls off to fretted notes below. Layering tapping over polyrhythms (such as 3 eighth notes in the melody against 2 beats in the bass) creates hypnotic, polyphonic acoustic soundscapes.",
        importantConcepts: [
          {
            term: "Fretboard Tap",
            definition: "Striking the fretboard firmly with the right fingertip directly behind the fret wire."
          },
          {
            term: "3:2 Polyrhythm",
            definition: "3 evenly spaced notes played in the time of 2 steady beats ('Hot Cup of Tea')."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Two-Hand Tapping Sequence: Tap - Pull - Pull",
          caption: "Tap fret 12 (Right Hand) -> Pull to fret 8 (Left Pinky) -> Pull to fret 5 (Left Index)",
          keyElements: [
            "Tap fret 12",
            "Pull-off to 8",
            "Pull-off to 5",
            "Repeat continuously"
          ],
          asciiDiagram: "T(12) ===[PULL]===> P(8) ===[PULL]===> P(5) ===[HAMMER BACK TO 8]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "The Right Hand Tap",
            instruction: "Strike 12th fret high E firmly with right index finger.",
            mechanicalCue: "Hit like a dart; rebound slightly.",
            visualFocus: "Crisp attack with zero fret buzz."
          },
          {
            stepNumber: 2,
            title: "The Tapped Pull-Off",
            instruction: "Flick right index finger downward as it leaves fret 12 to pull off to fret 8.",
            mechanicalCue: "Maintain downward energy.",
            visualFocus: "Left pinky catches the note at fret 8."
          },
          {
            stepNumber: 3,
            title: "Left Hand Pull-Off",
            instruction: "Pull off from 8 to 5 with left hand.",
            mechanicalCue: "Creates a continuous rolling cascade.",
            visualFocus: "Loop: Tap-12, Pull-8, Pull-5."
          }
        ],
        guidedExercise: {
          prompt: "Perform continuous tapping arpeggio at 90 BPM in triplets.",
          targetTempoBpm: 90,
          repetitions: 8,
          audioFrequencyHz: 329.63
        },
        independentExercise: {
          prompt: "Practice two-hand tapping polyrhythm cycles for 20 minutes daily.",
          dailyGoalMinutes: 20,
          repetitions: 6,
          targetBpm: 100
        },
        commonMistakes: [
          {
            mistake: "Open strings ringing out during tapping",
            rootCause: "Unhands not damping unplayed strings.",
            visualIndicator: "Sympathetic noise mud.",
            tactileFix: "Rest right palm edge lightly over lower bass strings to mute them."
          }
        ],
        quiz: [
          {
            id: "g5_1_2_q1",
            prompt: "How do you prevent unplayed strings from ringing sympathetically during two-hand tapping?",
            options: [
              "Resting the right palm edge lightly over unplayed bass strings",
              "Playing without an amplifier",
              "Holding the guitar upside down",
              "Tapping as hard as possible"
            ],
            correctIndex: 0,
            explanation: "Right hand palm muting eliminates extraneous sympathetic noise."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Two-hand tapping expands harmonic reach across octaves.",
            "Right palm damping keeps acoustic lines pristine.",
            "Congratulations on finishing Level 5: Upper Intermediate!"
          ],
          muscleMemoryAnchor: "Tap crisp, flick down, mute the bass."
        },
        practiceHomework: {
          dailyDrill: "15 minutes tapping arpeggio cycles daily across strings 1 and 2.",
          targetRepetitions: 15,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "G6.1.1"
        },
        instrument: "guitar",
        level: "level_5",
        chapterId: "g_ch_virtuoso",
        chapterTitle: "Chapter 11: Virtuoso Techniques: Sweeps, Tapping & Polyrhythms"
      },
    ],
  },
  {
    id: "g_ch_pro_mastery",
    instrument: "guitar",
    level: "level_6",
    order: 12,
    title: "Chapter 12: Professional Concert Mastery & Studio Recording",
    subtitle: "Studio miking, Indian classical meend on guitar, and graduation recital",
    description: "Reach the pinnacle of musicianship. Master acoustic DAW studio miking, microtonal Indian classical meend bends on guitar, 2-hour concert endurance, and your Senior Graduation Recital.",
    prerequisites: ["g_ch_virtuoso"],
    lessons: [
      {
        id: "G6.1.1",
        lessonNumber: "12.1",
        title: "Studio Tracking Discipline & DAW Acoustic Miking",
        subtitle: "Small diaphragm condensers, 12th-fret positioning, and phase coherence",
        estimatedMinutes: 24,
        sourceReference: "Guitar Level 6 (Month 16, Studio Recording)",
        learningObjectives: [
          "Position stereo pair (XY or spaced pair) at 12th fret and bridge for phase-aligned acoustic tracking",
          "Control pick noise, breathing artifacts, and fret squeaks during tracking",
          "Perform double-tracked rhythm guitars with sample-accurate tightness",
          "Shape professional acoustic tone using gentle high-pass EQ and compression"
        ],
        prerequisites: [
          "G5.1.2"
        ],
        detailedTheory: "In professional studio recording, the microphone hears every detail with unforgiving transparency. Placing a condenser mic pointing at the 12th fret (where neck meets body) captures crystalline string sparkle without the boomy low-mid mud of the soundhole. Tracking tight double tracks requires microscopic rhythmic discipline.",
        importantConcepts: [
          {
            term: "12th-Fret Miking",
            definition: "Aiming a microphone at fret 12 approximately 6-8 inches away for balanced acoustic tone."
          },
          {
            term: "Double Tracking",
            definition: "Recording two separate full takes and panning them hard left and right for expansive acoustic width."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Acoustic Guitar Studio Miking Placement",
          caption: "Mic 1 aimed at 12th fret (detail); Mic 2 aimed below bridge (body resonance). Avoid pointing directly into soundhole.",
          keyElements: [
            "Mic 1: 12th fret (6-8 in)",
            "Mic 2: Bridge edge (8-10 in)",
            "Phase alignment check"
          ],
          asciiDiagram: "[Mic 1: 12th Fret] ----> (Neck Joint)  |  [Mic 2: Bridge] ----> (Lower Bout)"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Position 12th-Fret Mic",
            instruction: "Mount pencil condenser 7 inches from 12th fret, angled slightly toward bridge.",
            mechanicalCue: "Check headphones for balanced frequency response.",
            visualFocus: "Verify mic is off-axis from mouth to avoid breath noise."
          },
          {
            stepNumber: 2,
            title: "Check Input Gain",
            instruction: "Strum loudest section; adjust preamp gain to peak at -12 dBFS.",
            mechanicalCue: "Leave healthy 12dB headroom to prevent digital clipping.",
            visualFocus: "Inspect DAW meter peaks."
          },
          {
            stepNumber: 3,
            title: "Record Take 1 & 2",
            instruction: "Record full track to click track; immediately record take 2 with identical strumming dynamics.",
            mechanicalCue: "Lock right hand to the click grid.",
            visualFocus: "Zero flamming when takes play together."
          }
        ],
        guidedExercise: {
          prompt: "Record a 60-second acoustic progression to click track with -12dB headroom.",
          targetTempoBpm: 80,
          repetitions: 4,
          audioFrequencyHz: 220.0
        },
        independentExercise: {
          prompt: "Track and mix an acoustic piece with EQ and compression in your DAW.",
          dailyGoalMinutes: 30,
          repetitions: 2,
          targetBpm: 80
        },
        commonMistakes: [
          {
            mistake: "Pointing mic directly at soundhole",
            rootCause: "Assuming soundhole is where best sound comes from.",
            visualIndicator: "Recording sounds boomy, tubby, and lacks high-end clarity.",
            tactileFix: "Move mic to 12th fret where acoustic balance is natural."
          }
        ],
        quiz: [
          {
            id: "g6_1_1_q1",
            prompt: "Where is the ideal microphone position to record balanced acoustic guitar in a studio?",
            options: [
              "Aimed at the 12th fret (neck joint) from 6-8 inches away",
              "Stuffed directly inside the soundhole",
              "Behind the guitarist's head",
              "Placed on the floor"
            ],
            correctIndex: 0,
            explanation: "The 12th fret provides optimal balance of warm body and crisp string detail."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "12th-fret miking captures transparent acoustic resonance.",
            "Digital headroom prevents harsh clipping.",
            "Double tracking creates lush studio width."
          ],
          muscleMemoryAnchor: "Play to the click; silence the fret squeaks."
        },
        practiceHomework: {
          dailyDrill: "Record one pristine acoustic take daily and critique your timing.",
          targetRepetitions: 1,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "G6.1.2"
        },
        instrument: "guitar",
        level: "level_6",
        chapterId: "g_ch_pro_mastery",
        chapterTitle: "Chapter 12: Professional Concert Mastery & Studio Recording"
      },
      {
        id: "G6.1.2",
        lessonNumber: "12.2",
        title: "Microtonal Meend & Senior Graduation Recital",
        subtitle: "Indian classical glides on guitar and full concert performance",
        estimatedMinutes: 30,
        sourceReference: "Guitar Level 6 (Month 18, Graduation Performance)",
        learningObjectives: [
          "Execute continuous microtonal meend glides across 3 to 4 frets with lateral string deflection",
          "Apply Hindustani ornamentation (kan-swaras, andolan) to acoustic guitar",
          "Structure a complete 15-minute concert recital: Prelude -> Theme -> Virtuoso Solo -> Cadenza",
          "Perform with professional poise, tone control, and stage presence"
        ],
        prerequisites: [
          "G6.1.1"
        ],
        detailedTheory: "At the highest level of guitar mastery, the instrument transcends genres. By executing lateral string deflections (pulling the string sideways across the fretboard rather than pushing along frets), guitarists can produce continuous microtonal pitch bends identical to the Indian sitar or bansuri 'meend'. Your final graduation recital synthesizes all 6 levels into a virtuosic concert masterpiece.",
        importantConcepts: [
          {
            term: "Lateral Meend",
            definition: "Bending a single fretted note laterally across multiple semitones to create continuous microtonal glides."
          },
          {
            term: "Recital Architecture",
            definition: "A 4-part concert performance moving from meditative prelude to technical climax."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Senior Concert Recital Structural Map",
          caption: "Movement 1: Travis Prelude -> Movement 2: Modal Theme -> Movement 3: Sweep & Tapping Climax -> Movement 4: Indian Meend Cadenza",
          keyElements: [
            "15-minute uninterrupted arc",
            "Synthesizes Levels 1 through 6",
            "Full dynamic and emotional range"
          ],
          asciiDiagram: "[Prelude: PIMA (p)] -> [Theme: CAGED (mf)] -> [Virtuoso: Sweeps & Taps (f)] -> [Cadenza: Meend & Outro (p)]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "The Lateral Meend Glide",
            instruction: "Fret 7th fret G string (D); pull string downward toward the floor across 3 full semitones without repicking.",
            mechanicalCue: "Sustain note through forearm deflection.",
            visualFocus: "Continuous uninterrupted vocal glide."
          },
          {
            stepNumber: 2,
            title: "Assemble the 4 Movements",
            instruction: "Rehearse seamless transitions between fingerstyle intro, chord melody, and lead solos.",
            mechanicalCue: "Breathe deeply between sections.",
            visualFocus: "Total artistic focus."
          },
          {
            stepNumber: 3,
            title: "The Senior Recital Performance",
            instruction: "Perform the complete 15-minute recital from memory without stopping.",
            mechanicalCue: "Sustain physical stamina and tone.",
            visualFocus: "Full concert presence."
          }
        ],
        guidedExercise: {
          prompt: "Perform complete Senior Graduation Recital run-through without pausing.",
          targetTempoBpm: 100,
          repetitions: 1,
          audioFrequencyHz: 440.0
        },
        independentExercise: {
          prompt: "Perform recital piece daily for 30 minutes in simulated concert environment.",
          dailyGoalMinutes: 30,
          repetitions: 1,
          targetBpm: 100
        },
        commonMistakes: [
          {
            mistake: "Losing mental focus in middle section",
            rootCause: "Stamina fatigue during long unbroken pieces.",
            visualIndicator: "Minor memory lapses or tense shoulders.",
            tactileFix: "Practice deep rhythmic diaphragmatic breathing during slower movements."
          }
        ],
        quiz: [
          {
            id: "g6_1_2_q1",
            prompt: "What technique allows guitarists to emulate the continuous microtonal glides of the sitar or voice?",
            options: [
              "Lateral meend string bending across frets",
              "Playing with a plastic slide only",
              "Detuning the tuning peg while playing",
              "Using heavy reverb"
            ],
            correctIndex: 0,
            explanation: "Lateral meend pulls the string across the fretboard for seamless microtonal pitch navigation."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Microtonal meend glides connect acoustic guitar to ancient world music traditions.",
            "Concert endurance and storytelling define the professional musician.",
            "CONGRATULATIONS: You have fully mastered the VIBEX Guitar Master Curriculum!"
          ],
          muscleMemoryAnchor: "From first contact to concert mastery: the journey is complete."
        },
        practiceHomework: {
          dailyDrill: "Perform your complete Senior Recital weekly to maintain peak concert repertoire.",
          targetRepetitions: 1,
          reviewFrequency: "Weekly repertoire"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true
        },
        instrument: "guitar",
        level: "level_6",
        chapterId: "g_ch_pro_mastery",
        chapterTitle: "Chapter 12: Professional Concert Mastery & Studio Recording"
      },
    ],
  },
];
