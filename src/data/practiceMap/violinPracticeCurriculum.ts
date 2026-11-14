/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PracticeMapChapter } from '../../types/practiceMapCurriculum';

export const VIOLIN_PRACTICE_CHAPTERS: PracticeMapChapter[] = [
  {
    id: "v_ch_setup_bow",
    instrument: "violin",
    level: "level_1",
    order: 1,
    title: "Chapter 1: Ergonomic Violin Hold & French Bow Grip",
    subtitle: "Collarbone balance, chinrest weight, curved thumb bow hold, and open strings",
    description: "Establish tension-free violin posture: collarbone balance without left-hand gripping, flexible right-hand bow grip with curved thumb and pinky, and open string tone.",
    prerequisites: [],
    lessons: [
      {
        id: "V1.1.1",
        lessonNumber: "1.1",
        title: "Violin Balance Point: Collarbone & Jaw Rest",
        subtitle: "Supporting the instrument without left-hand clamp tension",
        estimatedMinutes: 12,
        sourceReference: "Violin Curriculum Level 1 (Week 1, Lesson 1)",
        learningObjectives: [
          "Rest the violin lower bout on the left collarbone with scroll angled 45 degrees left",
          "Lower jaw weight gently onto the chinrest without tightening neck muscles",
          "Hold the violin horizontally for 20 seconds with left hand completely free",
          "Maintain a straight, supple left wrist aligned with the forearm"
        ],
        prerequisites: [],
        detailedTheory: "The violin is not held by the left hand; it is balanced between the collarbone and the natural weight of the head resting on the chinrest. If the left hand squeezes the neck to support the instrument, the fretting fingers lose their freedom to shift and vibrate. The shoulder rest fills the ergonomic gap between collarbone and jaw.",
        importantConcepts: [
          {
            term: "Collarbone Shelf",
            definition: "Resting the instrument body flat on the collarbone bone shelf rather than on the shoulder muscle."
          },
          {
            term: "Head Weight vs Clamping",
            definition: "Letting the natural 10-12 lb gravitational weight of the head rest on the chinrest without clenching neck muscles."
          }
        ],
        diagram: {
          type: "fingerboard",
          title: "Violin Posture & Collarbone Balance Angle",
          caption: "Scroll pointing 45 degrees forward-left. Left wrist straight and soft.",
          keyElements: [
            "Collarbone contact",
            "Chinrest under jaw",
            "Left hand floats free",
            "Straight wrist line"
          ],
          asciiDiagram: "[Jaw Weight] ---> [Chinrest] === [Violin on Collarbone] ===> [Scroll at 45° Angle]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Place on Collarbone",
            instruction: "Stand tall; place the violin on your left collarbone with scroll pointing forward-left.",
            mechanicalCue: "Do not hike left shoulder up to meet violin.",
            visualFocus: "Scroll at nose height."
          },
          {
            stepNumber: 2,
            title: "Rest Head on Chinrest",
            instruction: "Turn head gently to the left; drop jaw weight onto the chinrest.",
            mechanicalCue: "Heavy head like falling asleep on a pillow.",
            visualFocus: "Relax neck and throat."
          },
          {
            stepNumber: 3,
            title: "The No-Hands Test",
            instruction: "Take left hand completely away; let arm hang by your side while holding violin securely for 15 seconds.",
            mechanicalCue: "Violin stays perfectly horizontal.",
            visualFocus: "Zero left-hand support."
          }
        ],
        guidedExercise: {
          prompt: "Hold violin with chin and collarbone for 20 seconds, rest 10 seconds, repeat 5 times.",
          targetTempoBpm: 60,
          repetitions: 5,
          audioFrequencyHz: 440.0
        },
        independentExercise: {
          prompt: "Perform no-hands violin balance drill daily for 10 minutes.",
          dailyGoalMinutes: 10,
          repetitions: 5,
          targetBpm: 60
        },
        commonMistakes: [
          {
            mistake: "Hicking left shoulder upward",
            rootCause: "Compensating for poorly adjusted shoulder rest.",
            visualIndicator: "Left shoulder bunched up to the ear.",
            tactileFix: "Adjust shoulder rest height so shoulders remain completely relaxed."
          }
        ],
        quiz: [
          {
            id: "v1_1_1_q1",
            prompt: "How should the violin be supported when holding it in correct playing posture?",
            options: [
              "Balanced between collarbone and natural head weight on chinrest, leaving left hand free",
              "Gripped tightly like a baseball bat with the left hand",
              "Rested on the knees",
              "Held between both elbows"
            ],
            correctIndex: 0,
            explanation: "Collarbone and head weight balance the instrument, freeing the left hand for fluid shifting."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "The collarbone is the shelf; the head provides gentle balancing weight.",
            "The left hand must remain completely free to move.",
            "Shoulders must stay level and relaxed."
          ],
          muscleMemoryAnchor: "Collarbone shelf, heavy jaw, free hand."
        },
        practiceHomework: {
          dailyDrill: "Perform the 20-second no-hands balance drill 5 times before practicing.",
          targetRepetitions: 5,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "V1.1.2"
        },
        instrument: "violin",
        level: "level_1",
        chapterId: "v_ch_setup_bow",
        chapterTitle: "Chapter 1: Ergonomic Violin Hold & French Bow Grip"
      },
      {
        id: "V1.1.2",
        lessonNumber: "1.2",
        title: "The Balanced Bow Hold: Curved Thumb & Pinky",
        subtitle: "Frog balance point, thumb bump, and the windshield wiper drill",
        estimatedMinutes: 16,
        sourceReference: "Violin Curriculum Level 1 (Week 1, Lesson 2)",
        learningObjectives: [
          "Place bent right thumb tip against the stick at the frog notch",
          "Drape middle and ring fingers softly over the frog",
          "Rest index finger diagonally across the stick at its middle knuckle",
          "Curve pinky finger on TOP of the octagonal bow stick to act as counterbalance",
          "Execute the 'windshield wiper' drill in the air with flexible fingers"
        ],
        prerequisites: [
          "V1.1.1"
        ],
        detailedTheory: "The violin bow hold is a masterpiece of dynamic balance, not a grip. The thumb acts as a fulcrum beneath the stick, while the pinky sits on top of the stick acting as a dynamic counterweight when playing near the frog. The index finger controls bow weight and soundpoint penetration. All 5 fingers must remain curved and flexible like springs.",
        importantConcepts: [
          {
            term: "Bent Thumb (Thumb Bump)",
            definition: "The right thumb knuckle must curve convexly outward; never hyperextend or collapse into a locked joint."
          },
          {
            term: "Pinky Balance Counterweight",
            definition: "Curved pinky tip balancing on top of the stick to lift bow weight at the heavy frog."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Violin Bow Hold Hand Architecture",
          caption: "Curved pinky on top; bent thumb underneath stick near frog notch; middle/ring over frog; index leans diagonally.",
          keyElements: [
            "Bent thumb tip at frog notch",
            "Middle & ring drape frog",
            "Index leans at middle knuckle",
            "Pinky curves on top"
          ],
          asciiDiagram: "Pinky (Curved on top) ---> [ Stick ] <--- Index (Leans on side)\\n                            ^\\n                  Thumb (Bent Tip beneath stick)"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Position Bent Thumb",
            instruction: "Place tip of bent right thumb into the groove where frog meets stick.",
            mechanicalCue: "Thumb knuckle points outward (the thumb bump).",
            visualFocus: "Verify thumb is not locked flat."
          },
          {
            stepNumber: 2,
            title: "Drape Middle & Ring",
            instruction: "Drape middle finger opposite thumb; ring finger covers the mother-of-pearl eye.",
            mechanicalCue: "Fingers hang softly like wet noodles.",
            visualFocus: "Check relaxed knuckles."
          },
          {
            stepNumber: 3,
            title: "Place Curved Pinky",
            instruction: "Rest the rounded tip of your pinky directly on top of the stick.",
            mechanicalCue: "Pinky acts as a spring; feel it lift the bow tip.",
            visualFocus: "Pinky stays curved like an arch."
          },
          {
            stepNumber: 4,
            title: "Windshield Wiper Drill",
            instruction: "Hold bow vertically in the air; rotate wrist slowly side-to-side 10 times like a windshield wiper.",
            mechanicalCue: "Fingers adjust dynamically without dropping bow.",
            visualFocus: "Supple hand motion."
          }
        ],
        guidedExercise: {
          prompt: "Perform 10 windshield wipers in the air, followed by 10 pinky pushups on the stick.",
          targetTempoBpm: 60,
          repetitions: 4,
          audioFrequencyHz: 440.0
        },
        independentExercise: {
          prompt: "Practice bow hold setup on a pencil or bow for 10 minutes daily.",
          dailyGoalMinutes: 10,
          repetitions: 5,
          targetBpm: 60
        },
        commonMistakes: [
          {
            mistake: "Locked, hyperextended thumb",
            rootCause: "Pinching the bow stick like a pencil.",
            visualIndicator: "Thumb knuckle caving inward.",
            tactileFix: "Touch thumb to index fingertip to make a circle; transfer that round shape to the bow."
          }
        ],
        quiz: [
          {
            id: "v1_1_2_q1",
            prompt: "How should the right thumb and pinky be shaped during a proper violin bow hold?",
            options: [
              "Both thumb and pinky must remain curved and flexible like springs",
              "Both thumb and pinky locked completely straight and stiff",
              "Pinky wrapped underneath the frog",
              "Thumb tucked into palm"
            ],
            correctIndex: 0,
            explanation: "Curved thumb and pinky provide the dynamic balance and shock absorption necessary for fluid tone production."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "The bow hold is a dynamic balance system, never a rigid grip.",
            "Bent thumb is the fulcrum; curved pinky is the counterweight.",
            "Flexible fingers absorb shock and create seamless bow direction changes."
          ],
          muscleMemoryAnchor: "Round thumb bump, perched pinky, flexible springs."
        },
        practiceHomework: {
          dailyDrill: "Perform 20 windshield wipers and 10 pinky pushups daily before touching strings.",
          targetRepetitions: 20,
          reviewFrequency: "Daily warmup"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "V1.2.1"
        },
        instrument: "violin",
        level: "level_1",
        chapterId: "v_ch_setup_bow",
        chapterTitle: "Chapter 1: Ergonomic Violin Hold & French Bow Grip"
      },
    ],
  },
  {
    id: "v_ch_open_strings",
    instrument: "violin",
    level: "level_1",
    order: 2,
    title: "Chapter 2: Tone Production & Soundpoint Lanes",
    subtitle: "Open strings (G, D, A, E), Soundpoint 3, and whole bow distribution",
    description: "Produce pure, ringing tone across all 4 open strings (G3, D4, A4, E5), maintain parallel bow trajectory at Soundpoint 3, and divide bow into Frog, Middle, and Tip lanes.",
    prerequisites: ["v_ch_setup_bow"],
    lessons: [
      {
        id: "V1.2.1",
        lessonNumber: "2.1",
        title: "Soundpoint 3: Halfway Between Bridge and Fingerboard",
        subtitle: "Bow speed, bow weight, and contact point alignment",
        estimatedMinutes: 18,
        sourceReference: "Violin Curriculum Level 1 (Week 2, Open Strings)",
        learningObjectives: [
          "Place bow hair flat on the string at Soundpoint 3 (halfway between bridge and fingerboard)",
          "Pull a straight down-bow from frog to tip parallel to the bridge",
          "Push a straight up-bow from tip back to frog without skating sideways",
          "Draw ringing, resonant open string tones on D and A strings for 4 slow counts"
        ],
        prerequisites: [
          "V1.1.2"
        ],
        detailedTheory: "Violin tone production is governed by the trinity: Bow Speed, Bow Weight, and Soundpoint (contact point). There are 5 lanes between bridge and fingerboard. Soundpoint 3 (the exact center lane) is the golden highway for pure beginner tone. To keep the bow parallel to the bridge, the right forearm opens from the elbow as the bow approaches the tip, while the wrist cushions at the frog.",
        importantConcepts: [
          {
            term: "Soundpoint 3",
            definition: "The contact point exactly halfway between the wooden bridge and the edge of the fingerboard."
          },
          {
            term: "Parallel Bow Highway",
            definition: "Moving bow hair strictly perpendicular to strings and parallel to the bridge to prevent squeaks."
          }
        ],
        diagram: {
          type: "fingerboard",
          title: "Violin Soundpoint Lanes Between Bridge & Fingerboard",
          caption: "Lane 1 (Bridge) -> Lane 3 (Golden Center) -> Lane 5 (Fingerboard). Bow stays in Lane 3.",
          keyElements: [
            "Bridge (Forte)",
            "Soundpoint 3 (Optimal)",
            "Fingerboard (Flautando)",
            "Straight parallel path"
          ],
          asciiDiagram: "[Bridge] === | Lane 1 | Lane 2 | [LANE 3 OPTIMAL] | Lane 4 | Lane 5 | === [Fingerboard]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Set Bow at Soundpoint 3",
            instruction: "Place bow hair on the open D string halfway between bridge and fingerboard at the balance point.",
            mechanicalCue: "Tilt stick slightly toward the scroll.",
            visualFocus: "Verify bow is parallel to bridge."
          },
          {
            stepNumber: 2,
            title: "Draw Down-Bow (Frog to Tip)",
            instruction: "Pull down-bow for 4 slow beats; open right arm from the elbow joint.",
            mechanicalCue: "Feel arm weight sink into string core.",
            visualFocus: "Keep hair tracking in Lane 3."
          },
          {
            stepNumber: 3,
            title: "Push Up-Bow (Tip to Frog)",
            instruction: "Push up-bow for 4 beats; fold forearm back in; let wrist soften as frog nears.",
            mechanicalCue: "Fingers flex dynamically at the frog.",
            visualFocus: "Zero scratch or skating."
          }
        ],
        guidedExercise: {
          prompt: "Bow 4 slow counts down-bow, 4 counts up-bow on open D, then open A at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 293.66
        },
        independentExercise: {
          prompt: "Practice slow sustained open string long bows daily for 15 minutes in front of a mirror.",
          dailyGoalMinutes: 15,
          repetitions: 8,
          targetBpm: 60
        },
        commonMistakes: [
          {
            mistake: "Bow skating crookedly over fingerboard",
            rootCause: "Reaching backward with the shoulder rather than opening from elbow.",
            visualIndicator: "Bow sliding sideways toward the left hand.",
            tactileFix: "Open the forearm forward from the elbow joint like opening a gate."
          }
        ],
        quiz: [
          {
            id: "v1_2_1_q1",
            prompt: "Where should the bow hair make contact with the string for optimal, pure beginner tone production?",
            options: [
              "Soundpoint 3: Halfway between the bridge and the fingerboard",
              "Directly on top of the bridge wooden feet",
              "Over the left-hand fingers",
              "Behind the tailpiece"
            ],
            correctIndex: 0,
            explanation: "Soundpoint 3 provides the perfect acoustic balance of string resistance and overtone resonance."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Tone equals Bow Speed + Bow Weight + Soundpoint Lane.",
            "Soundpoint 3 is the golden highway for pure acoustic tone.",
            "Open forearm from the elbow to keep bow straight."
          ],
          muscleMemoryAnchor: "Parallel to the bridge, sink into the string."
        },
        practiceHomework: {
          dailyDrill: "10 minutes of mirror-checked long bows on D and A strings daily.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "V2.1.1"
        },
        instrument: "violin",
        level: "level_1",
        chapterId: "v_ch_open_strings",
        chapterTitle: "Chapter 2: Tone Production & Soundpoint Lanes"
      },
    ],
  },
  {
    id: "v_ch_first_notes",
    instrument: "violin",
    level: "level_2",
    order: 3,
    title: "Chapter 3: First Position on A String & Left Hand Frame",
    subtitle: "Knuckle tunnel, First Finger B, High 2nd C#, Third D, and Twinkle Little Star",
    description: "Establish the left-hand frame: create the base-knuckle tunnel, place Finger 1 (B) on the A string, add High 2nd (C#) and 3rd (D), and perform Twinkle Little Star.",
    prerequisites: ["v_ch_open_strings"],
    lessons: [
      {
        id: "V2.1.1",
        lessonNumber: "3.1",
        title: "Left Hand Frame & First Finger (B) on A String",
        subtitle: "Base knuckle tunnel, thumb placement, and whole-step pitch targeting",
        estimatedMinutes: 18,
        sourceReference: "Violin Curriculum Level 2 (Month 2, First Position)",
        learningObjectives: [
          "Rest left thumb lightly opposite first/second finger without squeezing the neck",
          "Maintain the open 'mouse tunnel' between base of index finger and violin neck",
          "Place First Finger (B) on A string exactly one whole step (~35mm) from the nut",
          "Play ringing, in-tune B notes (493.88 Hz) with clean bow resonance"
        ],
        prerequisites: [
          "V1.2.1"
        ],
        detailedTheory: "Because the violin has no frets, intonation depends entirely on the left-hand 'frame'. The neck of the violin rests between the side of the index finger base knuckle and the pad of the thumb. The space beneath the neck must remain open—the 'mouse tunnel'—so the palm never collapses against the wood. Finger 1 drops from the knuckle like a hammer onto the string.",
        importantConcepts: [
          {
            term: "The Mouse Tunnel",
            definition: "The open clearance beneath the violin neck preventing palm contact and facilitating shifting."
          },
          {
            term: "Whole Step (A to B)",
            definition: "A 2-semitone interval (~35mm distance on 4/4 violin) from the open nut to the first finger tape."
          }
        ],
        diagram: {
          type: "fingerboard",
          title: "First Position Left Hand Frame on A String",
          caption: "Nut (Open A) -> Finger 1 (B: Whole Step) -> Open tunnel beneath neck.",
          keyElements: [
            "Open A (440 Hz)",
            "Finger 1 at B tape (493.88 Hz)",
            "Straight wrist",
            "Mouse tunnel open"
          ],
          asciiDiagram: "[Nut: Open A] === 35mm ===> [Finger 1: Note B] === [Fingerboard]\\n                      (Open Tunnel Beneath Neck)"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Check the Mouse Tunnel",
            instruction: "Rest violin neck lightly on side of index knuckle; pass a pencil under the neck to verify the tunnel.",
            mechanicalCue: "Thumb touches neck lightly opposite finger 1.",
            visualFocus: "Palm does not touch neck."
          },
          {
            stepNumber: 2,
            title: "Drop Finger 1 (B)",
            instruction: "Drop curved index fingertip onto the A string at the first tape marker.",
            mechanicalCue: "Strike on the corner of the fingertip, not flat.",
            visualFocus: "Finger curved like a graceful arch."
          },
          {
            stepNumber: 3,
            title: "Bow Open A to B",
            instruction: "Bow open A for 2 beats, drop finger 1 for 2 beats (note B); listen to intonation.",
            mechanicalCue: "Adjust finger micro-position until pitch matches tuner (493.88 Hz).",
            visualFocus: "Clean, ringing pitch."
          }
        ],
        guidedExercise: {
          prompt: "Play Open A -> B -> Open A -> B in half notes at 60 BPM with tuner.",
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 493.88
        },
        independentExercise: {
          prompt: "Practice dropping and lifting Finger 1 on A string for 15 minutes daily.",
          dailyGoalMinutes: 15,
          repetitions: 8,
          targetBpm: 65
        },
        commonMistakes: [
          {
            mistake: "Pancake hand (wrist collapsed against neck)",
            rootCause: "Lacking independent arm support.",
            visualIndicator: "Left palm glued flat against bottom of violin neck.",
            tactileFix: "Pull wrist straight so it forms a continuous line from knuckle to elbow."
          }
        ],
        quiz: [
          {
            id: "v2_1_1_q1",
            prompt: "What is the 'mouse tunnel' in violin left-hand technique?",
            options: [
              "The open space beneath the violin neck where the palm does not touch the wood",
              "A special mute placed on the bridge",
              "The soundhole inside the instrument",
              "A cleaning cloth"
            ],
            correctIndex: 0,
            explanation: "The mouse tunnel ensures the hand does not clamp the neck, keeping fingers agile."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "The left-hand frame provides consistent intonation reference.",
            "Keep the mouse tunnel open beneath the neck.",
            "Finger 1 drops from the knuckle like a hammer onto the B marker."
          ],
          muscleMemoryAnchor: "Open tunnel, straight wrist, hammer the B."
        },
        practiceHomework: {
          dailyDrill: "10 minutes of pitch-verified Finger 1 drills on A string daily.",
          targetRepetitions: 10,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "V2.1.2"
        },
        instrument: "violin",
        level: "level_2",
        chapterId: "v_ch_first_notes",
        chapterTitle: "Chapter 3: First Position on A String & Left Hand Frame"
      },
      {
        id: "V2.1.2",
        lessonNumber: "3.2",
        title: "High 2nd Finger (C#), Third Finger (D) & Twinkle Little Star",
        subtitle: "Major 3rd finger spacing and performing your first piece",
        estimatedMinutes: 20,
        sourceReference: "Violin Curriculum Level 2 (Month 3, Repertoire)",
        learningObjectives: [
          "Place High Second Finger (C#) on A string leaving a whole-step gap between fingers 1 and 2",
          "Place Third Finger (D) touching directly against finger 2 (half-step)",
          "Maintain left-hand finger tunnels so unbowed strings ring freely",
          "Perform 'Twinkle, Twinkle Little Star' in A Major / D Major with detached bow strokes"
        ],
        prerequisites: [
          "V2.1.1"
        ],
        detailedTheory: "In the major tetrachord pattern (1 - 2 - 3), fingers 1 and 2 are spaced apart by a whole step (High 2nd finger), while fingers 2 and 3 touch each other closely in a half-step. On the A string: Finger 1 is B, High 2 is C#, and Finger 3 is D. Leaving fingers down behind higher notes builds muscle memory and anchors pitch.",
        importantConcepts: [
          {
            term: "High 2nd Finger",
            definition: "Placing finger 2 a whole step away from finger 1 to form a major 3rd (C# on A string)."
          },
          {
            term: "Half-Step Touch",
            definition: "Finger 3 physically touching against finger 2 (C# to D) for perfect semitone intonation."
          }
        ],
        diagram: {
          type: "fingerboard",
          title: "A String First Position: B - C# - D Spacing",
          caption: "Nut -> [GAP] -> Finger 1 (B) -> [GAP] -> Finger 2 (C#) -> [TOUCH] -> Finger 3 (D).",
          keyElements: [
            "Whole step between Nut & 1",
            "Whole step between 1 & 2 (High 2)",
            "Half step between 2 & 3 (Touching!)"
          ],
          asciiDiagram: "[Nut: A] ===(Whole)===> [1: B] ===(Whole)===> [2: C#] ==(Touch)== [3: D]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Place High 2 (C#)",
            instruction: "Fret finger 1 (B); leave a full finger-width gap, drop finger 2 on C#.",
            mechanicalCue: "Hear the bright major 3rd resonance.",
            visualFocus: "Clear gap between fingers 1 and 2."
          },
          {
            stepNumber: 2,
            title: "Glue Finger 3 (D)",
            instruction: "Drop finger 3 directly against finger 2 so they physically touch.",
            mechanicalCue: "Feel the skin contact between fingers 2 and 3.",
            visualFocus: "Note D rings in sympathetic resonance with open D string."
          },
          {
            stepNumber: 3,
            title: "Play Twinkle Theme",
            instruction: "Play: Open A - A - E string - E string - F# - F# - E string.",
            mechanicalCue: "Stop bow between strokes for clean articulation.",
            visualFocus: "Keep left fingers arched."
          }
        ],
        guidedExercise: {
          prompt: "Play Twinkle, Twinkle Little Star theme at 65 BPM with stopped bow strokes.",
          targetTempoBpm: 65,
          repetitions: 4,
          audioFrequencyHz: 440.0
        },
        independentExercise: {
          prompt: "Practice A Major scale (A-B-C#-D-E) and Twinkle theme for 20 minutes daily.",
          dailyGoalMinutes: 20,
          repetitions: 5,
          targetBpm: 72
        },
        commonMistakes: [
          {
            mistake: "Finger 3 placed too far from Finger 2",
            rootCause: "Not feeling the physical skin-to-skin touch between fingers 2 and 3.",
            visualIndicator: "Note D sounding sharp.",
            tactileFix: "Press fingers 2 and 3 together so they touch side-by-side."
          }
        ],
        quiz: [
          {
            id: "v2_1_2_q1",
            prompt: "In the standard First Position Major tetrachord on the A string, how should Fingers 2 and 3 be spaced?",
            options: [
              "Touching closely together in a half-step (semitone)",
              "Spaced 2 inches apart",
              "Finger 3 placed on top of finger 2",
              "Both fingers lifted off the string"
            ],
            correctIndex: 0,
            explanation: "Fingers 2 (C#) and 3 (D) touch side-by-side to form the half-step interval."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "High 2nd finger creates bright major tonality.",
            "Fingers 2 and 3 touch closely for accurate half-step intonation.",
            "You have performed your first complete violin masterpiece!"
          ],
          muscleMemoryAnchor: "Space for 2, touch for 3: major scale locked."
        },
        practiceHomework: {
          dailyDrill: "Perform Twinkle Little Star twice daily from memory with pristine intonation.",
          targetRepetitions: 2,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "V2.2.1"
        },
        instrument: "violin",
        level: "level_2",
        chapterId: "v_ch_first_notes",
        chapterTitle: "Chapter 3: First Position on A String & Left Hand Frame"
      },
    ],
  },
  {
    id: "v_ch_finger_patterns",
    instrument: "violin",
    level: "level_2",
    order: 4,
    title: "Chapter 4: High 2nd vs Low 2nd Finger & E/D Strings",
    subtitle: "Major vs minor tetrachords, low 2nd finger on E string, and 1-octave scales",
    description: "Distinguish High 2nd (Major 3rd) from Low 2nd (Minor 3rd) finger placement, navigate E and D strings, and master 1-octave G and D Major scales.",
    prerequisites: ["v_ch_first_notes"],
    lessons: [
      {
        id: "V2.2.1",
        lessonNumber: "4.1",
        title: "High 2nd vs Low 2nd Finger & E String Notes",
        subtitle: "Low 2nd finger touching finger 1 for minor 3rds (G natural on E string)",
        estimatedMinutes: 20,
        sourceReference: "Violin Curriculum Level 2 (Month 4, Finger Patterns)",
        learningObjectives: [
          "Execute Low 2nd finger position: Finger 2 touching finger 1 (G natural on E string / C natural on A string)",
          "Contrast High 2nd finger (touches finger 3) with Low 2nd finger (touches finger 1)",
          "Map First Position notes on the high E string: F#, G, A, B",
          "Play 1-octave G Major and D Major scales across two strings"
        ],
        prerequisites: [
          "V2.1.2"
        ],
        detailedTheory: "The fundamental fork in the road of violin intonation is the position of the 2nd finger. 'High 2nd finger' leaves a gap after finger 1 and touches finger 3 (Major 3rd). 'Low 2nd finger' pulls back and physically touches finger 1, leaving a whole-step gap to finger 3 (Minor 3rd). Mastering this tactile switch allows you to play in any major or minor key signature.",
        importantConcepts: [
          {
            term: "Low 2nd Finger",
            definition: "Pulling the 2nd finger back so it touches finger 1, producing a minor third (e.g. G natural on E string)."
          },
          {
            term: "Tetrachord Flexibility",
            definition: "The ability of the left hand to shift between high and low 2nd finger without disrupting the thumb frame."
          }
        ],
        diagram: {
          type: "fingerboard",
          title: "High 2nd vs Low 2nd Fingerboard Comparison",
          caption: "Low 2nd: [1 touches 2] -> [Gap] -> [3]  |  High 2nd: [1] -> [Gap] -> [2 touches 3]",
          keyElements: [
            "Low 2nd: Minor 3rd (touches 1)",
            "High 2nd: Major 3rd (touches 3)",
            "F# and G natural on E string"
          ],
          asciiDiagram: "LOW 2ND:  [Nut] ==(Whole)==> [1: F#] ==(Touch)== [2: G] ===(Whole)===> [3: A]\\nHIGH 2ND: [Nut] ==(Whole)==> [1: B]  ===(Whole)===> [2: C#] ==(Touch)== [3: D]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Place Low 2 on E String",
            instruction: "Fret finger 1 (F#) on E string; slide finger 2 back to touch it directly for G natural.",
            mechanicalCue: "Feel fingers 1 and 2 glued together.",
            visualFocus: "Hear the sweet minor half-step."
          },
          {
            stepNumber: 2,
            title: "Switch to High 2",
            instruction: "Reach finger 2 forward to touch finger 3 on G#.",
            mechanicalCue: "Thumb stays relaxed; only finger 2 flexes.",
            visualFocus: "Observe gap open behind finger 2."
          },
          {
            stepNumber: 3,
            title: "1-Octave G Major Scale",
            instruction: "Play G Major scale starting on low open G string up to 3rd finger on D string.",
            mechanicalCue: "Consistent stopped bow strokes.",
            visualFocus: "Zero intonation drift."
          }
        ],
        guidedExercise: {
          prompt: "Alternate between High 2 and Low 2 patterns on E and A strings at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 6,
          audioFrequencyHz: 392.0
        },
        independentExercise: {
          prompt: "Practice 1-octave G Major and D Major scales daily for 15 minutes.",
          dailyGoalMinutes: 15,
          repetitions: 8,
          targetBpm: 72
        },
        commonMistakes: [
          {
            mistake: "Thumb shifting when moving 2nd finger",
            rootCause: "Tensing the entire hand instead of moving finger 2 independently.",
            visualIndicator: "Thumb jumping forward on high 2.",
            tactileFix: "Keep thumb stationary; move only the 2nd finger knuckle."
          }
        ],
        quiz: [
          {
            id: "v2_2_1_q1",
            prompt: "In the 'Low 2nd Finger' pattern, which finger does the 2nd finger physically touch?",
            options: [
              "Finger 1 (Index finger)",
              "Finger 3 (Ring finger)",
              "Finger 4 (Pinky)",
              "The thumb"
            ],
            correctIndex: 0,
            explanation: "Low 2nd finger pulls back to touch Finger 1, creating the minor 3rd half-step."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Low 2 touches finger 1; High 2 touches finger 3.",
            "This fingerboard dexterity unlocks minor keys and diverse scales.",
            "Congratulations on graduating Level 2: Foundation!"
          ],
          muscleMemoryAnchor: "Low 2 hugs 1; High 2 hugs 3."
        },
        practiceHomework: {
          dailyDrill: "Perform G Major and D Major 1-octave scales daily with metronome.",
          targetRepetitions: 5,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "V3.1.1"
        },
        instrument: "violin",
        level: "level_2",
        chapterId: "v_ch_finger_patterns",
        chapterTitle: "Chapter 4: High 2nd vs Low 2nd Finger & E/D Strings"
      },
    ],
  },
  {
    id: "v_ch_bow_strokes",
    instrument: "violin",
    level: "level_3",
    order: 5,
    title: "Chapter 5: Classical Bow Strokes & Articulations",
    subtitle: "Détaché, Martelé, Legato slurs, and smooth string crossings",
    description: "Master the primary classical bow strokes: broad singing détaché, pinched accent martelé with clean releases, two-to-eight note slurs, and circular string crossings.",
    prerequisites: ["v_ch_finger_patterns"],
    lessons: [
      {
        id: "V3.1.1",
        lessonNumber: "5.1",
        title: "Détaché & Martelé Classical Bow Strokes",
        subtitle: "Broad connected strokes vs pinched bite-and-release accents",
        estimatedMinutes: 20,
        sourceReference: "Violin Curriculum Level 3 (Month 5, Bow Strokes)",
        learningObjectives: [
          "Execute singing détaché bow strokes with seamless direction changes in middle of bow",
          "Execute martelé stroke: pinch string with index finger weight before releasing with rapid bow speed",
          "Create crisp silence (stops) between martelé strokes",
          "Apply martelé accents to Vivaldi Concerto themes"
        ],
        prerequisites: [
          "V2.2.1"
        ],
        detailedTheory: "Détaché (detached) simply means separate bows for each note, played smoothly with seamless connection so there is no gap in sound. Martelé (hammered) is the explosive classical accent: the bow 'bites' the string at rest using index finger pronation; as the bow moves, the weight instantly releases, producing a sharp ringing 'pop' followed by clean acoustic silence.",
        importantConcepts: [
          {
            term: "Détaché Stroke",
            definition: "Smooth, connected separate bow strokes with seamless turnarounds."
          },
          {
            term: "Martelé Bite & Release",
            definition: "Catching the string with index finger weight before releasing rapidly for an explosive accent."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Martelé Bite-and-Release Sequence",
          caption: "Pinch (Weight down) -> Explode (Fast bow speed) -> Release (Zero weight, silence).",
          keyElements: [
            "Index finger pronation",
            "Explosive initial speed",
            "Instant acoustic release"
          ],
          asciiDiagram: "[Pinch: Downward Index Pressure] ===[EXPLOSIVE BOW SPEED]===> [Release & Silence]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "The Martelé Pinch",
            instruction: "Set bow in upper half; pronate index finger to grip the string until hair slightly compresses.",
            mechanicalCue: "Feel string tension resist the bow.",
            visualFocus: "String slightly deflected."
          },
          {
            stepNumber: 2,
            title: "The Release",
            instruction: "Pull bow rapidly 4 inches while instantly releasing index pressure.",
            mechanicalCue: "Hear explosive crisp 'pop' tone.",
            visualFocus: "Bow stops dead on string."
          },
          {
            stepNumber: 3,
            title: "Contrast with Détaché",
            instruction: "Now play 8 smooth connected détaché strokes in the middle of the bow without stops.",
            mechanicalCue: "Continuous warm flow.",
            visualFocus: "Seamless bow changes."
          }
        ],
        guidedExercise: {
          prompt: "Play 4 martelé strokes followed by 8 détaché strokes on D Major scale at 72 BPM.",
          targetTempoBpm: 72,
          repetitions: 6,
          audioFrequencyHz: 293.66
        },
        independentExercise: {
          prompt: "Practice martelé bite-and-release drills daily for 15 minutes.",
          dailyGoalMinutes: 15,
          repetitions: 6,
          targetBpm: 80
        },
        commonMistakes: [
          {
            mistake: "Crunching/scratching tone on martelé",
            rootCause: "Not releasing index finger pressure when the bow begins moving.",
            visualIndicator: "Ugly metallic scrape sound.",
            tactileFix: "Release finger pressure the microsecond the bow starts to move."
          }
        ],
        quiz: [
          {
            id: "v3_1_1_q1",
            prompt: "What physical motion creates the crisp initial 'bite' in a martelé bow stroke?",
            options: [
              "Pronating the index finger onto the stick to pinch the string before moving",
              "Stomping your foot",
              "Tightening the bow hair to maximum tension",
              "Lifting the violin off the collarbone"
            ],
            correctIndex: 0,
            explanation: "Index finger pronation pinches the string before an explosive release."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Détaché provides lyrical vocal connection.",
            "Martelé provides dramatic classical rhythmic drive.",
            "Bite and release is the core dynamic engine of violin articulation."
          ],
          muscleMemoryAnchor: "Pinch, pop, release: martelé bite."
        },
        practiceHomework: {
          dailyDrill: "15 minutes of martelé and détaché scale practice daily.",
          targetRepetitions: 15,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "V3.2.1"
        },
        instrument: "violin",
        level: "level_3",
        chapterId: "v_ch_bow_strokes",
        chapterTitle: "Chapter 5: Classical Bow Strokes & Articulations"
      },
    ],
  },
  {
    id: "v_ch_shifting_3rd",
    instrument: "violin",
    level: "level_3",
    order: 6,
    title: "Chapter 6: 3rd Position Shifting & Harmonic Reference",
    subtitle: "Finding 3rd position heel contact, guide finger mechanics, and octave harmonics",
    description: "Unlock the upper fingerboard: shift smoothly from 1st to 3rd position using heel-to-rib tactile reference, execute guide finger ghost notes, and locate natural octave harmonics.",
    prerequisites: ["v_ch_bow_strokes"],
    lessons: [
      {
        id: "V3.2.1",
        lessonNumber: "6.1",
        title: "Finding Third Position: Left Hand Heel Against the Rib",
        subtitle: "Tactile reference points and guide finger shifting mechanics",
        estimatedMinutes: 22,
        sourceReference: "Violin Curriculum Level 3 (Month 6, Shifting)",
        learningObjectives: [
          "Shift left hand from 1st position to 3rd position using forearm motion",
          "Identify the physical tactile landmark: left hand heel gently contacting violin body rib",
          "Execute the 'guide finger' technique with silent ghost note during shifting",
          "Perform 1st finger D on A string in 3rd position with pitch verification (587.33 Hz)"
        ],
        prerequisites: [
          "V3.1.1"
        ],
        detailedTheory: "Shifting moves the entire left-hand frame to a new home base along the neck. In 3rd Position, Finger 1 takes over the note previously played by Finger 3 (on the A string, Finger 1 now plays D). The great anatomical secret of 3rd position is the 'rib stop': the heel of the left palm naturally touches the wooden upper bout of the violin body, providing an infallible physical landmark.",
        importantConcepts: [
          {
            term: "The Rib Stop Landmark",
            definition: "The heel of the left hand touching the violin upper bout to confirm 3rd position alignment."
          },
          {
            term: "Guide Finger (Ghost Note)",
            definition: "Lightly sliding the starting finger along the string to measure shift distance before dropping the new finger."
          }
        ],
        diagram: {
          type: "fingerboard",
          title: "1st Position to 3rd Position Shift on A String",
          caption: "1st Pos: Finger 1 on B -> [SHIFT UP] -> 3rd Pos: Finger 1 on D (Heel touches body).",
          keyElements: [
            "1st Pos Finger 1: B (493 Hz)",
            "3rd Pos Finger 1: D (587 Hz)",
            "Palm heel contacts rib",
            "Thumb glides with hand"
          ],
          asciiDiagram: "1st Pos: [Finger 1 on B] ====[GLIDE HAND UP NECK]====> 3rd Pos: [Finger 1 on D]\\n                                                      (Hand Heel touches Rib)"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Release Thumb Clamp",
            instruction: "Before shifting, lighten finger pressure so finger glides lightly on surface of string.",
            mechanicalCue: "Thumb glides smoothly along neck underside.",
            visualFocus: "Zero dragging friction."
          },
          {
            stepNumber: 2,
            title: "Move from Forearm",
            instruction: "Shift entire hand and forearm upward until heel of hand gently touches the violin body rib.",
            mechanicalCue: "The rib contact confirms you have arrived in 3rd position.",
            visualFocus: "Wrist remains straight and soft."
          },
          {
            stepNumber: 3,
            title: "Check D with Open D",
            instruction: "Play Finger 1 on D; bow open D string simultaneously to check for ringing octave unison.",
            mechanicalCue: "Listen for sympathetic ringing resonance.",
            visualFocus: "Perfect intonation."
          }
        ],
        guidedExercise: {
          prompt: "Shift 1st finger from B (1st pos) to D (3rd pos) and back at 60 BPM.",
          targetTempoBpm: 60,
          repetitions: 8,
          audioFrequencyHz: 587.33
        },
        independentExercise: {
          prompt: "Practice 1st to 3rd position shifts on A and E strings for 15 minutes daily.",
          dailyGoalMinutes: 15,
          repetitions: 8,
          targetBpm: 72
        },
        commonMistakes: [
          {
            mistake: "Leaving thumb behind in 1st position",
            rootCause: "Forgetting thumb must travel as a unit with the entire hand.",
            visualIndicator: "Thumb stretching backward like an elastic band.",
            tactileFix: "Glue thumb to neck position opposite index finger; they move together."
          }
        ],
        quiz: [
          {
            id: "v3_2_1_q1",
            prompt: "What physical landmark confirms the left hand has accurately arrived in 3rd position?",
            options: [
              "The heel of the left hand gently contacts the wooden rib of the violin body",
              "Looking at the scroll",
              "Dropping the bow",
              "Tuning the peg"
            ],
            correctIndex: 0,
            explanation: "The rib contact provides a tactile physical stop for 3rd position."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "3rd position expands your musical register into lyrical heights.",
            "The rib stop provides infallible tactile spatial awareness.",
            "Congratulations on conquering Level 3: Elementary!"
          ],
          muscleMemoryAnchor: "Glide up the neck, feel the rib: 3rd position home."
        },
        practiceHomework: {
          dailyDrill: "Perform 15 octave-checked 3rd position shifts daily.",
          targetRepetitions: 15,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "V4.1.1"
        },
        instrument: "violin",
        level: "level_3",
        chapterId: "v_ch_shifting_3rd",
        chapterTitle: "Chapter 6: 3rd Position Shifting & Harmonic Reference"
      },
    ],
  },
  {
    id: "v_ch_vibrato_prep",
    instrument: "violin",
    level: "level_4",
    order: 7,
    title: "Chapter 7: Wrist & Arm Vibrato Foundations",
    subtitle: "Polishing the fingerboard, wrist flexion impulses, and metronome oscillations",
    description: "Unlock expressive warmth: master wrist and arm vibrato mechanics, release thumb clamp tension with polishing drills, and control oscillation width and speed.",
    prerequisites: ["v_ch_shifting_3rd"],
    lessons: [
      {
        id: "V4.1.1",
        lessonNumber: "7.1",
        title: "Wrist & Arm Vibrato Oscillations",
        subtitle: "Finger pad rolling: Pitch oscillates below the pitch center and returns",
        estimatedMinutes: 22,
        sourceReference: "Violin Curriculum Level 4 (Month 8, Vibrato)",
        learningObjectives: [
          "Understand vibrato physics: rolling finger pad backward to lower pitch, then returning to pitch center",
          "Execute the 'fingerboard polishing' exercise to completely decouple thumb clamp",
          "Perform controlled slow wrist oscillations at 60 BPM in eighth notes and triplets",
          "Apply continuous singing vibrato to sustained notes in 3rd position"
        ],
        prerequisites: [
          "V3.2.1"
        ],
        detailedTheory: "Vibrato is the vocal soul of the violin. It is created by rolling the fleshy pad of the fretting finger backward (toward the scroll), lowering the pitch by 10-25 cents, and rocking forward back to the pitch center. Pitch should NEVER go sharp above the pitch center. Power comes from either a relaxed wrist flex or an arm pulse; the thumb must remain completely loose.",
        importantConcepts: [
          {
            term: "Pitch Center Rolling",
            definition: "Rolling backward from the in-tune pitch center and returning; never oscillating sharp."
          },
          {
            term: "The Fingerboard Polish Drill",
            definition: "Sliding hand up and down the neck with loose thumb to eliminate squeezing before vibrating."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Vibrato Finger Pad Rolling Motion",
          caption: "Fingertip on pitch center -> Wrist flexes back -> Pad rolls flat (pitch drops) -> Returns.",
          keyElements: [
            "In-tune center",
            "Rolls backward (flat)",
            "Returns to center",
            "Never goes sharp"
          ],
          asciiDiagram: "[In-Tune Pitch Center] <====[ROLL BACKWARD 15 CENTS]==== [Flat Pad]\\n         ^                                                  |\\n         +=====================[RETURNS]===================+"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Polish the Fingerboard",
            instruction: "Slide left hand back and forth along the neck like cleaning windows with a cloth.",
            mechanicalCue: "Thumb must glide with zero clamping pressure.",
            visualFocus: "Total freedom in the left wrist."
          },
          {
            stepNumber: 2,
            title: "The Backward Roll in 3rd Pos",
            instruction: "Anchor 2nd finger on 3rd pos A string; flex wrist backward toward scroll so finger pad rolls flat.",
            mechanicalCue: "Finger knuckle flattens slightly, then springs back.",
            visualFocus: "Observe finger rolling like a tire."
          },
          {
            stepNumber: 3,
            title: "Metronome Oscillations",
            instruction: "Oscillate 2 cycles per beat at 60 BPM, then 3 cycles, then 4 cycles.",
            mechanicalCue: "Keep oscillation width and speed uniform.",
            visualFocus: "Warm vocal resonance."
          }
        ],
        guidedExercise: {
          prompt: "Oscillate finger 2 vibrato in 3rd position with metronome at 60 BPM (2, 3, 4 clicks per beat).",
          targetTempoBpm: 60,
          repetitions: 6,
          audioFrequencyHz: 659.25
        },
        independentExercise: {
          prompt: "Practice vibrato oscillation drills daily for 15 minutes across all 4 fingers.",
          dailyGoalMinutes: 15,
          repetitions: 6,
          targetBpm: 72
        },
        commonMistakes: [
          {
            mistake: "Oscillating sharp above pitch center",
            rootCause: "Pushing finger forward past the in-tune pitch.",
            visualIndicator: "Violin sounds sour and nervous.",
            tactileFix: "Vibrato only travels backward toward the scroll, never forward."
          }
        ],
        quiz: [
          {
            id: "v4_1_1_q1",
            prompt: "How does the pitch oscillate during correct artistic violin vibrato?",
            options: [
              "It rolls backward below the pitch center and returns; it never goes sharp",
              "It oscillates only sharp above the pitch",
              "It moves up and down randomly",
              "The pitch stays completely stationary"
            ],
            correctIndex: 0,
            explanation: "Human ears perceive the highest frequency in the vibrato arc as the true pitch, so vibrato must roll flat and return."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Vibrato transforms instrumental sound into a singing human voice.",
            "Roll backward from the pitch center; never push sharp.",
            "A loose thumb is the non-negotiable key to effortless vibrato."
          ],
          muscleMemoryAnchor: "Roll backward, spring back: vocal warmth."
        },
        practiceHomework: {
          dailyDrill: "15 minutes of metronome-synchronized vibrato drills daily.",
          targetRepetitions: 15,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "V4.2.1"
        },
        instrument: "violin",
        level: "level_4",
        chapterId: "v_ch_vibrato_prep",
        chapterTitle: "Chapter 7: Wrist & Arm Vibrato Foundations"
      },
    ],
  },
  {
    id: "v_ch_positions_1_5",
    instrument: "violin",
    level: "level_4",
    order: 8,
    title: "Chapter 8: Positions 1 to 5 & Kreutzer Etudes",
    subtitle: "Navigating 2nd, 4th, and 5th positions, and Kreutzer Etude No. 2",
    description: "Expand across the complete intermediate fingerboard: master 2nd, 4th, and 5th position shifting, harmonize interval distances, and conquer Kreutzer Etude No. 2.",
    prerequisites: ["v_ch_vibrato_prep"],
    lessons: [
      {
        id: "V4.2.1",
        lessonNumber: "8.1",
        title: "Shifting Through 2nd, 4th & 5th Positions",
        subtitle: "Harmonizing shrinking interval spacing as fingers climb toward the bridge",
        estimatedMinutes: 24,
        sourceReference: "Violin Curriculum Level 4 (Month 10, Advanced Positions)",
        learningObjectives: [
          "Locate 2nd, 4th, and 5th positions using thumb and knuckle reference cues",
          "Compensate for physically narrower semitone distances in higher positions",
          "Execute seamless shifting across positions 1 through 5 on E string",
          "Perform Kreutzer Etude No. 2 in middle of bow with consistent détaché"
        ],
        prerequisites: [
          "V4.1.1"
        ],
        detailedTheory: "Because the vibrating string length halves every octave, fretless finger intervals shrink mathematically as the hand climbs higher up the neck. In 5th position, semitones are less than half the physical width of 1st position. Rodolphe Kreutzer's 42 Etudes are the bible of classical violin technique: Etude No. 2 drills continuous 16th-note string crossing and bow distribution across multiple positions.",
        importantConcepts: [
          {
            term: "Interval Shrinkage",
            definition: "The physical narrowing of semitones as the hand climbs closer to the bridge."
          },
          {
            term: "5th Position Thumb Pivot",
            definition: "Allowing the thumb to glide beneath the neck as the hand clears the violin shoulder in high registers."
          }
        ],
        diagram: {
          type: "fingerboard",
          title: "Positions 1 Through 5 on the E String",
          caption: "Pos 1 (F#) -> Pos 2 (G) -> Pos 3 (A) -> Pos 4 (B) -> Pos 5 (C High). Intervals narrow.",
          keyElements: [
            "Pos 1: Wide spacing",
            "Pos 3: Heel at rib",
            "Pos 5: Narrow spacing near bridge"
          ],
          asciiDiagram: "[Pos 1: F# (Wide)] ==> [Pos 3: A (Medium)] ==> [Pos 5: C (Narrow & Close to Bridge)]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Ascend to 5th Position",
            instruction: "Shift finger 1 up E string to high C (8th fret equivalent).",
            mechanicalCue: "Thumb drops beneath neck curve.",
            visualFocus: "Hand arches high over the body."
          },
          {
            stepNumber: 2,
            title: "Adjust Narrow Finger Spacing",
            instruction: "Place fingers 1, 2, 3, 4 in 5th position; notice how closely fingertips crowd together.",
            mechanicalCue: "Fingers strike with vertical needle-like precision.",
            visualFocus: "Check high intonation with tuner."
          },
          {
            stepNumber: 3,
            title: "Kreutzer No. 2 Study",
            instruction: "Perform Kreutzer No. 2 at 80 BPM in 16th notes using upper-middle bow.",
            mechanicalCue: "Crisp wrist-finger motion at bow turnarounds.",
            visualFocus: "Unwavering soundpoint."
          }
        ],
        guidedExercise: {
          prompt: "Perform Kreutzer Etude No. 2 mm. 1-12 at 80 BPM with metronome.",
          targetTempoBpm: 80,
          repetitions: 4,
          audioFrequencyHz: 440.0
        },
        independentExercise: {
          prompt: "Practice shifting through positions 1, 2, 3, 4, 5 daily for 20 minutes.",
          dailyGoalMinutes: 20,
          repetitions: 5,
          targetBpm: 88
        },
        commonMistakes: [
          {
            mistake: "Playing sharp in high positions",
            rootCause: "Using 1st-position wide finger spacing in 5th position.",
            visualIndicator: "Every note sounding 20-30 cents sharp.",
            tactileFix: "Crowd fingertips closer together as you climb higher."
          }
        ],
        quiz: [
          {
            id: "v4_2_1_q1",
            prompt: "What happens to the physical distance between notes as the violinist shifts to higher positions closer to the bridge?",
            options: [
              "The physical distance between semitones becomes significantly narrower",
              "The distance gets wider",
              "The distance stays exactly identical",
              "The strings get longer"
            ],
            correctIndex: 0,
            explanation: "Acoustic physics dictates that higher octaves have progressively shorter vibrating lengths, narrowing interval spacing."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Positions 1 through 5 unlock the full core range of classical repertoire.",
            "Fingertips must crowd closer together in higher positions.",
            "You have conquered Level 4: Intermediate!"
          ],
          muscleMemoryAnchor: "Higher up the neck, crowd the fingers tighter."
        },
        practiceHomework: {
          dailyDrill: "Perform Kreutzer Etude No. 2 daily with metronome.",
          targetRepetitions: 3,
          reviewFrequency: "Daily etude practice"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "V5.1.1"
        },
        instrument: "violin",
        level: "level_4",
        chapterId: "v_ch_positions_1_5",
        chapterTitle: "Chapter 8: Positions 1 to 5 & Kreutzer Etudes"
      },
    ],
  },
  {
    id: "v_ch_spiccato_sautille",
    instrument: "violin",
    level: "level_5",
    order: 9,
    title: "Chapter 9: Off-The-String Bow Strokes",
    subtitle: "Spiccato, sautillé, ricochet, and collé finger-controlled bow attacks",
    description: "Master off-the-string virtuoso bowings: drop-and-bounce spiccato at the balance point, rapid involuntary sautillé, ricochet arpeggios, and collé finger strikes.",
    prerequisites: ["v_ch_positions_1_5"],
    lessons: [
      {
        id: "V5.1.1",
        lessonNumber: "9.1",
        title: "Spiccato: Dropped Bouncing Bow at Balance Point",
        subtitle: "Harnessing natural bow elasticity and curved trajectory strokes",
        estimatedMinutes: 24,
        sourceReference: "Violin Curriculum Level 5 (Month 12, Spiccato)",
        learningObjectives: [
          "Locate the dynamic balance point of your bow (roughly 1/3 from frog)",
          "Drop bow onto string in a shallow 'U-shaped' smiling trajectory",
          "Harness natural stick elasticity to let bow rebound automatically after each strike",
          "Control spiccato tempo and volume from 70 to 110 BPM in 16th notes"
        ],
        prerequisites: [
          "V4.2.1"
        ],
        detailedTheory: "Spiccato is an off-the-string stroke where the bow drops from the air, kisses the string, and bounces back into the air. Rather than forcing the bounce with tense muscle, the violinist finds the bow's natural balance point (center of gravity) and lets gravity and wood elasticity do the work. The motion is a shallow curved arc (like a pendulum or smile), combining vertical drop with horizontal string excitation.",
        importantConcepts: [
          {
            term: "Bow Balance Point",
            definition: "The physical fulcrum point where the bow balances evenly on a single finger (roughly 7-8 inches from frog)."
          },
          {
            term: "The Smiling Trajectory",
            definition: "A curved U-shaped stroke: the bow drops into the string and rebounds upward automatically."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Spiccato Pendulum U-Trajectory",
          caption: "Drops from air -> Brushes string at lowest point -> Rebounds back into air.",
          keyElements: [
            "Bow drops from above",
            "Kiss string in center of 'U'",
            "Rebounds automatically"
          ],
          asciiDiagram: "\\\\ (Drop from air)                 / (Rebounds into air)\\n \\\\                               /\\n  \\\\_____[KISS STRING (Tone)]____/"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Find the Balance Point",
            instruction: "Balance bow stick on your left index finger to locate its exact center of gravity.",
            mechanicalCue: "Mark this balance zone mentally.",
            visualFocus: "Bow stays level."
          },
          {
            stepNumber: 2,
            title: "The Drop Drill",
            instruction: "Drop bow lightly onto open D string at balance point; let it bounce freely 3 times.",
            mechanicalCue: "Keep right hand fingers completely supple.",
            visualFocus: "Observe natural wood rebound."
          },
          {
            stepNumber: 3,
            title: "The Continuous Spiccato",
            instruction: "Drive continuous down-up spiccato at 90 BPM using small wrist and finger oscillations.",
            mechanicalCue: "Tiny horizontal brush with each bounce.",
            visualFocus: "Clear, crisp percussive droplets of tone."
          }
        ],
        guidedExercise: {
          prompt: "Perform spiccato on G Major 2-octave scale at 90 BPM in sixteenth notes.",
          targetTempoBpm: 90,
          repetitions: 6,
          audioFrequencyHz: 392.0
        },
        independentExercise: {
          prompt: "Practice spiccato balance point drills daily for 20 minutes.",
          dailyGoalMinutes: 20,
          repetitions: 6,
          targetBpm: 100
        },
        commonMistakes: [
          {
            mistake: "Bow bouncing out of control",
            rootCause: "Stiff fingers and dropping from too high.",
            visualIndicator: "Harsh wooden clatter instead of ringing tone.",
            tactileFix: "Lower the height of the bounce to less than 1 cm above the string."
          }
        ],
        quiz: [
          {
            id: "v5_1_1_q1",
            prompt: "Where along the violin bow stick does spiccato bounce most naturally?",
            options: [
              "At the bow's natural balance point (around 1/3 of the way from the frog)",
              "Directly at the very tip",
              "Directly on the frog screw",
              "Behind the bridge"
            ],
            correctIndex: 0,
            explanation: "The center-of-gravity balance point harnesses the stick's natural elasticity."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Spiccato harnesses natural wood elasticity, not muscular force.",
            "The balance point is the sweet spot for crisp bouncing strokes.",
            "A shallow U-shaped path ensures both tone and effortless rebound."
          ],
          muscleMemoryAnchor: "Drop, brush, rebound: shallow smile."
        },
        practiceHomework: {
          dailyDrill: "15 minutes spiccato scale drills daily at 90 BPM.",
          targetRepetitions: 15,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "V5.2.1"
        },
        instrument: "violin",
        level: "level_5",
        chapterId: "v_ch_spiccato_sautille",
        chapterTitle: "Chapter 9: Off-The-String Bow Strokes"
      },
    ],
  },
  {
    id: "v_ch_advanced_bowing",
    instrument: "violin",
    level: "level_5",
    order: 10,
    title: "Chapter 10: Double Stops & Polyphonic Harmony",
    subtitle: "Double stops in 3rds, 6ths, octaves, and Bach Partita No. 3 Gavotte",
    description: "Enter polyphonic violin playing: bow angle planar balance across two adjacent strings, intonation tuning of 3rds, 6ths, and octaves, and perform J.S. Bach's Gavotte en Rondeau.",
    prerequisites: ["v_ch_spiccato_sautille"],
    lessons: [
      {
        id: "V5.2.1",
        lessonNumber: "10.1",
        title: "Double Stops in Thirds, Sixths & Octaves",
        subtitle: "Dual-string bow plane angle and pure harmonic intonation tuning",
        estimatedMinutes: 24,
        sourceReference: "Violin Curriculum Level 5 (Month 14, Double Stops)",
        learningObjectives: [
          "Balance bow hair evenly across two adjacent strings simultaneously (e.g. D and A)",
          "Tune double-stop Major and Minor 3rds using harmonic difference tones",
          "Tune double-stop 6ths and ringing pure octaves",
          "Perform J.S. Bach's Partita No. 3 in E Major (Gavotte en Rondeau) opening section"
        ],
        prerequisites: [
          "V5.1.1"
        ],
        detailedTheory: "Double stops transform the single-voice violin into a polyphonic instrument capable of self-accompaniment. The bow arm must find the exact intermediate planar angle between two strings so hair contacts both strings with identical weight. Intonation in double stops must be tuned 'harmonically' (pure justly tuned intervals) rather than equal-tempered, listening for the third acoustic 'difference tone' that hums beneath pure thirds and sixths.",
        importantConcepts: [
          {
            term: "Intermediate Bow Plane",
            definition: "The exact middle elbow elevation that distributes bow hair weight 50/50 across two strings."
          },
          {
            term: "Difference Tone (Tartini Tone)",
            definition: "A psychoacoustic bass frequency generated when two notes are played in pure, perfectly tuned harmony."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Double Stop String Angle & Bow Plane",
          caption: "Single string D angle vs Single string A angle -> Double stop plane balances directly between them.",
          keyElements: [
            "50% weight on D string",
            "50% weight on A string",
            "Listen for Tartini bass drone"
          ],
          asciiDiagram: "[D String Plane] \\\\\\n                    ====> [DOUBLE STOP INTERMEDIATE PLANE] <====\\n[A String Plane] ///"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Find the Dual Plane",
            instruction: "Rest bow across open D and A strings; rock elbow until both strings resonate equally.",
            mechanicalCue: "Equal resistance under bow hair.",
            visualFocus: "Both strings vibrate with equal amplitude."
          },
          {
            stepNumber: 2,
            title: "Tune Double-Stop 6th",
            instruction: "Play Finger 1 on D string (E) and open G string (G); adjust E until the interval sounds golden.",
            mechanicalCue: "Hear the acoustic resonance lock into place.",
            visualFocus: "Zero beat wave throbbing."
          },
          {
            stepNumber: 3,
            title: "Bach Gavotte Opening",
            instruction: "Perform opening double-stop motif of Bach Partita No. 3 Gavotte en Rondeau.",
            mechanicalCue: "Crisp classical bow presence.",
            visualFocus: "Grand polyphonic projection."
          }
        ],
        guidedExercise: {
          prompt: "Play scale in double-stop sixths slowly at 50 BPM with pure intonation tuning.",
          targetTempoBpm: 50,
          repetitions: 4,
          audioFrequencyHz: 440.0
        },
        independentExercise: {
          prompt: "Practice double stops and Bach Gavotte daily for 25 minutes.",
          dailyGoalMinutes: 25,
          repetitions: 4,
          targetBpm: 60
        },
        commonMistakes: [
          {
            mistake: "One string drowning out the other",
            rootCause: "Elbow height tilted toward one string.",
            visualIndicator: "Bow hair only making intermittent contact with second string.",
            tactileFix: "Adjust right elbow height until weight distributes exactly 50/50."
          }
        ],
        quiz: [
          {
            id: "v5_2_1_q1",
            prompt: "What acoustic phenomenon occurs when a violinist plays two notes in perfectly pure harmonic intonation?",
            options: [
              "A deep third 'difference tone' (Tartini tone) becomes audible beneath the harmony",
              "The violin strings snap",
              "All sound cancels out completely",
              "The bow bounces off the strings"
            ],
            correctIndex: 0,
            explanation: "Guiseppe Tartini discovered that pure harmonic intervals generate an audible lower difference tone."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "Double stops elevate the violin to polyphonic majesty.",
            "Intermediate bow planes require microscopic right-elbow height precision.",
            "Congratulations on conquering Level 5: Upper Intermediate!"
          ],
          muscleMemoryAnchor: "Balance the plane, listen for the difference tone."
        },
        practiceHomework: {
          dailyDrill: "Perform Bach Gavotte en Rondeau opening daily with pure double stops.",
          targetRepetitions: 3,
          reviewFrequency: "Daily"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true,
          unlockNextLessonId: "V6.1.1"
        },
        instrument: "violin",
        level: "level_5",
        chapterId: "v_ch_advanced_bowing",
        chapterTitle: "Chapter 10: Double Stops & Polyphonic Harmony"
      },
    ],
  },
  {
    id: "v_ch_concert_mastery",
    instrument: "violin",
    level: "level_6",
    order: 11,
    title: "Chapter 11: Concert Repertoire & Virtuoso Graduation",
    subtitle: "Mendelssohn Violin Concerto, virtuoso cadenza projection, and Senior Recital",
    description: "Reach the summit of violin artistry: master Mendelssohn's Violin Concerto in E Minor opening, virtuoso cadenza projection in acoustic halls, stage poise, and Senior Graduation Recital.",
    prerequisites: ["v_ch_advanced_bowing"],
    lessons: [
      {
        id: "V6.1.1",
        lessonNumber: "11.1",
        title: "Mendelssohn Concerto & Senior Concert Graduation Recital",
        subtitle: "Romantic concert concerto opening, cadenza pacing, and 20-minute capstone performance",
        estimatedMinutes: 30,
        sourceReference: "Violin Curriculum Level 6 (Month 18, Graduation Performance)",
        learningObjectives: [
          "Perform the opening impassioned theme of Mendelssohn's Violin Concerto in E Minor (Op. 64)",
          "Project noble, soaring violin tone across high positions on the E string over orchestra accompaniment",
          "Execute virtuoso cadenza passages with expressive agogic freedom and stage authority",
          "Perform a comprehensive 20-minute Senior Graduation Recital certifying Master status in VIBEX"
        ],
        prerequisites: [
          "V5.2.1"
        ],
        detailedTheory: "Felix Mendelssohn's Violin Concerto in E Minor represents the zenith of Romantic violin expression. Entering immediately with the impassioned solo theme (rather than waiting for a long orchestral introduction), the soloist must project noble, singing sound across the entire hall. This capstone recital unites all 6 levels: collarbone balance, French bow hold, shifting through 5th position, shimmering vibrato, spiccato agility, and polyphonic double stops.",
        importantConcepts: [
          {
            term: "Concerto Projection",
            definition: "Drawing deep, noble tone that penetrates through symphonic orchestral texture without forcing or scratching."
          },
          {
            term: "Agogic Phrasing",
            definition: "Subtle expressive lingering on peak emotional notes to heighten artistic drama."
          }
        ],
        diagram: {
          type: "schematic",
          title: "Senior Concert Violin Graduation Program",
          caption: "Act 1: J.S. Bach Partita (Polyphony) -> Act 2: Kreutzer Etude (Technique) -> Act 3: Mendelssohn Concerto (Romantic Passion)",
          keyElements: [
            "20-minute uninterrupted concert arc",
            "Performed from memory",
            "Synthesizes Levels 1-6"
          ],
          asciiDiagram: "[Act 1: Bach Gavotte] ===> [Act 2: Spiccato Etude] ===> [Act 3: Mendelssohn Concerto Climax]"
        },
        stepByStepInstructions: [
          {
            stepNumber: 1,
            title: "Breathe and Lift",
            instruction: "Stand in concert stance; take 3 deep diaphragmatic breaths; lift violin to collarbone with quiet authority.",
            mechanicalCue: "Total physical poise before opening cue.",
            visualFocus: "Look into the hall with calm confidence."
          },
          {
            stepNumber: 2,
            title: "The Soaring E Minor Theme",
            instruction: "Draw opening high E theme with continuous singing vibrato and deep arm weight into the string.",
            mechanicalCue: "Let the violin body project its full acoustic spectrum.",
            visualFocus: "Eyes focused on artistic storytelling."
          },
          {
            stepNumber: 3,
            title: "The Final Graduation Cadence",
            instruction: "Complete the 20-minute recital program from memory; sustain final chord into silence; lower instrument and bow gracefully.",
            mechanicalCue: "Savor the monumental achievement of your violin mastery.",
            visualFocus: "Full stage presence."
          }
        ],
        guidedExercise: {
          prompt: "Perform complete Senior Violin Graduation Recital run-through from memory.",
          targetTempoBpm: 100,
          repetitions: 1,
          audioFrequencyHz: 659.25
        },
        independentExercise: {
          prompt: "Rehearse graduation recital program weekly to maintain peak concert violin repertoire.",
          dailyGoalMinutes: 35,
          repetitions: 1,
          targetBpm: 100
        },
        commonMistakes: [
          {
            mistake: "Forcing bow pressure in high register",
            rootCause: "Trying to play louder by pressing hard near the fingerboard.",
            visualIndicator: "Squawking scratch in high E string positions.",
            tactileFix: "Move bow closer to bridge (Soundpoint 2) and increase bow speed rather than pressing."
          }
        ],
        quiz: [
          {
            id: "v6_1_1_q1",
            prompt: "How should a concert violinist increase acoustic projection in the high register without creating harsh scratch tones?",
            options: [
              "Move the bow closer to the bridge (Soundpoint 2) and increase bow speed",
              "Press down with maximum physical muscle force",
              "Detune the violin",
              "Turn away from the audience"
            ],
            correctIndex: 0,
            explanation: "Higher strings require contact closer to the bridge combined with faster bow speed to project singing tone."
          }
        ],
        lessonSummary: {
          keyTakeaways: [
            "You have traveled from your first no-hands collarbone hold to concert violin virtuosity.",
            "Noble tone projection comes from bow speed and soundpoint placement near the bridge.",
            "CONGRATULATIONS: You have graduated from the VIBEX Master Violin Curriculum!"
          ],
          muscleMemoryAnchor: "From collarbone to concerto: the violinist is crowned."
        },
        practiceHomework: {
          dailyDrill: "Maintain your 20-minute Mendelssohn and Bach recital program as standing concert repertoire.",
          targetRepetitions: 1,
          reviewFrequency: "Weekly concert rehearsal"
        },
        completionRequirements: {
          minQuizScorePercent: 100,
          practiceVerificationRequired: true
        },
        instrument: "violin",
        level: "level_6",
        chapterId: "v_ch_concert_mastery",
        chapterTitle: "Chapter 11: Concert Repertoire & Virtuoso Graduation"
      },
    ],
  },
];
