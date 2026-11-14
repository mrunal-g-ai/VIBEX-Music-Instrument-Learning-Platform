/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PracticeMapChapter } from '../../types/practiceMapCurriculum';

export const BANSURI_PRACTICE_CHAPTERS: PracticeMapChapter[] = [
  {
    id: "b_ch_embouchure_sadhana",
    instrument: "bansuri",
    level: "level_1",
    order: 1,
    title: "Chapter 1: Embouchure, Air Column & The Foundational Sa",
    subtitle: "Blow hole geometry, 70/30 lip coverage, knife-edge split, and 10s Sa",
    description: "Establish the foundational breath: roll blow hole against the lower lip, create a focused knife-edge airstream, and sustain pristine Sa sadhana for 10-15 seconds.",
    prerequisites: [],
    lessons: [
      {
        id: "B1.1.1",
        lessonNumber: "1.1",
        title: "Bansuri Anatomy, Blow Hole Geometry & Holding Posture",
        subtitle: "Natural bamboo physics, nodes, and relaxed seated posture",
        estimatedMinutes: 12,
        sourceReference: "Bansuri Curriculum Level 1 (Week 1, Lesson 1)",
        learningObjectives: [
          "Identify the Blowing Hole (Mukharandhra), Cork Stopper, and 6 or 7 Finger Tone Holes",
          "Sit in Sukhasana (cross-legged) or front-edge chair posture with erect spine",
          "Angle the flute downward at 15-20 degrees without collapsing the chest",
          "Support the flute using only thumbs and lower lip without finger squeezing"
        ],
        prerequisites: [],
        detailedTheory: "The Indian bansuri is an organic acoustic instrument carved from seasoned Assam bamboo. Unlike Western metal flutes with mechanical key pads, sound is created purely by the musician's lips directing air against the sharp outer edge of the Mukharandhra (blowing hole). Holding posture requires a straight spine so the diaphragm can expand 360 degrees without abdominal compression.",
        importantConcepts: [
          {
            term: "Mukharandhra (Blow Hole)",
            definition: "The circular opening near the closed cork end where the air jet splits to excite the acoustic bamboo column."
          },
          {
            term: "Bamboo Node Tuning",
            definition: "The natural acoustic resonance determined by the inner diameter and wall thickness of the seasoned bamboo."
          }
        ],
        diagram: {
          type: "bansuri_holes",
          title: "Bansuri Anatomy & Hole Layout",
          caption: "Cork Stopper -> Blow Hole -> 6 Main Tone Holes (3 Left Hand, 3 Right Hand) -> Vent Hole.",
          keyElements: [
            "Cork Stopper",
            "Blowing Hole",
            "Holes 1-2-3 (Left Hand)",
            "Holes 4-5-6 (Right Hand)"
          ],
          asciiDiagram: "[Cork] == (Blow Hole) ====== ( 1 ) ( 2 ) ( 3 ) === ( 4 ) ( 5 ) ( 6 ) == [Open End]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Establish Seated Base",
            instruction: "Sit cross-legged or on a firm chair with spine lengthened toward the ceiling.",
            mechanicalCue: "Shoulders relaxed; chest open like an umbrella.",
            visualFocus: "Head level looking straight ahead."
          },
          {
            stepNumber: 2,
            title: "Place Flute to Lower Lip",
            instruction: "Rest the inner rim of the blow hole against the crease of your lower lip.",
            mechanicalCue: "Flute points down 15 degrees to the right.",
            visualFocus: "Blow hole faces straight up."
          },
          {
            stepNumber: 3,
            title: "The 3-Point Balance Check",
            instruction: "Support flute with left thumb under hole 1, right thumb under hole 4, and lower lip.",
            mechanicalCue: "Zero grip tension from finger pads.",
            visualFocus: "Flute floats freely."
          }
        ],
        guidedExercise: {
          prompt: "Hold bansuri in playing posture for 30 seconds with calm diaphragmatic breathing.",
          targetTempoBpm: 60,
          repetitions: 4,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice posture and lip alignment in front of a mirror daily for 10 minutes.",
          dailyGoalMinutes: 10,
          repetitions: 5,
          targetBpm: 60
        },
        commonMistakes: [
          {
            mistake: "Slouching forward and compressing diaphragm",
            rootCause: "Tipping head down to meet the flute.",
            visualIndicator: "Hunched back and collapsed lung capacity.",
            tactileFix: "Bring the flute up to your lips; never bring your head down to the flute."
          }
        ],
        quiz: [
          {
            id: "b1_1_1_q1",
            prompt: "What is the primary acoustic function of the Mukharandhra (blow hole) on a bansuri?",
            options: [
              "To split the directed airstream across its sharp outer edge, creating acoustic vibration",
              "To catch condensation",
              "To look decorative",
              "To hold the fingers"
            ],
            correctIndex: 0,
            explanation: "The airstream splits across the edge of the blow hole, converting breath energy into sound."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Assam bamboo responds to organic breath, spine alignment, and posture.",
            "Bring the flute to your lips; keep your spine upright.",
            "3-point balance (thumbs and lip) frees the fingers to dance."
          ],
          muscleMemoryAnchor: "Tall spine, open chest, flute floats to the lip."
        },
        practiceHomework: {
          dailyDrill: "Perform 5 posture and breath centering resets before every bansuri session.",
          targetRepetitions: 5,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "B1.1.2"
        },
        instrument: "bansuri",
        level: "level_1",
        chapterId: "b_ch_embouchure_sadhana",
        chapterTitle: "Chapter 1: Embouchure, Air Column & The Foundational Sa"
      },
      {
        id: "B1.1.2",
        lessonNumber: "1.2",
        title: "Embouchure Formation & The 10-Second Sa Sadhana",
        subtitle: "70/30 lip ratio, pencil air stream, and deep resonant Sa vibration",
        estimatedMinutes: 18,
        sourceReference: "Bansuri Curriculum Level 1 (Week 1, Lesson 2)",
        learningObjectives: [
          "Cover roughly 25-30% of the blow hole with the fleshy lower lip",
          "Shape the lips as if saying the syllable 'Poo' with relaxed mouth corners",
          "Aim a thin, warm pencil-sized air stream downward at a 45-degree angle across the far rim",
          "Sustain the foundational swara Sa cleanly for 10 continuous seconds with steady tone"
        ],
        prerequisites: [
          "B1.1.1"
        ],
        detailedTheory: "In Indian classical music, 'Sa Sadhana' (meditation on the tonic root) is sacred. Producing the first clear tone requires forming the embouchure: lips are soft, the lower lip cushions one-third of the hole, and air is focused through a small elliptical aperture. Half the air enters the flute tube to create resonance; half splits outside across the edge.",
        importantConcepts: [
          {
            term: "Sa Sadhana",
            definition: "The meditative practice of sustaining the tonic swara Sa with complete breath control and pitch purity."
          },
          {
            term: "The Knife-Edge Air Split",
            definition: "Directing 50% of the airstream into the flute cavity and 50% across the outer bevel edge."
          }
        ],
        diagram: {
          type: "bansuri_holes",
          title: "Bansuri Embouchure Cross-Section & Sa Fingering",
          caption: "Blow hole: Lower lip covers 1/3 -> Top 3 holes CLOSED (Left hand), Bottom 3 OPEN -> Sounds Madhya Sa.",
          keyElements: [
            "Blow hole: 30% covered by lip",
            "Holes 1, 2, 3: CLOSED (● ● ●)",
            "Holes 4, 5, 6: OPEN (○ ○ ○)"
          ],
          asciiDiagram: "Blow: [Lip 30%] === Holes: [ ● ] [ ● ] [ ● ]   [ ○ ] [ ○ ] [ ○ ] ===> Sounds MADHYA SA"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Roll and Settle",
            instruction: "Place blow hole against center of lips; blow softly while slowly rolling flute outward.",
            mechanicalCue: "Stop rolling the exact instant a deep flute tone blooms.",
            visualFocus: "Notice the sweet spot angle."
          },
          {
            stepNumber: 2,
            title: "Close Top 3 Holes (Left Hand)",
            instruction: "Seal holes 1, 2, and 3 completely with left index, middle, and ring finger pads.",
            mechanicalCue: "Soft flat finger pads, not fingertips.",
            visualFocus: "Holes 4, 5, 6 remain wide open."
          },
          {
            stepNumber: 3,
            title: "The 10-Second Sa Breath",
            instruction: "Inhale from diaphragm; exhale steady warm air into blow hole; sustain Sa for 10 slow counts.",
            mechanicalCue: "Pitch must not waver or jump an octave.",
            visualFocus: "Calm, steady gaze."
          }
        ],
        guidedExercise: {
          prompt: "Sustain Madhya Sa for 10 seconds, rest 5 seconds, repeat 8 times with drone.",
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice Sa Sadhana for 15 minutes daily every morning before playing melodies.",
          dailyGoalMinutes: 15,
          repetitions: 10,
          targetBpm: 60
        },
        commonMistakes: [
          {
            mistake: "Airy, hissing tone without body",
            rootCause: "Blowing too high over the hole or hole too uncovered.",
            visualIndicator: "Rushing wind sound louder than flute resonance.",
            tactileFix: "Roll the flute slightly inward to cover more of the blow hole with lower lip."
          }
        ],
        quiz: [
          {
            id: "b1_1_2_q1",
            prompt: "How are the 6 tone holes fingered to produce the foundational Madhya Sa on a standard Indian bansuri?",
            options: [
              "Top 3 holes closed (Left hand), bottom 3 holes open",
              "All 6 holes closed",
              "All 6 holes open",
              "Only the bottom hole closed"
            ],
            correctIndex: 0,
            explanation: "Closing the upper 3 holes (1, 2, 3) produces the middle octave tonic swara Sa."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Sa is the mother of all ragas; Sa sadhana grounds the soul.",
            "Cover 1/3 of the blow hole with lower lip; blow warm air downward.",
            "Top 3 holes closed produces Madhya Sa."
          ],
          muscleMemoryAnchor: "Roll to the sweet spot, breathe warm air, sustain the Sa."
        },
        practiceHomework: {
          dailyDrill: "Perform 10 sustained 10-second Sa tones daily with tanpura drone.",
          targetRepetitions: 10,
          reviewFrequency: "Daily sadhana"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "B1.2.1"
        },
        instrument: "bansuri",
        level: "level_1",
        chapterId: "b_ch_embouchure_sadhana",
        chapterTitle: "Chapter 1: Embouchure, Air Column & The Foundational Sa"
      },
    ],
  },
  {
    id: "b_ch_middle_octave",
    instrument: "bansuri",
    level: "level_1",
    order: 2,
    title: "Chapter 2: Flat Finger Pads & Middle Octave Swaras",
    subtitle: "Komal Anguli Sparsh, Pa-Dha-Ni-Sa-Re-Ga-Ma, and complete Madhya Saptak",
    description: "Master the authentic Indian flat finger pad technique (covering holes with fleshy phalanges rather than fingertips), and complete all 7 swaras of the Madhya Saptak.",
    prerequisites: ["b_ch_embouchure_sadhana"],
    lessons: [
      {
        id: "B1.2.1",
        lessonNumber: "2.1",
        title: "Flat Finger Pad Technique (Komal Anguli Sparsh)",
        subtitle: "Airtight sealing with second phalange pads and relaxed wrist curve",
        estimatedMinutes: 18,
        sourceReference: "Bansuri Curriculum Level 1 (Week 3, Finger Pads)",
        learningObjectives: [
          "Cover tone holes with the flat fleshy pads of the fingers (between 1st and 2nd knuckle)",
          "Never use fingertips like a Western flute; keep fingers straight and relaxed",
          "Produce an airtight seal on all 6 tone holes simultaneously without muscular tension",
          "Play Mandra Pa (all 6 holes closed) with deep, resonant woody tone"
        ],
        prerequisites: [
          "B1.1.2"
        ],
        detailedTheory: "The defining physical technique of the Indian bansuri is 'Komal Anguli Sparsh' (soft finger contact). Because bansuri holes are large and widely spaced, using curved fingertips causes air leaks. Instead, masters lay the flat, fleshy pads (the second phalange of the fingers) across the holes. This allows the fingers to slide smoothly for microtonal meend glides.",
        importantConcepts: [
          {
            term: "Komal Anguli Sparsh",
            definition: "Sealing tone holes using the flat, fleshy second phalange pad rather than the curved fingertip."
          },
          {
            term: "Mandra Pa",
            definition: "The lowest foundational note on bansuri, produced when all 6 tone holes are completely sealed."
          }
        ],
        diagram: {
          type: "bansuri_holes",
          title: "Mandra Pa Fingering (All 6 Holes Sealed)",
          caption: "Holes 1, 2, 3 (LH) and Holes 4, 5, 6 (RH) all 100% SEALED (● ● ● ● ● ●).",
          keyElements: [
            "All 6 holes closed",
            "Flat finger pads",
            "Gentle warm air speed",
            "Deep bass resonance"
          ],
          asciiDiagram: "Blow Hole === [ ● ] [ ● ] [ ● ] === [ ● ] [ ● ] [ ● ] ===> MANDRA PA (Lowest Note)"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Check Finger Flatness",
            instruction: "Extend fingers across holes; verify the fleshy pads between knuckles cover each hole.",
            mechanicalCue: "Fingers are softly straight, not arched like piano claws.",
            visualFocus: "Check circle impressions on skin after releasing."
          },
          {
            stepNumber: 2,
            title: "Seal Left Hand",
            instruction: "Seal holes 1, 2, 3; blow steady Sa. Listen for airtight purity.",
            mechanicalCue: "Soft touch like touching flower petals.",
            visualFocus: "Zero whistling leaks."
          },
          {
            stepNumber: 3,
            title: "Seal Right Hand for Pa",
            instruction: "Lower right fingers 4, 5, 6 onto remaining holes; blow gentle, warm, slow air to sound Mandra Pa.",
            mechanicalCue: "Warm air like fogging a winter window.",
            visualFocus: "Deep resonant vibration in your hands."
          }
        ],
        guidedExercise: {
          prompt: "Play Sa (3 closed) -> descend to Pa (6 closed) in whole notes at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 6,
          audioFrequencyHz: 196.0
        },
        independentExercise: {
          prompt: "Practice sealing all 6 holes for Mandra Pa daily for 15 minutes until zero leaks occur.",
          dailyGoalMinutes: 15,
          repetitions: 8,
          targetBpm: 60
        },
        commonMistakes: [
          {
            mistake: "Squawking octave jump on Mandra Pa",
            rootCause: "Blowing with too much air velocity or air leaking through hole 6.",
            visualIndicator: "Flute jumps into high register shrill overtone.",
            tactileFix: "Blow much slower, warmer air; check right pinky/ring finger seal."
          }
        ],
        quiz: [
          {
            id: "b1_2_1_q1",
            prompt: "Why do bansuri masters use the flat fleshy pads of their fingers rather than fingertips to cover tone holes?",
            options: [
              "To create an airtight seal over large bamboo holes and enable smooth meend sliding",
              "Because they do not have fingernails",
              "To play louder",
              "To hold the flute tighter"
            ],
            correctIndex: 0,
            explanation: "Flat pads seal large holes effortlessly and allow graceful sliding for Indian classical meends."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Komal Anguli Sparsh is the authentic hallmark of Indian bansuri technique.",
            "Mandra Pa requires complete seal across all 6 holes with slow warm air.",
            "Keep fingers soft and flat like petals."
          ],
          muscleMemoryAnchor: "Flat pads, zero leaks, warm slow breath."
        },
        practiceHomework: {
          dailyDrill: "Perform 10 clean Mandra Pa tone sustains daily without octave cracking.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "B1.2.2"
        },
        instrument: "bansuri",
        level: "level_1",
        chapterId: "b_ch_middle_octave",
        chapterTitle: "Chapter 2: Flat Finger Pads & Middle Octave Swaras"
      },
      {
        id: "B1.2.2",
        lessonNumber: "2.2",
        title: "Complete Madhya Saptak Scale (Pa to Taar Sa)",
        subtitle: "Ascending Sargam: Pa - Dha - Ni - Sa - Re - Ga - Ma - Pa",
        estimatedMinutes: 20,
        sourceReference: "Bansuri Curriculum Level 1 (Week 4, Madhya Saptak)",
        learningObjectives: [
          "Fret all seven shuddha swaras in ascending order: Pa (6 closed), Dha (5 closed), Ni (4 closed), Sa (3 closed), Re (2 closed), Ga (1 closed), Ma (all open)",
          "Maintain uniform acoustic volume and pitch stability across all 7 swaras",
          "Execute descending avaroha from Ma down to Pa without air leaks",
          "Recite and play basic Sargam aroha-avaroha in steady tempo"
        ],
        prerequisites: [
          "B1.2.1"
        ],
        detailedTheory: "In Indian music, the octave is called 'Saptak'. By progressively lifting fingers from the bottom hole upward, the vibrating air column shortens, raising the pitch: All 6 closed = Pa; 5 closed = Dha; 4 closed = Ni; 3 closed = Sa (Tonic); 2 closed = Re; 1 closed = Ga; All open = Shuddha Ma. Mastering this natural acoustic progression completes Level 1.",
        importantConcepts: [
          {
            term: "Saptak",
            definition: "The Indian octave comprising seven basic swaras (Sa, Re, Ga, Ma, Pa, Dha, Ni)."
          },
          {
            term: "Aroha & Avaroha",
            definition: "The ascending scale path (Aroha) and descending scale path (Avaroha)."
          }
        ],
        diagram: {
          type: "bansuri_holes",
          title: "Complete 6-Hole Madhya Saptak Fingering Chart",
          caption: "Pa: ●●●●●● | Dha: ●●●●●○ | Ni: ●●●●○○ | Sa: ●●●○○○ | Re: ●●○○○○ | Ga: ●○○○○○ | Ma: ○○○○○○",
          keyElements: [
            "Pa: 6 closed",
            "Sa: 3 closed",
            "Ma: All open",
            "Smooth ascending progression"
          ],
          asciiDiagram: "Pa [●●●●●●] -> Dha [●●●●●○] -> Ni [●●●●○○] -> Sa [●●●○○○] -> Re [●●○○○○] -> Ga [●○○○○○] -> Ma [○○○○○○]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Ascend from Pa to Sa",
            instruction: "Start on Pa (all 6 closed); lift hole 6 for Dha; lift hole 5 for Ni; lift hole 4 for Sa.",
            mechanicalCue: "Keep fingers hovering barely 1cm above holes.",
            visualFocus: "Smooth stepping tone."
          },
          {
            stepNumber: 2,
            title: "Ascend from Sa to Ma",
            instruction: "From Sa (3 closed); lift hole 3 for Re; lift hole 2 for Ga; lift hole 1 for Shuddha Ma (all open).",
            mechanicalCue: "Support flute with thumbs and lower lip.",
            visualFocus: "Flute remains balanced."
          },
          {
            stepNumber: 3,
            title: "Descend Avaroha",
            instruction: "Descend Ma -> Ga -> Re -> Sa -> Ni -> Dha -> Pa in reverse order.",
            mechanicalCue: "Drop finger pads squarely over holes without clapping.",
            visualFocus: "Zero air hiss."
          }
        ],
        guidedExercise: {
          prompt: "Play full Aroha and Avaroha: Pa-Dha-Ni-Sa-Re-Ga-Ma-Ga-Re-Sa-Ni-Dha-Pa at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 6,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice full Madhya Saptak ascending and descending daily for 20 minutes.",
          dailyGoalMinutes: 20,
          repetitions: 8,
          targetBpm: 72
        },
        commonMistakes: [
          {
            mistake: "Losing flute balance on Ma (all holes open)",
            rootCause: "Not providing counter-balance with right pinky or chin.",
            visualIndicator: "Flute slipping off the lip on Ma.",
            tactileFix: "Rest right thumb firmly beneath hole 4 to stabilize the flute when fingers lift."
          }
        ],
        quiz: [
          {
            id: "b1_2_2_q1",
            prompt: "How is Shuddha Ma fingered on a standard 6-hole Indian bansuri?",
            options: [
              "All 6 tone holes are open",
              "All 6 holes closed",
              "Only top hole closed",
              "Only bottom hole closed"
            ],
            correctIndex: 0,
            explanation: "Opening all 6 tone holes produces Shuddha Ma in the Madhya saptak."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "All 7 swaras of the Madhya Saptak are now under your fingers.",
            "Lifting fingers progressively ascends from Pa to Ma.",
            "Congratulations on graduating Level 1: Absolute Beginner!"
          ],
          muscleMemoryAnchor: "6, 5, 4, 3, 2, 1, open: the ladder of swaras."
        },
        practiceHomework: {
          dailyDrill: "Perform full Madhya Saptak scale 10 times daily with tanpura drone.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "B2.1.1"
        },
        instrument: "bansuri",
        level: "level_1",
        chapterId: "b_ch_middle_octave",
        chapterTitle: "Chapter 2: Flat Finger Pads & Middle Octave Swaras"
      },
    ],
  },
  {
    id: "b_ch_first_frameworks",
    instrument: "bansuri",
    level: "level_2",
    order: 3,
    title: "Chapter 3: Shuddha Swaras, Thaat Bilawal & Thaat Yaman",
    subtitle: "The 10 Thaats, Tivra Ma (sharp 4th) half-hole angle, and Raga Yaman",
    description: "Understand the foundational Indian modal system (Thaats): master natural Thaat Bilawal, learn the delicate half-hole technique for Tivra Ma, and evoke Thaat Yaman.",
    prerequisites: ["b_ch_middle_octave"],
    lessons: [
      {
        id: "B2.1.1",
        lessonNumber: "3.1",
        title: "Tivra Ma (Sharp 4th) Technique & Thaat Yaman",
        subtitle: "Half-hole finger placement vs flute rolling angle for Tivra Ma (M')",
        estimatedMinutes: 20,
        sourceReference: "Bansuri Curriculum Level 2 (Month 2, Tivra Ma)",
        learningObjectives: [
          "Execute Tivra Ma (M') by covering exactly half of hole 1 (Left index finger)",
          "Alternatively execute Tivra Ma by rolling flute slightly outward with all holes open",
          "Distinguish Shuddha Ma (F natural) from Tivra Ma (F sharp) by ear with tanpura",
          "Play Thaat Yaman framework: 'Ni Re Ga M' Dha Ni Sa' evoking evening tranquility"
        ],
        prerequisites: [
          "B1.2.2"
        ],
        detailedTheory: "In Indian classical music, Ma is the only swara that has a sharp variant: Tivra Ma (M'). Thaat Yaman—the quintessential evening raga framework—uses Tivra Ma instead of Shuddha Ma. On bansuri, Tivra Ma is produced either by leaving hole 1 exactly half-covered with the left index pad, or by rolling the flute slightly outward to raise the pitch of the open tube by a precise semitone.",
        importantConcepts: [
          {
            term: "Tivra Ma (M')",
            definition: "The augmented fourth scale degree, fundamental to Raga Yaman and evening ragas."
          },
          {
            term: "Half-Hole (Ardh-Chhidra) Technique",
            definition: "Covering exactly 50% of a tone hole to produce a microtonal or semitone alteration."
          }
        ],
        diagram: {
          type: "bansuri_holes",
          title: "Tivra Ma (Half-Hole) vs Shuddha Ma Fingering",
          caption: "Shuddha Ma: [○○○○○○] (All open)  |  Tivra Ma: [◐○○○○○] (Hole 1 half-closed).",
          keyElements: [
            "Hole 1: 50% covered (◐)",
            "Holes 2-6: OPEN (○○○○○)",
            "Raises pitch 1 semitone"
          ],
          asciiDiagram: "Shuddha Ma: [ ○ ] [ ○ ] [ ○ ]   [ ○ ] [ ○ ] [ ○ ]\\nTivra Ma:   [ ◐ ] [ ○ ] [ ○ ]   [ ○ ] [ ○ ] [ ○ ]  (Hole 1 half-closed)"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Check Half-Hole Seal",
            instruction: "Slide left index finger so its pad covers exactly the upper half of hole 1.",
            mechanicalCue: "Verify lower half of hole 1 is completely exposed.",
            visualFocus: "Clean 50% crescent moon seal."
          },
          {
            stepNumber: 2,
            title: "Listen to the Sharp 4th",
            instruction: "Blow steady air; tune the pitch against tanpura until Tivra Ma rings pure without beat frequencies.",
            mechanicalCue: "Tivra Ma evokes intense serenity.",
            visualFocus: "Tuner reads exact semitone above Ma."
          },
          {
            stepNumber: 3,
            title: "Play Yaman Chalan",
            instruction: "Play: Mandra Ni -> Re -> Ga -> Tivra Ma -> Dha -> Ni -> Sa.",
            mechanicalCue: "Notice how the melody naturally omits Sa and Pa in ascent.",
            visualFocus: "Evoke tranquil evening atmosphere."
          }
        ],
        guidedExercise: {
          prompt: "Play Yaman phrase: Ni-Re-Ga, Re-Ga-M'-Dha, M'-Dha-Ni-Sa at 65 BPM.",
          targetTempoBpm: 65,
          repetitions: 6,
          audioFrequencyHz: 370.0
        },
        independentExercise: {
          prompt: "Practice half-hole Tivra Ma intonation daily for 15 minutes with tuner verification.",
          dailyGoalMinutes: 15,
          repetitions: 8,
          targetBpm: 72
        },
        commonMistakes: [
          {
            mistake: "Tivra Ma sounding flat",
            rootCause: "Covering too much of hole 1 (e.g. 70% instead of 50%).",
            visualIndicator: "Pitch sounds between Shuddha Ma and Tivra Ma.",
            tactileFix: "Uncover more of hole 1 until pitch rises cleanly to the sharp 4th."
          }
        ],
        quiz: [
          {
            id: "b2_1_1_q1",
            prompt: "How is Tivra Ma (M') produced on a standard 6-hole Indian bansuri?",
            options: [
              "Covering exactly half of hole 1 with the left index finger pad",
              "Closing all 6 holes",
              "Blowing as hard as possible",
              "Covering hole 6 half-way"
            ],
            correctIndex: 0,
            explanation: "Half-covering hole 1 sharpens the 4th degree, creating the pure Tivra Ma of Raga Yaman."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Tivra Ma (M') is the emotional heart of Raga Yaman and evening ragas.",
            "Covering half of hole 1 requires microscopic finger placement.",
            "Yaman's characteristic Ni-Re-Ga movement creates deep meditative peace."
          ],
          muscleMemoryAnchor: "Half-cover hole 1: pure Tivra Ma blossoms."
        },
        practiceHomework: {
          dailyDrill: "Perform Thaat Yaman aroha and avaroha 10 times daily with tanpura.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "B2.2.1"
        },
        instrument: "bansuri",
        level: "level_2",
        chapterId: "b_ch_first_frameworks",
        chapterTitle: "Chapter 3: Shuddha Swaras, Thaat Bilawal & Thaat Yaman"
      },
    ],
  },
  {
    id: "b_ch_alankars_taar_sa",
    instrument: "bansuri",
    level: "level_2",
    order: 4,
    title: "Chapter 4: Foundational Alankars & Reaching Taar Sa",
    subtitle: "Symmetrical permutation exercises and ascending to Taar Sa with air speed",
    description: "Develop fluid finger agility through classical alankars (permutations), jump across interval gaps, and ascend cleanly to high Taar Sa through increased air velocity.",
    prerequisites: ["b_ch_first_frameworks"],
    lessons: [
      {
        id: "B2.2.1",
        lessonNumber: "4.1",
        title: "Foundational Alankars & Reaching Taar Sa",
        subtitle: "3-note and 4-note permutations and high-register octave air acceleration",
        estimatedMinutes: 22,
        sourceReference: "Bansuri Curriculum Level 2 (Month 3, Alankars)",
        learningObjectives: [
          "Execute 3-note sequential alankars: Sa-Re-Ga, Re-Ga-Ma, Ga-Ma-Pa, Ma-Pa-Dha...",
          "Execute 4-note alankars: Sa-Re-Ga-Ma, Re-Ga-Ma-Pa, Ga-Ma-Pa-Dha...",
          "Ascend to Taar Sa (high C) by accelerating air stream velocity without blowing harder",
          "Play continuous alankars across 1.5 octaves at 80 BPM in steady Teentaal rhythm"
        ],
        prerequisites: [
          "B2.1.1"
        ],
        detailedTheory: "Alankars (ornaments) are the daily gym workouts of Indian classical musicians. They rewire the brain to execute complex permutations without hesitation. Reaching the upper octave (Taar Saptak, beginning at Taar Sa) does NOT require blowing with more muscular force—that only causes harsh overblowing. Instead, the lip aperture narrows slightly, accelerating air velocity like water through a garden hose nozzle.",
        importantConcepts: [
          {
            term: "Alankar Pattern",
            definition: "A mathematical melodic permutation repeated systematically across all scale degrees."
          },
          {
            term: "Air Stream Acceleration",
            definition: "Narrowing the lip opening to increase airspeed for effortless high-octave access."
          }
        ],
        diagram: {
          type: "bansuri_holes",
          title: "Taar Sa (High Tonic) Fingering & Air Column",
          caption: "Fingering identical to Madhya Sa (Holes 1, 2, 3 closed). Narrowed embouchure doubles air velocity.",
          keyElements: [
            "Holes 1, 2, 3: CLOSED (●●●○○○)",
            "Narrower lip aperture",
            "High octave frequency (523.25 Hz)"
          ],
          asciiDiagram: "Madhya Sa (Warm, slow air) =====[NARROW LIP OPENING]=====> Taar Sa (High, fast air stream)"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Play 3-Note Alankar",
            instruction: "Play: Sa-Re-Ga -> Re-Ga-Ma -> Ga-Ma-Pa -> Pa-Dha-Ni -> Dha-Ni-Sa.",
            mechanicalCue: "Clean finger lift; each note is equal in duration.",
            visualFocus: "Metronome at 72 BPM."
          },
          {
            stepNumber: 2,
            title: "The Taar Sa Transition",
            instruction: "On high Sa, gently narrow your lip opening and blow faster air.",
            mechanicalCue: "Do not blow harder from chest; narrow the lips like cooling hot soup.",
            visualFocus: "Tone shifts to brilliant high octave."
          },
          {
            stepNumber: 3,
            title: "Descend the Avaroha",
            instruction: "Descend Sa-Ni-Dha -> Ni-Dha-Pa -> Dha-Pa-Ma -> Pa-Ma-Ga -> Ma-Ga-Re -> Ga-Re-Sa.",
            mechanicalCue: "Relax lip aperture as pitch lowers.",
            visualFocus: "Smooth register descent."
          }
        ],
        guidedExercise: {
          prompt: "Perform 3-note and 4-note alankars at 75 BPM across the full range.",
          targetTempoBpm: 75,
          repetitions: 6,
          audioFrequencyHz: 523.25
        },
        independentExercise: {
          prompt: "Practice 5 foundational alankars daily for 20 minutes as your core technique routine.",
          dailyGoalMinutes: 20,
          repetitions: 6,
          targetBpm: 85
        },
        commonMistakes: [
          {
            mistake: "Blowing hard and violently into the flute to reach Taar Sa",
            rootCause: "Confusing air velocity with air volume.",
            visualIndicator: "Shrill, piercing overblow crack.",
            tactileFix: "Keep breath relaxed; merely narrow the lips to speed up the air."
          }
        ],
        quiz: [
          {
            id: "b2_2_1_q1",
            prompt: "How does a bansuri player ascend into the Taar Saptak (high octave) without harsh overblowing?",
            options: [
              "Narrow the lip opening to accelerate air velocity smoothly",
              "Blow with maximum chest force",
              "Open all the finger holes",
              "Turn the flute upside down"
            ],
            correctIndex: 0,
            explanation: "Narrowing the lip aperture increases air speed, smoothly exciting the second harmonic."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Alankars build the reflexive neuromuscular wiring of a classical maestro.",
            "Taar Sa is reached through air speed, not force.",
            "Congratulations on graduating Level 2: Foundation!"
          ],
          muscleMemoryAnchor: "Narrow the lips, speed the stream, soar to Taar Sa."
        },
        practiceHomework: {
          dailyDrill: "Perform 5 alankar patterns daily at 80 BPM with tanpura.",
          targetRepetitions: 5,
          reviewFrequency: "Daily practice"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "B3.1.1"
        },
        instrument: "bansuri",
        level: "level_2",
        chapterId: "b_ch_alankars_taar_sa",
        chapterTitle: "Chapter 4: Foundational Alankars & Reaching Taar Sa"
      },
    ],
  },
  {
    id: "b_ch_first_ragas",
    instrument: "bansuri",
    level: "level_3",
    order: 5,
    title: "Chapter 5: First Ragas: Raga Yaman Bandish in Teentaal",
    subtitle: "Raga grammar: Aroha, Avaroha, Vadi, Samvadi, Teentaal cycle, and Bandish",
    description: "Enter the classical Raga universe: master Raga Yaman's rules (Vadi Ga, Samvadi Ni), internalize the 16-beat Teentaal rhythm cycle, and perform a complete Madhyalaya Bandish.",
    prerequisites: ["b_ch_alankars_taar_sa"],
    lessons: [
      {
        id: "B3.1.1",
        lessonNumber: "5.1",
        title: "Raga Yaman Grammar & Teentaal Bandish",
        subtitle: "Vadi Gandhar, Samvadi Nishad, the Sam, and Sthayi-Antara composition",
        estimatedMinutes: 24,
        sourceReference: "Bansuri Curriculum Level 3 (Month 5, Classical Ragas)",
        learningObjectives: [
          "Explain Raga Yaman grammar: Vadi (King note) = Ga, Samvadi (Queen note) = Ni",
          "Identify the 16-beat Teentaal rhythm: 4 vibhags of 4 beats each (Sam on beat 1, Khali on beat 9)",
          "Perform traditional Madhyalaya Bandish opening on beat 9 (Khali) or beat 12",
          "Land authoritatively on the Sam (Beat 1) with melodic resolution"
        ],
        prerequisites: [
          "B2.2.1"
        ],
        detailedTheory: "A Raga is not merely a scale; it is a living musical personality governed by strict grammar. In Raga Yaman, Gandhar (Ga) is the Vadi (most prominent sovereign swara), and Nishad (Ni) is the Samvadi (minister swara). Teentaal is the queen of rhythmic cycles: 16 beats organized as 4+4+4+4. The climax of classical composition is the 'Sam'—beat 1—where melody and rhythm lock together in triumphant ecstasy.",
        importantConcepts: [
          {
            term: "Vadi & Samvadi",
            definition: "The primary dominant swara (Vadi) and secondary complementary swara (Samvadi) that define a raga's soul."
          },
          {
            term: "The Sam (Beat 1)",
            definition: "The first beat of the taal cycle, representing the point of maximum release and resolution."
          }
        ],
        diagram: {
          type: "schematic",
          title: "16-Beat Teentaal Structure & Bandish Entry",
          caption: "Beats 1-4 (Dha Dhin Dhin Dha) | 5-8 (Dha Dhin Dhin Dha) | 9-12 (Dha Tin Tin Ta) | 13-16 (Ta Dhin Dhin Dha).",
          keyElements: [
            "Beat 1: SAM (+)",
            "Beat 5: Tali 2",
            "Beat 9: KHALI (0)",
            "Beat 13: Tali 3"
          ],
          asciiDiagram: "1  2  3  4  |  5  6  7  8  |  9 10 11 12  | 13 14 15 16\\n[+  SAM  +] | [  TALI 2  ] | [0 KHALI 0] | [  TALI 3  ]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Clap the Teentaal",
            instruction: "Clap on 1, clap on 5, wave on 9 (Khali), clap on 13. Count out loud 1 to 16.",
            mechanicalCue: "Internalize the circular pulse in your body.",
            visualFocus: "Spot beat 1 (Sam)."
          },
          {
            stepNumber: 2,
            title: "Play the Sthayi Theme",
            instruction: "Begin melody on beat 9: 'M' Dha Ni Sa' -> resolve to Sam on beat 1 on Ga.",
            mechanicalCue: "Hold Ga with warm tone; feel the arrival on Sam.",
            visualFocus: "Harmonic and metric alignment."
          },
          {
            stepNumber: 3,
            title: "Perform the Antara",
            instruction: "Climb into the Taar Saptak for the Antara section: Ga-Ma-Pa-Dha-Ni-Sa.",
            mechanicalCue: "Brilliant high octave projection.",
            visualFocus: "Return smoothly to Sthayi."
          }
        ],
        guidedExercise: {
          prompt: "Perform complete Raga Yaman Sthayi and Antara with Teentaal tabla at 80 BPM.",
          targetTempoBpm: 80,
          repetitions: 4,
          audioFrequencyHz: 329.63
        },
        independentExercise: {
          prompt: "Practice Yaman bandish with tabla accompaniment daily for 25 minutes.",
          dailyGoalMinutes: 25,
          repetitions: 4,
          targetBpm: 85
        },
        commonMistakes: [
          {
            mistake: "Missing the Sam (landing early or late on beat 1)",
            rootCause: "Not tracking the 16-beat cycle during fast passages.",
            visualIndicator: "Melody resolves on beat 16 or beat 2 instead of 1.",
            tactileFix: "Tap your foot on beats 1, 5, 9, 13 throughout the entire performance."
          }
        ],
        quiz: [
          {
            id: "b3_1_1_q1",
            prompt: "What is the primary sovereign swara (Vadi) of evening Raga Yaman?",
            options: [
              "Gandhar (Ga)",
              "Shuddha Ma",
              "Pancham (Pa)",
              "Komal Dha"
            ],
            correctIndex: 0,
            explanation: "Gandhar (Ga) is the Vadi swara of Raga Yaman, receiving maximum emotional emphasis."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Raga Yaman evokes tranquil evening devotion and contemplation.",
            "Teentaal provides the 16-beat rhythmic foundation for classical bandishes.",
            "Landing authoritatively on Sam (beat 1) is the ultimate goal of classical improvisation."
          ],
          muscleMemoryAnchor: "Vadi Ga, Samvadi Ni, land on the Sam."
        },
        practiceHomework: {
          dailyDrill: "Perform full Raga Yaman bandish 5 times daily with tabla track.",
          targetRepetitions: 5,
          reviewFrequency: "Daily repertoire"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "B3.2.1"
        },
        instrument: "bansuri",
        level: "level_3",
        chapterId: "b_ch_first_ragas",
        chapterTitle: "Chapter 5: First Ragas: Raga Yaman Bandish in Teentaal"
      },
    ],
  },
  {
    id: "b_ch_two_octaves_layas",
    instrument: "bansuri",
    level: "level_3",
    order: 6,
    title: "Chapter 6: Mandra Saptak Depth & The Three Layas",
    subtitle: "Mandra saptak down to low Pa, Vilambit, Madhyalaya, and Drut tempo doubling",
    description: "Expand across 2 full octaves down into deep Mandra Saptak, and master the three classical tempos: Vilambit (slow), Madhyalaya (medium), and Drut (fast) with Dugun speed doubling.",
    prerequisites: ["b_ch_first_ragas"],
    lessons: [
      {
        id: "B3.2.1",
        lessonNumber: "6.1",
        title: "Mandra Saptak Resonance & Layakari (Barabar to Dugun)",
        subtitle: "Descending to low Pa and doubling tempo precisely with the tabla cycle",
        estimatedMinutes: 22,
        sourceReference: "Bansuri Curriculum Level 3 (Month 6, Tempo & Octaves)",
        learningObjectives: [
          "Descend smoothly from Madhya Sa down through Mandra Ni, Dha, and Pa",
          "Blow warm, relaxed chest resonance into lower bass swaras without octave cracking",
          "Execute Barabar (1 note per beat) and double smoothly into Dugun (2 notes per beat)",
          "Maintain absolute metronomic precision during tempo transitions"
        ],
        prerequisites: [
          "B3.1.1"
        ],
        detailedTheory: "Mandra Saptak (the lower octave) gives bansuri music its profound, meditative gravity. Reaching low Pa requires relaxing the embouchure completely and blowing warm air directly from the bottom of the lungs. Layakari (rhythmic play) is the science of tempo multiplication: transitioning from Barabar (single speed) to Dugun (double speed) requires doubling mental subdivision while physical gestures remain calm.",
        importantConcepts: [
          {
            term: "Mandra Saptak",
            definition: "The lower octave below the tonic Sa, noted with a dot beneath the swara (Ni., Dha., Pa.)."
          },
          {
            term: "Dugun Layakari",
            definition: "Doubling the melodic speed to play two evenly spaced swaras per beat without altering the tabla tempo."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Layakari Speed Doubling: Barabar -> Dugun",
          caption: "Beat: 1   2   3   4 | Barabar: Sa  Re  Ga  Ma | Dugun: Sa-Re  Ga-Ma  Pa-Dha  Ni-Sa.",
          keyElements: [
            "Barabar: 1 swara per beat",
            "Dugun: 2 swaras per beat",
            "Tabla tempo remains constant"
          ],
          asciiDiagram: "BARABAR: [ Beat 1: Sa ]   [ Beat 2: Re ]   [ Beat 3: Ga ]   [ Beat 4: Ma ]\\nDUGUN:   [ Beat 1: Sa-Re ] [ Beat 2: Ga-Ma ] [ Beat 3: Pa-Dha ] [ Beat 4: Ni-Sa ]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Descend to Mandra Pa",
            instruction: "From Sa, close hole 4 (Ni.), hole 5 (Dha.), hole 6 (Pa.); blow warm, slow breath.",
            mechanicalCue: "Feel chest cavity vibrate sympathetically.",
            visualFocus: "Rich, deep woody bass."
          },
          {
            stepNumber: 2,
            title: "Play Barabar (1x)",
            instruction: "Play 16-beat scale sequence in quarter notes at 60 BPM with tabla.",
            mechanicalCue: "Step on each beat like a walking pulse.",
            visualFocus: "Rock-steady rhythm."
          },
          {
            stepNumber: 3,
            title: "Double to Dugun (2x)",
            instruction: "Without speeding up the tabla, double your finger speed to play 2 notes per beat.",
            mechanicalCue: "Fingers move twice as fast; breathing stays relaxed.",
            visualFocus: "Clean, crisp rhythmic subdivision."
          }
        ],
        guidedExercise: {
          prompt: "Perform Yaman scale in Barabar (1x), then Dugun (2x) over Teentaal at 70 BPM.",
          targetTempoBpm: 70,
          repetitions: 6,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice Mandra saptak long tones and Dugun layakari daily for 20 minutes.",
          dailyGoalMinutes: 20,
          repetitions: 5,
          targetBpm: 75
        },
        commonMistakes: [
          {
            mistake: "Rushing during Dugun transition",
            rootCause: "Panic when doubling speed causing fingers to get ahead of the beat.",
            visualIndicator: "Arriving on Sam a beat too early.",
            tactileFix: "Subdivide internally: '1-and, 2-and, 3-and, 4-and'."
          }
        ],
        quiz: [
          {
            id: "b3_2_1_q1",
            prompt: "What does 'Dugun' mean in Indian classical rhythmic layakari?",
            options: [
              "Playing exactly two notes per beat while the underlying tempo remains constant",
              "Playing twice as loud",
              "Stopping the tabla",
              "Playing backwards"
            ],
            correctIndex: 0,
            explanation: "Dugun is the doubling of melodic density (two swaras per beat) against a constant taal."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Mandra Saptak provides deep meditative grounding.",
            "Layakari mastery allows you to weave complex rhythmic tapestries.",
            "Congratulations on graduating Level 3: Elementary!"
          ],
          muscleMemoryAnchor: "Warm air in the depths; double the pulse in Dugun."
        },
        practiceHomework: {
          dailyDrill: "Perform Barabar to Dugun transitions 5 times daily over 16-beat Teentaal.",
          targetRepetitions: 5,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "B4.1.1"
        },
        instrument: "bansuri",
        level: "level_3",
        chapterId: "b_ch_two_octaves_layas",
        chapterTitle: "Chapter 6: Mandra Saptak Depth & The Three Layas"
      },
    ],
  },
  {
    id: "b_ch_meend_bhairavi",
    instrument: "bansuri",
    level: "level_4",
    order: 7,
    title: "Chapter 7: The Art of Meend & Raga Bhairavi",
    subtitle: "Continuous finger sliding, microtones, Komal swaras, and Raga Bhairavi",
    description: "Unlock the crowning jewel of Indian music: the continuous microtonal glide (Meend), master all four Komal swaras (re, ga, dha, ni), and perform the beloved Raga Bhairavi.",
    prerequisites: ["b_ch_two_octaves_layas"],
    lessons: [
      {
        id: "B4.1.1",
        lessonNumber: "7.1",
        title: "Meend Mechanics: Continuous Microtonal Finger Sliding",
        subtitle: "Sliding finger pads laterally across hole bevels to produce unbroken pitch glides",
        estimatedMinutes: 24,
        sourceReference: "Bansuri Curriculum Level 4 (Month 8, Meend Art)",
        learningObjectives: [
          "Execute smooth 2-swara and 3-swara continuous meend glides without discrete pitch stepping",
          "Slide flat finger pad diagonally across the bamboo hole bevel under continuous breath",
          "Produce all 4 Komal (flat) swaras: Komal re, Komal ga, Komal dha, Komal ni",
          "Perform Raga Bhairavi bandish showcasing weeping, emotional meend curves"
        ],
        prerequisites: [
          "B3.2.1"
        ],
        detailedTheory: "Meend is the seamless, unbroken glide from one swara to another. Unlike Western music where notes are isolated architectural bricks, Indian music conceives of melody as a flowing ribbon of silk. To create a meend from Pa to Ma, the finger does not lift off the hole; it rolls or slides slowly off the rim, exposing the hole fraction by fraction so that every microtone (Shruti) between the two notes sings.",
        importantConcepts: [
          {
            term: "Meend (Glissando / Glide)",
            definition: "An unbroken vocal glide connecting two or more swaras through continuous microtonal transition."
          },
          {
            term: "Komal Swaras",
            definition: "The four flat swaras in Indian music: re, ga, dha, and ni, produced by half-covering holes."
          }
        ],
        diagram: {
          type: "bansuri_holes",
          title: "Meend Sliding Trajectory Across Bamboo Hole",
          caption: "Finger 100% closed -> Slides diagonally 25% -> 50% -> 75% -> 100% open. Continuous sound.",
          keyElements: [
            "Closed hole",
            "Diagonal slide",
            "Continuous breath flow",
            "Unbroken pitch curve"
          ],
          asciiDiagram: "[Closed: ●] ===[CONTINUOUS DIAGONAL SLIDE]===> [Half: ◐] ===[SLIDE]===> [Open: ○]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "The Slow Diagonal Slide",
            instruction: "Fret Pa; blow steady breath; slowly drag your right ring finger diagonally across hole 6 to reveal it.",
            mechanicalCue: "Hear pitch glide continuously upward without any sudden jump.",
            visualFocus: "Observe pad unmasking hole gradually."
          },
          {
            stepNumber: 2,
            title: "Komal Ga Half-Hole",
            instruction: "To play Komal ga (eb), slide finger 2 to cover exactly half of hole 2.",
            mechanicalCue: "Listen for the tender, melancholic minor 3rd.",
            visualFocus: "Crescent moon shape."
          },
          {
            stepNumber: 3,
            title: "The Bhairavi Cadence",
            instruction: "Glide from Sa to Komal re with an expressive meend, then down to Komal ni and Dha.",
            mechanicalCue: "Support tone with gentle warm diaphragm support.",
            visualFocus: "Lyrical emotional ache."
          }
        ],
        guidedExercise: {
          prompt: "Perform continuous 2-beat meend glides: Pa -> Ma, Ma -> Ga, Ga -> Re at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 6,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice Meend sliding exercises and Raga Bhairavi phrases daily for 20 minutes.",
          dailyGoalMinutes: 20,
          repetitions: 6,
          targetBpm: 65
        },
        commonMistakes: [
          {
            mistake: "Lifting finger too quickly creating a stepped jump",
            rootCause: "Impatience in finger drag speed.",
            visualIndicator: "Audible 'staircase' note stepping instead of a curve.",
            tactileFix: "Drag finger like dipping a spoon in honey; slow and continuous."
          }
        ],
        quiz: [
          {
            id: "b4_1_1_q1",
            prompt: "What physical finger motion produces a true vocal 'Meend' on an Indian bamboo bansuri?",
            options: [
              "Slowly sliding or rolling the flat finger pad diagonally across the hole rim under continuous breath",
              "Lifting the finger straight off the hole rapidly",
              "Shaking the flute side to side",
              "Blowing harder"
            ],
            correctIndex: 0,
            explanation: "Sliding the finger diagonally exposes the hole continuously, creating a smooth microtonal glide."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Meend is the sacred essence of Indian vocal and instrumental melody.",
            "Continuous finger sliding unlocks the 22 microtonal Shrutis.",
            "Raga Bhairavi expresses sublime universal devotion and longing."
          ],
          muscleMemoryAnchor: "Slide like honey; connect the swaras."
        },
        practiceHomework: {
          dailyDrill: "15 minutes of dedicated meend gliding drills daily across all 6 holes.",
          targetRepetitions: 15,
          reviewFrequency: "Daily sadhana"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "B4.2.1"
        },
        instrument: "bansuri",
        level: "level_4",
        chapterId: "b_ch_meend_bhairavi",
        chapterTitle: "Chapter 7: The Art of Meend & Raga Bhairavi"
      },
    ],
  },
  {
    id: "b_ch_gamak_darbari",
    instrument: "bansuri",
    level: "level_4",
    order: 8,
    title: "Chapter 8: Gamak Oscillation & Raga Darbari Kanada",
    subtitle: "Diaphragm pulses, heavy oscillations, and the royal somber majesty of Darbari",
    description: "Master the powerful diaphragmatic Gamak pulse, delicate Andolan oscillations on Komal Ga and Dha, and navigate the profound royal majesty of midnight Raga Darbari Kanada.",
    prerequisites: ["b_ch_meend_bhairavi"],
    lessons: [
      {
        id: "B4.2.1",
        lessonNumber: "8.1",
        title: "Gamak (Diaphragmatic Impulse) & Raga Darbari Kanada",
        subtitle: "Heavy rhythmic oscillation, Andolan on komal swaras, and Mandra saptak gravity",
        estimatedMinutes: 24,
        sourceReference: "Bansuri Curriculum Level 4 (Month 10, Gamak & Darbari)",
        learningObjectives: [
          "Execute authentic Gamak: forceful rhythmic pulses generated from the abdominal diaphragm",
          "Differentiate rapid Gamak pulses from delicate vocal Andolan oscillations",
          "Master Darbari's characteristic oscillating Komal Ga (g) and Komal Dha (d)",
          "Perform the meditative Alaap of Raga Darbari Kanada deep in Mandra Saptak"
        ],
        prerequisites: [
          "B4.1.1"
        ],
        detailedTheory: "Gamak is a forceful, wave-like oscillation where the pitch rises and falls with heavy athletic momentum, generated by pulsing the diaphragm muscles like a heartbeat ('ha-ha-ha'). Created for the Mughal royal court by Tansen, Raga Darbari Kanada is the emperor of midnight ragas. Its Komal Ga and Komal Dha are not stationary pitches; they are sung with slow, agonizing Andolan (microtonal oscillations).",
        importantConcepts: [
          {
            term: "Gamak",
            definition: "A heavy, pulsating vocal ornament driven by rapid diaphragmatic breath pressure impulses."
          },
          {
            term: "Andolan",
            definition: "A slow, delicate, microtonal swing on a specific swara, essential to Ragas like Darbari and Bhairav."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Diaphragm Gamak Waveform & Darbari Komal Ga",
          caption: "Diaphragm pulses (Ha - Ha - Ha) -> Creates forceful acoustic pressure waves inside bamboo.",
          keyElements: [
            "Abdominal pulse",
            "Wave-like oscillation",
            "Slow Andolan on Komal Ga",
            "Midnight majesty"
          ],
          asciiDiagram: "Diaphragm Pulse: [PULSE] ~~~ [PULSE] ~~~ [PULSE] ===> Wave-like Gamak Oscillation"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "The Diaphragm 'Ha' Drill",
            instruction: "Blow Sa; pulse your lower stomach muscles inward rhythmically: 'ha-ha-ha'.",
            mechanicalCue: "Throat remains open; power comes purely from stomach pump.",
            visualFocus: "Hear pitch bounce with deep authority."
          },
          {
            stepNumber: 2,
            title: "Execute Andolan on Ga",
            instruction: "Fret Komal Ga in Darbari; oscillate finger 2 slowly between 40% and 60% hole coverage.",
            mechanicalCue: "Hear the haunting microtonal swing.",
            visualFocus: "Slow, dignified wave."
          },
          {
            stepNumber: 3,
            title: "The Royal Darbari Cadence",
            instruction: "Play: Mandra Dha -> Ni -> Sa -> oscillating Komal Ga -> Re -> Sa.",
            mechanicalCue: "Play with imperial gravity and stillness.",
            visualFocus: "Midnight serenity."
          }
        ],
        guidedExercise: {
          prompt: "Perform Darbari Kanada opening Alaap with Gamak and Andolan at 50 BPM.",
          targetTempoBpm: 50,
          repetitions: 4,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice diaphragmatic gamak drills and Raga Darbari daily for 25 minutes.",
          dailyGoalMinutes: 25,
          repetitions: 4,
          targetBpm: 60
        },
        commonMistakes: [
          {
            mistake: "Pulsing from the throat rather than diaphragm",
            rootCause: "Constricting vocal cords creating a choked sound.",
            visualIndicator: "Neck muscles visibly straining.",
            tactileFix: "Keep throat completely relaxed; pulse strictly from the lower belly."
          }
        ],
        quiz: [
          {
            id: "b4_2_1_q1",
            prompt: "From where in the body is the physical power for an authentic Indian classical Gamak generated?",
            options: [
              "The lower abdominal diaphragm muscles pulsing rhythmically",
              "The vocal cords in the throat",
              "Tapping the fingers on the flute",
              "Shaking the head"
            ],
            correctIndex: 0,
            explanation: "Gamak requires deep abdominal breath pulses to create powerful acoustic pressure waves."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Gamak adds immense power, weight, and dramatic majesty to bansuri performance.",
            "Andolan on Komal Ga and Dha defines the royal soul of Raga Darbari.",
            "You have conquered Level 4: Intermediate!"
          ],
          muscleMemoryAnchor: "Pulse from the belly; swing the Andolan."
        },
        practiceHomework: {
          dailyDrill: "Perform Darbari Kanada Alaap daily with tanpura.",
          targetRepetitions: 3,
          reviewFrequency: "Daily sadhana"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "B5.1.1"
        },
        instrument: "bansuri",
        level: "level_4",
        chapterId: "b_ch_gamak_darbari",
        chapterTitle: "Chapter 8: Gamak Oscillation & Raga Darbari Kanada"
      },
    ],
  },
  {
    id: "b_ch_taans_bageshri",
    instrument: "bansuri",
    level: "level_5",
    order: 9,
    title: "Chapter 9: Rapid Taans & Raga Bageshri",
    subtitle: "Sapaat taans at 120+ BPM, chhoot taans, Raga Bageshri, and Tihai mathematics",
    description: "Achieve blistering melodic velocity: master Sapaat taans in 16th notes at 120+ BPM, crooked Chhoot taans, interpret the romantic Raga Bageshri, and calculate mathematical Tihais.",
    prerequisites: ["b_ch_gamak_darbari"],
    lessons: [
      {
        id: "B5.1.1",
        lessonNumber: "9.1",
        title: "Sapaat Taans at 120+ BPM & Tihai Mathematics",
        subtitle: "Rapid straight scale runs in Drut Teentaal and 3-fold landing on Sam",
        estimatedMinutes: 24,
        sourceReference: "Bansuri Curriculum Level 5 (Month 12, Fast Taans)",
        learningObjectives: [
          "Execute straight Sapaat taans across 2 octaves at 120+ BPM in Drut laya",
          "Apply light tonguing ('Ta-Ka' or throat articulators) to define individual swaras",
          "Perform Raga Bageshri bandish celebrating union and romantic longing",
          "Construct a mathematical 3-fold Tihai that lands squarely on the Sam (Beat 1)"
        ],
        prerequisites: [
          "B4.2.1"
        ],
        detailedTheory: "Taans are fast improvisational flourishes that demonstrate a maestro's virtuosity. 'Sapaat' means straight: ascending or descending the entire raga scale in blazing sixteenth notes without breaks. A 'Tihai' is a melodic/rhythmic phrase repeated exactly three times so that the final note of the third repetition lands triumphantly on the Sam (Beat 1).",
        importantConcepts: [
          {
            term: "Sapaat Taan",
            definition: "A straight, uninterrupted scalar sprint across octaves at high speed."
          },
          {
            term: "Tihai",
            definition: "A rhythmic formula repeated three times with equal pauses designed to conclude on beat 1."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Mathematical Tihai Structure Landing on Sam",
          caption: "[Phrase 1] -> [Gap] -> [Phrase 2] -> [Gap] -> [Phrase 3] =====> [SAM (Beat 1)]!",
          keyElements: [
            "Equal phrase length",
            "Equal gap length",
            "Mathematical precision",
            "Culmination on beat 1"
          ],
          asciiDiagram: "[PHRASE 1] -> [Pause] -> [PHRASE 2] -> [Pause] -> [PHRASE 3] ====> [SAM (Beat 1)!]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Bageshri Scale Velocity",
            instruction: "Ascend Bageshri: Sa - Komal ga - Ma - Dha - Komal ni - Sa at 100 BPM in 16th notes.",
            mechanicalCue: "Featherweight finger lift; stay within 5mm of holes.",
            visualFocus: "Relaxed hands."
          },
          {
            stepNumber: 2,
            title: "Push to 120+ BPM",
            instruction: "Accelerate metronome to 120 BPM; maintain continuous airstream without running out of breath.",
            mechanicalCue: "Let fingers flutter like hummingbird wings.",
            visualFocus: "Effortless speed."
          },
          {
            stepNumber: 3,
            title: "Execute the Tihai",
            instruction: "Calculate a 5-beat phrase: play phrase, rest 1 beat, repeat, rest 1 beat, play phrase, hit Sam on 1.",
            mechanicalCue: "Hear the mathematical resolution lock with tabla.",
            visualFocus: "Triumphant climax."
          }
        ],
        guidedExercise: {
          prompt: "Perform Bageshri Sapaat taans and 3-fold Tihai at 120 BPM with Drut Teentaal.",
          targetTempoBpm: 120,
          repetitions: 6,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Practice taan agility and tihai calculations daily for 25 minutes.",
          dailyGoalMinutes: 25,
          repetitions: 6,
          targetBpm: 130
        },
        commonMistakes: [
          {
            mistake: "Losing breath halfway through the taan",
            rootCause: "Blowing too much air volume at high speed.",
            visualIndicator: "Chest deflating completely in 2 seconds.",
            tactileFix: "Keep embouchure opening tiny; speed requires air pressure, not volume."
          }
        ],
        quiz: [
          {
            id: "b5_1_1_q1",
            prompt: "What is the structural definition of a 'Tihai' in Indian classical music?",
            options: [
              "A melodic or rhythmic phrase repeated three times to conclude on the Sam (Beat 1)",
              "A slow meditation",
              "Playing alone without tabla",
              "A flute made of metal"
            ],
            correctIndex: 0,
            explanation: "A Tihai is a mathematical 3-fold phrase designed to land authoritatively on beat 1."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Sapaat taans showcase peak digital and respiratory velocity.",
            "Tihais unite mathematical intellect with explosive musical climax.",
            "Congratulations on conquering Level 5: Upper Intermediate!"
          ],
          muscleMemoryAnchor: "Fast stream, light fingers, land on the Sam."
        },
        practiceHomework: {
          dailyDrill: "15 minutes of Sapaat taans and Tihai drills daily at 120 BPM.",
          targetRepetitions: 15,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "B6.1.1"
        },
        instrument: "bansuri",
        level: "level_5",
        chapterId: "b_ch_taans_bageshri",
        chapterTitle: "Chapter 9: Rapid Taans & Raga Bageshri"
      },
    ],
  },
  {
    id: "b_ch_concert_raga_mastery",
    instrument: "bansuri",
    level: "level_6",
    order: 11,
    title: "Chapter 10: Complete Concert Raga Performance",
    subtitle: "Full Alaap, Jod, Jhala, Vilambit Gat, Drut Gat, and Senior Graduation Recital",
    description: "Reach the summit of Indian classical bansuri artistry: master the complete classical concert progression (Alaap -> Jod -> Jhala -> Vilambit -> Drut -> Jhala), and perform your Senior Graduation Recital.",
    prerequisites: ["b_ch_taans_bageshri"],
    lessons: [
      {
        id: "B6.1.1",
        lessonNumber: "10.1",
        title: "Full Concert Architecture & Senior Graduation Recital",
        subtitle: "Alaap (Unmetered), Jod (Pulse), Jhala (Rhythmic crescendo), and Gat with Tabla",
        estimatedMinutes: 30,
        sourceReference: "Bansuri Curriculum Level 6 (Month 18, Graduation Performance)",
        learningObjectives: [
          "Perform unmetered Alaap: unveiling the raga swara-by-swara from Mandra to Taar",
          "Execute Jod (introduction of pulse without drums) and Jhala (high-speed rhythmic drone strumming)",
          "Lead the transition from Vilambit Gat (slow composition) to Drut Gat with tabla accompaniment",
          "Perform a comprehensive 20-minute Senior Graduation Recital certifying Master status in VIBEX"
        ],
        prerequisites: [
          "B5.1.1"
        ],
        detailedTheory: "A full classical Indian performance is a spiritual journey lasting from meditative silence to ecstatic climax. In the Alaap, the artist explores each swara in timeless eternity with meends and gamaks. In the Jod, an internal rhythmic pulse emerges. In Jhala, rapid rhythmic strokes against the open drone swaras build intoxicating excitement before the tabla enters for the Gat.",
        importantConcepts: [
          {
            term: "Alaap-Jod-Jhala Arc",
            definition: "The tripartite unmetered classical prelude moving from meditative exploration to rhythmic fury."
          },
          {
            term: "Sawal-Jawab",
            definition: "A musical dialogue of rapid call-and-response exchanges between bansuri and tabla."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Complete Indian Classical Concert Progression",
          caption: "Part 1: Alaap (Meditative) -> Part 2: Jod (Pulse) -> Part 3: Jhala (Ecstasy) -> Part 4: Bandish with Tabla",
          keyElements: [
            "Unmetered Alaap (Mandra)",
            "Rhythmic Jod",
            "High Jhala",
            "Vilambit to Drut Gat"
          ],
          asciiDiagram: "[ALAAP: Meditative Silence] ==> [JOD: Pulse] ==> [JHALA: Speed] ==> [GAT: Tabla Bandish Climax]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Breathe and Settle into Alaap",
            instruction: "Sit before audience with tanpura drone; unfold Mandra saptak notes with slow, deep, reverent meends.",
            mechanicalCue: "Total stillness; allow silence to speak.",
            visualFocus: "Inner spiritual focus."
          },
          {
            stepNumber: 2,
            title: "Introduce Jod and Jhala",
            instruction: "Establish internal tempo pulse without drums; build into rapid Jhala with high Taar Sa drone strikes.",
            mechanicalCue: "Hypnotic rhythmic momentum.",
            visualFocus: "Accelerating energy."
          },
          {
            stepNumber: 3,
            title: "The Concert Graduation Climax",
            instruction: "Perform complete Gat in Teentaal with tabla; trade Sawal-Jawab; conclude with a stunning 3-fold Tihai on Sam.",
            mechanicalCue: "Every breath and finger motion is second nature.",
            visualFocus: "Transcendence."
          }
        ],
        guidedExercise: {
          prompt: "Perform complete 20-minute Senior Bansuri Graduation Recital run-through.",
          targetTempoBpm: 100,
          repetitions: 1,
          audioFrequencyHz: 261.63
        },
        independentExercise: {
          prompt: "Rehearse graduation concert recital weekly to maintain peak concert bansuri mastery.",
          dailyGoalMinutes: 35,
          repetitions: 1,
          targetBpm: 100
        },
        commonMistakes: [
          {
            mistake: "Rushing the Alaap into fast playing too quickly",
            rootCause: "Impatience and nervous performance energy.",
            visualIndicator: "Playing fast runs in the first 2 minutes.",
            tactileFix: "Spend at least 5 full minutes exploring only Sa, Ni, Dha, and Pa in the lower depths."
          }
        ],
        quiz: [
          {
            id: "b6_1_1_q1",
            prompt: "What is the artistic purpose of the unmetered 'Alaap' section in an Indian classical performance?",
            options: [
              "To systematically unveil the personality and spiritual mood of the raga without rhythm",
              "To tune the tabla",
              "To play as fast as possible",
              "To take a break"
            ],
            correctIndex: 0,
            explanation: "Alaap is the sacred, unmetered exploration of the raga's emotional and melodic soul."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "You have traveled from your very first 10-second Sa breath to full classical concert mastery.",
            "The bamboo flute connects breath, mind, and the cosmos into pure music.",
            "CONGRATULATIONS: You have graduated from the VIBEX Master Bansuri Curriculum!"
          ],
          muscleMemoryAnchor: "From breath on bamboo to divine melody: the bansuri journey is fulfilled."
        },
        practiceHomework: {
          dailyDrill: "Perform your full 20-minute Raga Yaman concert program as standing master repertoire.",
          targetRepetitions: 1,
          reviewFrequency: "Weekly concert performance"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true
        },
        instrument: "bansuri",
        level: "level_6",
        chapterId: "b_ch_concert_raga_mastery",
        chapterTitle: "Chapter 10: Complete Concert Raga Performance"
      },
    ],
  },
];
