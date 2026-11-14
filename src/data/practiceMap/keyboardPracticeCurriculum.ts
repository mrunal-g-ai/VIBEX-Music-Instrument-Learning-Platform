/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PracticeMapChapter } from '../../types/practiceMapCurriculum';

export const KEYBOARD_PRACTICE_CHAPTERS: PracticeMapChapter[] = [
  {
    id: "k_ch_posture_reading",
    instrument: "keyboard",
    level: "level_1",
    order: 1,
    title: "Chapter 1: Ergonomics, Grand Staff & Middle C",
    subtitle: "Bench height, curved ball hand shape, 12 semitones, and the grand staff",
    description: "Establish healthy biomechanics: front-half bench sitting, relaxed level wrists, dome-shaped finger posture, and rapid spatial orientation around Middle C.",
    prerequisites: [],
    lessons: [
      {
        id: "K1.1.1",
        lessonNumber: "1.1",
        title: "Piano Posture, Bench Height & Curved Fingertips",
        subtitle: "Establishing tension-free biomechanics and natural finger dome",
        estimatedMinutes: 12,
        sourceReference: "Piano Curriculum Level 1 (Week 1, Lesson 1)",
        learningObjectives: [
          "Sit on the front half of the piano bench with feet flat on the floor",
          "Adjust bench height so elbows are level with or slightly above the keybed",
          "Form the natural finger dome as if holding an invisible tennis ball",
          "Play on the firm tips of curved fingers with relaxed, flexible wrists"
        ],
        prerequisites: [],
        detailedTheory: "Piano tone begins not in the fingers, but in the back, shoulders, and core. Sitting on the front half of the bench allows your feet to support your torso, freeing your arms to float without tension. When hands rest on the keybed, fingers should curve naturally into an arch (like holding an apple), striking keys with the fleshy tip just behind the nail.",
        importantConcepts: [
          {
            term: "Front-Half Bench Rule",
            definition: "Sitting on the front third of the bench so weight is balanced between sit-bones and feet."
          },
          {
            term: "Finger Dome Arch",
            definition: "Keeping all knuckles curved convexly upward to direct arm weight through the fingertips."
          }
        ],
        diagram: {
          type: "keyboard",
          title: "Keyboard Layout & Ergonomic Seating Posture",
          caption: "Elbows level with keys (90-100 deg angle), curved fingers on white keys C-D-E-F-G.",
          keyElements: [
            "Bench height: elbows level",
            "Wrists level with forearm",
            "Curved fingers 1-2-3-4-5",
            "Middle C reference"
          ],
          asciiDiagram: "[Elbow 90°] === [Forearm Level] === [Neutral Wrist] === [Curved Finger Dome on Keys]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Position the Bench",
            instruction: "Adjust distance so your knees are just under the keyboard edge.",
            mechanicalCue: "Feet flat on floor like tree roots.",
            visualFocus: "Check spine is tall without stiffening."
          },
          {
            stepNumber: 2,
            title: "Check Elbow Height",
            instruction: "Place hands on keys; verify forearms are parallel to the floor.",
            mechanicalCue: "If elbows droop below keys, raise the bench.",
            visualFocus: "Elbows slightly ahead of torso."
          },
          {
            stepNumber: 3,
            title: "The Ball Drop",
            instruction: "Rest hand on knee, curve fingers like holding an orange, lift gently to keys.",
            mechanicalCue: "Zero collapsed knuckles.",
            visualFocus: "Thumb plays on lateral edge."
          }
        ],
        guidedExercise: {
          prompt: "Hold curved hand shape on white keys for 10 seconds, drop arms, reset 5 times.",
          targetTempoBpm: 60,
          repetitions: 5,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice posture resets before every practice session for 5 minutes daily.",
          dailyGoalMinutes: 10,
          repetitions: 5,
          targetBpm: 60
        },
        commonMistakes: [
          {
            mistake: "Collapsing middle knuckles",
            rootCause: "Pushing down from finger joints rather than transferring arm weight.",
            visualIndicator: "Knuckles caving inward (concave).",
            tactileFix: "Gently tap the knuckles from beneath until they arch up into a strong dome."
          }
        ],
        quiz: [
          {
            id: "k1_1_1_q1",
            prompt: "How should fingers be shaped when playing acoustic or digital piano keys?",
            options: [
              "Curved naturally like holding a small ball",
              "Completely flat and stiff",
              "Bent backwards at the knuckles",
              "Locked straight out"
            ],
            correctIndex: 0,
            explanation: "A natural curved dome channels arm weight cleanly and prevents repetitive strain injuries."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Sit on the front half of the bench with feet flat.",
            "Forearms should be level with the keyboard.",
            "Curved fingertips provide power and agility with zero strain."
          ],
          muscleMemoryAnchor: "Tall spine, floating elbows, curved dome."
        },
        practiceHomework: {
          dailyDrill: "Perform 5 posture and hand-dome resets before every playing session.",
          targetRepetitions: 5,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K1.1.2"
        },
        instrument: "keyboard",
        level: "level_1",
        chapterId: "k_ch_posture_reading",
        chapterTitle: "Chapter 1: Ergonomics, Grand Staff & Middle C"
      },
      {
        id: "K1.1.2",
        lessonNumber: "1.2",
        title: "The 12 Semitones & Finding Middle C",
        subtitle: "Two-black-key and three-black-key visual landmarks",
        estimatedMinutes: 14,
        sourceReference: "Piano Curriculum Level 1 (Week 1, Lesson 2)",
        learningObjectives: [
          "Identify the alternating groups of 2 black keys and 3 black keys across the keyboard",
          "Locate any C key immediately to the left of the 2-black-key group",
          "Identify Middle C (C4) at the physical center of the 88-key piano",
          "Name the white keys in ascending musical order: A, B, C, D, E, F, G"
        ],
        prerequisites: [
          "K1.1.1"
        ],
        detailedTheory: "A standard piano keyboard has 88 keys representing 12 repeating semitones. Rather than counting from the edge, pianists orient themselves using the black key groups. The black keys appear in repeating clusters of TWO and THREE. The white key immediately to the left of ANY two-black-key cluster is always C. Middle C (C4, ~261.6 Hz) is the central landmark bridging treble and bass registers.",
        importantConcepts: [
          {
            term: "Two-Black-Key Rule",
            definition: "C is always found directly to the left of the group of two black keys (C# and D#)."
          },
          {
            term: "Middle C (C4)",
            definition: "The central C key on the keyboard, located directly beneath the manufacturer logo."
          }
        ],
        diagram: {
          type: "keyboard",
          title: "Piano Keybed: 2-Black and 3-Black Clusters & Middle C",
          caption: "White keys A-B-C-D-E-F-G. Two black keys enclose D; three black keys enclose G & A.",
          keyElements: [
            "Two Black Keys: C# D#",
            "Three Black Keys: F# G# A#",
            "C is left of 2 black keys",
            "Middle C (C4) at center"
          ],
          asciiDiagram: "  |# #|   |# # #|   |# #|\\n|_|_|_|_|_|_|_|_|_|_|_|_|\\n C D E F G A B C D E F G"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Scan the Black Keys",
            instruction: "Run your index finger across the black keys, noticing the repeating pattern: 2, 3, 2, 3.",
            mechanicalCue: "Feel the spatial gaps between groups.",
            visualFocus: "Look for the 2-black-key pairs."
          },
          {
            stepNumber: 2,
            title: "Find All C's",
            instruction: "Press every C key from lowest to highest using right thumb or index.",
            mechanicalCue: "Check the note is just left of the two black keys.",
            visualFocus: "Hear the octave jumps ascending."
          },
          {
            stepNumber: 3,
            title: "Lock in Middle C",
            instruction: "Sit at the center of the piano; find Middle C directly in line with your belly button.",
            mechanicalCue: "Press with right thumb (Finger 1); listen to the 261.63 Hz pitch.",
            visualFocus: "Note its location relative to the piano logo."
          }
        ],
        guidedExercise: {
          prompt: "Touch Middle C, then jump an octave up to C5, then down to C3 in steady quarter notes at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Blindfold drill: close your eyes, find the 2-black-key cluster by feel, and press Middle C cleanly 10 times.",
          dailyGoalMinutes: 10,
          repetitions: 10,
          targetBpm: 60
        },
        commonMistakes: [
          {
            mistake: "Confusing C with F",
            rootCause: "Looking at the group of 3 black keys instead of 2.",
            visualIndicator: "Pressing F instead of C.",
            tactileFix: "Always count the black keys first: 2 black keys = C on the left; 3 black keys = F on the left."
          }
        ],
        quiz: [
          {
            id: "k1_1_2_q1",
            prompt: "Where is the note 'C' always located on a keyboard?",
            options: [
              "Immediately to the left of any group of 2 black keys",
              "Directly between 3 black keys",
              "Immediately to the right of 3 black keys",
              "Only at the very bottom end of the piano"
            ],
            correctIndex: 0,
            explanation: "C is universally located immediately to the left of the two-black-key cluster."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Black keys group in alternating clusters of 2 and 3.",
            "C is always directly to the left of the 2-black-key cluster.",
            "Middle C is your central home base across all reading and repertoire."
          ],
          muscleMemoryAnchor: "Two black keys, drop down left: Middle C."
        },
        practiceHomework: {
          dailyDrill: "Find and play all 8 C's on the keyboard in under 15 seconds.",
          targetRepetitions: 5,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K1.1.3"
        },
        instrument: "keyboard",
        level: "level_1",
        chapterId: "k_ch_posture_reading",
        chapterTitle: "Chapter 1: Ergonomics, Grand Staff & Middle C"
      },
      {
        id: "K1.1.3",
        lessonNumber: "1.3",
        title: "The Grand Staff: Treble & Bass Clefs",
        subtitle: "Bridging Right Hand (G Clef) and Left Hand (F Clef) across Middle C",
        estimatedMinutes: 16,
        sourceReference: "Piano Curriculum Level 1 (Week 2, Grand Staff)",
        learningObjectives: [
          "Understand how the Treble Clef (G) and Bass Clef (F) join with a brace into the Grand Staff",
          "Read Treble clef lines (E-G-B-D-F) and spaces (F-A-C-E)",
          "Read Bass clef lines (G-B-D-F-A) and spaces (A-C-E-G)",
          "Locate Middle C on its dedicated ledger line between both clefs"
        ],
        prerequisites: [
          "K1.1.2"
        ],
        detailedTheory: "Keyboard music is written on the Grand Staff, combining the Treble Clef (typically played by the right hand) and the Bass Clef (left hand). Middle C sits on an invisible ledger line exactly halfway between both staves. Mnemonics simplify reading: Treble lines are 'Every Good Boy Does Fine' (E-G-B-D-F) and spaces spell 'F-A-C-E'. Bass lines are 'Good Boys Do Fine Always' (G-B-D-F-A) and spaces are 'All Cows Eat Grass' (A-C-E-G).",
        importantConcepts: [
          {
            term: "Grand Staff",
            definition: "The pairing of Treble and Bass staves joined by a vertical line and curly brace."
          },
          {
            term: "Ledger Line",
            definition: "A short horizontal line used to extend the staff above or below its five primary lines."
          }
        ],
        diagram: {
          type: "notation",
          title: "Grand Staff & Middle C Ledger Line",
          caption: "Treble Staff (upper) + Bass Staff (lower) connected by Middle C on ledger line.",
          keyElements: [
            "Treble Clef G-line",
            "Bass Clef F-line",
            "Middle C ledger line",
            "Brace on left"
          ],
          asciiDiagram: "TREBLE: [E-G-B-D-F] lines | [F-A-C-E] spaces\\n====== Middle C (Ledger Line) ======\\nBASS:   [G-B-D-F-A] lines | [A-C-E-G] spaces"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Trace the Treble Clef",
            instruction: "Notice the Treble spiral circles the 2nd line up: the note G4.",
            mechanicalCue: "Right hand rests over Middle C to G4.",
            visualFocus: "Connect notation to keys."
          },
          {
            stepNumber: 2,
            title: "Trace the Bass Clef",
            instruction: "Notice the two dots of the Bass clef sandwich the 4th line up: the note F3.",
            mechanicalCue: "Left hand rests over F3 to Middle C.",
            visualFocus: "Locate F3 on the piano."
          },
          {
            stepNumber: 3,
            title: "Identify Middle C",
            instruction: "Find Middle C written with a line through its center between the staves.",
            mechanicalCue: "Can be played with right thumb or left thumb.",
            visualFocus: "Center of Grand Staff."
          }
        ],
        guidedExercise: {
          prompt: "Say and play Treble spaces F-A-C-E ascending, then Bass spaces A-C-E-G at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 6,
          audioFrequencyHz: 349.23
        },
        independentExercise: {
          prompt: "Flashcard note identification: identify 20 random grand staff notes daily in under 2 minutes.",
          dailyGoalMinutes: 10,
          repetitions: 4,
          targetBpm: 60
        },
        commonMistakes: [
          {
            mistake: "Mixing up Treble and Bass spaces",
            rootCause: "Using Treble mnemonics on the Bass staff.",
            visualIndicator: "Playing E instead of G in bass.",
            tactileFix: "Always check the clef symbol on the far left before reading the note."
          }
        ],
        quiz: [
          {
            id: "k1_1_3_q1",
            prompt: "What are the four notes that occupy the spaces of the Treble Clef from bottom to top?",
            options: [
              "F - A - C - E",
              "A - C - E - G",
              "E - G - B - D",
              "G - B - D - F"
            ],
            correctIndex: 0,
            explanation: "The spaces of the Treble Clef spell the word FACE."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "The Grand Staff unites treble (RH) and bass (LH) registers.",
            "Middle C bridges both staves on its own ledger line.",
            "FACE for treble spaces; All Cows Eat Grass for bass spaces."
          ],
          muscleMemoryAnchor: "Right hand reaches up (Treble); left hand grounds deep (Bass)."
        },
        practiceHomework: {
          dailyDrill: "Read and play 10 grand staff flashcards daily without hesitating.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K1.2.1"
        },
        instrument: "keyboard",
        level: "level_1",
        chapterId: "k_ch_posture_reading",
        chapterTitle: "Chapter 1: Ergonomics, Grand Staff & Middle C"
      },
    ],
  },
  {
    id: "k_ch_five_finger",
    instrument: "keyboard",
    level: "level_1",
    order: 2,
    title: "Chapter 2: Five-Finger Patterns & Hand Independence",
    subtitle: "C Major five-finger position, finger numbers 1-5, and contrary motion",
    description: "Establish finger independence with standard numbering (1=Thumb to 5=Pinky), drill C-D-E-F-G 5-finger patterns, and master contrary motion.",
    prerequisites: ["k_ch_posture_reading"],
    lessons: [
      {
        id: "K1.2.1",
        lessonNumber: "2.1",
        title: "Right Hand C Major Five-Finger Drill",
        subtitle: "Finger numbering 1-2-3-4-5 across C4-D4-E4-F4-G4",
        estimatedMinutes: 15,
        sourceReference: "Piano Curriculum Level 1 (Week 3, Five-Finger)",
        learningObjectives: [
          "Assign Right Hand: Thumb (1) on C, Index (2) on D, Middle (3) on E, Ring (4) on F, Pinky (5) on G",
          "Play 1-2-3-4-5 ascending and 5-4-3-2-1 descending with smooth legato touch",
          "Maintain independent finger lift without collapsing unused fingers",
          "Keep tone and acoustic volume identical across all 5 fingers"
        ],
        prerequisites: [
          "K1.1.3"
        ],
        detailedTheory: "In piano pedagogy, fingers are universally numbered: 1 = Thumb, 2 = Index, 3 = Middle, 4 = Ring, 5 = Pinky (identical on both hands). The C Major five-finger pattern places one curved finger over each white key from C to G. The primary anatomical hurdle is the weaker 4th finger (ring), which shares a tendon with finger 3; maintaining independent curvature without straining builds foundational agility.",
        importantConcepts: [
          {
            term: "Finger Numbering (1-5)",
            definition: "1=Thumb, 2=Index, 3=Middle, 4=Ring, 5=Pinky for both hands."
          },
          {
            term: "Legato Touch",
            definition: "Smooth, connected playing where each note releases the precise instant the next note sounds."
          }
        ],
        diagram: {
          type: "keyboard",
          title: "Right Hand C Major Five-Finger Position",
          caption: "1 on C4, 2 on D4, 3 on E4, 4 on F4, 5 on G4.",
          keyElements: [
            "Thumb 1: Middle C",
            "Index 2: D",
            "Middle 3: E",
            "Ring 4: F",
            "Pinky 5: G"
          ],
          asciiDiagram: "Keys:   [ C ] [ D ] [ E ] [ F ] [ G ]\\nRH:      (1)   (2)   (3)   (4)   (5)"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Place Hand in Dome",
            instruction: "Rest RH fingers 1 through 5 on keys C4, D4, E4, F4, G4.",
            mechanicalCue: "All fingertips rest lightly on the keys.",
            visualFocus: "Wrist floats level with keyboard."
          },
          {
            stepNumber: 2,
            title: "Ascend Legato",
            instruction: "Press 1 (C), then 2 (D) as 1 releases; continue 3, 4, 5.",
            mechanicalCue: "Transfer weight smoothly like walking from foot to foot.",
            visualFocus: "Ensure finger 4 strikes with curved tip."
          },
          {
            stepNumber: 3,
            title: "Descend Evenly",
            instruction: "Reverse: 5 (G) -> 4 (F) -> 3 (E) -> 2 (D) -> 1 (C).",
            mechanicalCue: "Equal acoustic volume on all notes.",
            visualFocus: "Watch for lazy thumb slapping."
          }
        ],
        guidedExercise: {
          prompt: "Play RH 1-2-3-4-5-4-3-2-1 in steady quarter notes at 60 BPM with metronome.",
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice 5-finger pattern at 60, 72, and 84 BPM for 15 minutes daily.",
          dailyGoalMinutes: 15,
          repetitions: 10,
          targetBpm: 72
        },
        commonMistakes: [
          {
            mistake: "Finger 4 collapsing flat",
            rootCause: "Shared extensor tendon weakness.",
            visualIndicator: "Ring finger flattening like a pancake on F.",
            tactileFix: "Slow the tempo down; focus strictly on keeping the ring finger knuckle rounded."
          }
        ],
        quiz: [
          {
            id: "k1_2_1_q1",
            prompt: "In standard piano fingering notation, which finger does number '4' represent?",
            options: [
              "Ring finger",
              "Index finger",
              "Thumb",
              "Pinky finger"
            ],
            correctIndex: 0,
            explanation: "1=Thumb, 2=Index, 3=Middle, 4=Ring, 5=Pinky."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Fingers are numbered 1 (thumb) to 5 (pinky) on both hands.",
            "Transfer arm weight smoothly from finger to finger for clean legato.",
            "Keep the ring finger knuckle curved to build anatomical independence."
          ],
          muscleMemoryAnchor: "1-2-3-4-5: transfer the weight, curve the dome."
        },
        practiceHomework: {
          dailyDrill: "Run RH 5-finger drill 10 times at 72 BPM without collapsing any knuckles.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K1.2.2"
        },
        instrument: "keyboard",
        level: "level_1",
        chapterId: "k_ch_five_finger",
        chapterTitle: "Chapter 2: Five-Finger Patterns & Hand Independence"
      },
      {
        id: "K1.2.2",
        lessonNumber: "2.2",
        title: "Left Hand Bass Five-Finger Pattern & Contrary Motion",
        subtitle: "LH Pinky (5) on C3 up to Thumb (1) on G3, and mirrored contrary motion",
        estimatedMinutes: 16,
        sourceReference: "Piano Curriculum Level 1 (Week 4, Left Hand)",
        learningObjectives: [
          "Assign Left Hand: Pinky (5) on C3, Ring (4) on D3, Middle (3) on E3, Index (2) on F3, Thumb (1) on G3",
          "Play LH 5-4-3-2-1 ascending and 1-2-3-4-5 descending with equal dynamic control",
          "Execute contrary motion with both hands starting on Middle C (RH ascends while LH descends)",
          "Maintain absolute rhythmic synchronization between both hands"
        ],
        prerequisites: [
          "K1.2.1"
        ],
        detailedTheory: "Because the human hands are mirror images of each other, Left Hand fingering is inverted: Pinky (5) plays the lowest note C3, and Thumb (1) plays the highest note G3. Playing in 'contrary motion' (both thumbs starting on Middle C and expanding outward: 1-2-3-4-5 simultaneously) is neurologically natural because identical finger muscles fire in both hands at the same time.",
        importantConcepts: [
          {
            term: "Inverted Hand Geometry",
            definition: "LH pinky (5) is lowest note; RH thumb (1) is lowest note in 5-finger positions."
          },
          {
            term: "Contrary Motion",
            definition: "Both hands moving in opposite directions simultaneously, creating symmetrical neurological firing."
          }
        ],
        diagram: {
          type: "keyboard",
          title: "Contrary Motion from Middle C",
          caption: "Both thumbs (1) on Middle C. RH moves right (1-2-3-4-5); LH moves left (1-2-3-4-5).",
          keyElements: [
            "Both thumbs on C4",
            "Mirrored movement outward",
            "Identical fingers fire together"
          ],
          asciiDiagram: "LH: (5)<--(4)<--(3)<--(2)<--(1 Middle C 1)--> (2)-->(3)-->(4)-->(5) :RH"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Place LH on C3-G3",
            instruction: "Rest LH pinky on C3, ring on D3, middle on E3, index on F3, thumb on G3.",
            mechanicalCue: "Curved dome matching RH.",
            visualFocus: "Level wrist."
          },
          {
            stepNumber: 2,
            title: "Play LH Ascending",
            instruction: "Play 5 (C) -> 4 (D) -> 3 (E) -> 2 (F) -> 1 (G).",
            mechanicalCue: "Firm pinky tip.",
            visualFocus: "Hear deep bass resonance."
          },
          {
            stepNumber: 3,
            title: "Play Contrary Motion",
            instruction: "Place both thumbs on Middle C. Play 1-2-3-4-5 outward, then 5-4-3-2-1 inward.",
            mechanicalCue: "Feel identical finger muscles fire together.",
            visualFocus: "Both hands move symmetrically."
          }
        ],
        guidedExercise: {
          prompt: "Play contrary motion 1-2-3-4-5-4-3-2-1 at 60 BPM with metronome.",
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice LH isolation and contrary motion for 15 minutes daily.",
          dailyGoalMinutes: 15,
          repetitions: 8,
          targetBpm: 72
        },
        commonMistakes: [
          {
            mistake: "LH lagging behind RH",
            rootCause: "Non-dominant left hand weaker in finger independence.",
            visualIndicator: "RH notes landing slightly before LH notes.",
            tactileFix: "Practice LH alone with louder dynamic (forte) before combining."
          }
        ],
        quiz: [
          {
            id: "k1_2_2_q1",
            prompt: "In Left Hand C Major five-finger position (C3 to G3), which finger plays the lowest note C3?",
            options: [
              "Pinky finger (Finger 5)",
              "Thumb (Finger 1)",
              "Middle finger (Finger 3)",
              "Index finger (Finger 2)"
            ],
            correctIndex: 0,
            explanation: "Because left hand is inverted, Finger 5 (pinky) sits on the lowest note C."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "LH fingering mirrors RH: Pinky (5) on C3, Thumb (1) on G3.",
            "Contrary motion leverages neurological symmetry for early hand coordination.",
            "Congratulations: You have completed Level 1: Absolute Beginner!"
          ],
          muscleMemoryAnchor: "Thumbs together, fingers expand outward."
        },
        practiceHomework: {
          dailyDrill: "10 minutes of contrary motion drill daily at 72 BPM.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K2.1.1"
        },
        instrument: "keyboard",
        level: "level_1",
        chapterId: "k_ch_five_finger",
        chapterTitle: "Chapter 2: Five-Finger Patterns & Hand Independence"
      },
    ],
  },
  {
    id: "k_ch_hands_together",
    instrument: "keyboard",
    level: "level_2",
    order: 3,
    title: "Chapter 3: Hands Together Coordination & Dynamics",
    subtitle: "LH drone bass, Alberti bass, and dynamic shading (piano to forte)",
    description: "Bridge the bimanual divide: learn to hold sustained bass chords with the left hand while articulating fluid melodies with the right, and introduce Alberti bass patterns.",
    prerequisites: ["k_ch_five_finger"],
    lessons: [
      {
        id: "K2.1.1",
        lessonNumber: "3.1",
        title: "LH Drone Bass & RH Melodic Articulation",
        subtitle: "Decoupling sustained left-hand intervals from moving right-hand lines",
        estimatedMinutes: 18,
        sourceReference: "Piano Curriculum Level 2 (Month 2, Hands Together)",
        learningObjectives: [
          "Hold a sustained C-G 5th drone in LH for 4 full beats",
          "Play moving quarter-note and 8th-note melodies in RH over the sustained LH",
          "Prevent the right hand from releasing prematurely when LH chords strike",
          "Perform Ode to Joy theme with hands together at 65 BPM"
        ],
        prerequisites: [
          "K1.2.2"
        ],
        detailedTheory: "Playing hands together requires independent motor control. When the brain initiates a strike with one hand, mirror neurons naturally try to strike with the other. By practicing 'statue and dancer' exercises—where the left hand remains frozen like a statue holding an open fifth (C-G) while the right hand dances freely through melodic lines—you break cross-hand sympathetic tension.",
        importantConcepts: [
          {
            term: "Statue & Dancer Principle",
            definition: "Holding one hand completely stationary while the other articulates dynamic phrases."
          },
          {
            term: "Open Fifth Drone",
            definition: "Root and 5th (C and G) played simultaneously to provide harmonic grounding."
          }
        ],
        diagram: {
          type: "keyboard",
          title: "LH Open 5th Drone (C-G) & RH Melody Range (C-D-E-F-G)",
          caption: "LH fingers 5 & 1 hold C3 & G3; RH plays melody notes 1-2-3-4-5.",
          keyElements: [
            "LH: 5 on C3, 1 on G3",
            "RH: Free melodic movement",
            "Sustained vs articulated touch"
          ],
          asciiDiagram: "LH: [C3 - - G3] (Hold for 4 beats)\\nRH: [E4 - E4 - F4 - G4] (Moving quarters)"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Play LH Drone",
            instruction: "Press C3 with finger 5 and G3 with finger 1; count 1-2-3-4 out loud.",
            mechanicalCue: "Drop arm weight into keys and relax wrists.",
            visualFocus: "LH stays motionless on keys."
          },
          {
            stepNumber: 2,
            title: "Tap RH on Knee",
            instruction: "While holding LH drone, tap the melody rhythm on your right knee.",
            mechanicalCue: "Isolate the mental signal before touching keys.",
            visualFocus: "Listen to independent rhythm."
          },
          {
            stepNumber: 3,
            title: "Hands Together Integration",
            instruction: "Play RH melody on keys while LH holds the 4-beat drone.",
            mechanicalCue: "Keep RH light; do not stomp keys.",
            visualFocus: "Both hands relax at measure bar."
          }
        ],
        guidedExercise: {
          prompt: "Play Ode to Joy 4-measure phrase hands together at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 6,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice hands-together coordination drills for 15 minutes daily.",
          dailyGoalMinutes: 15,
          repetitions: 8,
          targetBpm: 65
        },
        commonMistakes: [
          {
            mistake: "LH lifts when RH moves",
            rootCause: "Inability to maintain sustained finger weight while another hand moves.",
            visualIndicator: "LH popping off the keys on beat 2.",
            tactileFix: "Keep LH glued down with gentle arm deadweight."
          }
        ],
        quiz: [
          {
            id: "k2_1_1_q1",
            prompt: "What is the secret to preventing the left hand from lifting when the right hand plays a melody?",
            options: [
              "Resting arm weight into the keys like a relaxed anchor",
              "Squeezing the fingers as hard as possible",
              "Playing without a metronome",
              "Looking away from the piano"
            ],
            correctIndex: 0,
            explanation: "Relaxed arm weight anchors sustained notes without requiring active muscular tension."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Hand independence is learned by contrasting stillness with motion.",
            "LH drone chords establish the harmonic bed.",
            "Playing hands together marks a major milestone in your piano journey."
          ],
          muscleMemoryAnchor: "Left hand holds still; right hand sings."
        },
        practiceHomework: {
          dailyDrill: "Play Ode to Joy hands together 10 times daily with zero hesitations.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K2.1.2"
        },
        instrument: "keyboard",
        level: "level_2",
        chapterId: "k_ch_hands_together",
        chapterTitle: "Chapter 3: Hands Together Coordination & Dynamics"
      },
      {
        id: "K2.1.2",
        lessonNumber: "3.2",
        title: "Alberti Bass & Dynamic Shading (p to f)",
        subtitle: "Classical broken chord accompaniment (Lowest - Highest - Middle - Highest)",
        estimatedMinutes: 18,
        sourceReference: "Piano Curriculum Level 2 (Month 2, Alberti Bass)",
        learningObjectives: [
          "Execute the classical Alberti Bass pattern: Bottom - Top - Middle - Top (5-1-3-1)",
          "Keep Alberti bass quiet (piano / mezzo-piano) beneath a singing RH melody (forte)",
          "Use gentle forearm rocking (pronation/supination) to power the bass pattern",
          "Apply Alberti bass to Mozart Sonatina themes"
        ],
        prerequisites: [
          "K2.1.1"
        ],
        detailedTheory: "Popularized by classical composer Domenico Alberti, the Alberti Bass breaks a triad into an undulating rolling pattern: Bottom - Top - Middle - Top (in C Major: C - G - E - G, fingers 5 - 1 - 3 - 1). Rather than pressing with individual finger muscles, power comes from a subtle rotary motion of the forearm. The left hand must remain quiet (piano) so the right-hand melody can soar above it.",
        importantConcepts: [
          {
            term: "Alberti Bass",
            definition: "An accompaniment figure where notes of a chord are played: Lowest, Highest, Middle, Highest."
          },
          {
            term: "Forearm Rotation",
            definition: "Rocking the forearm slightly side-to-side to articulate notes effortlessly."
          }
        ],
        diagram: {
          type: "keyboard",
          title: "Alberti Bass Pattern in C Major (5-1-3-1)",
          caption: "Pinky (5) on C -> Thumb (1) on G -> Middle (3) on E -> Thumb (1) on G.",
          keyElements: [
            "C3 (5) = Beat 1",
            "G3 (1) = Beat 1 &",
            "E3 (3) = Beat 2",
            "G3 (1) = Beat 2 &"
          ],
          asciiDiagram: "LH Sequence: [C (5)] -> [G (1)] -> [E (3)] -> [G (1)]  (Continuous 8th notes)"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Isolate LH Rotary Motion",
            instruction: "Rock forearm left to play C (5), then right to play G (1).",
            mechanicalCue: "Motion is like turning a lightbulb.",
            visualFocus: "Fingers stay relaxed on keys."
          },
          {
            stepNumber: 2,
            title: "Insert the Middle Note",
            instruction: "Add E (3) between G strokes: 5 - 1 - 3 - 1.",
            mechanicalCue: "Gentle rocking motion.",
            visualFocus: "Even dynamic flow."
          },
          {
            stepNumber: 3,
            title: "Balance the Dynamics",
            instruction: "Play LH at whisper volume (piano); bring RH melody out with rich singing tone (forte).",
            mechanicalCue: "Heavy RH arm; featherweight LH.",
            visualFocus: "Clear voice separation."
          }
        ],
        guidedExercise: {
          prompt: "Play C Major Alberti Bass loop in continuous 8th notes at 70 BPM.",
          targetTempoBpm: 70,
          repetitions: 8,
          audioFrequencyHz: 130.81
        },
        independentExercise: {
          prompt: "Practice Alberti bass with RH 5-finger scale melodies for 15 minutes daily.",
          dailyGoalMinutes: 15,
          repetitions: 6,
          targetBpm: 75
        },
        commonMistakes: [
          {
            mistake: "Alberti bass drowning out the melody",
            rootCause: "Equal arm weight in both hands.",
            visualIndicator: "Both hands playing at fortissimo volume.",
            tactileFix: "Make LH feel like it is floating on clouds; transfer weight only to RH."
          }
        ],
        quiz: [
          {
            id: "k2_1_2_q1",
            prompt: "What is the standard note order of an Alberti Bass pattern on a 3-note triad?",
            options: [
              "Lowest - Highest - Middle - Highest",
              "Lowest - Middle - Highest - Middle",
              "Highest - Middle - Lowest - Middle",
              "All 3 notes played simultaneously"
            ],
            correctIndex: 0,
            explanation: "Alberti bass follows the formula: Lowest - Highest - Middle - Highest (5-1-3-1)."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Alberti bass provides flowing harmonic motion for classical repertoire.",
            "Forearm rotation eliminates finger fatigue.",
            "Voicing: keep bass quiet so melody sings clearly."
          ],
          muscleMemoryAnchor: "Low, High, Middle, High: smooth rocking motion."
        },
        practiceHomework: {
          dailyDrill: "10 minutes of Alberti bass loops daily with metronome.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K2.2.1"
        },
        instrument: "keyboard",
        level: "level_2",
        chapterId: "k_ch_hands_together",
        chapterTitle: "Chapter 3: Hands Together Coordination & Dynamics"
      },
    ],
  },
  {
    id: "k_ch_scales_triads",
    instrument: "keyboard",
    level: "level_2",
    order: 4,
    title: "Chapter 4: 1-Octave Scales, Thumb-Under & Triads",
    subtitle: "The thumb-under crossing (1-2-3-1-2-3-4-5) and primary chords (I, IV, V)",
    description: "Break out of 5-finger positions. Master the fundamental thumb-under technique for 1-octave C, G, and F Major scales, and construct primary triads I, IV, and V with chord inversions.",
    prerequisites: ["k_ch_hands_together"],
    lessons: [
      {
        id: "K2.2.1",
        lessonNumber: "4.1",
        title: "C Major 1-Octave Scale: The Thumb-Under Technique",
        subtitle: "Right Hand 1-2-3-1-2-3-4-5 and Left Hand 5-4-3-2-1-3-2-1 crossing",
        estimatedMinutes: 20,
        sourceReference: "Piano Curriculum Level 2 (Month 3, Scales)",
        learningObjectives: [
          "Execute the thumb-under crossing: passing finger 1 smoothly under finger 3 after E4 to strike F4",
          "Execute the finger-over crossing: passing finger 3 over thumb when descending",
          "Play full 1-octave C Major scale ascending and descending without arm jerking",
          "Maintain absolute legato connection and uniform volume across the crossing"
        ],
        prerequisites: [
          "K2.1.2"
        ],
        detailedTheory: "A piano keyboard has 88 keys, but human hands have only 5 fingers. The genius mechanism that allows pianists to travel seamlessly across the keyboard is the 'Thumb-Under' (passaggio) technique. In the C Major scale, the right hand plays 1(C)-2(D)-3(E). As finger 3 strikes, the thumb glides underneath the palm to strike F4, releasing the hand to finish 2(G)-3(A)-4(B)-5(C).",
        importantConcepts: [
          {
            term: "Thumb-Under Crossing",
            definition: "Tucking the thumb horizontally beneath the palm to reach the next key while finger 3 is pressed."
          },
          {
            term: "Passaggio Alignment",
            definition: "Keeping the wrist supple and level during the crossing without twisting the elbow outward."
          }
        ],
        diagram: {
          type: "keyboard",
          title: "Right Hand C Major 1-Octave Scale Fingering",
          caption: "C(1)-D(2)-E(3) -> [THUMB CROSSES UNDER TO F] -> F(1)-G(2)-A(3)-B(4)-C(5)",
          keyElements: [
            "1-2-3 on C-D-E",
            "Thumb tucks under 3 to F",
            "1-2-3-4-5 on F-G-A-B-C",
            "Descending: 3 crosses over 1"
          ],
          asciiDiagram: "C(1) - D(2) - E(3) ===[THUMB UNDER]===> F(1) - G(2) - A(3) - B(4) - C(5)"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "The Thumb Tuck Prep",
            instruction: "Hold finger 3 on E4; glide thumb back and forth underneath palm to touch F4 silently.",
            mechanicalCue: "Thumb moves from its large base joint near the wrist.",
            visualFocus: "Wrist remains level; zero elbow flapping."
          },
          {
            stepNumber: 2,
            title: "Ascend C to C",
            instruction: "Play C(1)-D(2)-E(3), tuck thumb under to strike F(1), then continue G(2)-A(3)-B(4)-C(5).",
            mechanicalCue: "Seamless transfer of arm weight onto F.",
            visualFocus: "Check no bump or accent on F."
          },
          {
            stepNumber: 3,
            title: "Descend with 3-Over",
            instruction: "Descend C(5)-B(4)-A(3)-G(2)-F(1); cross finger 3 over thumb to strike E(3), finish D(2)-C(1).",
            mechanicalCue: "Curved finger 3 steps cleanly over thumb.",
            visualFocus: "Hand realigns smoothly."
          }
        ],
        guidedExercise: {
          prompt: "Play RH C Major 1-octave scale ascending and descending at 60 BPM in quarter notes.",
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice C Major scale daily with metronome at 60, 72, 84, and 96 BPM for 15 minutes.",
          dailyGoalMinutes: 15,
          repetitions: 10,
          targetBpm: 84
        },
        commonMistakes: [
          {
            mistake: "Elbow wings outward during crossing",
            rootCause: "Trying to move thumb by twisting the entire arm.",
            visualIndicator: "Right elbow flaring out like a chicken wing.",
            tactileFix: "Keep the elbow relaxed at your side; move the thumb from its base joint."
          }
        ],
        quiz: [
          {
            id: "k2_2_1_q1",
            prompt: "In the Right Hand C Major scale, after which finger does the thumb cross underneath to strike F?",
            options: [
              "After Finger 3 (Middle finger)",
              "After Finger 5 (Pinky)",
              "After Finger 2 (Index)",
              "After Finger 4 (Ring)"
            ],
            correctIndex: 0,
            explanation: "The thumb crosses under finger 3 (on E) to reach F."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Thumb-under is the cornerstone of keyboard scale technique.",
            "Tuck thumb from the base joint without twisting the elbow.",
            "Equal volume across the crossing creates seamless, professional legato."
          ],
          muscleMemoryAnchor: "1-2-3, thumb glides under: seamless scale."
        },
        practiceHomework: {
          dailyDrill: "Run C Major scale 10 times daily with zero accent on the F crossing.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K2.2.2"
        },
        instrument: "keyboard",
        level: "level_2",
        chapterId: "k_ch_scales_triads",
        chapterTitle: "Chapter 4: 1-Octave Scales, Thumb-Under & Triads"
      },
      {
        id: "K2.2.2",
        lessonNumber: "4.2",
        title: "Primary Triads: I, IV, V and Chord Inversions",
        subtitle: "Harmonic pillars: Tonic (C), Subdominant (F), Dominant (G) and inversions",
        estimatedMinutes: 20,
        sourceReference: "Piano Curriculum Level 2 (Month 4, Harmony)",
        learningObjectives: [
          "Construct root position triads: C Major (C-E-G), F Major (F-A-C), G Major (G-B-D)",
          "Form 1st Inversion (E-G-C) and 2nd Inversion (G-C-E) of the C Major chord",
          "Connect I - IV - V - I progression using smooth voice leading with minimal hand jumping",
          "Accompany folk and pop melodies using primary triad chord cadences"
        ],
        prerequisites: [
          "K2.2.1"
        ],
        detailedTheory: "Virtually all tonal music is anchored by three primary chords: the Tonic (I), Subdominant (IV), and Dominant (V). In the key of C Major, these are C Major, F Major, and G Major. Rather than jumping the entire hand up and down the keyboard in root position, pianists use 'Chord Inversions' (reordering the notes). Playing I in root position (C-E-G), IV in 2nd inversion (C-F-A), and V in 1st inversion (B-D-G) requires moving fingers by only one step.",
        importantConcepts: [
          {
            term: "Voice Leading",
            definition: "Moving from one chord to the next by shifting fingers the smallest possible distance."
          },
          {
            term: "Chord Inversions",
            definition: "Root Position (Root in bass), 1st Inversion (3rd in bass), 2nd Inversion (5th in bass)."
          }
        ],
        diagram: {
          type: "keyboard",
          title: "Smooth Voice Leading: I -> IV -> V7 -> I",
          caption: "C (C-E-G) -> F (C-F-A: 2nd inv) -> G7 (B-F-G: 1st inv) -> C (C-E-G).",
          keyElements: [
            "C root: C-E-G (1-3-5)",
            "F 2nd inv: C-F-A (1-3-5 or 1-4-5)",
            "G7: B-F-G (1-4-5)",
            "Minimal hand motion"
          ],
          asciiDiagram: "C Major: [C - E - G]  --> F Major (2nd inv): [C - F - A]  --> G7: [B - F - G]  --> [C - E - G]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Play C Major Root",
            instruction: "Fret C-E-G with fingers 1-3-5 in RH.",
            mechanicalCue: "Strike all 3 notes simultaneously like a single bell.",
            visualFocus: "Fingers curved evenly."
          },
          {
            stepNumber: 2,
            title: "Pivot to F Major (2nd Inv)",
            instruction: "Keep thumb on C; expand fingers 3 and 5 up one step to F and A (fingers 1-3-5 or 1-4-5).",
            mechanicalCue: "Thumb acts as stationary pivot anchor.",
            visualFocus: "Hand shifts barely 1 inch."
          },
          {
            stepNumber: 3,
            title: "Resolve to G7 and C",
            instruction: "Shift thumb down half-step to B, fingers to F and G; then resolve back home to C Major.",
            mechanicalCue: "Hear the satisfying musical resolution.",
            visualFocus: "Smooth harmonic flow."
          }
        ],
        guidedExercise: {
          prompt: "Play I -> IV -> V -> I cadence with smooth voice leading at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice I-IV-V cadences in C Major, G Major, and F Major daily for 15 minutes.",
          dailyGoalMinutes: 15,
          repetitions: 6,
          targetBpm: 72
        },
        commonMistakes: [
          {
            mistake: "Jumping hand up and down in root position",
            rootCause: "Not utilizing inversions and common pivot notes.",
            visualIndicator: "Hand flying across keyboard creating choppy gaps.",
            tactileFix: "Keep the common note (C) anchored with the thumb."
          }
        ],
        quiz: [
          {
            id: "k2_2_2_q1",
            prompt: "What are the three primary triads (I, IV, V) in the key of C Major?",
            options: [
              "C Major, F Major, and G Major",
              "C Major, D Minor, and E Minor",
              "A Minor, D Minor, and E Major",
              "F Major, B Diminished, and C Major"
            ],
            correctIndex: 0,
            explanation: "In C Major, I is C, IV is F, and V is G."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Primary triads I, IV, and V form the harmonic backbone of music.",
            "Chord inversions enable smooth voice leading without hand jumps.",
            "Congratulations on graduating Level 2: Foundation!"
          ],
          muscleMemoryAnchor: "Pivot on the common note; glide to the chord."
        },
        practiceHomework: {
          dailyDrill: "Perform I-IV-V7-I cadences in C and G Major 5 times daily.",
          targetRepetitions: 5,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K3.1.1"
        },
        instrument: "keyboard",
        level: "level_2",
        chapterId: "k_ch_scales_triads",
        chapterTitle: "Chapter 4: 1-Octave Scales, Thumb-Under & Triads"
      },
    ],
  },
  {
    id: "k_ch_classical_foundation",
    instrument: "keyboard",
    level: "level_3",
    order: 5,
    title: "Chapter 5: Classical Foundation & Damper Pedal",
    subtitle: "Legato syncopated pedaling, Clementi Sonatina Op. 36, and Czerny velocity",
    description: "Integrate the right foot damper pedal with syncopated change timing, interpret classical Sonatina form, and build finger velocity with Czerny studies.",
    prerequisites: ["k_ch_scales_triads"],
    lessons: [
      {
        id: "K3.1.1",
        lessonNumber: "5.1",
        title: "Legato Damper Pedaling Mechanics",
        subtitle: "Syncopated foot pedal timing: Change AFTER the hands strike",
        estimatedMinutes: 18,
        sourceReference: "Piano Curriculum Level 3 (Month 5, Pedaling)",
        learningObjectives: [
          "Rest right heel firmly on floor while ball of foot controls damper pedal",
          "Execute syncopated pedaling: Up-Down pedal change immediately AFTER the new chord sounds",
          "Eliminate harmonic blurring (mud) between chord changes",
          "Apply legato pedal to a 4-chord lyrical chord progression"
        ],
        prerequisites: [
          "K2.2.2"
        ],
        detailedTheory: "The damper pedal (right pedal) lifts all dampers off the strings, allowing notes to ring freely with rich sympathetic resonance. The most common mistake is pressing the pedal at the exact same moment the fingers strike, which catches the previous chord's ringing sound and creates harmonic mud. 'Syncopated Pedaling' solves this: hands strike the new chord -> pedal goes UP to clear old sound -> pedal goes DOWN to catch the new chord.",
        importantConcepts: [
          {
            term: "Syncopated Pedaling",
            definition: "Releasing and redepressing the damper pedal an instant AFTER the new harmony is struck by the hands."
          },
          {
            term: "Heel Pivot Anchor",
            definition: "Keeping the right heel glued to the floor at all times, operating pedal purely from ankle flexion."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Syncopated Pedal Timing Sequence",
          caption: "Hand Strikes New Chord -> Foot lifts UP (clears mud) -> Foot presses DOWN (catches sound).",
          keyElements: [
            "Heel on floor",
            "Foot lifts on downbeat",
            "Foot catches on beat 1-and",
            "Continuous resonance"
          ],
          asciiDiagram: "Hands Strike Chord:  [ X ]-------------------\\nFoot Pedal Action:   [ UP ] -> [ DOWN ]-------"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Anchor Right Heel",
            instruction: "Place heel on the floor in front of the damper pedal; rest ball of foot on pedal.",
            mechanicalCue: "Heel must never leave the floor.",
            visualFocus: "Check ankle flexibility."
          },
          {
            stepNumber: 2,
            title: "The Up-Down Reflex",
            instruction: "Strike C chord; immediately flick foot UP then DOWN within a quarter second.",
            mechanicalCue: "Listen for complete silence of previous sound before new sound blooms.",
            visualFocus: "Zero audible pedal clunking."
          },
          {
            stepNumber: 3,
            title: "Connect 4 Chords",
            instruction: "Connect C -> G -> Am -> F using continuous syncopated pedaling.",
            mechanicalCue: "Sound flows like seamless warm liquid.",
            visualFocus: "Clean harmonic changes."
          }
        ],
        guidedExercise: {
          prompt: "Play C -> G -> Am -> F with clean syncopated pedaling at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice syncopated pedaling drills for 15 minutes daily with ears focused on acoustic clarity.",
          dailyGoalMinutes: 15,
          repetitions: 6,
          targetBpm: 65
        },
        commonMistakes: [
          {
            mistake: "Lifting the heel off the floor",
            rootCause: "Stomping with the entire leg.",
            visualIndicator: "Foot hovering in the air.",
            tactileFix: "Glue the heel to the floor; flex only from the ankle joint."
          }
        ],
        quiz: [
          {
            id: "k3_1_1_q1",
            prompt: "When should the damper pedal be changed to create seamless legato without harmonic mud?",
            options: [
              "Immediately AFTER the hands strike the new chord (Up-Down)",
              "At the exact same instant the fingers strike",
              "Before the fingers strike",
              "Only at the end of the song"
            ],
            correctIndex: 0,
            explanation: "Changing immediately after fingers strike clears the old vibration and catches the new harmony cleanly."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Syncopated pedaling gives piano music its lush, singing resonance.",
            "Keep the heel anchored to the floor at all times.",
            "Listen critically: never allow past harmonies to blur into new ones."
          ],
          muscleMemoryAnchor: "Hands strike, foot goes up-down."
        },
        practiceHomework: {
          dailyDrill: "10 minutes of syncopated pedal chord transitions daily.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K3.1.2"
        },
        instrument: "keyboard",
        level: "level_3",
        chapterId: "k_ch_classical_foundation",
        chapterTitle: "Chapter 5: Classical Foundation & Damper Pedal"
      },
      {
        id: "K3.1.2",
        lessonNumber: "5.2",
        title: "Clementi Sonatina in C Major (Op. 36 No. 1)",
        subtitle: "Classical sonatina phrasing, scale flourishes, and Alberti balance",
        estimatedMinutes: 22,
        sourceReference: "Piano Curriculum Level 3 (Month 5, Classical Repertoire)",
        learningObjectives: [
          "Perform Spiritoso exposition of Clementi Sonatina Op. 36 No. 1 (mm. 1-15)",
          "Articulate crisp two-note slurs (Drop-Roll) in the opening motif",
          "Execute rapid ascending scale runs in RH while LH maintains steady Alberti bass",
          "Follow classical dynamic contrasts: forte opening to piano dolce response"
        ],
        prerequisites: [
          "K3.1.1"
        ],
        detailedTheory: "Muzio Clementi's Op. 36 No. 1 is the quintessential introductory classical masterpiece. It teaches the bedrock of classical architecture: the dramatic tonic opening motif, delicate two-note slurs (Drop on note 1 with arm weight, Roll off note 2 with a floating wrist), Alberti bass accompaniment, and scalar transitions into the dominant key of G Major.",
        importantConcepts: [
          {
            term: "Drop-Roll Technique",
            definition: "Dropping arm weight into the first note of a slur and rolling the wrist gently upward to release the second note."
          },
          {
            term: "Sonatina Form",
            definition: "A miniature sonata structure consisting of Exposition (Theme 1 & Theme 2), Development, and Recapitulation."
          }
        ],
        diagram: {
          type: "notation",
          title: "Clementi Op. 36 No. 1 Opening Motif",
          caption: "mm. 1-4: C Major chord fanfare -> descending two-note slurs -> Alberti bass entrance.",
          keyElements: [
            "m. 1: Forte C Major arpeggiated motif",
            "m. 2: Piano two-note slur answer",
            "m. 3: Alberti bass enters in LH"
          ],
          asciiDiagram: "m.1: [C - E - G - C (Forte Fanfare)] --> m.2: [Drop - Roll Slurs (Piano)] --> m.3-4: [Alberti Bass]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "The Fanfare Opening",
            instruction: "Play opening C Major motif with energetic curved fingers at forte volume.",
            mechanicalCue: "Crisp staccato release on final note.",
            visualFocus: "Commanding classical poise."
          },
          {
            stepNumber: 2,
            title: "The Drop-Roll Slurs",
            instruction: "In measure 2, drop weight onto G4 with finger 4, roll wrist up to release E4 with finger 2.",
            mechanicalCue: "Accent note 1; whisper note 2.",
            visualFocus: "Graceful wrist arc."
          },
          {
            stepNumber: 3,
            title: "Scale Flourish to G Major",
            instruction: "Run ascending scale to high D with light thumb crossing, landing cleanly on the G Major cadence.",
            mechanicalCue: "Keep scale tempo locked to Alberti bass.",
            visualFocus: "Cadential arrival."
          }
        ],
        guidedExercise: {
          prompt: "Play mm. 1-8 of Clementi Sonatina hands together at 72 BPM.",
          targetTempoBpm: 72,
          repetitions: 6,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice Clementi Op. 36 No. 1 daily for 20 minutes with metronome.",
          dailyGoalMinutes: 20,
          repetitions: 5,
          targetBpm: 80
        },
        commonMistakes: [
          {
            mistake: "Rushing the right-hand scale runs",
            rootCause: "Adrenaline causing fingers to outrun the left-hand pulse.",
            visualIndicator: "Scale notes bunching up unevenly.",
            tactileFix: "Practice scales with metronome eighth notes clicking on every beat."
          }
        ],
        quiz: [
          {
            id: "k3_1_2_q1",
            prompt: "How should a two-note classical slur be physically articulated on the piano?",
            options: [
              "Drop arm weight on note 1, then gently roll the wrist upward to release note 2",
              "Play both notes as loud staccato hits",
              "Hold both notes down forever",
              "Slap the keys with a flat palm"
            ],
            correctIndex: 0,
            explanation: "The 'Drop-Roll' technique creates the natural sighing vocal inflection of classical slurs."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Clementi Sonatina builds classical elegance, balance, and formal understanding.",
            "Drop-roll slurs inject expressive vocal phrasing.",
            "Locking scales to steady Alberti bass develops ironclad rhythmic discipline."
          ],
          muscleMemoryAnchor: "Drop with weight, roll with grace."
        },
        practiceHomework: {
          dailyDrill: "Perform Clementi Op. 36 No. 1 exposition from memory 5 times daily.",
          targetRepetitions: 5,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K3.2.1"
        },
        instrument: "keyboard",
        level: "level_3",
        chapterId: "k_ch_classical_foundation",
        chapterTitle: "Chapter 5: Classical Foundation & Damper Pedal"
      },
    ],
  },
  {
    id: "k_ch_two_octave_scales",
    instrument: "keyboard",
    level: "level_3",
    order: 6,
    title: "Chapter 6: 2-Octave Scales & Arpeggios",
    subtitle: "Parallel motion scales across C, G, D, A, E, and arpeggio crossings",
    description: "Expand across the keyboard with 2-octave parallel motion major and minor scales, coordinate double thumb crossings, and master fluid 2-octave triad arpeggios.",
    prerequisites: ["k_ch_classical_foundation"],
    lessons: [
      {
        id: "K3.2.1",
        lessonNumber: "6.1",
        title: "2-Octave Parallel Major Scales (C, G, D, A, E)",
        subtitle: "Double thumb crossings and hands-together coordination across 15 notes",
        estimatedMinutes: 20,
        sourceReference: "Piano Curriculum Level 3 (Month 6, Scales)",
        learningObjectives: [
          "Execute Right Hand fingering: 1-2-3-1-2-3-4-1-2-3-1-2-3-4-5 across 2 octaves",
          "Execute Left Hand fingering: 5-4-3-2-1-3-2-1-4-3-2-1-3-2-1 across 2 octaves",
          "Synchronize simultaneous thumb crossings in parallel motion at 80 BPM",
          "Maintain absolute symmetry and uniform tone across register transitions"
        ],
        prerequisites: [
          "K3.1.2"
        ],
        detailedTheory: "In 2-octave scales, the hands no longer cross thumbs at the same time: RH crosses after finger 3 on E, while LH crosses after finger 1 on G. This rhythmic counterpoint of thumb crossings requires true bimanual independence. By learning C, G, D, A, and E Major (the sharp keys), you internalize key signatures and symmetrical posture across the grand piano.",
        importantConcepts: [
          {
            term: "Asynchronous Thumb Crossings",
            definition: "RH and LH crossing thumbs at different points in parallel motion scales."
          },
          {
            term: "2-Octave Span",
            definition: "Traveling across 15 consecutive scale steps with continuous momentum."
          }
        ],
        diagram: {
          type: "keyboard",
          title: "2-Octave C Major Parallel Motion Fingering Map",
          caption: "RH: 123-1234-123-12345 | LH: 54321-321-4321-321",
          keyElements: [
            "RH thumb cross at F4 & F5",
            "LH thumb cross at C4 & C5",
            "Parallel motion 1 octave apart"
          ],
          asciiDiagram: "RH: 1 2 3 [1] 2 3 4 [1] 2 3 [1] 2 3 4 5\\nLH: 5 4 3 2 1 [3] 2 1 [4] 3 2 1 [3] 2 1"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Isolate RH 2 Octaves",
            instruction: "Ascend C4 to C6; cross thumb after 3, then after 4, then after 3, finishing on 5.",
            mechanicalCue: "Fluid horizontal arm travel.",
            visualFocus: "Spot thumb landing spots in advance."
          },
          {
            stepNumber: 2,
            title: "Isolate LH 2 Octaves",
            instruction: "Ascend C2 to C4; cross 3 over 1, then 4 over 1, then 3 over 1.",
            mechanicalCue: "Keep wrists supple during crossings.",
            visualFocus: "Even tempo across shift."
          },
          {
            stepNumber: 3,
            title: "Hands Together Integration",
            instruction: "Combine hands slowly at 60 BPM in quarter notes.",
            mechanicalCue: "Do not rush when crossing; let notes drop evenly.",
            visualFocus: "Total left-right alignment."
          }
        ],
        guidedExercise: {
          prompt: "Play C Major 2-octave scale hands together in 8th notes at 72 BPM.",
          targetTempoBpm: 72,
          repetitions: 6,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice 2-octave scales in C, G, D, A, E Major daily for 15 minutes.",
          dailyGoalMinutes: 15,
          repetitions: 8,
          targetBpm: 80
        },
        commonMistakes: [
          {
            mistake: "LH crossing with finger 3 instead of 4",
            rootCause: "Forgetting the second LH cross requires finger 4 over thumb.",
            visualIndicator: "Running out of fingers before reaching top C.",
            tactileFix: "Chant out loud: '3 over, then 4 over, then 3 over'."
          }
        ],
        quiz: [
          {
            id: "k3_2_1_q1",
            prompt: "In the Left Hand ascending 2-octave C Major scale, what is the sequence of fingers that cross OVER the thumb?",
            options: [
              "Finger 3, then Finger 4, then Finger 3",
              "Finger 3 every single time",
              "Finger 2, then 3, then 4",
              "Finger 4 every time"
            ],
            correctIndex: 0,
            explanation: "LH crosses: 3 over thumb on A, 4 over thumb on D, 3 over thumb on A."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "2-octave scales unlock full keyboard fluency.",
            "Asynchronous thumb crossings challenge and expand neuromuscular control.",
            "Congratulations on completing Level 3: Elementary!"
          ],
          muscleMemoryAnchor: "RH crosses 3-4; LH crosses 3-4-3."
        },
        practiceHomework: {
          dailyDrill: "Run C, G, and D Major 2-octave scales hands together 5 times each daily.",
          targetRepetitions: 15,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K4.1.1"
        },
        instrument: "keyboard",
        level: "level_3",
        chapterId: "k_ch_two_octave_scales",
        chapterTitle: "Chapter 6: 2-Octave Scales & Arpeggios"
      },
    ],
  },
  {
    id: "k_ch_hanon_inventions",
    instrument: "keyboard",
    level: "level_4",
    order: 7,
    title: "Chapter 7: Hanon Virtuoso Drills & Bach Inventions",
    subtitle: "Fingers 4 & 5 independence, Bach 2-part contrapuntal voicing, and cantabile touch",
    description: "Condition finger velocity with Hanon Exercises 1-10, dissect two-part polyphonic counterpoint in J.S. Bach's Invention No. 1 in C Major, and develop a singing cantabile touch.",
    prerequisites: ["k_ch_two_octave_scales"],
    lessons: [
      {
        id: "K4.1.1",
        lessonNumber: "7.1",
        title: "Hanon Exercises 1–10: Finger 4 & 5 Independence",
        subtitle: "Eliminating ring-finger lag and building unshakeable metric stamina",
        estimatedMinutes: 20,
        sourceReference: "Piano Curriculum Level 4 (Month 8, Virtuoso Technique)",
        learningObjectives: [
          "Execute Hanon Exercise No. 1 with high finger articulation at 90 BPM",
          "Lift finger 4 and 5 independently without sympathetic tension in adjacent fingers",
          "Maintain crisp staccato and buttery legato variants across all 24 measures",
          "Build forearm endurance for 10 minutes of continuous non-stop technical drill"
        ],
        prerequisites: [
          "K3.2.1"
        ],
        detailedTheory: "Charles-Louis Hanon's 'The Virtuoso Pianist' systematically isolates and strengthens every finger combination. Exercise No. 1 stretches the interval between fingers 1 and 2, forcing fingers 3, 4, and 5 to articulate the descending sequence with complete autonomy. By practicing with rhythmic variations (dotted rhythms, staccato, accents), the shared extensor tendons of fingers 4 and 5 are permanently conditioned.",
        importantConcepts: [
          {
            term: "Hanon Principle",
            definition: "Repetitive symmetrical finger exercises designed to equalize agility, strength, and independence across all 10 fingers."
          },
          {
            term: "Articulated Finger Lift",
            definition: "Lifting fingers cleanly from base knuckle joints without tensing the forearm."
          }
        ],
        diagram: {
          type: "keyboard",
          title: "Hanon Exercise No. 1 Pattern (Ascending)",
          caption: "RH: 1 stretches to E, then 2(F)-3(G)-4(A)-5(G)-4(F)-3(E)-2(D). Pattern repeats on D.",
          keyElements: [
            "1-2 interval stretch",
            "4 & 5 rapid turn",
            "Symmetrical in both hands",
            "Repeats up the octave"
          ],
          asciiDiagram: "C(1) -> [SKIP D] -> E(2) -> F(3) -> G(4) -> A(5) -> G(4) -> F(3) -> E(2)"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Slow Articulation",
            instruction: "Play Hanon No. 1 hands together at 60 BPM; lift each finger deliberately before striking.",
            mechanicalCue: "Fingers drop like piano hammers.",
            visualFocus: "Zero wrist bounce."
          },
          {
            stepNumber: 2,
            title: "Rhythmic Variations",
            instruction: "Apply long-short dotted rhythm (DAA-di DAA-di), then short-long (di-DAA di-DAA).",
            mechanicalCue: "Accelerates neural firing speed.",
            visualFocus: "Even dynamic balance."
          },
          {
            stepNumber: 3,
            title: "Velocity Sprint",
            instruction: "Play full exercise at 100 BPM with smooth legato arm weight transfer.",
            mechanicalCue: "Relax shoulders completely.",
            visualFocus: "Effortless flowing motion."
          }
        ],
        guidedExercise: {
          prompt: "Play Hanon No. 1 hands together at 84 BPM without stopping.",
          targetTempoBpm: 84,
          repetitions: 4,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice Hanon 1 and 2 daily for 15 minutes as your physical warmup routine.",
          dailyGoalMinutes: 15,
          repetitions: 5,
          targetBpm: 96
        },
        commonMistakes: [
          {
            mistake: "Forearm burning / tension",
            rootCause: "Holding muscular tension in the flexor tendons.",
            visualIndicator: "Forearms becoming rock-hard and rigid.",
            tactileFix: "Drop hands into your lap; shake wrists out; lower the tempo by 20 BPM."
          }
        ],
        quiz: [
          {
            id: "k4_1_1_q1",
            prompt: "What is the primary pedagogical objective of Hanon Exercise No. 1?",
            options: [
              "Strengthening and isolating fingers 4 and 5 while stretching between 1 and 2",
              "Learning complex jazz harmony",
              "Practicing damper pedaling",
              "Playing as softly as possible"
            ],
            correctIndex: 0,
            explanation: "Hanon No. 1 specifically isolates fingers 3, 4, 5 after a thumb-index stretch."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Hanon exercises equalize the natural strength imbalance between fingers.",
            "Rhythmic variations accelerate neuromuscular dexterity.",
            "Always prioritize zero tension over raw speed."
          ],
          muscleMemoryAnchor: "Lift cleanly, drop firmly, relax the wrist."
        },
        practiceHomework: {
          dailyDrill: "Run Hanon No. 1 and No. 2 at 90 BPM daily before repertoire practice.",
          targetRepetitions: 4,
          reviewFrequency: "Daily warmup"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K4.1.2"
        },
        instrument: "keyboard",
        level: "level_4",
        chapterId: "k_ch_hanon_inventions",
        chapterTitle: "Chapter 7: Hanon Virtuoso Drills & Bach Inventions"
      },
      {
        id: "K4.1.2",
        lessonNumber: "7.2",
        title: "J.S. Bach: Two-Part Invention No. 1 in C Major",
        subtitle: "Dissecting polyphony, subject imitation, and cantabile touch",
        estimatedMinutes: 24,
        sourceReference: "Piano Curriculum Level 4 (Month 9, Baroque Counterpoint)",
        learningObjectives: [
          "Trace the 16th-note subject (motif) as it migrates between Right Hand and Left Hand",
          "Voice independent contrapuntal lines so each voice retains its own dynamic shape",
          "Apply Baroque non-legato articulation to eighth notes and legato to sixteenth notes",
          "Perform mm. 1-7 of Bach Invention No. 1 hands together from memory"
        ],
        prerequisites: [
          "K4.1.1"
        ],
        detailedTheory: "Johann Sebastian Bach wrote his 15 Two-Part Inventions specifically 'to teach lovers of the keyboard to play clearly in two voices... and to achieve a cantabile (singing) style of playing.' There is no accompaniment here; both hands are equal melodic partners engaged in an intellectual and spiritual dialogue. When RH plays the subject, LH answers in canon one measure later.",
        importantConcepts: [
          {
            term: "Polyphony (Counterpoint)",
            definition: "Music composed of two or more independent melodic lines occurring simultaneously."
          },
          {
            term: "Cantabile Touch",
            definition: "A singing, lyrical touch that mimics the expressive warmth of the human voice on piano."
          }
        ],
        diagram: {
          type: "notation",
          title: "Bach Invention No. 1 in C Major (Opening Subject)",
          caption: "m. 1: RH states the Subject -> m. 2: LH imitates the Subject an octave lower.",
          keyElements: [
            "Subject: 16th-note motif",
            "Imitation: LH answers in m. 2",
            "Inversion: Theme upside down in m. 3"
          ],
          asciiDiagram: "m. 1 (RH): [C-D-E-F  D-E-C-G  C-B-C...] (Subject)\\nm. 2 (LH):        [C-D-E-F  D-E-C-G  C-B-C...] (Imitation)"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Sing the Subject",
            instruction: "Sing the opening motif out loud before playing to absorb its phrasing arc.",
            mechanicalCue: "Breathe at the end of the phrase.",
            visualFocus: "Identify the climax note G."
          },
          {
            stepNumber: 2,
            title: "Trace the Imitation",
            instruction: "Play RH subject in m. 1; when LH answers in m. 2, bring LH out with clear, confident touch.",
            mechanicalCue: "Voice the active thematic voice louder.",
            visualFocus: "Watch hands dialogue back and forth."
          },
          {
            stepNumber: 3,
            title: "Hands Together Counterpoint",
            instruction: "Play mm. 1-7 hands together at 60 BPM with zero pedal.",
            mechanicalCue: "Total finger legato without pedal cheating.",
            visualFocus: "Hear two distinct human voices."
          }
        ],
        guidedExercise: {
          prompt: "Perform mm. 1-7 of Bach Invention No. 1 at 65 BPM with clear contrapuntal voicing.",
          targetTempoBpm: 65,
          repetitions: 6,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice Bach Invention No. 1 daily for 20 minutes with zero pedal.",
          dailyGoalMinutes: 20,
          repetitions: 5,
          targetBpm: 72
        },
        commonMistakes: [
          {
            mistake: "Using pedal to mask choppy finger work",
            rootCause: "Relying on foot pedal instead of true finger legato.",
            visualIndicator: "Foot pumping pedal during Baroque counterpoint.",
            tactileFix: "Lock pedal in 'off' position; Bach must be played 100% with finger mechanics."
          }
        ],
        quiz: [
          {
            id: "k4_1_2_q1",
            prompt: "What does 'cantabile' mean in classical piano performance?",
            options: [
              "In a singing, lyrical style mimicking the human voice",
              "As fast as mechanically possible",
              "Pounded with heavy fists",
              "Played entirely without rhythm"
            ],
            correctIndex: 0,
            explanation: "Cantabile is Italian for 'singable' or 'in a singing style'."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Bach Inventions teach true bimanual independence and mental clarity.",
            "Each hand is an equal soloist in polyphonic counterpoint.",
            "Cantabile touch transforms mechanical keys into singing human voices."
          ],
          muscleMemoryAnchor: "Two hands, two voices, one harmonious dialogue."
        },
        practiceHomework: {
          dailyDrill: "Practice mm. 1-7 of Bach Invention No. 1 five times daily with hands alone, then hands together.",
          targetRepetitions: 5,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K4.2.1"
        },
        instrument: "keyboard",
        level: "level_4",
        chapterId: "k_ch_hanon_inventions",
        chapterTitle: "Chapter 7: Hanon Virtuoso Drills & Bach Inventions"
      },
    ],
  },
  {
    id: "k_ch_three_octave_jazz",
    instrument: "keyboard",
    level: "level_4",
    order: 8,
    title: "Chapter 8: 3-Octave Velocity & Jazz Harmony",
    subtitle: "120 BPM scales, rootless ii-V-I jazz voicings, and syncopated swing comping",
    description: "Achieve high-velocity scale runs across 3 octaves at 120+ BPM, construct sophisticated rootless ii-V-I jazz voicings (9ths, 13ths), and master syncopated swing rhythm.",
    prerequisites: ["k_ch_hanon_inventions"],
    lessons: [
      {
        id: "K4.2.1",
        lessonNumber: "8.1",
        title: "3-Octave Scales at 120+ BPM in 16th Notes",
        subtitle: "Upper-register velocity, momentum preservation, and forearm travel",
        estimatedMinutes: 22,
        sourceReference: "Piano Curriculum Level 4 (Month 10, Speed Mechanics)",
        learningObjectives: [
          "Execute 3-octave major and harmonic minor scales spanning 22 notes",
          "Reach 120 BPM in 16th notes (4 notes per metronome click)",
          "Maintain linear lateral forearm travel without vertical wrist bouncing",
          "Control dynamic shape: crescendo ascending, decrescendo descending"
        ],
        prerequisites: [
          "K4.1.2"
        ],
        detailedTheory: "Playing 3-octave scales at 120 BPM in 16th notes requires shifting from individual finger control to 'group impulse' motor planning. The brain fires one impulse per octave; the fingers execute the rapid sequence automatically through momentum. The arm must travel in a smooth, continuous lateral glide across the keybed, like a camera on a dolly track.",
        importantConcepts: [
          {
            term: "Group Impulse Motor Planning",
            definition: "Triggering a 4-note or 8-note group with a single neurological command rather than thinking of individual notes."
          },
          {
            term: "Camera-Dolly Arm Glide",
            definition: "Smooth lateral movement of the entire forearm and upper body to position the hand ahead of crossings."
          }
        ],
        diagram: {
          type: "keyboard",
          title: "3-Octave Momentum Glide",
          caption: "C3 -> C4 -> C5 -> C6. 3 full octaves in continuous 16th notes at 120 BPM.",
          keyElements: [
            "22 notes ascending & descending",
            "Lateral torso leaning",
            "Seamless thumb sweeps"
          ],
          asciiDiagram: "[C3] =========[OCTAVE 1]=========> [C4] =========[OCTAVE 2]=========> [C5] ===> [C6]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "The Torso Lean",
            instruction: "As hands ascend into high treble, lean torso slightly to the right to maintain arm alignment.",
            mechanicalCue: "Do not stretch arms away from body; let torso follow.",
            visualFocus: "Look ahead to C6."
          },
          {
            stepNumber: 2,
            title: "The Impulse Burst Drill",
            instruction: "Play 1 octave as fast as possible, pause on downbeat; play 2 octaves, pause; then 3 octaves.",
            mechanicalCue: "Burst -> Relax -> Check tension.",
            visualFocus: "Observe zero arm stiffness."
          },
          {
            stepNumber: 3,
            title: "Full Velocity Run",
            instruction: "Ascend and descend all 3 octaves at 120 BPM in 16th notes.",
            mechanicalCue: "Crescendo going up; decrescendo coming down.",
            visualFocus: "Even pearl-like tone."
          }
        ],
        guidedExercise: {
          prompt: "Run 3-octave C Major scale in 16th notes with metronome at 100, 110, 120 BPM.",
          targetTempoBpm: 110,
          repetitions: 6,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice 3-octave scales daily for 15 minutes across C Major and A Harmonic Minor.",
          dailyGoalMinutes: 15,
          repetitions: 8,
          targetBpm: 120
        },
        commonMistakes: [
          {
            mistake: "Hitting the brakes at thumb crossings",
            rootCause: "Stopping arm movement while thumb tucks.",
            visualIndicator: "Scale stumbles every octave.",
            tactileFix: "Keep the forearm gliding laterally non-stop; the thumb tucks on the fly."
          }
        ],
        quiz: [
          {
            id: "k4_2_1_q1",
            prompt: "How should the pianist's torso move during a fast 3-octave scale ascending into the high treble?",
            options: [
              "Lean slightly to the right to maintain natural arm alignment",
              "Remain locked frozen in the center",
              "Lean backward away from the piano",
              "Bounce up and down on the bench"
            ],
            correctIndex: 0,
            explanation: "Leaning slightly in the direction of scale travel preserves ergonomic arm angles."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "High velocity relies on group impulses and continuous lateral arm glide.",
            "Torso tracking keeps the hands directly in front of the keys.",
            "Pearl-like scale velocity prepares you for concert virtuosity."
          ],
          muscleMemoryAnchor: "Glide like a camera dolly; fire the impulses."
        },
        practiceHomework: {
          dailyDrill: "Perform 3-octave C Major and G Major scales at 120 BPM cleanly 5 times daily.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K4.2.2"
        },
        instrument: "keyboard",
        level: "level_4",
        chapterId: "k_ch_three_octave_jazz",
        chapterTitle: "Chapter 8: 3-Octave Velocity & Jazz Harmony"
      },
      {
        id: "K4.2.2",
        lessonNumber: "8.2",
        title: "Jazz ii-V-I Rootless Voicings & Swing Comping",
        subtitle: "Dm9 -> G13 -> Cmaj9 rootless jazz chords and the Charleston rhythm",
        estimatedMinutes: 24,
        sourceReference: "Piano Curriculum Level 4 (Month 11, Jazz Harmony)",
        learningObjectives: [
          "Construct Bill Evans style 'Rootless Type A' voicings: Dm9 (F-A-C-E), G13 (F-A-B-E), Cmaj9 (E-G-B-D)",
          "Leave root note to the bass player while LH plays 3rd, 5th, 7th, 9th color tones",
          "Comp using the syncopated Charleston swing rhythm (beat 1 and the '&' of beat 2)",
          "Improvise blues scale melodies in RH over the ii-V-I progression"
        ],
        prerequisites: [
          "K4.2.1"
        ],
        detailedTheory: "In modern jazz, the pianist rarely doubles the root note in the left hand because the acoustic bassist covers the root. Pioneered by Bill Evans, 'Rootless Voicings' place essential guide tones (3rd and 7th) and rich color extensions (9th, 11th, 13th) directly in the middle register. In a ii-V-I in C Major: Dm9 is voiced F-A-C-E; moving to G13 only requires moving two fingers: F-A-B-E; resolving to Cmaj9: E-G-B-D.",
        importantConcepts: [
          {
            term: "Rootless Voicing",
            definition: "A jazz chord voicing containing the 3rd, 7th, and color extensions (9, 13) while omitting the root."
          },
          {
            term: "Charleston Rhythm",
            definition: "An iconic swing comping rhythm striking on beat 1 and the upbeat of beat 2 (dotted-quarter + eighth)."
          }
        ],
        diagram: {
          type: "keyboard",
          title: "Bill Evans ii-V-I Rootless Voicings",
          caption: "Dm9 (F-A-C-E) -> G13 (F-A-B-E) -> Cmaj9 (E-G-B-D). Notice voice leading efficiency.",
          keyElements: [
            "Dm9: F-A-C-E",
            "G13: F-A-B-E (move C to B)",
            "Cmaj9: E-G-B-D (move F/A to E/G)",
            "Charleston swing comp"
          ],
          asciiDiagram: "Dm9:  [F - A - C - E]\\nG13:  [F - A - B - E]   (Only C drops to B!)\\nCmaj9:[E - G - B - D]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Fret Dm9 in LH",
            instruction: "Play F3-A3-C4-E4 with LH fingers 5-3-2-1.",
            mechanicalCue: "Hear the rich modal minor 9th color.",
            visualFocus: "Middle register."
          },
          {
            stepNumber: 2,
            title: "Pivot to G13",
            instruction: "Move only finger 2 from C down to B; keep F, A, and E stationary: F-A-B-E.",
            mechanicalCue: "Effortless 1-finger shift creates authentic dominant 13th.",
            visualFocus: "Zero hand jumping."
          },
          {
            stepNumber: 3,
            title: "Resolve to Cmaj9",
            instruction: "Drop entire hand down one step: E-G-B-D.",
            mechanicalCue: "Lush resolution.",
            visualFocus: "Satisfying harmonic release."
          }
        ],
        guidedExercise: {
          prompt: "Comp ii-V-I rootless progression with Charleston swing rhythm at 90 BPM.",
          targetTempoBpm: 90,
          repetitions: 8,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice ii-V-I voicings in C, F, and Bb Major daily for 20 minutes.",
          dailyGoalMinutes: 20,
          repetitions: 6,
          targetBpm: 100
        },
        commonMistakes: [
          {
            mistake: "Doubling the low root note",
            rootCause: "Habit from classical root-position chords.",
            visualIndicator: "Muddy low-end clash.",
            tactileFix: "Trust the rootless voicing; let the 3rd and 7th define the harmony."
          }
        ],
        quiz: [
          {
            id: "k4_2_2_q1",
            prompt: "Why do modern jazz pianists play 'rootless' voicings in their left hand?",
            options: [
              "Because the bass player plays the root, freeing the piano to play colorful extensions (9ths, 13ths)",
              "Because pianos cannot play root notes",
              "To make the song shorter",
              "To play quietly"
            ],
            correctIndex: 0,
            explanation: "Omitting the root prevents low-end sonic mud and allows rich harmonic extensions."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Rootless voicings are the harmonic secret of professional jazz piano.",
            "Minimal voice leading connects Dm9 to G13 with just one moving finger.",
            "You have conquered Level 4: Intermediate!"
          ],
          muscleMemoryAnchor: "F-A-C-E to F-A-B-E: the master jazz shift."
        },
        practiceHomework: {
          dailyDrill: "Comp ii-V-I rootless cycles daily with jazz backing track.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K5.1.1"
        },
        instrument: "keyboard",
        level: "level_4",
        chapterId: "k_ch_three_octave_jazz",
        chapterTitle: "Chapter 8: 3-Octave Velocity & Jazz Harmony"
      },
    ],
  },
  {
    id: "k_ch_romantic_impressionist",
    instrument: "keyboard",
    level: "level_5",
    order: 9,
    title: "Chapter 9: Romantic Repertoire, Rubato & Color",
    subtitle: "Chopin Prelude in E Minor, expressive tempo rubato, and Impressionist color",
    description: "Enter the Romantic and Impressionist realms: master Chopin's expressive tempo rubato, delicate unacorda (soft pedal) color shading, and Debussy whole-tone washes.",
    prerequisites: ["k_ch_three_octave_jazz"],
    lessons: [
      {
        id: "K5.1.1",
        lessonNumber: "9.1",
        title: "Chopin Prelude in E Minor (Op. 28 No. 4): Expressive Rubato",
        subtitle: "Bending time: The steady left-hand pulse with floating, elastic right-hand melody",
        estimatedMinutes: 24,
        sourceReference: "Piano Curriculum Level 5 (Month 12, Romantic Repertoire)",
        learningObjectives: [
          "Perform Chopin's celebrated Prelude in E Minor with authentic tempo rubato",
          "Maintain a steady, somber quarter-note pulse in LH while RH melody stretches elastically",
          "Voice the chromatic descending inner voices in the LH repeated chords",
          "Navigate the dramatic fortissimo climax with impassioned stretto acceleration"
        ],
        prerequisites: [
          "K4.2.2"
        ],
        detailedTheory: "Chopin described rubato not as erratic speeding and slowing, but as an elastic tree in the wind: 'The left hand is the trunk of the tree; it remains steady and upright. The right hand is the branches; it bends and sways with the emotional breeze.' In Op. 28 No. 4, the right-hand melody sings with agonizing simplicity while the left hand's repeated 8th-note chords descend chromatically by semitones.",
        importantConcepts: [
          {
            term: "Tempo Rubato",
            definition: "Expressive flexibility of tempo where time borrowed in one phrase is paid back in the next."
          },
          {
            term: "Chromatic Voice Descent",
            definition: "Inner voices sliding down by half steps to create poignant harmonic mourning."
          }
        ],
        diagram: {
          type: "notation",
          title: "Chopin Prelude Op. 28 No. 4 Chromatic Descent",
          caption: "Melody B4 held with subtle rubato -> LH chords descend: Em -> B7/D# -> Dm6 -> C#m7.",
          keyElements: [
            "Steady LH heartbeat",
            "Elastic RH melody",
            "Chromatic half-step slips",
            "Stretto climax in m. 16"
          ],
          asciiDiagram: "RH: [B4 - - - - - - - - - - - - - - - - - - - - - - -] (Lyrical Ache)\\nLH: [Em Chords] -> [Descend half-step] -> [Descend half-step]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "The Pulsing Heartbeat",
            instruction: "Play LH repeated chords at pianissimo volume with flexible wrist cushioning.",
            mechanicalCue: "Do not let chords sound mechanical or percussive.",
            visualFocus: "Soft, cushioned key contact."
          },
          {
            stepNumber: 2,
            title: "Apply Melodic Rubato",
            instruction: "Sing the RH melody; linger slightly on the high peaks before accelerating softly through resolution.",
            mechanicalCue: "Borrow time on the peak; return time on the fall.",
            visualFocus: "Total expressive freedom."
          },
          {
            stepNumber: 3,
            title: "The Stretto Climax",
            instruction: "In measure 16, surge forward with fortissimo emotional passion, then collapse into profound silence.",
            mechanicalCue: "Full arm weight into keys.",
            visualFocus: "Observe 2-beat silence before final chords."
          }
        ],
        guidedExercise: {
          prompt: "Perform mm. 1-12 of Chopin Prelude Op. 28 No. 4 with expressive rubato.",
          targetTempoBpm: 54,
          repetitions: 4,
          audioFrequencyHz: 329.63
        },
        independentExercise: {
          prompt: "Practice Chopin Prelude daily for 25 minutes exploring delicate dynamic gradations.",
          dailyGoalMinutes: 25,
          repetitions: 4,
          targetBpm: 54
        },
        commonMistakes: [
          {
            mistake: "Uncontrolled, erratic tempo fluctuations",
            rootCause: "Speeding up and slowing down randomly without returning to baseline tempo.",
            visualIndicator: "Listener cannot feel any underlying metric pulse.",
            tactileFix: "Practice with metronome first until harmonic structure is rock-solid."
          }
        ],
        quiz: [
          {
            id: "k5_1_1_q1",
            prompt: "How did Frederic Chopin famously describe the concept of 'tempo rubato'?",
            options: [
              "The left hand remains steady like a tree trunk, while the right hand sways like branches in the wind",
              "Playing as erratically and randomly as possible",
              "Turning the metronome to maximum speed",
              "Playing without rhythm"
            ],
            correctIndex: 0,
            explanation: "Chopin emphasized that the left hand maintains harmonic grounding while the melody enjoys expressive freedom."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Rubato is the heart and soul of Romantic piano expression.",
            "Subtle chromatic descent creates unbearable harmonic longing.",
            "Mastering Chopin transforms notes into deep emotional poetry."
          ],
          muscleMemoryAnchor: "Steady heartbeat in the left; singing branch in the right."
        },
        practiceHomework: {
          dailyDrill: "Perform full Chopin Prelude Op. 28 No. 4 twice daily with total emotional presence.",
          targetRepetitions: 2,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K5.2.1"
        },
        instrument: "keyboard",
        level: "level_5",
        chapterId: "k_ch_romantic_impressionist",
        chapterTitle: "Chapter 9: Romantic Repertoire, Rubato & Color"
      },
    ],
  },
  {
    id: "k_ch_polyrhythms_etudes",
    instrument: "keyboard",
    level: "level_5",
    order: 10,
    title: "Chapter 10: Polyrhythms & Virtuoso Etudes",
    subtitle: "3 against 2, 4 against 3 cross-rhythms, and rapid octave technique",
    description: "Deconstruct complex metric conflicts: master 3 against 2 and 4 against 3 polyrhythmic subdivisions, and build wrist-driven virtuoso octave endurance.",
    prerequisites: ["k_ch_romantic_impressionist"],
    lessons: [
      {
        id: "K5.2.1",
        lessonNumber: "10.1",
        title: "3 Against 2 and 4 Against 3 Polyrhythmic Mechanics",
        subtitle: "Subdividing cross-rhythms using mnemonic speech anchors",
        estimatedMinutes: 22,
        sourceReference: "Piano Curriculum Level 5 (Month 14, Advanced Rhythms)",
        learningObjectives: [
          "Execute 3 against 2 polyrhythm: RH plays triplets while LH plays eighth notes",
          "Apply the verbal mnemonic: 'Not Dif-fi-cult' (Both - Right - Left - Right)",
          "Execute 4 against 3 polyrhythm: 'Pass the Gol-den But-ter'",
          "Perform Debussy's Arabesque No. 1 opening cross-rhythm cascade"
        ],
        prerequisites: [
          "K5.1.1"
        ],
        detailedTheory: "Polyrhythms occur when two contrasting rhythmic subdivisions happen simultaneously. In '3 against 2', one hand divides the beat into 3 equal parts (triplets) while the other divides into 2 equal parts (eighths). Mathematically, the common denominator is 6. Both hands strike beat 1 together; then RH strikes on subdivision 3; LH strikes on 4; RH strikes on 5. Mnemonic words internalize the physical groove instantly.",
        importantConcepts: [
          {
            term: "3:2 Mnemonic",
            definition: "'Not Dif-fi-cult' -> Both(1) - Right(3) - Left(4) - Right(5)."
          },
          {
            term: "4:3 Mnemonic",
            definition: "'Pass the Gol-den But-ter' -> Both(1) - R(4) - L(5) - R(7) - L(9) - R(10)."
          }
        ],
        diagram: {
          type: "schematic",
          title: "3 Against 2 Subdivided Grid (Common Denominator 6)",
          caption: "Subdivisions: 1  2  3  4  5  6 | Both on 1, Right on 3 & 5, Left on 4.",
          keyElements: [
            "1: Both hands strike together",
            "3: Right hand",
            "4: Left hand",
            "5: Right hand"
          ],
          asciiDiagram: "Grid:   [1]   2   [3]   [4]   [5]   6\\nHands: [BOTH]     [RH]  [LH]  [RH]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Tap on Lap",
            instruction: "Tap both knees on 'Not'; tap right on 'Dif'; left on 'fi'; right on 'cult'.",
            mechanicalCue: "Chant out loud: 'Not Dif-fi-cult'.",
            visualFocus: "Feel the continuous rolling groove."
          },
          {
            stepNumber: 2,
            title: "Transfer to Keyboard",
            instruction: "Play C-E-G triplet in RH against C-G eighths in LH.",
            mechanicalCue: "Do not overthink mathematics; feel the physical lilt.",
            visualFocus: "Both hands land on beat 1."
          },
          {
            stepNumber: 3,
            title: "Debussy Arabesque Cascade",
            instruction: "Apply to opening measures of Debussy Arabesque No. 1.",
            mechanicalCue: "Light, impressionist droplet touch.",
            visualFocus: "Fluid cross-rhythm cascade."
          }
        ],
        guidedExercise: {
          prompt: "Loop 3 against 2 polyrhythmic pattern at 75 BPM continuously for 16 beats.",
          targetTempoBpm: 75,
          repetitions: 8,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice 3:2 and 4:3 polyrhythm exercises daily for 20 minutes.",
          dailyGoalMinutes: 20,
          repetitions: 6,
          targetBpm: 85
        },
        commonMistakes: [
          {
            mistake: "Turning triplets into swing eighths",
            rootCause: "One hand yielding its rhythm to the other.",
            visualIndicator: "Rhythm sounds like jerky blues shuffle.",
            tactileFix: "Isolate the triplet hand with loud metronome until its 3-pulse is unshakeable."
          }
        ],
        quiz: [
          {
            id: "k5_2_1_q1",
            prompt: "What famous verbal mnemonic helps pianists internalize the physical groove of 3 against 2 polyrhythms?",
            options: [
              "'Not Dif-fi-cult' (Both - Right - Left - Right)",
              "'One and two and'",
              "'Twinkle twinkle little star'",
              "'Hot cup of coffee'"
            ],
            correctIndex: 0,
            explanation: "'Not Dif-fi-cult' accurately maps the strikes: Both(1) - Right(3) - Left(4) - Right(5)."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Polyrhythms dissolve mathematical complexity into physical, musical grooves.",
            "Mnemonics bridge the gap between analysis and motor execution.",
            "Congratulations on conquering Level 5: Upper Intermediate!"
          ],
          muscleMemoryAnchor: "Not Dif-fi-cult: Both, Right, Left, Right."
        },
        practiceHomework: {
          dailyDrill: "15 minutes of polyrhythmic cross-hand exercises daily.",
          targetRepetitions: 15,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K6.1.1"
        },
        instrument: "keyboard",
        level: "level_5",
        chapterId: "k_ch_polyrhythms_etudes",
        chapterTitle: "Chapter 10: Polyrhythms & Virtuoso Etudes"
      },
    ],
  },
  {
    id: "k_ch_pro_recital",
    instrument: "keyboard",
    level: "level_6",
    order: 11,
    title: "Chapter 11: Concert Performance & Graduation Recital",
    subtitle: "Beethoven Sonata Allegro architecture, concert hall projection, and Senior Recital",
    description: "Reach the pinnacle of classical and contemporary piano mastery: master Beethoven Sonata Allegro form, concert grand acoustic projection, stage poise, and perform your Senior Graduation Recital.",
    prerequisites: ["k_ch_polyrhythms_etudes"],
    lessons: [
      {
        id: "K6.1.1",
        lessonNumber: "11.1",
        title: "Beethoven Sonata Allegro Form & Concert Hall Projection",
        subtitle: "Exposition, Development, Recapitulation, and acoustic grand tone projection",
        estimatedMinutes: 26,
        sourceReference: "Piano Curriculum Level 6 (Month 16, Concert Mastery)",
        learningObjectives: [
          "Dissect full Sonata Allegro architecture: Primary Theme -> Transition -> Secondary Theme -> Codetta -> Development -> Recapitulation -> Coda",
          "Project deep fortissimo tone in large concert halls using full back latissimus dorsi muscles",
          "Execute dramatic Beethovenian sfz (sforzando) accents without harsh acoustic clipping",
          "Perform an 8-minute movement from a Beethoven Sonata from memory with concert authority"
        ],
        prerequisites: [
          "K5.2.1"
        ],
        detailedTheory: "Sonata Allegro form is the intellectual and emotional crowning achievement of Western classical music. In a 2,000-seat acoustic hall, projecting tone requires tapping into the large muscles of the upper back and latissimus dorsi. Pianists do not hit keys from the wrist; they channel full torso mass through a firm, flexible bridge of curved knuckles, allowing the 9-foot concert grand soundboard to resonate to its acoustic limits.",
        importantConcepts: [
          {
            term: "Sonata Allegro Form",
            definition: "A 3-part musical structure comprising Exposition, Development, and Recapitulation."
          },
          {
            term: "Concert Hall Projection",
            definition: "Directing arm and torso mass into the keybed to generate rich acoustic volume without harsh percussion."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Sonata Allegro Architectural Blueprint",
          caption: "Exposition (Themes 1 & 2) -> Development (Harmonic Storm) -> Recapitulation (Resolution) -> Coda",
          keyElements: [
            "Theme 1 (Tonic Key)",
            "Theme 2 (Dominant Key)",
            "Development (Modulations)",
            "Recapitulation (All in Tonic)"
          ],
          asciiDiagram: "[Exposition: Theme 1 & 2] -> [Development: Modulations & Storm] -> [Recapitulation: Resolution] -> [Coda: Climax]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Engage Upper Back Mass",
            instruction: "For dramatic chords, engage latissimus dorsi; transfer weight from the torso through firm fingers.",
            mechanicalCue: "Fingers are steel pillars; wrists are shock absorbers.",
            visualFocus: "Total body engagement."
          },
          {
            stepNumber: 2,
            title: "Execute the Sforzando",
            instruction: "Deliver lightning sfz strike with instant rebound.",
            mechanicalCue: "Hear the acoustic bass strings roar with authority.",
            visualFocus: "Immediate relaxation after strike."
          },
          {
            stepNumber: 3,
            title: "Shape the Arc",
            instruction: "Maintain mental concentration across 8 unbroken minutes of intense thematic development.",
            mechanicalCue: "Breathe between musical paragraphs.",
            visualFocus: "Complete stage presence."
          }
        ],
        guidedExercise: {
          prompt: "Perform Beethoven Sonata exposition and development at performance tempo.",
          targetTempoBpm: 120,
          repetitions: 2,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Simulate full concert performance daily for 30 minutes with recording analysis.",
          dailyGoalMinutes: 30,
          repetitions: 2,
          targetBpm: 120
        },
        commonMistakes: [
          {
            mistake: "Banging and harsh metallic tone",
            rootCause: "Slapping keys from stiff wrists and tense elbows.",
            visualIndicator: "Ugly percussive thud rather than singing acoustic projection.",
            tactileFix: "Keep wrists flexible; let the key travel draw the hammer smoothly into the string."
          }
        ],
        quiz: [
          {
            id: "k6_1_1_q1",
            prompt: "What physical muscle group generates healthy, deep fortissimo projection on a 9-foot concert grand piano?",
            options: [
              "The large muscles of the upper back (latissimus dorsi) and torso mass",
              "Only the tiny muscles inside the fingers",
              "Squeezing the thumb against the palm",
              "Lifting the shoulders up to the ears"
            ],
            correctIndex: 0,
            explanation: "True acoustic power comes from channeling core and back mass through flexible wrists."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Sonata Allegro form represents the peak of musical architecture.",
            "Concert projection comes from core mass, never from stiff finger bashing.",
            "You are prepared for your Senior Concert Graduation Recital!"
          ],
          muscleMemoryAnchor: "Back provides the power; fingers shape the gold."
        },
        practiceHomework: {
          dailyDrill: "Perform full Beethoven Sonata movement from memory daily.",
          targetRepetitions: 1,
          reviewFrequency: "Daily recital rehearsal"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "K6.1.2"
        },
        instrument: "keyboard",
        level: "level_6",
        chapterId: "k_ch_pro_recital",
        chapterTitle: "Chapter 11: Concert Performance & Graduation Recital"
      },
      {
        id: "K6.1.2",
        lessonNumber: "11.2",
        title: "Senior Concert Graduation Recital Performance",
        subtitle: "20-minute concert program: Bach -> Beethoven -> Chopin -> Jazz/Contemporary",
        estimatedMinutes: 30,
        sourceReference: "Piano Curriculum Level 6 (Month 18, Graduation Performance)",
        learningObjectives: [
          "Perform a comprehensive 20-minute graduation recital spanning Baroque, Classical, Romantic, and Contemporary masterworks",
          "Demonstrate complete mastery of touch: Baroque non-legato, Classical sparkle, Romantic cantabile, and Jazz groove",
          "Maintain peak mental stamina, emotional poise, and acoustic projection from memory",
          "Achieve graduation certification as a Master Pianist in the VIBEX platform"
        ],
        prerequisites: [
          "K6.1.1"
        ],
        detailedTheory: "This Senior Graduation Recital is the capstone achievement of your piano education. Spanning all 6 levels, you synthesize every technical, musical, and expressive principle: from your first five-finger patterns around Middle C, through Bach's contrapuntal inventions, Clementi sonatinas, 3-octave velocity runs, Chopin's lyrical rubato, Bill Evans jazz voicings, to Beethovenian concert fury. You now possess the keys to musical artistry for life.",
        importantConcepts: [
          {
            term: "Recital Programming",
            definition: "Structuring a multi-era concert program that showcases total stylistic versatility."
          },
          {
            term: "Mastery Poise",
            definition: "Unshakeable performance confidence and stage communication under high-stakes concert conditions."
          }
        ],
        diagram: {
          type: "schematic",
          title: "VIBEX Master Piano Graduation Program",
          caption: "Act 1: J.S. Bach (Intellect) -> Act 2: Beethoven (Power) -> Act 3: Chopin (Poetry) -> Act 4: Jazz (Groove)",
          keyElements: [
            "20-minute uninterrupted program",
            "Performed from memory",
            "Synthesizes Levels 1-6"
          ],
          asciiDiagram: "[Act 1: Bach Invention] -> [Act 2: Beethoven Sonata] -> [Act 3: Chopin Prelude] -> [Act 4: Jazz Recital]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Breathe & Center",
            instruction: "Sit at the bench; take 3 deep diaphragmatic breaths; adjust bench height; visualize opening chords.",
            mechanicalCue: "Complete mental calm before first touch.",
            visualFocus: "Look at the keybed with quiet authority."
          },
          {
            stepNumber: 2,
            title: "Execute the 4 Acts",
            instruction: "Perform Bach -> Beethoven -> Chopin -> Jazz seamlessly with instant stylistic adaptation.",
            mechanicalCue: "Transform your touch between every piece.",
            visualFocus: "Total artistic immersion."
          },
          {
            stepNumber: 3,
            title: "The Final Bow",
            instruction: "Hold final chord sustain until resonance naturally fades; release pedal; stand and bow with poise.",
            mechanicalCue: "Savor the completion of your musical journey.",
            visualFocus: "Full concert presence."
          }
        ],
        guidedExercise: {
          prompt: "Perform complete 20-minute Senior Graduation Recital run-through.",
          targetTempoBpm: 100,
          repetitions: 1,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Rehearse graduation recital program weekly to maintain peak concert repertoire.",
          dailyGoalMinutes: 30,
          repetitions: 1,
          targetBpm: 100
        },
        commonMistakes: [
          {
            mistake: "Rushing transitions between pieces",
            rootCause: "Performance adrenaline causing breathless rushing.",
            visualIndicator: "Starting the next piece before hands and ears reset.",
            tactileFix: "Take 10 seconds of complete silence between each piece to reset physical touch."
          }
        ],
        quiz: [
          {
            id: "k6_1_2_q1",
            prompt: "What defines a truly comprehensive, professional graduation piano recital program?",
            options: [
              "A multi-era program demonstrating stylistic mastery across Baroque, Classical, Romantic, and Contemporary idioms",
              "Playing only one single song over and over",
              "Playing with one finger only",
              "Reading sheet music without playing"
            ],
            correctIndex: 0,
            explanation: "A complete recital demonstrates comprehensive versatility across all major musical eras and styles."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "You have traveled from first contact at Middle C to full concert virtuosity.",
            "Stylistic versatility allows you to interpret any musical work with authenticity.",
            "CONGRATULATIONS: You have graduated from the VIBEX Master Piano Curriculum!"
          ],
          muscleMemoryAnchor: "From Middle C to concert hall: the artist is born."
        },
        practiceHomework: {
          dailyDrill: "Maintain your 20-minute recital program as standing concert repertoire.",
          targetRepetitions: 1,
          reviewFrequency: "Weekly recital performance"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true
        },
        instrument: "keyboard",
        level: "level_6",
        chapterId: "k_ch_pro_recital",
        chapterTitle: "Chapter 11: Concert Performance & Graduation Recital"
      },
    ],
  },
];
