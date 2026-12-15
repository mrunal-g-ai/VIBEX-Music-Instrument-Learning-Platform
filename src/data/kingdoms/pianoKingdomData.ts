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
      subtitle: 'Extensions, Minor Scales & Modes',
      description: 'Master suspended chords, sixth/ninth extensions, natural & harmonic minor scales, and all seven modes.',
      icon: '🎼',
      accentColor: '#F9C30C',
      bossTitle: 'Modal Scholar: Scales, Extensions & Modal Mastery',
      bossSkill: 'Fluent Minor Scales, Suspended Voicings & Modal Color',
      targetY: 520,
      lessonIds: ['pk_33', 'pk_34', 'pk_35', 'pk_36'],
    },
    {
      regionNumber: 10,
      id: 'piano_region_10',
      name: 'Grand Recital Hall',
      subtitle: 'Improvisation, Shell Voicings & Concert Technique',
      description: 'Combine pentatonic & blues phrasing, chord-tone soloing, shell voicings, sustain pedal & expressive performance.',
      icon: '👑',
      accentColor: '#DE85B9',
      bossTitle: 'Grand Kingdom Laureate: Advanced Piano Technique Showcase',
      bossSkill: 'Complete Harmonic Improvisation, Shell Voicings & Expressive Performance',
      targetY: 200,
      lessonIds: ['pk_37', 'pk_38', 'pk_39', 'pk_40'],
    },
    {
      regionNumber: 11,
      id: 'piano_region_11',
      name: 'Harmonic Sky Spire',
      subtitle: 'Substitutions, Modal Interchange & Modern Voicings',
      description: 'Command tritone substitutions, borrowed parallel-minor chords, upper-structure triads, and quartal/quintal harmonies.',
      icon: '✨',
      accentColor: '#6792E0',
      bossTitle: 'Modern Harmony Virtuoso: Quartal & Upper-Structure Mastery',
      bossSkill: 'Tritone Substitutions, Modal Borrowing & Modern Quartal Voicings',
      targetY: 160,
      lessonIds: ['pk_41', 'pk_42', 'pk_43', 'pk_44'],
    },
    {
      regionNumber: 12,
      id: 'piano_region_12',
      name: 'Gospel & Jazz Pavilion',
      subtitle: 'Stride, Gospel Harmony, Walking Bass & Ear Training',
      description: 'Master alternating left-hand stride jumps, gospel passing diminished chords, walking bass lines, and transcription by ear.',
      icon: '🎶',
      accentColor: '#F68586',
      bossTitle: 'Style & Ear Laureate: Stride, Gospel, Bass & Transcription',
      bossSkill: 'Stylistic Left-Hand Rhythmic Authority & Interval Ear Transcription',
      targetY: 110,
      lessonIds: ['pk_45', 'pk_46', 'pk_47', 'pk_48'],
    },
    {
      regionNumber: 13,
      id: 'piano_region_13',
      name: 'Celestial Soloist Crown',
      subtitle: 'Arranging, Performance, Guide Tones & Drop Voicings',
      description: 'Arrange complete solo-piano repertoire, master linear guide tones, open Drop-2/Drop-3 voicings, and perform expressively.',
      icon: '🏆',
      accentColor: '#F9C30C',
      bossTitle: 'Harmony Architect: Solo Arranging & Open Drop-2 Mastery',
      bossSkill: 'Linear Guide-Tone Motion & Multi-Key Drop-2 Voicing Fluency',
      targetY: 130,
      lessonIds: ['pk_49', 'pk_50', 'pk_51', 'pk_52'],
    },
    {
      regionNumber: 14,
      id: 'piano_region_14',
      name: 'Jazz Mastery Sanctuary',
      subtitle: 'Rhythm Changes, Comping, Solo Ballad Craft',
      description: 'Command 32-bar Rhythm Changes, dynamic soloist comping, complete solo ballad arranging, and rubato expression.',
      icon: '🎹',
      accentColor: '#6792E0',
      bossTitle: 'Jazz Pianist Laureate: Rhythm Changes, Comping & Ballads',
      bossSkill: 'Spacious Comping, Rubato Ballad Voice Leading & Bridge Improv',
      targetY: 90,
      lessonIds: ['pk_53', 'pk_54', 'pk_55', 'pk_56'],
    },
    {
      regionNumber: 15,
      id: 'piano_region_15',
      name: 'Pinnacle Concert Summit',
      subtitle: 'Odd Meters, Montuno, Acoustic Funk & Personal Style',
      description: 'Unite 5/4 & 7/8 polyrhythms, Afro-Cuban montunos, staccato acoustic funk grooves, and your signature concert voice.',
      icon: '🌟',
      accentColor: '#DE85B9',
      bossTitle: 'Piano Kingdom Virtuoso: Professional Personal Style Capstone',
      bossSkill: 'Cross-Genre Acoustic Mastery & Signature Solo Performance',
      targetY: 110,
      lessonIds: ['pk_57', 'pk_58', 'pk_59', 'pk_60'],
    },
    {
      regionNumber: 16,
      id: 'piano_region_16',
      name: 'Prism Harmony Observatory',
      subtitle: 'Reharmonization, Dominant Chains, Pedal Points & Polychords',
      description: 'Command rich chord substitutions, backdoor & extended dominants, sustained bass pedal tension, and layered polychords.',
      icon: '🔭',
      accentColor: '#6792E0',
      bossTitle: 'Harmonic Alchemist: Polychords & Modern Reharmonization',
      bossSkill: 'Layered Polychord Resolution, Pedal Tension & Dominant Chains',
      targetY: 85,
      lessonIds: ['pk_61', 'pk_62', 'pk_63', 'pk_64'],
    },
    {
      regionNumber: 17,
      id: 'piano_region_17',
      name: 'Master Improviser Amphitheatre',
      subtitle: 'Two-Hand Interplay, Solo Architecture, Motifs & Form',
      description: 'Trade melodic lines across both hands, sculpt solo arcs, transform three-note motifs, and compose complete A–B–A pieces.',
      icon: '🎭',
      accentColor: '#F68586',
      bossTitle: 'Architectural Improviser: Motifs, Two-Hand Lines & Original Form',
      bossSkill: 'Two-Hand Melodic Independence & Thematic Composition',
      targetY: 65,
      lessonIds: ['pk_65', 'pk_66', 'pk_67', 'pk_68'],
    },
    {
      regionNumber: 18,
      id: 'piano_region_18',
      name: 'Elysian Grand Piano Pantheon',
      subtitle: 'Arranging, Performance Identity, Sight-Reading & Scores',
      description: 'Score clear ensemble roles, deliver your artistic showcase, scan unseen scores rapidly, and reduce four-part music cleanly.',
      icon: '📜',
      accentColor: '#6792E0',
      bossTitle: 'Score Architect: Four-Part Reduction & Pattern Sight-Reading',
      bossSkill: 'Ensemble Reduction & Pattern-Based Sight-Reading',
      targetY: 72,
      lessonIds: ['pk_69', 'pk_70', 'pk_71', 'pk_72'],
    },
    {
      regionNumber: 19,
      id: 'piano_region_19',
      name: 'Collaborative Concert Salon',
      subtitle: 'Transposition, Memory Layers, Accompaniment & Keyboard Leading',
      description: 'Transpose fluently across keys, anchor multi-layered memory, support soloists sensitively, and lead ensembles from the piano.',
      icon: '🤝',
      accentColor: '#DE85B9',
      bossTitle: 'Collaborative Laureate: Transposition, Memory & Ensemble Leading',
      bossSkill: 'Functional Roman-Numeral Transposition & Ensemble Cue Precision',
      targetY: 60,
      lessonIds: ['pk_73', 'pk_74', 'pk_75', 'pk_76'],
    },
    {
      regionNumber: 20,
      id: 'piano_region_20',
      name: 'Aurelia Working Musician Crown',
      subtitle: 'Session Craft, Stage Poise, Recital Prep & Lifelong Musicianship',
      description: 'Chart unfamiliar music cleanly, master stage readiness, organize concert programmes, and chart your long-term musical path.',
      icon: '👑',
      accentColor: '#F9C30C',
      bossTitle: 'Aurelia Grand Finale: 80-Lesson Acoustic Piano Milestone',
      bossSkill: 'Complete Sight-Reading, Rehearsal, Recital & Musical Identity',
      targetY: 95,
      lessonIds: ['pk_77', 'pk_78', 'pk_79', 'pk_80'],
    },
    {
      regionNumber: 21,
      id: 'piano_region_21',
      name: 'Lyric Interpretation Sanctuary',
      subtitle: 'Score Markings, Voicing, Rubato & Pedal Refinement',
      description: 'Sculpt musical scores with intentional interpretation, singing melody voicing, controlled rubato, and refined syncopated pedaling.',
      icon: '🎨',
      accentColor: '#6792E0',
      bossTitle: 'Interpretive Artist: Voicing, Phrasing & Refined Pedaling',
      bossSkill: 'Cantabile Melody Projection & Clean Syncopated Pedaling',
      targetY: 75,
      lessonIds: ['pk_81', 'pk_82', 'pk_83', 'pk_84'],
    },
    {
      regionNumber: 22,
      id: 'piano_region_22',
      name: 'Historical Conservatory & Studio',
      subtitle: 'Period Styles, Ornaments, Studio Recording & Teaching Craft',
      description: 'Distinguish Baroque, Classical, and Romantic touch, add clean ornaments, critique studio takes, and guide beginners thoughtfully.',
      icon: '🎙️',
      accentColor: '#DE85B9',
      bossTitle: 'Studio & Pedagogy Laureate: Style, Ornamentation & Teaching',
      bossSkill: 'Stylistic Ornamentation, Critical Recording Review & Coaching',
      targetY: 60,
      lessonIds: ['pk_85', 'pk_86', 'pk_87', 'pk_88'],
    },
    {
      regionNumber: 23,
      id: 'piano_region_23',
      name: 'Grand Artistry & Legacy Summit',
      subtitle: 'Professional Portfolio Craft & Sustainable Musical Career',
      description: 'Author your authentic portfolio and craft a balanced twelve-month artistic career roadmap culminating 90 acoustic piano lessons.',
      icon: '🏆',
      accentColor: '#F9C30C',
      bossTitle: 'Piano Kingdom Grand Artist: 90-Lesson Artistry & Craft Finale',
      bossSkill: 'Authentic Portfolio Presentation & Lifelong Musical Longevity',
      targetY: 50,
      lessonIds: ['pk_89', 'pk_90'],
    },
    {
      regionNumber: 24,
      id: 'piano_region_24',
      name: 'Contemporary & Cross-Arts Stage',
      subtitle: 'Extended Techniques, Complex Rhythm, Cross-Arts & Media Scoring',
      description: 'Explore inside-the-piano notation safely, navigate shifting meters and tuplets, collaborate across arts, and score for visual media.',
      icon: '🎭',
      accentColor: '#6792E0',
      bossTitle: 'Contemporary Innovator: Complex Rhythm & Cross-Arts Scoring',
      bossSkill: 'Shifting Meters, Tuplets, Safe Extended Notation & Media Timing',
      targetY: 44,
      lessonIds: ['pk_91', 'pk_92', 'pk_93', 'pk_94'],
    },
    {
      regionNumber: 25,
      id: 'piano_region_25',
      name: 'Studio, Audience & Career Atelier',
      subtitle: 'Production Signal Chain, Business, Audience & Portfolio Career',
      description: 'Master the acoustic piano recording signal chain, publishing basics, 3-month audience planning, and portfolio career design.',
      icon: '🎚️',
      accentColor: '#DE85B9',
      bossTitle: 'Independent Musician Strategist: Production & Portfolio Plan',
      bossSkill: 'Studio Signal Chain, Budget Planning & Multi-Stream Career Clarity',
      targetY: 36,
      lessonIds: ['pk_95', 'pk_96', 'pk_97', 'pk_98'],
    },
    {
      regionNumber: 26,
      id: 'piano_region_26',
      name: '100-Lesson Artistic Mastery Summit',
      subtitle: 'The Capstone Project & Lifelong Musical Growth',
      description: 'Curate your 20–30 minute multi-period capstone programme and author a 1-year and 5-year musical vision to crown 100 piano lessons.',
      icon: '👑',
      accentColor: '#F9C30C',
      bossTitle: '100-Lesson Piano Artistic Mastery Capstone Finale',
      bossSkill: 'Independent Repertoire Curation, Performance Poise & Lifelong Vision',
      targetY: 28,
      lessonIds: ['pk_99', 'pk_100'],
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
      title: 'Diminished Chords',
      subtitle: 'Cdim (C–E♭–G♭) & Cdim7 (C–E♭–G♭–A) Passing Resolutions',
      durationMinutes: 18,
      xpReward: 620,
      isBoss: false,
      concept: 'Two stacked minor thirds create harmonic tension resolving smoothly to C major or D minor',
      mentorDialogue:
        'Diminished chords add dramatic suspense before stepping naturally into a stable home chord!',
      practiceTarget: 'Play Cdim and Cdim7 and resolve cleanly to C major or D minor',
      targetBpm: 72,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Play Cdim (C–E♭–G♭) and Cdim7 (C–E♭–G♭–A) cleanly and resolve both into C major or D minor.',
        stepByStepExplanation: [
          'Stack minor thirds: Cdim = C–E♭–G♭.',
          'Add A (B♭♭) above G♭ for Cdim7: C–E♭–G♭–A.',
          'Hear how the inner dissonances relax smoothly into C major or D minor.',
          'Practise slowly hands separately before combining.',
        ],
        instrumentDemonstration:
          'Vibe performs Cdim → Cdim7 → C major and Cdim7 → D minor.',
        practicalExercise:
          'Play Cdim, Cdim7, and their resolutions in both right and left hands.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Striking natural E or G instead of E♭ and G♭.',
            correction: 'Place fingers calmly over the black keys E♭ and G♭ before dropping the wrist.',
          },
        ],
        guidedPractice:
          'Cycle Cdim → Cdim7 → C and Cdim7 → Dm slowly.',
        independentPractice:
          'Listen closely to the subtle step-wise motion inside the resolution.',
        shortAssessment:
          'Play both diminished chord types and resolve them cleanly.',
        completionCriteria:
          'Complete Lesson 31 diminished chord drill accurately.',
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
      title: 'Augmented Chords',
      subtitle: 'C Augmented (C–E–G♯) Moving Smoothly to F Major or A Minor',
      durationMinutes: 18,
      xpReward: 640,
      isBoss: true,
      bossTitle: 'Counterpoint Master: Passing & Altered Triads Challenge',
      concept: 'Raising the 5th creates Caug (C–E–G♯), pulling naturally toward F major or A minor',
      mentorDialogue:
        'Raise the 5th to G♯ and listen to the dreamy upward lift that resolves cleanly into F major or A minor!',
      practiceTarget: 'Play C augmented and resolve cleanly to F major or A minor',
      targetBpm: 72,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Build C augmented (C–E–G♯) and voice-lead cleanly to F major (C–F–A) or A minor (C–E–A).',
        stepByStepExplanation: [
          'Start on C major: C–E–G.',
          'Raise G to G♯ to create Caug (C–E–G♯).',
          'Step G♯ smoothly up to A for F major or A minor.',
          'Practise each hand separately first.',
        ],
        instrumentDemonstration:
          'Vibe performs C → Caug → F major and C → Caug → A minor.',
        practicalExercise:
          'Play Caug and resolve into F major and A minor in RH and LH.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Jumping the whole hand instead of moving only G → G♯ → A.',
            correction: 'Keep C anchored calmly while upper fingers step half-steps.',
          },
        ],
        guidedPractice:
          'Follow C → Caug → F and C → Caug → Am at slow tempo.',
        independentPractice:
          'Feel the gentle leading upward pull on G♯.',
        shortAssessment:
          'Counterpoint Boss: Play Caug and resolve to F or Am.',
        completionCriteria:
          'Complete Lesson 32 augmented chord resolution accurately.',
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
      title: 'Suspended Chords',
      subtitle: 'Csus2 (C–D–G) & Csus4 (C–F–G) Open Resolutions to C Major',
      durationMinutes: 18,
      xpReward: 650,
      isBoss: false,
      concept: 'Replacing the 3rd with the 2nd (sus2) or 4th (sus4) creates open expectancy before resolving',
      mentorDialogue:
        'Remove the 3rd for an open suspended shimmer, then let F glide gently back down onto E!',
      practiceTarget: 'Play C–Csus4–C and Csus2–Csus4–C cleanly',
      targetBpm: 72,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Play Csus2 (C–D–G) and Csus4 (C–F–G) cleanly and hear them resolve back to C major (C–E–G).',
        stepByStepExplanation: [
          'Play Csus2 (C–D–G) by replacing E with D.',
          'Play Csus4 (C–F–G) by replacing E with F.',
          'Resolve F gently down to E (C → Csus4 → C).',
          'Practise RH and LH separately.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates C → Csus4 → C and Csus2 → Csus4 → C.',
        practicalExercise:
          'Perform all three suspended resolution variants cleanly.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing both E and F simultaneously in a muddy cluster.',
            correction: 'Lift E completely when sounding Csus4, then step cleanly back to E.',
          },
        ],
        guidedPractice:
          'Hear how the suspended 4th resolves calmly onto the 3rd.',
        independentPractice:
          'Keep outer notes C and G steady while shifting middle fingers.',
        shortAssessment:
          'Perform Csus2 and Csus4 resolving cleanly to C major.',
        completionCriteria:
          'Complete Lesson 33 suspended chords exercise accurately.',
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
      title: 'Sixth and Ninth Chords',
      subtitle: 'Rich Harmonic Extensions: C6, Cmaj9, C9 & C6–Am7–Fmaj7–G9',
      durationMinutes: 20,
      xpReward: 670,
      isBoss: false,
      concept: 'Adding 6ths and 9ths enriches plain triads for warm, modern piano harmony',
      mentorDialogue:
        'Sixth chords bring classic warmth while ninth chords blossom like sunlit waves across the piano!',
      practiceTarget: 'Play C6, Cmaj9, C9 and C6–Am7–Fmaj7–G9 cleanly',
      targetBpm: 72,
      passingAccuracy: 84,
      pedagogy: {
        learningObjective:
          'Build C6 (C–E–G–A), Cmaj9 (C–E–G–B–D), and C9 (C–E–G–B♭–D) and transition cleanly through C6–Am7–Fmaj7–G9.',
        stepByStepExplanation: [
          'Add the 6th above C major for C6 (C–E–G–A).',
          'Stack the 9th (D) over Cmaj7 for Cmaj9 (C–E–G–B–D).',
          'Lower the 7th to B♭ for C9 (C–E–G–B♭–D).',
          'Connect C6 → Am7 → Fmaj7 → G9 smoothly.',
        ],
        instrumentDemonstration:
          'Vibe performs C6 → Am7 → Fmaj7 → G9 followed by C6, Cmaj9, and C9 chord colors.',
        practicalExercise:
          'Practise the extended progression and color chords slowly.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Tensing the palm when stretching 5-note ninth chords.',
            correction: 'Keep wrists relaxed and let fingers settle gently across the keys.',
          },
        ],
        guidedPractice:
          'Compare C6, Cmaj9, and C9 harmonic resonance.',
        independentPractice:
          'Keep inner chord tones balanced and even.',
        shortAssessment:
          'Perform C6–Am7–Fmaj7–G9 cleanly.',
        completionCriteria:
          'Complete Lesson 34 extended chord drill accurately.',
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
      title: 'Minor Scales',
      subtitle: 'A Natural Minor vs A Harmonic Minor (Raised G♯) · RH, LH & Both',
      durationMinutes: 20,
      xpReward: 690,
      isBoss: false,
      concept: 'Natural minor lowers 3rd, 6th, 7th; harmonic minor raises 7th (G♯) for leading-tone pull',
      mentorDialogue:
        'Hear the shift from lyrical A Natural Minor to dramatic A Harmonic Minor by raising just one key: G♯!',
      practiceTarget: 'Play A natural minor and A harmonic minor one octave RH, LH, and together',
      targetBpm: 76,
      passingAccuracy: 84,
      pedagogy: {
        learningObjective:
          'Play A Natural Minor (A–B–C–D–E–F–G–A) and A Harmonic Minor (A–B–C–D–E–F–G♯–A) with smooth fingerings.',
        stepByStepExplanation: [
          'Right hand: 1–2–3 on A–B–C, thumb under to D, then 2–3–4–5 up to A.',
          'Left hand: 5–4–3–2–1 on A–B–C–D–E, cross 3 over to F, finish 2–1 on G/G♯–A.',
          'Raise G to G♯ in Harmonic Minor.',
          'Combine smoothly in parallel thirds.',
        ],
        instrumentDemonstration:
          'Vibe performs A Natural Minor and A Harmonic Minor hands separately and in parallel thirds.',
        practicalExercise:
          'Practice Natural and Harmonic Minor variants slowly before combining.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Reaching abruptly for G♯ near the top of A Harmonic Minor.',
            correction: 'Keep the hand relaxed slightly forward toward the black-key zone.',
          },
        ],
        guidedPractice:
          'Run both minor scale variants evenly.',
        independentPractice:
          'Listen closely to the wide step from F to G♯.',
        shortAssessment:
          'Play A Natural Minor and A Harmonic Minor smoothly.',
        completionCriteria:
          'Complete Lesson 35 minor scales accurately.',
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
      title: 'Modes of the Major Scale',
      subtitle: 'Ionian (C), Dorian (D), Phrygian, Lydian, Mixolydian, Aeolian & Locrian',
      durationMinutes: 22,
      xpReward: 710,
      isBoss: true,
      bossTitle: 'Modal Scholar: Modes of the Major Scale Showcase',
      concept: 'Starting the major scale on each degree shifts tonal center and expressive mood',
      mentorDialogue:
        'Same white keys, seven completely new moods! Compare bright C Ionian directly against soulful D Dorian!',
      practiceTarget: 'Play C Ionian and D Dorian and contrast modal colors',
      targetBpm: 76,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Understand all seven modes of C major (Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, Locrian) and play C Ionian vs D Dorian fluently.',
        stepByStepExplanation: [
          'C Ionian (C–C): bright standard major.',
          'D Dorian (D–D): minor mood lifted by a raised natural 6th (B).',
          'E Phrygian (dark Spanish color), F Lydian (dreamy raised 4th B), G Mixolydian (bluesy flat 7th F), A Aeolian (natural minor), B Locrian (unstable diminished).',
          'Hear how different tonic anchors change every interval feel.',
        ],
        instrumentDemonstration:
          'Vibe contrasts C Ionian, D Dorian, F Lydian, and G Mixolydian.',
        practicalExercise:
          'Play C Ionian, D Dorian, F Lydian, and G Mixolydian cleanly.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing every mode with a C-centered feel instead of hearing the new resting tonic.',
            correction: 'Pause slightly on the starting tonic note (e.g. D in Dorian) to ground your ear.',
          },
        ],
        guidedPractice:
          'Contrast C Ionian and D Dorian calmly.',
        independentPractice:
          'Try improvising brief shapes inside D Dorian.',
        shortAssessment:
          'Modal Boss: Perform C Ionian and D Dorian cleanly.',
        completionCriteria:
          'Complete Lesson 36 modes challenge accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_37',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 37,
      regionNumber: 10,
      regionName: 'Grand Recital Hall',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Pentatonic and Blues Scales',
      subtitle: 'C Pentatonic (C–D–E–G–A) & C Blues (C–E♭–F–G♭–G–B♭)',
      durationMinutes: 20,
      xpReward: 730,
      isBoss: false,
      concept: 'Building rock, jazz, and blues phrasing over simple left-hand acoustic piano harmony',
      mentorDialogue:
        'Add the flat-5th blue note (G♭) between F and G and listen to the C blues scale spring to life over pure piano chords!',
      practiceTarget: 'Play C Pentatonic & C Blues scales and improvise a short motif over LH piano harmony',
      targetBpm: 76,
      passingAccuracy: 82,
      pedagogy: {
        learningObjective:
          'Play C major pentatonic and C blues scales cleanly and improvise expressive motifs over left-hand piano harmony.',
        stepByStepExplanation: [
          'C major pentatonic removes the 4th and 7th: C–D–E–G–A.',
          'C blues scale: C–E♭–F–G♭–G–B♭–C.',
          'Anchor left hand softly on C piano harmony while right hand plays blues phrases.',
          'Leave natural rhythmic spaces between phrases.',
        ],
        instrumentDemonstration:
          'Vibe performs C blues scale and a short piano-only blues motif over C7 LH chord.',
        practicalExercise:
          'Play C Blues, C Pentatonic, and test the free blues improvisation variant.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Rushing past the G♭ passing blue note.',
            correction: 'Slide smoothly through F → G♭ → G with relaxed wrist balance.',
          },
        ],
        guidedPractice:
          'Practise the C blues scale slowly with finger 4 → thumb onto G4.',
        independentPractice:
          'Create short 3-note call-and-response motifs.',
        shortAssessment:
          'Play the C blues scale and improvise cleanly over LH piano harmony.',
        completionCriteria:
          'Complete Lesson 37 pentatonic & blues soloing accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_38',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 38,
      regionNumber: 10,
      regionName: 'Grand Recital Hall',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Chord-Tone Soloing',
      subtitle: 'Targeting Dm7, G7 & Cmaj7 Guide Tones on Every Bar Change',
      durationMinutes: 20,
      xpReward: 750,
      isBoss: false,
      concept: 'Landing deliberately on chord tones (3rds/7ths) at harmony changes makes lines sound intentional',
      mentorDialogue:
        'Target chord tones right when each harmony arrives — see how F in Dm7 becomes the 7th of G7 and steps straight into E of Cmaj7!',
      practiceTarget: 'Target Dm7, G7, and Cmaj7 chord tones smoothly across ii–V–I',
      targetBpm: 76,
      passingAccuracy: 84,
      pedagogy: {
        learningObjective:
          'Outline Dm7 (D–F–A–C), G7 (G–B–D–F), and Cmaj7 (C–E–G–B) melodically across a ii–V–I progression.',
        stepByStepExplanation: [
          'Identify chord tones for Dm7 (D–F–A–C), G7 (G–B–D–F), and Cmaj7 (C–E–G–B).',
          'Land cleanly on a chord tone at beat 1 of each bar.',
          'Link chord tones using smooth neighbor passing notes.',
          'Listen to how clearly the harmony speaks even inside a single-note melody.',
        ],
        instrumentDemonstration:
          'Vibe performs the guided two-hand ii–V–I chord-tone line.',
        practicalExercise:
          'Complete both the two-hand chord-tone soloing line and right-hand arpeggio target line.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Guessing random notes across chord changes.',
            correction: 'Aim specifically for 3rd or 7th guide tones on beat 1.',
          },
        ],
        guidedPractice:
          'Practise landing cleanly on F4 (Dm7), F4/B4 (G7), and E4 (Cmaj7).',
        independentPractice:
          'Trace the chord-tone resolution ear-first.',
        shortAssessment:
          'Perform a coherent ii–V–I chord-tone solo.',
        completionCriteria:
          'Complete Lesson 38 chord-tone soloing accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_39',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 39,
      regionNumber: 10,
      regionName: 'Grand Recital Hall',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Shell Voicings and Rootless Chords',
      subtitle: 'Cmaj7 (C–B), G7 (G–F) & Dm7 Rootless (F–A–C–E) Piano Voicings',
      durationMinutes: 20,
      xpReward: 780,
      isBoss: false,
      concept: 'Stripping dense chords down to root+7th shells or 3rd–5th–7th–9th rootless voicings creates open clarity',
      mentorDialogue:
        'Keep only what defines the chord! Two-note shells and four-note rootless voicings unlock effortless space for your right hand!',
      practiceTarget: 'Play ii–V–I shell voicings and rootless chords with right-hand lines',
      targetBpm: 76,
      passingAccuracy: 84,
      pedagogy: {
        learningObjective:
          'Perform ii–V–I using LH shell voicings (Dm7 D–C, G7 G–F, Cmaj7 C–B) and rootless chords (F–A–C–E) beneath RH melodies.',
        stepByStepExplanation: [
          'Play shell voicings with left hand: Cmaj7 (C–B), G7 (G–F), Dm7 (D–C).',
          'Play rootless Dm7 (F–A–C–E) moving cleanly to G13 (F–B–E) and Cmaj9 (E–G–B–D).',
          'Keep left hand light so right-hand lines breathe cleanly.',
          'Combine both hands smoothly.',
        ],
        instrumentDemonstration:
          'Vibe performs LH shells, rootless voicings, and two-hand ii–V–I melody.',
        practicalExercise:
          'Practise Left Hand Shells, Rootless Voicings, and Both Hands Together.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing heavy low roots alongside dense four-note voicings.',
            correction: 'Trust shell & rootless clarity — less mud means richer tone.',
          },
        ],
        guidedPractice:
          'Cycle Dm7 → G7 → Cmaj7 shells slowly.',
        independentPractice:
          'Add simple rhythmic melody notes above LH shells.',
        shortAssessment:
          'Perform ii–V–I using shell voicings and right-hand lines.',
        completionCriteria:
          'Complete Lesson 39 shell & rootless voicings accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_40',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 40,
      regionNumber: 10,
      regionName: 'Grand Recital Hall',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Advanced Piano Technique and Expression',
      subtitle: 'Complete Acoustic Showcase: Extensions, Diminished, Modes, Blues, Shells & Pedal',
      durationMinutes: 25,
      xpReward: 850,
      isBoss: true,
      bossTitle: 'Grand Kingdom Laureate: Advanced Piano Technique & Improvisation Showcase',
      concept: 'Comprehensive acoustic mastery: altered/extended chords, modes, blues soloing, LH shells, pedal & dynamics',
      mentorDialogue:
        'Step into the Grand Recital Hall! Unite diminished/augmented tension, LH shells, blues/modal improvisation, sustain pedal, and expressive dynamics!',
      practiceTarget: 'Complete multi-part acoustic piano exercise including improvisation & dynamic resolution',
      targetBpm: 78,
      passingAccuracy: 90,
      pedagogy: {
        learningObjective:
          'Perform a complete structured acoustic piano piece combining extended harmony, LH shells, modal/blues soloing, clean sustain pedal, and dynamics.',
        stepByStepExplanation: [
          'Introduction: Establish C6 and Cdim7 harmonic color softly with clean pedal.',
          'Development: Combine LH shells with Dm7, Caug, G9, and D Dorian/C Blues solo lines.',
          'Improvisation: Play at least 8 bars/phrases smoothly using chord tones & C blues notes.',
          'Closing Cadence: Taper dynamically onto a resonant Cmaj9 with clean final pedal clear.',
        ],
        instrumentDemonstration:
          'Vibe performs both the structured harmonic showcase and free blues/modal improvisation section on acoustic piano.',
        practicalExercise:
          'Complete Part I (Intro, Harmonic Development & Cadence) and Part II (Blues & Modal Solo Improvisation).',
        commonMistakesAndCorrections: [
          {
            mistake: 'Forgetting to clear sustain pedal across diminished and altered chord transitions.',
            correction: 'Lift and re-press the damper pedal cleanly at every harmonic resolution.',
          },
        ],
        guidedPractice:
          'Practise Part I and Part II calmly with dynamics and pedal.',
        independentPractice:
          'Perform straight through without stopping from Intro to final Cmaj9 cadence.',
        shortAssessment:
          'Piano Kingdom Boss: Perform the complete advanced technique & improvisation piece cleanly.',
        completionCriteria:
          'Complete Lesson 40 showcase accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_41',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 41,
      regionNumber: 11,
      regionName: 'Harmonic Sky Spire',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Tritone Substitution',
      subtitle: 'G7 → D♭7 → Cmaj7 · Shared Guide Tones B & F',
      durationMinutes: 20,
      xpReward: 880,
      isBoss: false,
      concept: 'Replacing a dominant chord with the dominant seventh chord a tritone away preserves shared guide tones for chromatic bass motion',
      mentorDialogue:
        'Look closely at G7 and D♭7 — they share B and F! That lets your bass slide down chromatically: D → D♭ → C!',
      practiceTarget: 'Play Dm7 → G7 → Cmaj7 and tritone-substituted Dm7 → D♭7 → Cmaj7 smoothly',
      targetBpm: 72,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Substitute D♭7 for G7 in a ii–V–I progression using smooth guide-tone voice leading.',
        stepByStepExplanation: [
          'Play standard Dm7 → G7 → Cmaj7 and hear the root movement D–G–C.',
          'Identify the guide tones of G7: B (3rd) and F (7th).',
          'Note that D♭7 contains F (3rd) and C♭/B (7th) — the exact same tritone!',
          'Play Dm7 → D♭7 → Cmaj7 to create silky chromatic bass resolution.',
        ],
        instrumentDemonstration:
          'Vibe contrasts standard Dm7–G7–Cmaj7 with tritone-substituted Dm7–D♭7–Cmaj7.',
        practicalExercise:
          'Practise Standard ii–V–I, Tritone Sub ii–♭II7–I, LH Guide Tones, and RH Voice Leading.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Rebuilding the whole chord shape manually when switching from G7 to D♭7.',
            correction: 'Keep F and B right under your fingers and simply shift the bass note down to D♭.',
          },
        ],
        guidedPractice:
          'Cycle Dm7 → D♭7 → Cmaj7 slowly while holding shared guide tones smoothly.',
        independentPractice:
          'Alternate G7 and D♭7 on repeated ii–V–I cycles.',
        shortAssessment:
          'Perform a clean ii–V–I using tritone substitution.',
        completionCriteria:
          'Complete Lesson 41 tritone substitution accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_42',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 42,
      regionNumber: 11,
      regionName: 'Harmonic Sky Spire',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Modal Interchange',
      subtitle: 'Borrowing Cm, E♭, Fm, Gm, A♭ & B♭ from Parallel C Minor',
      durationMinutes: 20,
      xpReward: 900,
      isBoss: false,
      concept: 'Borrowing chords from the parallel minor key brings dramatic harmonic colour into major-key progressions',
      mentorDialogue:
        'Borrowing ♭VI (A♭) and ♭VII (B♭) from C minor gives an ordinary C major progression instant cinematic lift!',
      practiceTarget: 'Play C → A♭ → B♭ → C and explore borrowed parallel-minor triads cleanly',
      targetBpm: 72,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Borrow parallel-minor chords (Cm, E♭, Fm, Gm, A♭, B♭) in C major and perform C–A♭–B♭–C.',
        stepByStepExplanation: [
          'Compare C major with parallel C minor chords: Cm, E♭, Fm, Gm, A♭, and B♭.',
          'Practise common borrowings iv (Fm), ♭VI (A♭), and ♭VII (B♭).',
          'Play C → A♭ → B♭ → C smoothly with clean LH bass movement.',
          'Listen to how the borrowed minor-key colours darken then brighten back into C.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates C → A♭ → B♭ → C and all six parallel C-minor borrowed triads.',
        practicalExercise:
          'Complete the C–A♭–B♭–C progression, RH borrowed triad palette, and LH root motion.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Mixing up A♭ major (A♭–C–E♭) with A minor.',
            correction: 'Anchor the lowered root A♭ with E♭ on top before stepping up a whole tone to B♭.',
          },
        ],
        guidedPractice:
          'Play C → A♭ → B♭ → C calmly listening to every voice transition.',
        independentPractice:
          'Compare C → F → G → C against C → Fm → G → C and C → A♭ → B♭ → C.',
        shortAssessment:
          'Perform C–A♭–B♭–C with clean balance and borrowed chords.',
        completionCriteria:
          'Complete Lesson 42 modal interchange accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_43',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 43,
      regionNumber: 11,
      regionName: 'Harmonic Sky Spire',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Upper-Structure Triads',
      subtitle: 'RH D Major Triad (D–F♯–A) over LH C7 Shell → 9, ♯11 & 13',
      durationMinutes: 22,
      xpReward: 920,
      isBoss: false,
      concept: 'Placing a bright major triad in the right hand above a left-hand seventh shell unlocks rich jazz/gospel extensions effortlessly',
      mentorDialogue:
        'A simple D major triad in your right hand over a C7 shell in your left gives instant 9th, ♯11th, and 13th harmony!',
      practiceTarget: 'Play LH C7 shell + RH D major triad and resolve smoothly to Cmaj7',
      targetBpm: 72,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Combine a left-hand C7 shell (C–E–B♭) with a right-hand D major triad (D–F♯–A) and resolve to Cmaj7.',
        stepByStepExplanation: [
          'Play LH C7 shell (C3–E3–B♭3) alone first until effortless.',
          'Play RH D major triad (D4–F♯4–A4): D = 9th, F♯ = ♯11th, A = 13th of C7.',
          'Sound both hands together to hear crisp upper-structure brilliance.',
          'Resolve cleanly into open Cmaj7 (C–G–E–B).',
        ],
        instrumentDemonstration:
          'Vibe isolates the LH C7 shell, RH D triad, combined upper structure, and Cmaj7 resolution.',
        practicalExercise:
          'Practise Left Hand Shell, Right Hand Upper Triad, and Both Hands Resolution.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing heavy LH triads underneath an upper-structure RH triad.',
            correction: 'Keep the LH to a transparent C–E–B♭ shell so the RH D triad rings clearly.',
          },
        ],
        guidedPractice:
          'Hold LH C7 shell softly while placing RH D major triad cleanly on top.',
        independentPractice:
          'Resolve C7(D triad) → Cmaj7 slowly at 68–72 BPM.',
        shortAssessment:
          'Perform upper-structure C7 + D triad resolving to Cmaj7.',
        completionCriteria:
          'Complete Lesson 43 upper-structure triads accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_44',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 44,
      regionNumber: 11,
      regionName: 'Harmonic Sky Spire',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Quartal and Quintal Voicings',
      subtitle: 'Quartal (D–G–C–F) & Quintal (C–G–D–A) Open Piano Harmonies',
      durationMinutes: 22,
      xpReward: 950,
      isBoss: true,
      bossTitle: 'Modern Harmony Virtuoso: Quartal & Upper-Structure Mastery',
      concept: 'Stacking fourths (quartal) or fifths (quintal) replaces traditional thirds with spacious, modern harmonic resonance',
      mentorDialogue:
        'Stacking fourths (D–G–C–F) and fifths (C–G–D–A) gives your acoustic piano an open, modern concert warmth!',
      practiceTarget: 'Play quartal and quintal voicings and perform a quartal ii–V–I progression',
      targetBpm: 72,
      passingAccuracy: 86,
      pedagogy: {
        learningObjective:
          'Construct quartal (D–G–C–F) and quintal (C–G–D–A) shapes and play a ii–V–I using RH quartal voicings.',
        stepByStepExplanation: [
          'Build a Quartal stack in fourths: D3–G3–C4–F4.',
          'Build a Quintal stack in fifths: C3–G3–D4–A4.',
          'Move to RH three-note quartal shapes: E4–A4–D5 (Dm11) → D4–G4–C5 (G7sus4) → E4–A4–D5 (Cmaj6/9).',
          'Add LH roots (D3 → G3 → C3) underneath for an effortless modern ii–V–I.',
        ],
        instrumentDemonstration:
          'Vibe compares quartal vs. quintal resonance and demonstrates a quartal ii–V–I.',
        practicalExercise:
          'Practise Quartal vs. Quintal stacks, RH quartal shapes, and Both Hands ii–V–I.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Collapsing fourth shapes back into familiar major/minor triads.',
            correction: 'Check the interval spacing visually: every adjacent pair spans four white keys.',
          },
        ],
        guidedPractice:
          'Listen closely to the open fourths moving between Dm11, G7sus4, and Cmaj6/9.',
        independentPractice:
          'Slide quartal three-note shapes diatonically along C major.',
        shortAssessment:
          'Harmonic Boss: Perform Quartal/Quintal voicings and a quartal ii–V–I cleanly.',
        completionCriteria:
          'Complete Lesson 44 quartal & quintal voicings accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_45',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 45,
      regionNumber: 12,
      regionName: 'Gospel & Jazz Pavilion',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Stride Piano',
      subtitle: 'Alternating Bass (Beats 1 & 3) & Mid-Range Chord (Beats 2 & 4)',
      durationMinutes: 22,
      xpReward: 980,
      isBoss: false,
      concept: 'Traditional stride piano divides the left hand between a grounded low bass note on beats 1 & 3 and a crisp chord on beats 2 & 4',
      mentorDialogue:
        'Keep your left hand relaxed and low on the keys — aim cleanly for Bass on 1 & 3 and Chord on 2 & 4 before adding any speed!',
      practiceTarget: 'Play an eight-bar slow stride exercise with LH bass-chord jumps and RH melody',
      targetBpm: 68,
      passingAccuracy: 85,
      pedagogy: {
        learningObjective:
          'Perform a steady alternating LH stride pattern (Beats 1 & 3 bass, Beats 2 & 4 chord) beneath a simple RH melody.',
        stepByStepExplanation: [
          'Lock the LH pulse slowly: Beat 1 (C3) → Beat 2 (C chord E3–G3–C4) → Beat 3 (G3) → Beat 4 (C chord).',
          'Continue smoothly into F bass/chord and G bass/G7 chord across 8 slow beats.',
          'Practise the simple RH melody phrase separately.',
          'Combine both hands slowly with steady metronome support.',
        ],
        instrumentDemonstration:
          'Vibe performs LH stride alone, RH melody alone, and both hands together at 68 BPM.',
        practicalExercise:
          'Practise LH 8-Bar Stride Jump, RH Stride Melody Phrase, and Both Hands Together.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Rushing the jump from low bass to chord and clipping beat 1 short.',
            correction: 'Give beat 1 its full gentle weight and prepare your hand position smoothly over the chord.',
          },
        ],
        guidedPractice:
          'Practise LH stride jumps first without looking down rapidly; trust key landmarks.',
        independentPractice:
          'Hold a steady 68 BPM pulse through all 8 stride bars.',
        shortAssessment:
          'Perform the 8-bar stride exercise with even rhythm.',
        completionCriteria:
          'Complete Lesson 45 stride piano accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_46',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 46,
      regionNumber: 12,
      regionName: 'Gospel & Jazz Pavilion',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Gospel Piano Harmony',
      subtitle: 'Passing Diminished Chords: C → C♯dim7 → Dm7 → G7 → C',
      durationMinutes: 22,
      xpReward: 1000,
      isBoss: false,
      concept: 'Chromatic passing diminished chords, walk-ups, and 9th/13th extensions create expressive gospel motion',
      mentorDialogue:
        'Listen to how C♯dim7 lifts C straight into Dm7 — that chromatic bridge paired with rich 9th and 13th voicings is pure gospel warmth!',
      practiceTarget: 'Play I–vi–ii–V and C → C♯dim7 → Dm7 → G7 → C with chromatic passing diminished chords',
      targetBpm: 72,
      passingAccuracy: 86,
      pedagogy: {
        learningObjective:
          'Play gospel chord transitions using C♯dim7 chromatic passing chords and 9th/13th extensions.',
        stepByStepExplanation: [
          'Start on warm Cadd9 (C–E–G–D).',
          'Step chromatically through C♯dim7 (C♯–E–G–B♭) right into Dm9 (D–F–A–E).',
          'Move to rich G13 (G–F–B–E) and resolve home to Cmaj9.',
          'Apply C♯dim7 inside the full I–vi–ii–V progression: C → C♯dim7 → Am7 → Dm9 → G13 → C.',
        ],
        instrumentDemonstration:
          'Vibe performs the chromatic walk-up, I–vi–ii–V progression, and rolled RH 9th/13th extensions.',
        practicalExercise:
          'Complete Chromatic Passing Dim, Gospel I–vi–ii–V, and RH Extended Voicings.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Dropping the common tone E–G when shifting from C to C♯dim7.',
            correction: 'Keep E and G lightly anchored in the RH while the bass steps C → C♯ → D.',
          },
        ],
        guidedPractice:
          'Roll the 9th and 13th voicings gently like an acoustic church piano.',
        independentPractice:
          'Play C → C♯dim7 → Dm9 → G13 → C continuously with singing top voice D→E→E→D.',
        shortAssessment:
          'Perform a I–vi–ii–V gospel progression with passing diminished chord.',
        completionCriteria:
          'Complete Lesson 46 gospel harmony accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_47',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 47,
      regionNumber: 12,
      regionName: 'Gospel & Jazz Pavilion',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Walking Bass',
      subtitle: 'Cmaj7 (C–E–G–A) · Am7 (A–C–E–G) & 12-Bar Blues Walking Line',
      durationMinutes: 22,
      xpReward: 1020,
      isBoss: false,
      concept: 'Quarter-note walking bass lines propel jazz and blues forward using chord tones, scale steps, and half-step approaches',
      mentorDialogue:
        'Feel the steady quarter-note swing in your left hand! Aim each beat 4 half step cleanly into the next bar root!',
      practiceTarget: 'Play a steady quarter-note walking bass across Cmaj7–Am7 and a 12-bar blues with RH shells',
      targetBpm: 76,
      passingAccuracy: 86,
      pedagogy: {
        learningObjective:
          'Play steady LH quarter-note walking bass lines outlining chord tones and chromatic half-step approaches over 12 bars.',
        stepByStepExplanation: [
          'Play the foundational bar pattern: | Cmaj7 | C–E–G–A | Am7 | A–C–E–G.',
          'Walk through C7 (C–E–G–F♯) using F♯ as a half-step approach up/down toward F7.',
          'Connect F7 → D♭3 → C7 → G7 → F7 → G7 across the 12-bar blues structure.',
          'Add light RH shell chords on beats 1 and 3 over the walking bass.',
        ],
        instrumentDemonstration:
          'Vibe performs the Cmaj7–Am7 pattern, 12-bar walking line, and two-hand blues comping.',
        practicalExercise:
          'Practise Pattern Drill, 12-Bar LH Walking Line, and Both Hands Blues Shells.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Breaking the steady quarter-note pulse between bar transitions.',
            correction: 'Practise with the acoustic metronome at 76 BPM and plan beat 4 approach notes early.',
          },
        ],
        guidedPractice:
          'Loop Cmaj7 (C–E–G–A) → Am7 (A–C–E–G) cleanly before walking all 12 bars.',
        independentPractice:
          'Keep LH bass legato-quarter steady while RH punctuates light shells.',
        shortAssessment:
          'Perform a 12-bar blues with steady left-hand walking bass.',
        completionCriteria:
          'Complete Lesson 47 walking bass accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_48',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 48,
      regionNumber: 12,
      regionName: 'Gospel & Jazz Pavilion',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Transcription and Ear Training',
      subtitle: 'Listen · Sing Back · Trace Intervals · Recreate 8-Bar Phrases',
      durationMinutes: 25,
      xpReward: 1050,
      isBoss: true,
      bossTitle: 'Style & Ear Laureate: Stride, Gospel, Bass & Transcription',
      concept: 'Active ear transcription turns listening into musical vocabulary: hear, sing, anchor, measure intervals, and play',
      mentorDialogue:
        'Always listen twice and sing the phrase out loud before touching a key — your ear is the sharpest musician in the room!',
      practiceTarget: 'Recreate intervals and an 8-bar melodic phrase accurately by ear',
      targetBpm: 72,
      passingAccuracy: 86,
      pedagogy: {
        learningObjective:
          'Apply the six-step transcription workflow to hear, sing, identify intervals, and recreate an 8-bar melody.',
        stepByStepExplanation: [
          'Click Listen on the 2-bar motif without looking at note labels first.',
          'Sing or hum the melodic rise and fall clearly.',
          'Anchor the starting note (C4) on the keyboard, then test each interval (m3, M3, P4, P5, M6).',
          'Expand phrase by phrase to complete all 8 bars and compare closely with the audio.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates the 2-bar call motif, interval steps, and 8-bar two-hand recreated phrase.',
        practicalExercise:
          'Work through Step 1 (Two-Bar Motif), Step 2 (Interval Recognition), and Step 3 (8-Bar Checkpoints).',
        commonMistakesAndCorrections: [
          {
            mistake: 'Stabbing keys randomly instead of hearing whether pitch moves up or down.',
            correction: 'Pause and hum the interval direction first, then step from C4 by ear.',
          },
        ],
        guidedPractice:
          'Close your eyes during Listen, sing back, then match every pitch.',
        independentPractice:
          'Recreate all 8 bars smoothly in Step 3.',
        shortAssessment:
          'Ear Boss: Recreate intervals and the 8-bar phrase accurately by ear.',
        completionCriteria:
          'Complete Lesson 48 transcription & ear training accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_49',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 49,
      regionNumber: 13,
      regionName: 'Celestial Soloist Crown',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Arranging for Solo Piano',
      subtitle: 'From Lead Melody to Full 32-Bar Acoustic Arrangement',
      durationMinutes: 25,
      xpReward: 1080,
      isBoss: false,
      concept: 'Arranging turns a melody and chord symbols into a balanced solo piece with bass, voicings, fills, pedal, and dynamic shape',
      mentorDialogue:
        'Great arranging supports the melody without burying it! Craft your Intro, expressive A & B sections, subtle fills, and gentle ending.',
      practiceTarget: 'Arrange and play a full solo structure with LH bass, voicings, fills, pedal, and dynamics',
      targetBpm: 74,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Build a balanced solo-piano arrangement featuring Intro, LH bass & shell voicings, RH melody with fills, pedal, dynamics, and ending.',
        stepByStepExplanation: [
          'Choose C major and a relaxed 74 BPM lyrical tempo.',
          'Design a supportive LH bass & extended shell foundation (Cmaj7–Am7–Dm7–G7).',
          'Voice the RH melody on top, adding light phrase fills during sustained notes.',
          'Map soft (p) Intro/Ending, resonant Bridge dynamics, and clean sustain pedal changes.',
        ],
        instrumentDemonstration:
          'Vibe performs the LH arranger pattern followed by the full arranged sequence with dynamics and sustain pedal.',
        practicalExercise:
          'Practise Left Hand Arranger Pattern and Full Solo Arrangement with Dynamics & Pedal.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing LH accompanying voicings louder than the RH melody.',
            correction: 'Let the pinky/upper fingers of the RH sing softly above lighter LH shells.',
          },
        ],
        guidedPractice:
          'Toggle Soft (p), Loud (f), and Sustain Pedal to hear how dynamics shape the arrangement.',
        independentPractice:
          'Play cleanly from Intro through Bridge and final Cmaj9 fade.',
        shortAssessment:
          'Present a balanced solo-piano arrangement with clear melody and dynamic shape.',
        completionCriteria:
          'Complete Lesson 49 solo arranging accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_50',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 50,
      regionNumber: 13,
      regionName: 'Celestial Soloist Crown',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Advanced Piano Performance',
      subtitle: 'Three-Part Concert Finale: Harmony, Styles, Improv & Expression',
      durationMinutes: 30,
      xpReward: 1200,
      isBoss: true,
      bossTitle: 'Piano Kingdom Grandmaster: Three-Part Advanced Concert Performance',
      concept: 'Grand synthesis of all 50 lessons: substitutions, modal interchange, upper structures, quartal, stride, gospel, walking bass & expression',
      mentorDialogue:
        'Welcome to the Celestial Soloist Crown! Deliver your three-part acoustic performance with fearless musicality, clean pedal, and expression!',
      practiceTarget: 'Perform a structured three-part acoustic solo including improvisation & dynamic resolution',
      targetBpm: 76,
      passingAccuracy: 90,
      pedagogy: {
        learningObjective:
          'Perform a complete three-part acoustic concert piece integrating advanced harmony, stylistic LH patterns, improvisation, and expressive craft.',
        stepByStepExplanation: [
          'Part I (Intro & Lyrical Theme): Play Cmaj9, borrowed A♭ & B♭ modal interchange, and quartal Cmaj6/9 with clean pedal.',
          'Part II (Harmony & Style Showcase): Unite Gospel C♯dim7 walk-up, Quartal Dm11, Upper-Structure C7+D triad, and Tritone Sub D♭7 → Cmaj7.',
          'Part III (Improvised & Reharmonized Section): Improvise cleanly across extended tones and taper smoothly to your final pedal cadence.',
          'Recover calmly from any slip without stopping the musical flow.',
        ],
        instrumentDemonstration:
          'Vibe performs Parts I, II, and III seamlessly on concert acoustic piano.',
        practicalExercise:
          'Complete Part I (Modal & Quartal Intro), Part II (Gospel/Upper Structure/Tritone Showcase), and Part III (Reharmonized Solo Ending).',
        commonMistakesAndCorrections: [
          {
            mistake: 'Stopping or restarting mid-phrase when a single note feels uncertain.',
            correction: 'Maintain your musical pulse and resolve into the next strong chord tone effortlessly.',
          },
        ],
        guidedPractice:
          'Rehearse Parts I and II separately before launching into Part III.',
        independentPractice:
          'Perform your full three-part showcase from memory with intentional rubato and pedal.',
        shortAssessment:
          'Piano Kingdom Showcase: Perform your three-part advanced solo showcase cleanly.',
        completionCriteria:
          'Complete Lesson 50 concert performance accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_51',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 51,
      regionNumber: 13,
      regionName: 'Celestial Soloist Crown',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Guide Tones and Linear Harmony',
      subtitle: 'Dm7 (F & C) → G7 (F & B) → Cmaj7 (E & B) Voice Leading',
      durationMinutes: 22,
      xpReward: 1250,
      isBoss: false,
      concept: 'Guide tones (the 3rd and 7th) define every chord and move by step to form a singing linear inner melody',
      mentorDialogue:
        'Only two notes carry a chord’s soul: its 3rd and 7th! Watch F–C gently step into F–B and then E–B with almost no hand movement!',
      practiceTarget: 'Play a ii–V–I progression using only right-hand guide tones and linear lines',
      targetBpm: 74,
      passingAccuracy: 86,
      pedagogy: {
        learningObjective:
          'Isolate and connect 3rd and 7th guide tones through Dm7–G7–Cmaj7 to build smooth linear harmony.',
        stepByStepExplanation: [
          'Play Dm7 guide tones in RH: F4 and C5.',
          'Keep F4 anchored while C5 steps down a half step to B4 for G7.',
          'Hold B4 anchored while F4 steps down a half step to E4 for Cmaj7.',
          'Add LH bass roots (D3 → G3 → C3) beneath the linear melody.',
        ],
        instrumentDemonstration:
          'Vibe isolates the two-note guide tones and demonstrates the linear inner melody.',
        practicalExercise:
          'Practise RH Guide Tones, Linear Inner Melody, and Both Hands Roots + Guide Tones.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Leaping to new positions instead of keeping shared guide tones steady.',
            correction: 'Hold the common note between chords and shift the moving note by one step.',
          },
        ],
        guidedPractice:
          'Hear how clear the progression remains using only two RH guide tones per chord.',
        independentPractice:
          'Cycle Dm7–G7–Cmaj7 with smooth legato weight.',
        shortAssessment:
          'Perform a ii–V–I cleanly using RH guide tones only.',
        completionCriteria:
          'Complete Lesson 51 guide tones accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_52',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 52,
      regionNumber: 13,
      regionName: 'Celestial Soloist Crown',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Drop 2 and Drop 3 Voicings',
      subtitle: 'Close (C–E–G–B) · Drop 2 (G–C–E–B) · Drop 3 (E–C–G–B)',
      durationMinutes: 24,
      xpReward: 1300,
      isBoss: true,
      bossTitle: 'Harmony Architect: Solo Arranging & Open Drop-2 Mastery',
      concept: 'Dropping the 2nd or 3rd voice from the top of a close-position chord creates wide, balanced concert piano voicings',
      mentorDialogue:
        'Open up close-position chords! Drop the second note from the top down an octave for Drop 2 — rich, warm, and super comfortable!',
      practiceTarget: 'Compare Close, Drop 2, and Drop 3 shapes and play Drop 2 ii–V–I in C major and F major',
      targetBpm: 74,
      passingAccuracy: 86,
      pedagogy: {
        learningObjective:
          'Convert close-position seventh chords into Drop 2 and Drop 3 voicings and play Drop 2 ii–V–I progressions in two keys.',
        stepByStepExplanation: [
          'Sound Cmaj7 close position: C4–E4–G4–B4.',
          'Drop 2 lowers the 2nd voice from the top (G): G3–C4–E4–B4.',
          'Drop 3 lowers the 3rd voice from the top (E): E3–C4–G4–B4.',
          'Play Drop 2 ii–V–I in C major (Dm7–G7–Cmaj7) and F major (Gm7–C7–Fmaj7).',
        ],
        instrumentDemonstration:
          'Vibe compares Close vs. Drop 2 vs. Drop 3 and performs Drop 2 ii–V–I in C and F.',
        practicalExercise:
          'Complete Shape Comparison, Key of C Drop 2 ii–V–I, and Key of F Drop 2 ii–V–I.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Voicing notes too tightly in the bass register where fourths sound muddy.',
            correction: 'Place the dropped bottom note in the upper bass/tenor range around G3–E3.',
          },
        ],
        guidedPractice:
          'Distribute inner notes comfortably across LH thumb/index and RH.',
        independentPractice:
          'Move smoothly between Key of C and Key of F Drop 2 cadences.',
        shortAssessment:
          'Boss Check: Play Drop 2 ii–V–I cleanly in both C major and F major.',
        completionCriteria:
          'Complete Lesson 52 Drop 2 & Drop 3 voicings accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_53',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 53,
      regionNumber: 14,
      regionName: 'Jazz Mastery Sanctuary',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Rhythm Changes',
      subtitle: 'A Section (B♭–G7 | Cm7–F7) & Cycle-of-4ths Bridge (D7–G7–C7–F7)',
      durationMinutes: 25,
      xpReward: 1350,
      isBoss: false,
      concept: '32-bar AABA Rhythm Changes pairs cyclical I–vi–ii–V progressions with dominant seventh chords moving in fourths across the bridge',
      mentorDialogue:
        'Lock in the repeating A section B♭–G7–Cm7–F7 turnaround, then ride the bridge dominant cycle D7 → G7 → C7 → F7!',
      practiceTarget: 'Play A-section Rhythm Changes chords and improvise a clean RH phrase over the bridge',
      targetBpm: 80,
      passingAccuracy: 86,
      pedagogy: {
        learningObjective:
          'Perform the A-section I–vi–ii–V changes and bridge dominant fourths progression with short right-hand solo phrases.',
        stepByStepExplanation: [
          'Play A-section changes smoothly: B♭maj7 → G7 | Cm7 → F7.',
          'Practise the Bridge dominant shell progression: D7 → G7 → C7 → F7.',
          'Listen for each chord’s 3rd and 7th shifting down by half step across the cycle of fourths.',
          'Improvise clean RH target lines over the LH dominant shells.',
        ],
        instrumentDemonstration:
          'Vibe performs the A section, Bridge shells, and target RH solo phrasing.',
        practicalExercise:
          'Complete A-Section Changes, Bridge Shells, and Improvise Over the Bridge.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Losing form orientation between A sections and the dominant bridge.',
            correction: 'Mark bar 17 clearly by hearing the lift up to D7.',
          },
        ],
        guidedPractice:
          'Practise the Bridge D7–G7–C7–F7 cycle slowly before connecting back to B♭.',
        independentPractice:
          'Aim for crisp guide-tone chord targets on beat 1 of each bridge chord.',
        shortAssessment:
          'Perform A-section chords and improvise over the dominant bridge.',
        completionCriteria:
          'Complete Lesson 53 Rhythm Changes accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_54',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 54,
      regionNumber: 14,
      regionName: 'Jazz Mastery Sanctuary',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Piano Comping',
      subtitle: 'Rhythmic Space, Syncopated Hits, Sustained & Staccato Chords',
      durationMinutes: 24,
      xpReward: 1400,
      isBoss: false,
      concept: 'Accompanying soloists effectively requires rhythmic variety, breathing space, dynamic balance, and mixing short stabs with sustained chords',
      mentorDialogue:
        'Great comping leaves oxygen for the soloist! Alternate crisp off-beat hits with warm sustained pads instead of playing every beat.',
      practiceTarget: 'Perform comping progressions across three distinct rhythmic variations with controlled space',
      targetBpm: 84,
      passingAccuracy: 86,
      pedagogy: {
        learningObjective:
          'Apply at least three distinct rhythmic comping patterns balancing short staccato hits, syncopations, sustained voicings, and space.',
        stepByStepExplanation: [
          'Variation 1: Anchor sustained downbeat voicings and let space ring between measures.',
          'Variation 2: Play the crisp syncopated Charleston anticipation (beat 1 & the "and" of 2).',
          'Variation 3: Mix short detached RH hits with subtle dynamic shading.',
          'Leave clean rests rather than crowding every beat.',
        ],
        instrumentDemonstration:
          'Vibe contrasts sustained downbeat comping, Charleston syncopation, and short staccato hits.',
        practicalExercise:
          'Practise all three comping variations with the acoustic metronome at 84 BPM.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing heavy block chords continuously on all four beats.',
            correction: 'Mute or lift after crisp off-beat hits so empty space grooves just as strongly.',
          },
        ],
        guidedPractice:
          'Switch smoothly between sustained and short hits while counting steadily.',
        independentPractice:
          'Maintain dynamic headroom beneath imaginary vocals or horn lines.',
        shortAssessment:
          'Demonstrate three rhythmic comping patterns cleanly.',
        completionCriteria:
          'Complete Lesson 54 comping variations accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_55',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 55,
      regionNumber: 14,
      regionName: 'Jazz Mastery Sanctuary',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Solo Piano Arranging',
      subtitle: 'LEFT: Bass + Chords on 1 & 3 · RIGHT: Melody + Phrase Fills',
      durationMinutes: 25,
      xpReward: 1450,
      isBoss: false,
      concept: 'Complete solo-piano arranging balances left-hand bass, broken chords, inversions, and stride under a projected right-hand melody',
      mentorDialogue:
        'Be the entire ensemble on one acoustic piano! Ground beats 1 and 3 in the left hand while your right hand sings the melody and fills space gently!',
      practiceTarget: 'Arrange and play a complete solo ballad structure combining LH accompaniment and singing RH melody',
      targetBpm: 72,
      passingAccuracy: 87,
      pedagogy: {
        learningObjective:
          'Integrate LH bass notes, chords on beats 1 and 3, broken chords, and inversions beneath a projected RH ballad melody.',
        stepByStepExplanation: [
          'Establish LH beat 1 & 3 bass-chord rhythm using smooth inversions.',
          'Add gentle broken-chord motion where melody pauses between phrases.',
          'Keep upper pinky notes voiced slightly louder so the melody always sings.',
          'Frame the piece with a calm intro and tapered dynamic cadence.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates LH bass-chord foundation and the complete solo ballad arrangement.',
        practicalExercise:
          'Practise LH Bass & Broken Chords first, then play the Complete Ballad Arrangement.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Letting LH accompaniment chords overpower the top RH melody note.',
            correction: 'Play LH light and warm while leaning subtly into the top melody finger.',
          },
        ],
        guidedPractice:
          'Toggle Soft (p), Loud (f), and Sustain Pedal to refine hand-to-hand balance.',
        independentPractice:
          'Perform Intro through Ending cleanly in one continuous take.',
        shortAssessment:
          'Present a balanced complete solo-piano ballad.',
        completionCriteria:
          'Complete Lesson 55 solo piano arranging accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_56',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 56,
      regionNumber: 14,
      regionName: 'Jazz Mastery Sanctuary',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Jazz Ballad Playing',
      subtitle: 'Rubato Phrasing, Clean Pedal & Varied Revoiced Choruses',
      durationMinutes: 25,
      xpReward: 1500,
      isBoss: true,
      bossTitle: 'Jazz Pianist Laureate: Rhythm Changes, Comping & Ballads',
      concept: 'Expressive jazz ballad craft unites rubato timing freedom, crisp pedaling, melodic fills, and fresh chord revoicings on chorus 2',
      mentorDialogue:
        'Slow down and let every chord shimmer! Shape the written melody with gentle rubato, clear the sustain pedal cleanly, then improvise chorus 2!',
      practiceTarget: 'Perform a written ballad chorus and an improvised/revoiced second chorus with clean sustain pedal',
      targetBpm: 66,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Perform a jazz ballad combining rubato timing control, clear sustain pedaling, melodic fills, and a varied improvised chorus.',
        stepByStepExplanation: [
          'Play Chorus 1 tenderly with subtle rubato flexibility.',
          'Insert short unhurried melodic fills during sustained whole notes.',
          'Refresh voicings on Chorus 2 and improvise lyrical responses cleanly.',
          'Lift and re-press sustain pedal on every chord change so harmonies never blur.',
        ],
        instrumentDemonstration:
          'Vibe performs Chorus 1 written ballad theme followed by revoiced Chorus 2 improvisation.',
        practicalExercise:
          'Complete Chorus 1 (Written Ballad Theme) and Chorus 2 (Varied Voicings & Improv).',
        commonMistakesAndCorrections: [
          {
            mistake: 'Holding the damper pedal down across clashing chromatic changes.',
            correction: 'Change pedal swiftly right after sounding each new bass root.',
          },
        ],
        guidedPractice:
          'Breathe naturally at phrase endings before entering the next chord.',
        independentPractice:
          'Connect Chorus 1 straight into improvised Chorus 2 smoothly.',
        shortAssessment:
          'Boss Check: Deliver expressive ballad phrasing plus an improvised second chorus.',
        completionCriteria:
          'Complete Lesson 56 jazz ballad playing accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_57',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 57,
      regionNumber: 15,
      regionName: 'Pinnacle Concert Summit',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Odd Meters and Polyrhythms',
      subtitle: '5/4 (1–2–3 | 1–2) · 7/8 (1–2–3 | 1–2 | 1–2) & 3-Against-2',
      durationMinutes: 24,
      xpReward: 1550,
      isBoss: false,
      concept: 'Odd time signatures subdivide into intuitive 2- and 3-beat groupings, while 3-against-2 trains complete hand rhythm independence',
      mentorDialogue:
        'Odd meters feel effortless once you group them cleanly: count "1–2–3 | 1–2" for 5/4, then feel 3 against 2 between your hands!',
      practiceTarget: 'Play melodic phrases in 5/4 and 7/8 and coordinate a 3-against-2 two-hand polyrhythm',
      targetBpm: 76,
      passingAccuracy: 87,
      pedagogy: {
        learningObjective:
          'Count and play 5/4 and 7/8 beat groupings accurately and perform a two-hand 3-against-2 polyrhythm.',
        stepByStepExplanation: [
          'Count 5/4 in two clear sub-groups: 1–2–3 | 1–2.',
          'Count 7/8 in three quick sub-groups: 1–2–3 | 1–2 | 1–2.',
          'Tap the 3-against-2 rhythm slowly: "Together · Right · Left · Right".',
          'Transfer the exact 3-against-2 coordination directly onto the keyboard.',
        ],
        instrumentDemonstration:
          'Vibe performs 5/4 melody, 7/8 phrase, and 3-against-2 two-hand polyrhythm.',
        practicalExercise:
          'Practise 5/4 Meter Melody, 7/8 Meter Phrase, and Both Hands 3-Against-2.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Rushing the final two-beat group in 5/4 so it collapses toward 4/4.',
            correction: 'Keep every quarter beat strictly even with the acoustic metronome.',
          },
        ],
        guidedPractice:
          'Speak "1-2-3, 1-2" softly aloud while playing the 5/4 phrase.',
        independentPractice:
          'Loop the 3-against-2 cycle smoothly without pausing at bar 1.',
        shortAssessment:
          'Perform a clean 5/4 phrase and 3-against-2 rhythmic coordination.',
        completionCriteria:
          'Complete Lesson 57 odd meters & polyrhythms accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_58',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 58,
      regionNumber: 15,
      regionName: 'Pinnacle Concert Summit',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Latin and Afro-Cuban Piano Rhythms',
      subtitle: 'Acoustic Montuno Patterns, Clave Groove & Steady LH Bass',
      durationMinutes: 25,
      xpReward: 1600,
      isBoss: false,
      concept: 'Latin and Afro-Cuban piano builds vibrant rhythmic lock purely through syncopated montuno shapes against grounded LH bass',
      mentorDialogue:
        'Anchor your left hand on a steady bass pulse while your right hand dances across syncopated Dm7 ↔ G7 montuno patterns — pure acoustic groove!',
      practiceTarget: 'Play a two-chord acoustic montuno pattern over a steady left-hand bass pulse',
      targetBpm: 88,
      passingAccuracy: 87,
      pedagogy: {
        learningObjective:
          'Perform Afro-Cuban montuno and bossa nova syncopations on acoustic piano locked to a steady left-hand bass.',
        stepByStepExplanation: [
          'Lock the LH bass pulse (tumbao / bossa foundation: D3 → A3 → G3 → C3).',
          'Practise the RH syncopated two-chord montuno switching smoothly between Dm7 and G7.',
          'Align off-beat accents to an imagined two-bar clave rhythm.',
          'Combine both hands cleanly at a steady acoustic tempo without drum machines.',
        ],
        instrumentDemonstration:
          'Vibe performs the LH bass pulse, RH two-chord montuno, and full two-hand clave groove.',
        practicalExercise:
          'Practise LH Bass Pulse, RH Two-Chord Montuno, and Both Hands Together.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Allowing off-beat RH syncopations to pull the steady LH bass off tempo.',
            correction: 'Keep the LH locked to the acoustic metronome pulse at 88 BPM.',
          },
        ],
        guidedPractice:
          'Slow the tempo down until every off-beat montuno entrance feels crisp.',
        independentPractice:
          'Loop Dm7 ↔ G7 montuno cycles smoothly with clear percussive acoustic touch.',
        shortAssessment:
          'Perform a two-chord montuno with steady LH bass cleanly.',
        completionCriteria:
          'Complete Lesson 58 Latin & Afro-Cuban rhythms accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_59',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 59,
      regionNumber: 15,
      regionName: 'Pinnacle Concert Summit',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Funk and R&B Piano Techniques',
      subtitle: 'Acoustic Staccato Chords, Syncopation, Repeated Bass & Space',
      durationMinutes: 25,
      xpReward: 1650,
      isBoss: false,
      concept: 'Funk and R&B groove on acoustic piano relies on crisp staccato off-beat chords, locked bass repetition, and intentional silence',
      mentorDialogue:
        'You don’t need synth tones to groove! Crisp staccato Cm9 hits on off-beats paired with a tight LH bass riff and clean rests lock the room!',
      practiceTarget: 'Play a one-chord acoustic funk vamp with staccato off-beat variation and steady LH bass',
      targetBpm: 92,
      passingAccuracy: 87,
      pedagogy: {
        learningObjective:
          'Create an authentic funk and R&B groove purely on acoustic piano using staccato off-beats, repeated bass lines, and space.',
        stepByStepExplanation: [
          'Lock the repeated LH bass groove: C3 → E♭3 → F3 → G3.',
          'Strike short, dry staccato Cm9 chords in the RH on syncopated off-beats.',
          'Avoid filling every gap — deliberate silence sharpens the pocket.',
          'Add subtle rhythmic variations over the one-chord acoustic vamp.',
        ],
        instrumentDemonstration:
          'Vibe performs the LH bass groove, RH staccato chord stabs, and two-hand acoustic funk vamp.',
        practicalExercise:
          'Practise LH Repeated Groove Bass, RH Staccato Off-Beat Chords, and Both Hands Vamp.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Holding sustain pedal or blurring staccato off-beat chord releases.',
            correction: 'Keep the sustain pedal completely up and release RH chord stabs crisply.',
          },
        ],
        guidedPractice:
          'Keep beat 1 anchored in the LH while varying off-beat RH accents.',
        independentPractice:
          'Hold the steady one-chord acoustic groove calmly with varied rhythmic phrases.',
        shortAssessment:
          'Perform a tight acoustic one-chord funk vamp with rhythmic space.',
        completionCriteria:
          'Complete Lesson 59 funk & R&B techniques accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_60',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 60,
      regionNumber: 15,
      regionName: 'Pinnacle Concert Summit',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Developing Your Personal Piano Style',
      subtitle: 'Professional Capstone: Harmony, Groove, Improvisation & Expression',
      durationMinutes: 30,
      xpReward: 1800,
      isBoss: true,
      bossTitle: 'Piano Kingdom Virtuoso: Professional Personal Style Capstone',
      concept: 'True musicianship unites guide tones, Drop-2 voicings, rhythm changes, ballad poetry, odd meters, Latin/funk grooves, and original voice',
      mentorDialogue:
        'Congratulations on reaching Lesson 60! Bring every voice, groove, and expression together into your own unmistakable acoustic piano voice!',
      practiceTarget: 'Deliver a complete three-movement acoustic solo presentation with original improvisation & expression',
      targetBpm: 78,
      passingAccuracy: 90,
      pedagogy: {
        learningObjective:
          'Present a cohesive solo-piano performance uniting advanced voicings, stylistic rhythmic grooves, improvisation, dynamics, and personal style.',
        stepByStepExplanation: [
          'Movement I (Ballad & Voicings): Shape Dm7–G7–Cmaj7 Drop 2 chords and linear guide tones with rubato & pedal.',
          'Movement II (Groove & Changes): Transition seamlessly across Rhythm Changes, funk staccato, and Afro-Cuban montuno pulses.',
          'Movement III (Original Expression): Improvise your personal melodic signature and resolve dynamically to Cmaj9.',
          'Review timing, touch balance, and dynamic poise throughout.',
        ],
        instrumentDemonstration:
          'Vibe performs all three capstone movements seamlessly on concert acoustic piano.',
        practicalExercise:
          'Perform Part I (Ballad & Drop 2), Part II (Changes & Groove Showcase), and Part III (Original Solo Improvisation).',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing flashy harmony without serving the groove or singing melody.',
            correction: 'Always let clear rhythmic pulse and melodic intention guide every chord choice.',
          },
        ],
        guidedPractice:
          'Rehearse transitions between ballad rubato and locked groove sections calmly.',
        independentPractice:
          'Record and listen closely to your dynamic control, touch, and phrasing balance.',
        shortAssessment:
          'Piano Kingdom Professional Capstone: Perform your complete three-movement solo presentation.',
        completionCriteria:
          'Complete Lesson 60 professional capstone accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_61',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 61,
      regionNumber: 16,
      regionName: 'Prism Harmony Observatory',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Reharmonization Fundamentals',
      subtitle: 'Original (C – Am – F – G) → Reharmonized (Cmaj7 – A7 – Dm7 – G7)',
      durationMinutes: 25,
      xpReward: 1850,
      isBoss: false,
      concept: 'Replacing basic chords with richer seventh, secondary dominant, and tritone substitutions keeps the melody recognizable while transforming mood',
      mentorDialogue:
        'Keep the melody shining right on top while swapping simple triads for rich Cmaj7 – A7 – Dm7 – G7 and chromatic substitutions!',
      practiceTarget: 'Reharmonize an 8-bar phrase preserving melody and phrase structure',
      targetBpm: 72,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Substitute richer chords under an existing melody without obscuring phrase shape or melodic clarity.',
        stepByStepExplanation: [
          'Play Original chords: C – Am – F – G supporting a clear top melody.',
          'Swap in richer harmonies: Cmaj7 – A7 – Dm7 – G7.',
          'Expand to an 8-bar phrase with Em7, A7, and D♭9 tritone substitutions.',
          'Check that every new chord embraces the active melody note naturally.',
        ],
        instrumentDemonstration:
          'Vibe contrasts Original C–Am–F–G with Reharmonized Cmaj7–A7–Dm7–G7 and 8-bar substitutions.',
        practicalExercise:
          'Practise Original Chords, Reharmonized Progression, and 8-Bar Substitution Phrase.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Choosing exotic chords that clash harshly against sustained melody notes.',
            correction: 'Verify the melody tone functions as a 3rd, 5th, 7th, or 9th of your substitute chord.',
          },
        ],
        guidedPractice:
          'Sing the top melody while switching between Original and Reharmonized variants.',
        independentPractice:
          'Try replacing G7 with D♭9 cleanly at bar 7.',
        shortAssessment:
          'Reharmonize an eight-bar phrase using at least three chord substitutions.',
        completionCriteria:
          'Complete Lesson 61 reharmonization accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_62',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 62,
      regionNumber: 16,
      regionName: 'Prism Harmony Observatory',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Backdoor and Extended Dominants',
      subtitle: 'Backdoor (B♭7 → Cmaj7) & Extended Chain (E7 → A7 → D7 → G7 → C)',
      durationMinutes: 25,
      xpReward: 1900,
      isBoss: false,
      concept: 'Backdoor dominants resolve smoothly from a whole step below tonic, while extended dominant chains build forward harmonic momentum in fourths',
      mentorDialogue:
        'Approach home from a whole step below with B♭7 → Cmaj7, then ride the sweeping circle-of-fourths pull through E7 → A7 → D7 → G7 → C!',
      practiceTarget: 'Play both a backdoor dominant cadence and an extended dominant chain smoothly',
      targetBpm: 74,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Perform the backdoor dominant progression (Fm7–B♭7–Cmaj7) and an extended dominant chain (E7–A7–D7–G7–Cmaj7).',
        stepByStepExplanation: [
          'Play the backdoor dominant resolution: Fm7 → B♭9 → Cmaj7.',
          'Listen to how B♭ steps cleanly upward into C while inner voices glide downward.',
          'Play the extended dominant chain: E7 → A7 → D7 → G7 → Cmaj7.',
          'Combine both harmonic devices smoothly across one sequence.',
        ],
        instrumentDemonstration:
          'Vibe performs the backdoor cadence, extended chain, and combined harmonic study.',
        practicalExercise:
          'Complete Backdoor Cadence, Extended Chain, and Combined Progression.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Jumping awkwardly between unrelated dominant inversions across the chain.',
            correction: 'Keep alternating 3rds and 7ths smooth while the LH bass cycles by fourths.',
          },
        ],
        guidedPractice:
          'Notice how each dominant 7th steps gently down a half step into the next chord’s 3rd.',
        independentPractice:
          'Use the backdoor cadence at phrase endings to add warm harmonic surprise.',
        shortAssessment:
          'Perform a backdoor dominant and extended dominant chain cleanly.',
        completionCriteria:
          'Complete Lesson 62 backdoor & extended dominants accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_63',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 63,
      regionNumber: 16,
      regionName: 'Prism Harmony Observatory',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Pedal Points and Harmonic Tension',
      subtitle: 'Held C Bass Pedal Under Moving Chords (Cmaj7 – Fmaj7 – Dm7 – G7)',
      durationMinutes: 25,
      xpReward: 1950,
      isBoss: false,
      concept: 'Holding one persistent bass pedal note builds dramatic harmonic tension as shifting chords rub against it before resolving home',
      mentorDialogue:
        'Keep C ringing steadily in your left hand! Even Dm7 and G7 shimmer with suspense over a C pedal before resolving peacefully back to Cmaj7!',
      practiceTarget: 'Sustain a C bass pedal beneath moving chords and improvise over the tension',
      targetBpm: 74,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Maintain a continuous C3 pedal point while shifting upper-hand harmonies and improvising lyrical 16-bar tensions.',
        stepByStepExplanation: [
          'Anchor C3 cleanly in the LH with gentle sustain pedal.',
          'Move RH voicings smoothly: Cmaj7 → Fmaj7 → Dm7 → G7 → Cmaj7.',
          'Hear tension peak on G7/C (B and F clashing softly above C) and release onto E and B.',
          'Improvise over the C pedal using clean chord tones and rhythmic space.',
        ],
        instrumentDemonstration:
          'Vibe holds the C pedal while changing upper harmonies and improvising phrases.',
        practicalExercise:
          'Practise Upper Chords Over C Pedal, RH Moving Harmonies, and 16-Bar Improvisation.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Flooding the sustain pedal continuously until upper triads blur.',
            correction: 'Re-strike C3 softly when refreshing pedal or use crisp half-pedal control.',
          },
        ],
        guidedPractice:
          'Listen closely to the brightness of Fmaj7/C versus the pull of G7/C.',
        independentPractice:
          'Shape a 16-bar solo over C3 building smoothly into G7/C before resolving.',
        shortAssessment:
          'Play pedal-point changes and improvise cleanly over C3.',
        completionCriteria:
          'Complete Lesson 63 pedal points accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_64',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 64,
      regionNumber: 16,
      regionName: 'Prism Harmony Observatory',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Polychords',
      subtitle: 'D/C (LH C–E–G + RH D–F♯–A) & G/F Resolving to Stable Chords',
      durationMinutes: 26,
      xpReward: 2000,
      isBoss: true,
      bossTitle: 'Harmonic Alchemist: Polychords & Modern Reharmonization',
      concept: 'Polychords superimpose two distinct triads simultaneously (slash notation D/C) to produce shimmering modern colours that resolve cleanly',
      mentorDialogue:
        'Stack two simple triads at once — C major below, D major above! Keep both shapes distinct and resolve each polychord cleanly home!',
      practiceTarget: 'Play two polychord voicings (D/C and G/F) and resolve each to a stable chord',
      targetBpm: 72,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Balance lower and upper triads in two polychords (D/C and G/F) and resolve each cleanly to Cmaj7.',
        stepByStepExplanation: [
          'Play LH C major triad cleanly (C3–E3–G3) without mud.',
          'Layer RH D major triad cleanly on top (D4–F♯4–A4) to hear D/C.',
          'Play second polychord G/F (LH F3–A3–C3 + RH G4–B4–D5).',
          'Resolve both crisp modern colours smoothly into warm Cmaj7.',
        ],
        instrumentDemonstration:
          'Vibe isolates each triad then sounds D/C and G/F polychord resolutions.',
        practicalExercise:
          'Complete Polychord 1 (D/C → Cmaj7), Polychord 2 (G/F → Cmaj7), and RH Upper Triads.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing both triads too close together in the middle register.',
            correction: 'Keep space between LH C3–G3 and RH D4–A4 so every harmonic overtone sparkles.',
          },
        ],
        guidedPractice:
          'Listen to how D/C sounds bright and Lydian before settling onto Cmaj7.',
        independentPractice:
          'Balance LH subtly quieter than the bright top notes of the RH triad.',
        shortAssessment:
          'Boss Check: Play two distinct polychords and resolve each cleanly.',
        completionCriteria:
          'Complete Lesson 64 polychords accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_65',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 65,
      regionNumber: 17,
      regionName: 'Master Improviser Amphitheatre',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Two-Hand Improvisation',
      subtitle: 'Trading Melodic Phrases & Independent Left-Hand Melodic Lines',
      durationMinutes: 26,
      xpReward: 2050,
      isBoss: false,
      concept: 'True contrapuntal improvisation treats left and right hands as equal conversational partners trading melodies and accompaniment',
      mentorDialogue:
        'Don’t let your right hand hog every solo! Let your left hand sing independent phrases while your right hand responds and accompanies!',
      practiceTarget: 'Trade call-and-response phrases between hands and lead multiple melodic lines in LH',
      targetBpm: 76,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Develop two-hand melodic independence by trading phrases and improvising melodies in the left hand under right-hand patterns.',
        stepByStepExplanation: [
          'Play a short 3-note RH call phrase cleanly.',
          'Answer immediately with a 3-note melodic phrase in the left hand.',
          'Hold a light recurring RH chord pulse while LH steps melodically through C–D–E–G–A.',
          'Improvise freely across 8 bars featuring at least two clear LH melodic statements.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates RH call → LH response, LH melody under RH pulse, and free two-hand improv.',
        practicalExercise:
          'Practise Alternating Phrases, Left Hand Melody Lead, and Free Two-Hand Improvisation.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Both hands mimicking the exact same rhythm simultaneously without independence.',
            correction: 'Hold steady pulses in one hand while the other speaks rhythmically distinct phrases.',
          },
        ],
        guidedPractice:
          'Keep phrases conversational and leave short pauses after each answer.',
        independentPractice:
          'Improvise eight bars featuring clear LH counter-melodies.',
        shortAssessment:
          'Perform an eight-bar two-hand improvisation with at least two LH melodies.',
        completionCriteria:
          'Complete Lesson 65 two-hand improvisation accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_66',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 66,
      regionNumber: 17,
      regionName: 'Master Improviser Amphitheatre',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Solo Architecture',
      subtitle: 'Start Simply → Build Intensity → Reach Peak → Resolve with Space',
      durationMinutes: 26,
      xpReward: 2100,
      isBoss: false,
      concept: 'Master soloists plan an emotional arc using space, motif density, register climb, dynamic curve, and a clear landing',
      mentorDialogue:
        'Every unforgettable solo tells a story: begin sparsely in piano (p), build intensity into your climax (f), and land peacefully with open space!',
      practiceTarget: 'Shape a complete solo arc from sparse opening to climax peak and quiet space resolution',
      targetBpm: 74,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Design and perform a structured improvisational solo arc demonstrating beginning sparsity, developmental build, climax, and resolution.',
        stepByStepExplanation: [
          'Beginning (p): Open calmly with few notes and generous silence.',
          'Build (mp → cresc.): Develop motif density and step upward in pitch.',
          'Peak (f): Reach highest register D5 over strong G9 harmony.',
          'Ending (p): Taper energy and land peacefully onto sustained E4 over Cmaj7.',
        ],
        instrumentDemonstration:
          'Vibe shapes the four-phase solo arc with live dynamics and sustain pedal.',
        practicalExercise:
          'Complete the Structured Solo Arc and Two-Chorus Dynamic Solo Improvisation.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing at maximum speed and volume from measure 1 onward.',
            correction: 'Save upper registers and forte touch strictly for the solo peak.',
          },
        ],
        guidedPractice:
          'Use the Soft (p) and Loud (f) dynamics controls to feel clear contrast.',
        independentPractice:
          'Identify exact start, climax peak, and resting point in your solo.',
        shortAssessment:
          'Deliver a shaped solo clearly exhibiting beginning, peak, and ending.',
        completionCriteria:
          'Complete Lesson 66 solo architecture accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_67',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 67,
      regionNumber: 17,
      regionName: 'Master Improviser Amphitheatre',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Motif Development',
      subtitle: 'Repetition · Transposition · Rhythm · Inversion · Fragmentation',
      durationMinutes: 26,
      xpReward: 2150,
      isBoss: false,
      concept: 'Transforming one three-note motif systematically makes improvised solos sound composed, cohesive, and memorable',
      mentorDialogue:
        'Three notes are plenty! Take C–D–G, lift it up a fourth to F–G–C, flip it upside down to G–F–C, and watch a full solo unfold naturally!',
      practiceTarget: 'Develop a three-note motif through transposition, inversion, fragmentation, and 8 variations',
      targetBpm: 76,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Apply repetition, transposition, rhythmic variation, inversion, and fragmentation to turn a 3-note motif into eight variations.',
        stepByStepExplanation: [
          'Establish the core 3-note motif cleanly: C4 – D4 – G4.',
          'Transpose the shape upward to F4 – G4 – C5.',
          'Invert the contour downward: G4 – F4 – C4.',
          'Create eight connected rhythmic and harmonic variations over static Cmaj7.',
        ],
        instrumentDemonstration:
          'Vibe performs each transformation step before demonstrating connected motif variations.',
        practicalExercise:
          'Practise Motif Transformations and 8 Motif Variations Over Static Cmaj7.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Abandoning the opening idea after bar 1 in favor of unrelated scales.',
            correction: 'Refer back audibly to the 2nd + 4th interval shape on every new phrase.',
          },
        ],
        guidedPractice:
          'Count how many variations you can spin solely from C–D–G.',
        independentPractice:
          'Improvise 8 distinct transformations keeping tempo relaxed and lyrical.',
        shortAssessment:
          'Create eight recognizable variations from a three-note motif.',
        completionCriteria:
          'Complete Lesson 67 motif development accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_68',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 68,
      regionNumber: 17,
      regionName: 'Master Improviser Amphitheatre',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Composition and Musical Form',
      subtitle: 'Intro → A Section (Theme) → B Section (Contrast) → Return → Ending',
      durationMinutes: 28,
      xpReward: 2200,
      isBoss: true,
      bossTitle: 'Architectural Improviser: Motifs, Two-Hand Lines & Original Form',
      concept: 'Writing a complete A–B–A composition balances familiar thematic statements with contrasting bridge energy and a satisfying ending',
      mentorDialogue:
        'Welcome composer! Sketch an atmospheric Intro, state your A melody, lift into a contrasting B bridge, then bring A home cleanly!',
      practiceTarget: 'Compose and perform an original A–B–A solo piano structure with Intro and Ending',
      targetBpm: 74,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Compose and play an original 32-bar A–B–A piece featuring Intro, A main theme, B contrast, Return, and Ending.',
        stepByStepExplanation: [
          'Intro: Set the quiet harmonic mood (Cmaj7).',
          'A Section: Introduce your singable main theme clearly.',
          'B Section: Move to Fmaj7 and G7 for harmonic & dynamic contrast.',
          'Return & Ending: Restate A calmly and taper softly to Cmaj9.',
        ],
        instrumentDemonstration:
          'Vibe performs the complete A–B–A blueprint then opens the composition canvas.',
        practicalExercise:
          'Practise the 32-Bar A–B–A Blueprint and Compose Original A–B–A Theme.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Making the B section sound completely identical to the A theme.',
            correction: 'Shift harmony upward toward Fmaj7/G7 and lift register to create clear contrast.',
          },
        ],
        guidedPractice:
          'Trace all five form sections (Intro, A, B, Return, Ending) cleanly.',
        independentPractice:
          'Use dynamics and sustain pedal deliberately across section boundaries.',
        shortAssessment:
          'Boss Check: Present an original A–B–A piano piece cleanly.',
        completionCriteria:
          'Complete Lesson 68 composition & form accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_69',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 69,
      regionNumber: 18,
      regionName: 'Elysian Grand Piano Pantheon',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Arranging for Ensemble',
      subtitle: 'Piano-Focused Roles: Melody · Bass Line · Chords · Hits · Solo Space',
      durationMinutes: 28,
      xpReward: 2250,
      isBoss: false,
      concept: 'Arranging clarity separates lead melody, bass motion, inner rhythmic hits, solo space, and dynamic build cleanly across piano registers',
      mentorDialogue:
        'Think like a musical director right at the acoustic piano! Keep your bass smooth, your hits crisp, your melody clear, and leave room for contrast!',
      practiceTarget: 'Arrange clear lead, smooth bass, inner hits, and dynamic contrast cleanly on acoustic piano',
      targetBpm: 76,
      passingAccuracy: 89,
      pedagogy: {
        learningObjective:
          'Organize ensemble-inspired musical roles cleanly on solo piano with smooth bass, inner chord hits, space, and cross-section dynamics.',
        stepByStepExplanation: [
          'Assign clear root-fifth-step LH bass lines connecting sections.',
          'Project the RH lead melody above light inner voicings.',
          'Place crisp rhythmic hits selectively rather than filling every bar.',
          'Build dynamics progressively across A and B sections before leaving calm solo space.',
        ],
        instrumentDemonstration:
          'Vibe contrasts bass & rhythmic hits roles against the full multi-section piano arrangement.',
        practicalExercise:
          'Complete Bass Lines & Inner Hits Role and Full Contrast Arrangement.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Over-orchestrating every measure so inner voices crowd out lead phrasing.',
            correction: 'Simplify texture during busy melody bars and place hits only inside phrase breaks.',
          },
        ],
        guidedPractice:
          'Listen to how clearly each register speaks when bass, hits, and melody never collide.',
        independentPractice:
          'Draft a clear dynamic map from soft intro to full climactic peak.',
        shortAssessment:
          'Perform an ensemble-structured arrangement cleanly on acoustic piano.',
        completionCriteria:
          'Complete Lesson 69 ensemble arranging accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_70',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 70,
      regionNumber: 18,
      regionName: 'Elysian Grand Piano Pantheon',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Performance Mastery and Artistic Identity',
      subtitle: '70-Lesson Grand Finale: Reharmonization, Polychords, Two-Hand Improv & Original Voice',
      durationMinutes: 30,
      xpReward: 2500,
      isBoss: true,
      bossTitle: 'Piano Kingdom Grand Laureate: 70-Lesson Mastery & Artistic Identity',
      concept: 'Artistic maturity unites every element of the 70-lesson acoustic piano journey into your own unmistakable musical voice',
      mentorDialogue:
        'You have reached Lesson 70 — the Elysian Grand Piano Pantheon! Perform with fearless expression, polished touch, and your own unique artistic voice!',
      practiceTarget: 'Perform a comprehensive three-part mastery showcase & original improvisation',
      targetBpm: 76,
      passingAccuracy: 90,
      pedagogy: {
        learningObjective:
          'Demonstrate mastery across ballad phrasing, reharmonization, backdoor & extended dominants, pedal points, polychords, two-hand improvisation, and original composition.',
        stepByStepExplanation: [
          'Part I (Ballad & Tension): Unite C pedal point, backdoor B♭9, and lyrical phrasing with clean pedal.',
          'Part II (Harmony & Two-Hand Motif): Perform D/C polychord, A7 reharmonization chain, and rhythmic motif build.',
          'Part III (Signature Expression): Improvise your original artistic statement across both hands and resolve gracefully.',
          'Record and listen critically to timing, touch balance, and dynamic storytelling.',
        ],
        instrumentDemonstration:
          'Vibe performs Parts I, II, and III seamlessly on grand acoustic piano.',
        practicalExercise:
          'Complete Part I (Ballad/Pedal), Part II (Polychord/Reharm Motif), and Part III (Original Signature Expression).',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing technical devices mechanically without personal phrasing or intention.',
            correction: 'Breathe at phrase boundaries and shape every chord toward your melodic goal.',
          },
        ],
        guidedPractice:
          'Rehearse transitions between sustained ballad sections and crisp rhythmic passages.',
        independentPractice:
          'Deliver your full original concert presentation from start to finish cleanly.',
        shortAssessment:
          'Piano Kingdom Mastery Showcase: Perform your 70-lesson mastery showcase cleanly.',
        completionCriteria:
          'Complete Lesson 70 mastery performance accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_71',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 71,
      regionNumber: 18,
      regionName: 'Elysian Grand Piano Pantheon',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Advanced Sight-Reading',
      subtitle: 'Key & Meter Scanning · Pattern Reading · Never Stopping Pulse',
      durationMinutes: 25,
      xpReward: 2600,
      isBoss: false,
      concept: 'Fluent sight-reading reads intervals, chord shapes, and rhythmic patterns one measure ahead while keeping steady pulse',
      mentorDialogue:
        'Scan the key signature (F♯ in G Major!) and meter before placing your hands — then keep your eyes moving ahead and never stop the beat!',
      practiceTarget: 'Sight-read pattern studies in G Major (4/4) and F Major (3/4) with uninterrupted pulse',
      targetBpm: 72,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Sight-read unfamiliar piano music by grouping notes into harmonic shapes and rhythms without halting on mistakes.',
        stepByStepExplanation: [
          'Inspect key signature (G Major 1♯, F Major 1♭), meter (4/4 or 3/4), and tempo first.',
          'Spot broken chord shapes and stepwise sequences rather than spelling single notes.',
          'Keep your eyes looking half a measure ahead of your fingers.',
          'Maintain steady metronome time from beat 1 through the final bar.',
        ],
        instrumentDemonstration:
          'Vibe performs Pattern 1 (G Major 4/4), Pattern 2 (F Major 3/4), and Two-Hand Flow steadily.',
        practicalExercise:
          'Practise G Major Broken Triad Scan, F Major 3/4 Waltz Pattern, and Two-Hand Sight-Read Flow.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Stopping and restarting mid-measure to fix a slipped finger.',
            correction: 'Keep the next downbeat intact and stay connected to the rhythmic flow.',
          },
        ],
        guidedPractice:
          'Trace F♯4 and B♭4 mentally during the bar before they arrive.',
        independentPractice:
          'Sight-read a fresh page daily at a slow tempo without pausing.',
        shortAssessment:
          'Perform unseen pattern studies cleanly from start to finish.',
        completionCriteria:
          'Complete Lesson 71 sight-reading accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_72',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 72,
      regionNumber: 18,
      regionName: 'Elysian Grand Piano Pantheon',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Score Reading and Reduction',
      subtitle: 'Multi-Staff Interpretation: Reduce 4-Part Score to Clean Two Hands',
      durationMinutes: 26,
      xpReward: 2650,
      isBoss: true,
      bossTitle: 'Score Architect: Four-Part Reduction & Pattern Sight-Reading',
      concept: 'Score reduction extracts bass roots and top soprano melody first, then weaves essential inner chord tones cleanly between both hands',
      mentorDialogue:
        'Don’t freeze when facing four voices! Anchor Bass and Soprano outer lines first, uncover the harmony, and simplify busy inner notes cleanly!',
      practiceTarget: 'Isolate Bass + Soprano, simplify inner chords, and play a clean two-hand score reduction',
      targetBpm: 70,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Reduce a four-part Soprano–Alto–Tenor–Bass progression (C–G/B–Am–F–G7–C) into a balanced two-hand piano accompaniment.',
        stepByStepExplanation: [
          'Isolate Bass line and top Soprano melody outer voices first.',
          'Identify the underlying harmonic progression: I – V6 (G/B) – vi – IV – V7 – I.',
          'Reduce inner Alto/Tenor harmonies to simple playable chord tones.',
          'Combine both hands cleanly with singing melody and grounded bass.',
        ],
        instrumentDemonstration:
          'Vibe isolates outer voices, extracts inner harmonies, and performs the complete 2-hand reduction.',
        practicalExercise:
          'Complete Step 1 (Outer Voices), Step 2 (Inner Harmonies), and Step 3 (Playable Reduction).',
        commonMistakesAndCorrections: [
          {
            mistake: 'Trying to play every crowded inner passing note simultaneously.',
            correction: 'Keep Soprano and Bass intact and omit redundant octave doublings.',
          },
        ],
        guidedPractice:
          'Notice how clearly V6 (B3 bass) drives motion between C and Am.',
        independentPractice:
          'Reduce short choral lines straight onto acoustic piano cleanly.',
        shortAssessment:
          'Boss Check: Reduce a four-part score cleanly to two playable piano hands.',
        completionCriteria:
          'Complete Lesson 72 score reduction accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_73',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 73,
      regionNumber: 19,
      regionName: 'Collaborative Concert Salon',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Transposition',
      subtitle: 'Roman Numerals (I–IV–V–I) Across C Major, G Major, F Major & D Major',
      durationMinutes: 26,
      xpReward: 2700,
      isBoss: false,
      concept: 'Hearing Roman numeral harmonic function and scale degrees lets pianists move melodies and chords effortlessly into any key',
      mentorDialogue:
        'Stop memorizing isolated letters! Think "3rd of I → Root of IV → 5th of V" and transpose that melody straight into G, F, and D Major!',
      practiceTarget: 'Transpose a C-major melody and I–IV–V–I progression into three different keys',
      targetBpm: 74,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Transpose an original C-major melody and I–IV–V–I chord progression accurately into G Major, F Major, and D Major.',
        stepByStepExplanation: [
          'Analyze Original (C Major): I (C) → IV (F) → V (G) → I.',
          'Transpose up a 5th to G Major (F♯): G → C → D → G.',
          'Transpose up a 4th to F Major (B♭): F → B♭ → C → F.',
          'Transpose up a 2nd to D Major (F♯, C♯): D → G → A → D.',
        ],
        instrumentDemonstration:
          'Vibe performs the original C-major phrase followed by accurate transpositions in G, F, and D Major.',
        practicalExercise:
          'Complete Original C Major and all three transposed keys (G Major, F Major, D Major).',
        commonMistakesAndCorrections: [
          {
            mistake: 'Forgetting accidentals required in the new key (such as B♭ in F Major or F♯/C♯ in D Major).',
            correction: 'Say the new key signature’s sharps or flats aloud before touching beat 1.',
          },
        ],
        guidedPractice:
          'Match scale degree numbers ("3–4–5–3–2–1") across every key variant.',
        independentPractice:
          'Adapt key height smoothly to fit a vocalist’s comfortable range.',
        shortAssessment:
          'Transpose the melody and chords accurately across three new keys.',
        completionCriteria:
          'Complete Lesson 73 transposition accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_74',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 74,
      regionNumber: 19,
      regionName: 'Collaborative Concert Salon',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Memorization Techniques',
      subtitle: 'Aural · Visual · Kinesthetic · Analytical Memory & Multiple Entry Points',
      durationMinutes: 26,
      xpReward: 2750,
      isBoss: false,
      concept: 'Reliable performance memory integrates aural recall, visual score structure, kinesthetic hand shapes, and harmonic analysis with entry anchors',
      mentorDialogue:
        'Never rely on finger autopilot alone! Pair ear, visual form, hand shape, and I–vi–ii–V analysis so you can start seamlessly at any entry point!',
      practiceTarget: 'Memorize sections hands-separately and restart cleanly from Entry Point A and Entry Point B',
      targetBpm: 72,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Combine Aural, Visual, Kinesthetic, and Analytical memory across isolated phrase sections and multiple restart anchors.',
        stepByStepExplanation: [
          'Isolate Entry Point A (Measures 1–4: I → vi) hands together.',
          'Jump straight to Entry Point B (Measures 5–8: ii → V7 → I) without starting from measure 1.',
          'Test Right Hand Aural Recall alone without visual labels.',
          'Confirm Left Hand Analytical Roots alone (I–vi–ii–V–I).',
        ],
        instrumentDemonstration:
          'Vibe performs Entry Point A, Entry Point B, and hands-separate memory checks.',
        practicalExercise:
          'Practise Entry Point A, Entry Point B, RH Aural Recall, and LH Analytical Roots.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Always restarting from measure 1 whenever practicing.',
            correction: 'Drill jumping directly into Entry Point B calmly from silence.',
          },
        ],
        guidedPractice:
          'Name the chord function (I, vi, ii, V7) quietly while playing LH roots alone.',
        independentPractice:
          'Connect all sections sequentially using at least three memory layers.',
        shortAssessment:
          'Memorize and restart accurately from multiple structural entry points.',
        completionCriteria:
          'Complete Lesson 74 memorization techniques accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_75',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 75,
      regionNumber: 19,
      regionName: 'Collaborative Concert Salon',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Collaborative Accompaniment',
      subtitle: 'Support Soloist Phrasing · Breath Flexibility · Dynamic Balance',
      durationMinutes: 26,
      xpReward: 2800,
      isBoss: false,
      concept: 'Great accompaniment cushions the soloist with soft dynamic balance, follows breathing pauses, and catches timing shifts smoothly',
      mentorDialogue:
        'Listen deeper than your own hands! Cushion your soloist gently in piano (p), pause for breath cues, and catch any sudden rubato shift gracefully!',
      practiceTarget: 'Perform soft supportive accompaniment with breath pauses and tempo recovery',
      targetBpm: 70,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Perform balanced collaborative piano accompaniment following breath phrasing, flexible tempo stability, and recovery cues.',
        stepByStepExplanation: [
          'Keep accompaniment balance gentle (p) beneath an imagined vocal or instrumental melody.',
          'Listen closely at phrase ends for breath space before entering the next downbeat.',
          'Hold steady pulse while flexing calmly with expressive rubato pauses.',
          'Recover cleanly onto the next bar’s downbeat if a soloist shifts timing.',
        ],
        instrumentDemonstration:
          'Vibe performs Section 1 soft accompaniment, Section 2 breath recovery, and full run-through.',
        practicalExercise:
          'Complete Balanced Chords, Breath Pause Recovery, and Complete Accompaniment Run-Through.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Overpowering a soloist with thick low-register bass octaves.',
            correction: 'Keep left-hand bass light and voice mid-range chords warmly.',
          },
        ],
        guidedPractice:
          'Use Soft (p) dynamics and subtle sustain pedal to float cleanly under soloists.',
        independentPractice:
          'Practise catching a phrase one bar early or late without breaking poise.',
        shortAssessment:
          'Perform a balanced, supportive collaborative accompaniment pass.',
        completionCriteria:
          'Complete Lesson 75 collaborative accompaniment accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_76',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 76,
      regionNumber: 19,
      regionName: 'Collaborative Concert Salon',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Conducting from the Keyboard',
      subtitle: 'Clear Left-Hand Pulse · Entrance Cues · Manageable Voicings',
      durationMinutes: 26,
      xpReward: 2850,
      isBoss: true,
      bossTitle: 'Collaborative Laureate: Transposition, Memory & Ensemble Leading',
      concept: 'Leading an ensemble from the keyboard relies on unmistakable LH pulse definition, clean entrance preparation, and uncluttered piano parts',
      mentorDialogue:
        'Set a crystal-clear preparatory beat in your left hand, mark every ensemble entrance cue on your score, and keep your voicings streamlined!',
      practiceTarget: 'Establish clear LH beat timing and align piano parts through simulated ensemble cues',
      targetBpm: 72,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Lead ensemble timing from the acoustic piano using clear beat placement, preparatory cues, and uncluttered two-hand voicings.',
        stepByStepExplanation: [
          'Establish an unmistakable preparatory pulse with your left hand.',
          'Prepare Cue 1 (Ensemble Entry) cleanly on beat 1.',
          'Keep inner voicings transparent so you can track every section transition.',
          'Signal Cue 2 (Cadence Hold) and Cue 3 (Final Cutoff) through clear musical timing.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates LH Beat Foundation followed by aligned Ensemble Score Cues.',
        practicalExercise:
          'Practise LH Beat Foundation and Ensemble Score Cues with the acoustic metronome.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Overcomplicating RH fills right over a vital ensemble entrance beat.',
            correction: 'Strip your piano part down to clean shell chords during every cue bar.',
          },
        ],
        guidedPractice:
          'Count the prep bar decisively before playing Cue 1.',
        independentPractice:
          'Track timing steadily from opening prep bar through final cutoff.',
        shortAssessment:
          'Boss Check: Lead ensemble timing cleanly through every entrance and cadence cue.',
        completionCriteria:
          'Complete Lesson 76 keyboard leading accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_77',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 77,
      regionNumber: 20,
      regionName: 'Aurelia Working Musician Crown',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Session and Rehearsal Skills',
      subtitle: 'Rapid Lead-Sheet Charting: Key · Tempo · Chord Symbols · Form',
      durationMinutes: 26,
      xpReward: 2900,
      isBoss: false,
      concept: 'Professional rehearsal fluency charts form, key, feel, intro, transitions, and endings rapidly from concise lead-sheet chord symbols',
      mentorDialogue:
        'Rehearsal clock is ticking! Scan key (C), tempo (84 BPM), Intro, A/B sections, and Outro on your lead sheet, then lock into the group feel!',
      practiceTarget: 'Analyze an unfamiliar lead sheet and perform a clean rehearsal pass',
      targetBpm: 84,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Identify key, tempo, chord symbols, and structure rapidly on a lead sheet and execute a cohesive same-day rehearsal performance.',
        stepByStepExplanation: [
          'Check Key (C Major), Tempo (84 BPM), and Form (Intro → A → B → Outro) immediately.',
          'Note chord symbols without full dense notation: Cmaj7, Am7, Dm7, G7.',
          'Mark the 4-bar Intro setup and clean Cmaj9 Outro ending clearly.',
          'Run the complete chart smoothly on acoustic piano with consistent tempo.',
        ],
        instrumentDemonstration:
          'Vibe scans the Quick Lead-Sheet Chart then delivers the Same-Day Rehearsal Take.',
        practicalExercise:
          'Complete Quick Lead-Sheet Chart Scan and Same-Day Rehearsal Take.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Starting without verifying intro length, tempo, and final chord ending.',
            correction: 'Always map Intro and Outro anchors first before counting off.',
          },
        ],
        guidedPractice:
          'Keep chord symbols crisp and uncluttered across beats 1 through 4.',
        independentPractice:
          'Lock cleanly onto the 84 BPM acoustic metronome.',
        shortAssessment:
          'Learn and perform an unfamiliar lead sheet accurately in simulated rehearsal.',
        completionCriteria:
          'Complete Lesson 77 session & rehearsal skills accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_78',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 78,
      regionNumber: 20,
      regionName: 'Aurelia Working Musician Crown',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Performance Anxiety and Preparation',
      subtitle: 'Breathing Reset · Uninterrupted Run-Through · Slip Recovery & Audio Review',
      durationMinutes: 28,
      xpReward: 2950,
      isBoss: false,
      concept: 'Practical stage preparation builds confidence through calm pre-performance breathing, simulated uninterrupted takes, and honest recording review',
      mentorDialogue:
        'Slow breath in, relax your shoulders, and focus completely on your sound! Record a full uninterrupted run-through and listen back calmly!',
      practiceTarget: 'Deliver an uninterrupted performance take, practise mid-form slip recovery, and review your recording',
      targetBpm: 72,
      passingAccuracy: 89,
      pedagogy: {
        learningObjective:
          'Apply practical performance preparation: pre-play breathing calm, uninterrupted piece run-throughs, anchor recovery, and self-recording review.',
        stepByStepExplanation: [
          'Take two slow breaths before sounding the opening Cmaj7 chord.',
          'Perform the full sequence without pausing if a minor slip occurs.',
          'Practise jumping cleanly into your mid-form Slip Recovery Anchor (Fmaj7 → G7).',
          'Use Record Take and play back your recording to review phrasing & timing.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates calm uninterrupted flow followed by clean slip recovery.',
        practicalExercise:
          'Practise Uninterrupted Performance Run-Through, Slip Recovery Anchor, and optional Record Take playback.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Stopping abruptly on stage after touching an unintended neighbor key.',
            correction: 'Keep forward rhythmic motion unbroken and resolve cleanly into the next bar anchor.',
          },
        ],
        guidedPractice:
          'Use Soft (p) opening balance to settle nerves immediately.',
        independentPractice:
          'Perform once straight through as if an audience is listening quietly.',
        shortAssessment:
          'Complete an uninterrupted run-through and self-review take.',
        completionCriteria:
          'Complete Lesson 78 performance preparation accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_79',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 79,
      regionNumber: 20,
      regionName: 'Aurelia Working Musician Crown',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Recital and Concert Preparation',
      subtitle: 'Stage-by-Stage Timeline (3 Months → Concert Week) & Full Programme Run',
      durationMinutes: 28,
      xpReward: 3000,
      isBoss: false,
      concept: 'Concert poise grows backwards from performance day across repertoire selection, memorization, full run-throughs, consolidation, and rest',
      mentorDialogue:
        'Great recitals aren’t rushed! Sequence your opening etude, contrast ballad, and closing showcase across the 3-month preparation timeline!',
      practiceTarget: 'Sequence your concert programme and perform a full uninterrupted recital run-through with recording review',
      targetBpm: 74,
      passingAccuracy: 89,
      pedagogy: {
        learningObjective:
          'Structure multi-stage recital preparation from repertoire selection through full programme run-throughs and audio self-review.',
        stepByStepExplanation: [
          'Plan backwards: 3 months (notes), 2 months (memory & tempo), 1 month (full run-throughs), 2 weeks (lock), Final week (mental rehearsal & rest).',
          'Rehearse Piece 1 (Opening Harmonic Etude) calmly.',
          'Contrast smoothly with Piece 2 (Expressive Solo Ballad with pedal & rubato).',
          'Complete the Full Programme Run-Through straight through and review your recording.',
        ],
        instrumentDemonstration:
          'Vibe performs Piece 1, Piece 2, and the cohesive Full Programme Run-Through.',
        practicalExercise:
          'Practise Piece 1, Piece 2, and the Full Programme Run-Through with Record Take review.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Practicing each piece only in isolation without rehearsing transitions.',
            correction: 'Run Pieces I, II, and III consecutively while pacing breath and energy.',
          },
        ],
        guidedPractice:
          'Verify clean pedal resets between contrasting programme styles.',
        independentPractice:
          'Complete three full programme run-throughs ahead of recital day.',
        shortAssessment:
          'Execute a full sequential concert programme run-through cleanly.',
        completionCriteria:
          'Complete Lesson 79 recital preparation accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_80',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 80,
      regionNumber: 20,
      regionName: 'Aurelia Working Musician Crown',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'The Working Musician',
      subtitle: '80-Lesson Final Milestone · Recording Archive, Healthy Habits & Six-Month Plan',
      durationMinutes: 30,
      xpReward: 3500,
      isBoss: true,
      bossTitle: 'Aurelia Grand Finale: 80-Lesson Acoustic Piano Milestone',
      concept: 'Sustaining lifelong musicianship balances varied repertoire, collaboration, teaching fundamentals, healthy hand/hearing care, and clear goals',
      mentorDialogue:
        'Congratulations on reaching Lesson 80! Review your 80-lesson growth, set your six-month musical roadmap, and perform your final acoustic showcase!',
      practiceTarget: 'Review your progress, set ongoing six-month goals, record if desired, and deliver your final capstone',
      targetBpm: 78,
      passingAccuracy: 90,
      pedagogy: {
        learningObjective:
          'Consolidate all 80 acoustic piano lessons through a final showcase, healthy practice habits, six-month skill goals, and recording review.',
        stepByStepExplanation: [
          'Review your completed Piano Kingdom progress and select ongoing skill goals for the next six months.',
          'Protect hands and hearing with relaxed posture and sensible practice breaks.',
          'Perform Part I (80-Lesson Capstone) and Part II (Collaborative Polish).',
          'Close with Part III (Personal Acoustic Statement) and optional recording self-review.',
        ],
        instrumentDemonstration:
          'Vibe celebrates your 80-lesson dedication and performs the final acoustic showcase.',
        practicalExercise:
          'Complete Part I (Capstone), Part II (Accompaniment Polish), and Part III (Personal Acoustic Statement).',
        commonMistakesAndCorrections: [
          {
            mistake: 'Playing marathon tense practice sessions without breaks or self-listening.',
            correction: 'Keep sessions focused, protect hands and ears, and record regularly.',
          },
        ],
        guidedPractice:
          'Pick two six-month growth pillars (e.g., Sight-Reading & Accompaniment) right below.',
        independentPractice:
          'Perform with relaxed breathing, expressive touch, and lifelong curiosity.',
        shortAssessment:
          '80-Lesson Milestone: Deliver your acoustic piano showcase cleanly.',
        completionCriteria:
          'Complete Lesson 80 showcase accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_81',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 81,
      regionNumber: 21,
      regionName: 'Lyric Interpretation Sanctuary',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Score Interpretation',
      subtitle: 'Tempo · Dynamics · Slurs · Voice Hierarchy & One-Page Plan',
      durationMinutes: 26,
      xpReward: 3600,
      isBoss: false,
      concept: 'True score interpretation unites faithful reading of tempo, dynamic, slur, and pedal markings with thoughtful personal choices',
      mentorDialogue:
        'Look closely at what the score asks — slurs, p, crescendo, and pedal — then decide consciously which voice leads every phrase!',
      practiceTarget: 'Read all score markings accurately and build an interpretive plan on keyboard',
      targetBpm: 70,
      passingAccuracy: 89,
      pedagogy: {
        learningObjective:
          'Analyze score markings cleanly and map a one-page interpretation plan covering tempo, dynamics, voicing, and phrasing.',
        stepByStepExplanation: [
          'Examine tempo, dynamics (p, cresc., f), slurs, and sustain pedal markings first.',
          'Divide the melody cleanly into balanced musical phrases.',
          'Choose whether the top soprano melody or warm tenor inner voice leads.',
          'Shape both interpretations intentionally without losing structural clarity.',
        ],
        instrumentDemonstration:
          'Vibe contrasts faithful score-reading phrasing with an alternate inner-tenor interpretation.',
        practicalExercise:
          'Complete Score Reading and Alternate Inner Voice Choice with Dynamics & Pedal.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Ignoring slurs, rests, and dynamic markings until after memorizing notes.',
            correction: 'Shape articulation and dynamic contour right from your very first read.',
          },
        ],
        guidedPractice:
          'Select your interpretation plan priorities cleanly below before playing.',
        independentPractice:
          'Compare two distinct dynamic arcs over the same harmony.',
        shortAssessment:
          'Present a clear interpretive plan and phrase shaping on acoustic piano.',
        completionCriteria:
          'Complete Lesson 81 score interpretation accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_82',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 82,
      regionNumber: 21,
      regionName: 'Lyric Interpretation Sanctuary',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Voicing and Balance',
      subtitle: 'Priority Order: Melody → Bass → Inner Voices',
      durationMinutes: 26,
      xpReward: 3650,
      isBoss: false,
      concept: 'Refined acoustic piano voicing projects the singing top melody cleanly above grounded bass and feather-light inner accompaniment',
      mentorDialogue:
        'Sink gently into your top melody finger while keeping bass warm and inner accompaniment light — hear that single line glow above full chords!',
      practiceTarget: 'Play a chordal passage with clear singing top melody projection',
      targetBpm: 72,
      passingAccuracy: 89,
      pedagogy: {
        learningObjective:
          'Control finger-weight balance across dense chords so Melody leads clearly above Bass and Inner Voices.',
        stepByStepExplanation: [
          'Sound only the top melody notes cleanly first to train your ear.',
          'Add quiet left-hand bass roots beneath the melody.',
          'Place inner chord tones lightly (whisper weight) so melody stays crisp.',
          'Hold priority strictly: Melody 1st → Bass 2nd → Inner Voices 3rd.',
        ],
        instrumentDemonstration:
          'Vibe projects the top pinky line cleanly above multi-note harmonies.',
        practicalExercise:
          'Practise the Chordal Top-Projection Passage and RH Pinky Weight Drill.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Striking thumb and middle inner chord notes as loudly as the top melody.',
            correction: 'Drop slightly more natural arm weight toward finger 4–5 while releasing thumb weight.',
          },
        ],
        guidedPractice:
          'Play RH inner thumb notes feather-light while pinky melody rings clear.',
        independentPractice:
          'Listen closely to sustain resonance without muddy middle voices.',
        shortAssessment:
          'Perform a chordal passage with clearly projected top melody.',
        completionCriteria:
          'Complete Lesson 82 voicing & balance accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_83',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 83,
      regionNumber: 21,
      regionName: 'Lyric Interpretation Sanctuary',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Phrasing and Rubato',
      subtitle: 'Start → Build Toward Peak → Relax · Expressive Timing & Pulse Return',
      durationMinutes: 26,
      xpReward: 3700,
      isBoss: false,
      concept: 'Natural phrasing breathes like spoken sentences while tasteful rubato stretches timing subtly before returning seamlessly to pulse',
      mentorDialogue:
        'Shape every phrase with an unmistakable peak, stretch the top note lightly with rubato, and glide right back onto the beat!',
      practiceTarget: 'Shape two contrasting musical phrases with subtle rubato and steady pulse return',
      targetBpm: 68,
      passingAccuracy: 89,
      pedagogy: {
        learningObjective:
          'Perform two shaped phrases exhibiting calm beginning, peak arrival, cadence relaxation, and controlled rubato.',
        stepByStepExplanation: [
          'Identify beginning, peak (highest tension), and relaxed cadence in Phrase 1.',
          'Lean lightly toward the peak note without losing overall harmonic pulse.',
          'Shape Phrase 2 to peak even warmer on B4 before resolving cleanly to C5.',
          'Test steady-pulse playback with metronome on vs. subtle rubato off.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates Phrase 1 and Phrase 2 arcs with subtle timing elasticity.',
        practicalExercise:
          'Practise Phrase 1 Arc and Phrase 2 Arc comparing metronome pulse against rubato.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Dropping tempo permanently without ever returning to the beat.',
            correction: 'Think of rubato as borrowing time briefly and repaying it smoothly before the cadence.',
          },
        ],
        guidedPractice:
          'Taper final phrase notes gently lighter than their penultimate bar.',
        independentPractice:
          'Speak both phrases like two balanced sentences in tone and timing.',
        shortAssessment:
          'Play two clearly shaped phrases with controlled rubato.',
        completionCriteria:
          'Complete Lesson 83 phrasing & rubato accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_84',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 84,
      regionNumber: 21,
      regionName: 'Lyric Interpretation Sanctuary',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Pedaling Refinement',
      subtitle: 'Syncopated Pedal · Half Pedal · Flutter Pedal · Finger Pedal',
      durationMinutes: 28,
      xpReward: 3750,
      isBoss: true,
      bossTitle: 'Interpretive Artist: Voicing, Phrasing & Refined Pedaling',
      concept: 'Refined damper control uses syncopated pedal shifts right after key attack, partial depth awareness, finger sustain, and clean cadence lifts',
      mentorDialogue:
        'Great pedaling listens carefully! Refresh syncopated pedal right after new harmonies sound, hold bass notes with fingers when needed, and lift cleanly at cadences!',
      practiceTarget: 'Study syncopated, half, flutter, and finger pedaling over a Romantic-style passage',
      targetBpm: 66,
      passingAccuracy: 89,
      pedagogy: {
        learningObjective:
          'Apply syncopated and finger-pedal awareness cleanly across Romantic chord shifts and clear cadences cleanly.',
        stepByStepExplanation: [
          'Sound Cmaj7 cleanly first, then engage sustain right after the attack (syncopated pedal).',
          'Understand half pedal (partial damping for shimmer) and flutter pedal (rapid clarity shifts).',
          'Practise finger pedaling: hold bass notes physically with LH while RH chords stay transparent.',
          'Lift pedal cleanly on final cadence release so chords never smear.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates syncopated chord sustain, finger-held bass, and clear cadence releases.',
        practicalExercise:
          'Complete Syncopated Pedal Drill and Finger Pedal Study cleanly.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Depressing sustain pedal before the new bass key strikes, trapping old harmony.',
            correction: 'Strike key cleanly first, lift old pedal simultaneously, then re-press slightly after.',
          },
        ],
        guidedPractice:
          'Notice how finger pedaling creates natural resonance even without full sustain pedal.',
        independentPractice:
          'Combine clean ear monitoring with deliberate cadence lifts.',
        shortAssessment:
          'Boss Check: Demonstrate Romantic passage clarity with syncopated & finger pedal timing.',
        completionCriteria:
          'Complete Lesson 84 pedaling refinement accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_85',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 85,
      regionNumber: 22,
      regionName: 'Historical Conservatory & Studio',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Historical Performance Practice',
      subtitle: 'Baroque · Classical · Romantic · Modern Stylistic Conventions',
      durationMinutes: 28,
      xpReward: 3800,
      isBoss: false,
      concept: 'Every historical era asks for distinct touch, articulation, dynamic range, and sustain philosophy rooted in its instruments and aesthetic',
      mentorDialogue:
        'Don’t play Bach like Chopin! Shape Baroque crispness without pedal, Classical clean poise, and Romantic singing warmth distinctly!',
      practiceTarget: 'Contrast period studies across Baroque, Classical, and Romantic acoustic styles',
      targetBpm: 74,
      passingAccuracy: 89,
      pedagogy: {
        learningObjective:
          'Identify historical period aesthetics and play contrasting studies with period-appropriate articulation, dynamics, and sustain.',
        stepByStepExplanation: [
          'Baroque: crisp clear finger articulation, terraced dynamics, minimal sustain pedal.',
          'Classical: balanced singing phrasing, transparent Alberti/choral texture, restrained rubato.',
          'Romantic: expressive wide dynamics, generous syncopated pedal, cantabile phrasing.',
          'Modern: crisp rhythmic precision, varied acoustic touch, and clear accent placement.',
        ],
        instrumentDemonstration:
          'Vibe contrasts detached Baroque, poised Classical, and expressive Romantic studies.',
        practicalExercise:
          'Perform Baroque, Classical, and Romantic period studies with matching touch & pedal toggles.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Blurring Baroque counterpoint under heavy Romantic sustain pedal.',
            correction: 'Keep Sustain Pedal Up during Baroque detached finger articulation.',
          },
        ],
        guidedPractice:
          'Switch between Baroque (Pedal Up) and Romantic (Pedal Down + Dynamics) to hear period contrast.',
        independentPractice:
          'Always match articulation weight to the piece’s historical era.',
        shortAssessment:
          'Perform two contrasting historical-period pieces with fitting style.',
        completionCriteria:
          'Complete Lesson 85 historical performance practice accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_86',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 86,
      regionNumber: 22,
      regionName: 'Historical Conservatory & Studio',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Ornamentation',
      subtitle: 'Trill (tr) · Mordent · Turn (S-Shape) · Appoggiatura',
      durationMinutes: 28,
      xpReward: 3850,
      isBoss: false,
      concept: 'Ornaments decorate Baroque and Classical melodies gracefully when practised slowly with even finger balance before tempo acceleration',
      mentorDialogue:
        'Practise every trill, mordent, turn, and leaning appoggiatura slowly and evenly first — crisp clarity always beats rushed tension!',
      practiceTarget: 'Execute trills, mordents, turns, and appoggiaturas cleanly and ornament a Classical phrase',
      targetBpm: 72,
      passingAccuracy: 89,
      pedagogy: {
        learningObjective:
          'Read and execute trill, mordent, turn, and appoggiatura ornamentations cleanly within stylistically appropriate melodic phrasing.',
        stepByStepExplanation: [
          'Trill (tr): alternate cleanly with the upper neighbor note.',
          'Mordent: quick Crisp snap to neighbor note and immediate return.',
          'Turn: upper → main → lower → main smooth decorative arc.',
          'Appoggiatura: expressive leaning dissonance resolving gently onto the main tone.',
        ],
        instrumentDemonstration:
          'Vibe performs isolated ornaments slowly before playing a Classical melody with ornamentation.',
        practicalExercise:
          'Practise Trill & Mordent, Turn & Appoggiatura, and Classical Melody Context.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Tightening wrist fingers trying to speed up trills abruptly.',
            correction: 'Stay light on keys with steady rhythmic subdivision before increasing speed.',
          },
        ],
        guidedPractice:
          'Listen closely to rhythmic clarity on every note inside the turn (D–C–B–C).',
        independentPractice:
          'Place tasteful cadence trills gently ahead of Classical final resolutions.',
        shortAssessment:
          'Perform crisp stylistic ornaments inside a Classical phrase.',
        completionCriteria:
          'Complete Lesson 86 ornamentation accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_87',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 87,
      regionNumber: 22,
      regionName: 'Historical Conservatory & Studio',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Studio Recording',
      subtitle: 'Short Takes · Click Reference · Compare Multiple Takes & Select Best',
      durationMinutes: 28,
      xpReward: 3900,
      isBoss: false,
      concept: 'Studio discipline records focused short passes against clear pulse, critiques timing/balance/pedal noise honestly, and chooses a reference take',
      mentorDialogue:
        'Record two or three short takes right here! Compare playback critically for balance, timing, and clean pedal lift, then crown your preferred take!',
      practiceTarget: 'Record multiple short takes, compare playback critically, and select a preferred reference take',
      targetBpm: 74,
      passingAccuracy: 89,
      pedagogy: {
        learningObjective:
          'Record focused short piano takes with optional metronome click, evaluate balance/timing/pedal clarity, and choose a preferred reference take.',
        stepByStepExplanation: [
          'Prepare one clean short section before pressing Record Take.',
          'Use Metronome click where rhythmic precision is critical.',
          'Record 2–3 short takes and listen back carefully for balance and pedal noise.',
          'Mark your preferred take clearly in the self-review panel below.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates calm section pacing for studio takes and clean final cadence decay.',
        practicalExercise:
          'Practise Short Recording Take & Polish Pass, and record multiple takes to compare.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Trying to force one marathon perfect take instead of fixing isolated phrases.',
            correction: 'Focus on crisp short takes and evaluate timing, balance, and expression one item at a time.',
          },
        ],
        guidedPractice:
          'Check off Timing, Balance, and Pedal Clarity while comparing each recorded take.',
        independentPractice:
          'Archive your cleanest reference performance take.',
        shortAssessment:
          'Complete studio recording comparison and choose your best take.',
        completionCriteria:
          'Complete Lesson 87 studio recording accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_88',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 88,
      regionNumber: 22,
      regionName: 'Historical Conservatory & Studio',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Teaching Fundamentals',
      subtitle: 'Diagnose Root Cause · Step-by-Step Coaching · Warm-Up + Piece + Concept',
      durationMinutes: 28,
      xpReward: 3950,
      isBoss: true,
      bossTitle: 'Studio & Pedagogy Laureate: Style, Ornamentation & Teaching',
      concept: 'Effective piano pedagogy diagnoses why errors happen, breaks concepts into small steps, and links reading, ear, and technique warmly',
      mentorDialogue:
        'Teaching deepens your own artistry! Spot the true cause behind a beginner’s stiffness, choose supportive coaching, and model a simple three-part lesson!',
      practiceTarget: 'Diagnose a beginner scenario and demonstrate warm-up, piece, and one new concept cleanly',
      targetBpm: 72,
      passingAccuracy: 89,
      pedagogy: {
        learningObjective:
          'Identify root technical causes behind beginner challenges and structure a warm, progressive beginner lesson (Warm-Up, Piece, One New Concept).',
        stepByStepExplanation: [
          'Diagnose root cause: flat fingers and rushed pulse often come from low wrist posture.',
          'Break correction into one calm, actionable step at a time.',
          'Model Step 1 Warm-Up (rounded 5-finger hand shape).',
          'Connect Step 2 Beginner Piece cleanly to Step 3 New Concept (LH C–G fifth).',
        ],
        instrumentDemonstration:
          'Vibe models warm-up posture, clear beginner pulse, and adding one simple LH fifth.',
        practicalExercise:
          'Solve the Teaching Scenario check below and play Warm-Up, Beginner Piece, and New Concept.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Overloading a beginner with five simultaneous corrections at once.',
            correction: 'Address one encouraging adjustment (relaxed dome hand shape) before introducing a new note.',
          },
        ],
        guidedPractice:
          'Play each step slowly so a beginner student could mirror your wrist poise.',
        independentPractice:
          'Explain why your hand moves calmly in plain, encouraging language.',
        shortAssessment:
          'Boss Check: Diagnose the beginner mistake and demonstrate all three lesson stages cleanly.',
        completionCriteria:
          'Complete Lesson 88 teaching fundamentals accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_89',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 89,
      regionNumber: 23,
      regionName: 'Grand Artistry & Legacy Summit',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Building a Professional Portfolio',
      subtitle: 'Learner-Authored Bio · Specialties · Repertoire List & Demo Take',
      durationMinutes: 28,
      xpReward: 4000,
      isBoss: false,
      concept: 'A clear pianist portfolio presents your authentic bio, chosen specialties, honest repertoire list, and clean demo take in one concise page',
      mentorDialogue:
        'Keep every word real and personal! Draft your own concise bio, highlight your genuine repertoire and specialty, and attach your own recorded demo clip!',
      practiceTarget: 'Draft your learner-authored portfolio details and record a clean demo showcase take',
      targetBpm: 74,
      passingAccuracy: 90,
      pedagogy: {
        learningObjective:
          'Author an authentic, concise pianist portfolio combining personal bio, chosen specialties, repertoire list, and audio demo.',
        stepByStepExplanation: [
          'Choose your primary specialty (e.g., Accompaniment, Classical, Jazz, Teaching, Session).',
          'Write a concise, genuine bio summarizing your real musical path.',
          'List verified repertoire pieces you actually play confidently.',
          'Record a polished demo take and preview your one-page portfolio layout.',
        ],
        instrumentDemonstration:
          'Vibe performs an expressive acoustic demo showcase clip suitable for a portfolio.',
        practicalExercise:
          'Complete your editable Portfolio Draft below and play the Demo Showcase Take.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Exaggerating repertoire or writing generic long biographies.',
            correction: 'Keep bio concise, list pieces you play reliably today, and link an honest clean recording.',
          },
        ],
        guidedPractice:
          'Customize the portfolio fields below with your authentic choices.',
        independentPractice:
          'Keep your demo clip clear, warm, and rhythmically grounded.',
        shortAssessment:
          'Assemble an authentic one-page portfolio with clean demo playback.',
        completionCriteria:
          'Complete Lesson 89 portfolio craft accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_90',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 90,
      regionNumber: 23,
      regionName: 'Grand Artistry & Legacy Summit',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Sustaining a Musical Career',
      subtitle: '90-Lesson Finale · Twelve-Month Growth & Rest Plan · Artistic Curiosity',
      durationMinutes: 30,
      xpReward: 4500,
      isBoss: true,
      isFinalPerformance: true,
      bossTitle: 'Piano Kingdom Grand Artist: 90-Lesson Artistry & Craft Finale',
      concept: 'Lifelong musical craft thrives on balanced repertoire, diversified creative work, community connection, hand/hearing health, and deliberate rest',
      mentorDialogue:
        'Bravo on reaching Lesson 90! Celebrate your 90-lesson acoustic piano journey, shape your 12-month growth and rest roadmap, and perform your artistic encore!',
      practiceTarget: 'Review your 90-lesson journey, shape your 12-month career & rest plan, and perform the artistic finale',
      targetBpm: 76,
      passingAccuracy: 90,
      pedagogy: {
        learningObjective:
          'Integrate all 90 acoustic piano lessons into a sustainable 12-month artistic development plan balancing repertoire, skills, work, and rest.',
        stepByStepExplanation: [
          'Review your completed 90-lesson progress summary.',
          'Balance your 12-month roadmap across repertoire, skills, diversified activities, and deliberate rest.',
          'Protect hands, wrists, and hearing through mindful breaks and ergonomics.',
          'Deliver your three-part artistry finale with fearless personal expression.',
        ],
        instrumentDemonstration:
          'Vibe performs Part I (Artistry Showcase), Part II (Polychord Concert Closing), and Part III (Artistic Encore).',
        practicalExercise:
          'Configure your 12-month roadmap below and perform your 90-lesson finale.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Neglecting physical rest and balanced pacing after reaching milestones.',
            correction: 'Schedule rest days and musical curiosity just as intentionally as technique.',
          },
        ],
        guidedPractice:
          'Select your 12-month growth pillars including Rest & Ergonomics.',
        independentPractice:
          'Perform with relaxed breathing, singing voicing, and lifelong joy.',
        shortAssessment:
          '90-Lesson Grand Finale: Perform your artistry showcase cleanly.',
        completionCriteria:
          'Complete Lesson 90 artistry finale accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    // =========================================================================
    // CAPSTONE STAGE · CONTEMPORARY ARTISTRY & MASTERY (Lessons 91–100)
    // =========================================================================
    {
      id: 'pk_91',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 91,
      regionNumber: 24,
      regionName: 'Contemporary & Cross-Arts Stage',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Extended Piano Techniques',
      subtitle: 'Harmonics · Pizzicato · Prepared Notation · Cluster Chords · Safety',
      durationMinutes: 25,
      xpReward: 4600,
      isBoss: false,
      concept: 'Contemporary scores extend acoustic piano timbres through harmonics, pizzicato, preparation notation, and key clusters under strict safety rules',
      mentorDialogue:
        'Explore contemporary sound colours safely! Learn how harmonics, pizzicato, prepared piano, and clusters look in scores—while always protecting acoustic instruments.',
      practiceTarget: 'Identify extended techniques from notation/sound and play conventional cluster voicings on the keys',
      targetBpm: 72,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Recognize notation, musical purpose, and acoustic sound differences for harmonics, pizzicato, prepared piano, cluster chords, and inside-the-piano playing with strict instrument safety.',
        stepByStepExplanation: [
          'Inspect diamond harmonic symbols, pizzicato markings, and forearm/key cluster notation.',
          'Understand why physical string techniques require instrument authorization, supervision, and composer guidance.',
          'Listen to acoustic preview cues contrasting open resonance with sharp cluster sonorities.',
          'Play conventional cluster chords cleanly on the virtual keyboard.',
        ],
        instrumentDemonstration:
          'Vibe introduces extended notation markings safely alongside clean keyboard clusters.',
        practicalExercise:
          'Complete the extended-technique identification check and perform the C–D–E and C–C♯–D cluster exercises.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Attempting physical string preparation without owner permission or qualified guidance.',
            correction: 'Never place objects inside an acoustic piano without explicit authorization and supervision.',
          },
        ],
        guidedPractice:
          'Explore all five technique examples and perform the diatonic/chromatic clusters cleanly.',
        independentPractice:
          'Study contemporary composer legends carefully before rehearsing any extended piece.',
        shortAssessment:
          'Identify two extended techniques accurately and execute clean key clusters.',
        completionCriteria:
          'Complete Lesson 91 safely and accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_92',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 92,
      regionNumber: 24,
      regionName: 'Contemporary & Cross-Arts Stage',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Complex Rhythm and Contemporary Notation',
      subtitle: 'Shifting Meters (3/4 → 5/8 → 4/4) · Triplet Tuplets · Graphic Notation',
      durationMinutes: 26,
      xpReward: 4700,
      isBoss: true,
      bossTitle: 'Contemporary Rhythm Summit: Shifting Meters & Tuplets',
      concept: 'Subdividing down to the smallest shared pulse locks complex changing meters (3/4, 5/8) and tuplets smoothly into one natural flow',
      mentorDialogue:
        'Shifting meters like 5/8 feel effortless once you count the steady 3+2 eighth-note pulse against your metronome click!',
      practiceTarget: 'Perform a contemporary passage across 3/4, 5/8, and a 4/4 triplet with steady subdivision',
      targetBpm: 84,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Count subdivisions accurately across changing meters (3/4, 5/8) and tuplet groupings (3:2 triplets), and interpret irrational and graphic notation concepts.',
        stepByStepExplanation: [
          'Keep the eighth-note subdivision steady when shifting from 3/4 to 5/8 (grouped 3+2).',
          'Feel the 3-note triplet evenly inside 2 beats in 4/4 time.',
          'Turn on the Metronome toggle to lock subdivisions without rushing.',
          'Read graphic density cues calmly as expressive contour shapes.',
        ],
        instrumentDemonstration:
          'Vibe plays the 3/4 → 5/8 → 4/4 triplet passage cleanly against the beat click.',
        practicalExercise:
          'Follow the animated meter/tuplet score with Metronome On and play all 12 rhythmic steps cleanly.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Compressing the 2-eighth group at the end of 5/8 bars.',
            correction: 'Keep every eighth note strictly equal and count "1-2-3, 1-2".',
          },
        ],
        guidedPractice:
          'Play slowly with Metronome On through the meter transitions and triplet.',
        independentPractice:
          'Tap the subdivisions on keys before adding full speed.',
        shortAssessment:
          'Execute two meter changes and one triplet tuplet accurately.',
        completionCriteria:
          'Complete Lesson 92 rhythmic exercise with steady pulse.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_93',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 93,
      regionNumber: 24,
      regionName: 'Contemporary & Cross-Arts Stage',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Cross-Arts Collaboration',
      subtitle: 'Visual & Dramatic Cues · Entrances · Breath Pauses · Open Space',
      durationMinutes: 25,
      xpReward: 4800,
      isBoss: false,
      concept: 'Collaborating with dancers, actors, and visual artists balances strict technical cue discipline with responsive artistic space',
      mentorDialogue:
        'Watch each stage cue—when lighting shifts or movement pauses, let your piano breathe seamlessly with your collaborator!',
      practiceTarget: 'Coordinate acoustic piano entrances, pauses, and transitions alongside visual stage cues',
      targetBpm: 72,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Interpret visual and dramatic cues accurately, leave room for responsive improvisation, and coordinate entrances, pauses, and transitions cleanly.',
        stepByStepExplanation: [
          'Follow the 4-cue stage storyboard (Entrance, Breath Pause, Lighting Shift, Curtain Fade).',
          'Identify musical entrances vs deliberate silent gaps cleanly.',
          'Perform the accompanying acoustic piano motif timed smoothly to each stage moment.',
          'Leave elastic rubato space where dramatic pacing breathes.',
        ],
        instrumentDemonstration:
          'Vibe demonstrates the piano miniature synchronized with visual stage cue cards.',
        practicalExercise:
          'Complete the cue-identification check and perform the four-cue collaborative sequence.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Filling every silence with dense notes during dramatic pauses.',
            correction: 'Honour open silence and let lighting or spoken movement speak.',
          },
        ],
        guidedPractice:
          'Track each glowing stage cue as you step through Cmaj7 → Am7 → Fmaj → Cmaj9.',
        independentPractice:
          'Practise cue transitions without looking down constantly.',
        shortAssessment:
          'Match visual cues accurately and perform the collaborative piano part.',
        completionCriteria:
          'Complete Lesson 93 cross-arts cues accurately.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_94',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 94,
      regionNumber: 24,
      regionName: 'Contemporary & Cross-Arts Stage',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Arranging for Media',
      subtitle: '60-Second Scene Arc · Emotional Pacing · Stems & Clarity Under Dialogue',
      durationMinutes: 28,
      xpReward: 4900,
      isBoss: false,
      concept: 'Media music shapes fixed timings cleanly with distinct opening, build, climax, and space for dialogue or alternate stems',
      mentorDialogue:
        'Score a focused 60-second scene! Keep middle registers clear for dialogue and build your harmonic arc calmly from 0:00 to 1:00.',
      practiceTarget: 'Design a 60-second beginning-build-ending piano arc for a visual scene and play its harmonic sequence',
      targetBpm: 74,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Match scene mood across a fixed 60-second timeline with clear beginning, rising build, climax, resolution, and dialogue-safe arrangement clarity.',
        stepByStepExplanation: [
          'Choose the emotional mood for the 60-second scene prompt.',
          'Assign musical notes across 0:00 Intro, 0:20 Build, and 0:45 Resolution.',
          'Compare Solo Piano stem clarity against Under-Dialogue sparse voicings.',
          'Perform and preview the Am9 → Fmaj7 → Dm9 → Am9 dramatic arc on keys.',
        ],
        instrumentDemonstration:
          'Vibe previews the 60-second scene harmonic arc using acoustic piano chords.',
        practicalExercise:
          'Configure your 60-second scene cue notes, preview the acoustic cue, and perform all four progression chords.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Crowding mid-range chords during spoken dialogue.',
            correction: 'Thin inner notes so spoken voices remain completely intelligible.',
          },
        ],
        guidedPractice:
          'Play each timed hit cleanly across Intro, Rising Build, Peak, and Fade.',
        independentPractice:
          'Compare dense full stems against delicate sparse alternate takes.',
        shortAssessment:
          'Build a structured 60-second piano cue plan and perform its chords.',
        completionCriteria:
          'Complete Lesson 94 media arrangement cleanly.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_95',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 95,
      regionNumber: 25,
      regionName: 'Studio, Audience & Career Atelier',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Music Production Basics',
      subtitle: 'Signal Chain · Clean Recording Levels · Take Review & Export Standards',
      durationMinutes: 28,
      xpReward: 5000,
      isBoss: false,
      concept: 'Reliable acoustic piano recording depends on proper signal flow, clean headroom without clipping, critical take comparison, and clean exports',
      mentorDialogue:
        'Inspect each link in the recording signal chain, spot gain-staging pitfalls early, and capture real reference takes right here with Record Take!',
      practiceTarget: 'Master the 5-stage recording signal chain, record & compare takes, and play a balanced reference phrase',
      targetBpm: 74,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Explain the 5-stage piano production signal chain (Mic -> Preamp/Interface -> DAW -> Plug-ins -> Mix/Export), diagnose common issues, and review live takes.',
        stepByStepExplanation: [
          'Inspect each signal chain stage and optimal microphone distance & headroom.',
          'Solve common clipping and room-mud troubleshooting scenarios.',
          'Use Record Take below to capture and compare clean acoustic takes.',
          'Perform the 4-chord balance check cleanly.',
        ],
        instrumentDemonstration:
          'Vibe performs a balanced 4-chord acoustic test pass for headroom checking.',
        practicalExercise:
          'Explore all signal-chain stages, answer the production check, record a short take, and play the test chords.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Driving preamp gain too high causing digital clipping distortion.',
            correction: 'Aim for clean peaks around -12 to -6 dBFS during loudest passages.',
          },
        ],
        guidedPractice:
          'Record a short take and listen closely on playback for tone and tail decay.',
        independentPractice:
          'Keep organized folder names and take notes for every recording session.',
        shortAssessment:
          'Complete signal chain troubleshooting and balanced acoustic test pass.',
        completionCriteria:
          'Complete Lesson 95 production workflow.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_96',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 96,
      regionNumber: 25,
      regionName: 'Studio, Audience & Career Atelier',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'The Music Business',
      subtitle: 'Copyright & Publishing · Royalties · Contracts · One-Page Budget Plan',
      durationMinutes: 25,
      xpReward: 5100,
      isBoss: true,
      bossTitle: 'Music Business Strategist: Rights, Contracts & Budget Plan',
      concept: 'Informed musicians understand composition vs sound recording rights, contract clauses, performance royalties, and realistic budgeting',
      mentorDialogue:
        'Great artistry deserves clarity in business too! Check key rights & contract basics and map out a simple one-page monthly income and expense plan.',
      practiceTarget: 'Complete rights/contract checks and author a practical one-page monthly music business plan',
      targetBpm: 72,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Distinguish musical composition copyright from sound recording rights, identify critical contract clauses, and budget realistic monthly music income and expenses.',
        stepByStepExplanation: [
          'Separate composition/publishing rights from master sound recording rights.',
          'Check sample contract clauses (exclusivity, term, compensation) carefully before signing.',
          'Calculate realistic monthly income streams vs instrument maintenance, travel, and gear costs.',
          'Save your educational one-page business summary cleanly.',
        ],
        instrumentDemonstration:
          'Interactive educational music-business planning workspace.',
        practicalExercise:
          'Complete the rights/contract quiz, configure monthly budget streams, and save your business plan notes.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Signing exclusivity clauses without noticing geographic scope or term length.',
            correction: 'Always review term, exclusivity, and cancellation terms in writing.',
          },
        ],
        guidedPractice:
          'Fill in realistic numbers across teaching, gigs, accompaniment, and expenses.',
        independentPractice:
          'Keep simple calendar and receipt logs consistently year-round.',
        shortAssessment:
          'Save a complete monthly budget & one-page business plan summary.',
        completionCriteria:
          'Complete Lesson 96 interactive business plan.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_97',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 97,
      regionNumber: 25,
      regionName: 'Studio, Audience & Career Atelier',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Building an Audience',
      subtitle: 'Musical Identity · 3-Month Release Calendar · Direct Community Relationships',
      durationMinutes: 25,
      xpReward: 5200,
      isBoss: false,
      concept: 'Audiences grow organically through steady releases, candid rehearsal sharing, local performances, and direct listener connections',
      mentorDialogue:
        'Skip chasing overnight virality—craft a calm, consistent 3-month rhythm of small shows, rehearsal notes, and heartfelt releases listeners look forward to!',
      practiceTarget: 'Define your musical identity and organize a realistic 3-month content and release plan',
      targetBpm: 72,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Articulate a clear artistic identity and plan a practical three-month calendar combining releases, rehearsal process sharing, small shows, and direct mailing connections.',
        stepByStepExplanation: [
          'Define your distinct musical voice and the listeners you want to reach.',
          'Assign concrete focus formats across Month 1, Month 2, and Month 3.',
          'Include collaborative guest sessions and direct listener email updates.',
          'Save your realistic three-month calendar without burnout.',
        ],
        instrumentDemonstration:
          'Interactive three-month audience and release planning board.',
        practicalExercise:
          'Specify your musical identity, audience description, and three monthly release/performance milestones.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Waiting years for a massive release instead of sharing consistent honest work.',
            correction: 'Steady small performances and transparent rehearsal process notes build loyal listeners.',
          },
        ],
        guidedPractice:
          'Pick realistic monthly activities matching your actual weekly schedule.',
        independentPractice:
          'Gather consent-based direct listener emails after local recitals.',
        shortAssessment:
          'Complete and save a realistic 3-month release calendar.',
        completionCriteria:
          'Complete Lesson 97 audience plan.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_98',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 98,
      regionNumber: 25,
      regionName: 'Studio, Audience & Career Atelier',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Specialization and Portfolio Career',
      subtitle: '1 Primary Lane + 2 Supporting Streams Across Performing, Teaching & Composing',
      durationMinutes: 25,
      xpReward: 5300,
      isBoss: false,
      concept: 'Sustainable musical careers often pair one primary lane with two complementary supporting streams tailored to real personal strengths',
      mentorDialogue:
        'Not every pianist needs the exact same road—choose one primary lane you love and two practical supporting streams to thrive sustainably!',
      practiceTarget: 'Explore pianist career paths and choose 1 primary specialization plus 2 supporting streams',
      targetBpm: 72,
      passingAccuracy: 88,
      pedagogy: {
        learningObjective:
          'Compare Performer, Accompanist, Teacher, Composer/Arranger, and Producer roles and select one primary lane plus two complementary supporting income streams.',
        stepByStepExplanation: [
          'Review real-world activities and core skills for all five piano roles.',
          'Select one Primary Specialization matching your strongest enjoyment.',
          'Select two distinct Supporting Streams that reinforce your calendar and earnings.',
          'Review your tailored skill-building priorities and save your portfolio career profile.',
        ],
        instrumentDemonstration:
          'Interactive portfolio-career explorer across all five professional roles.',
        practicalExercise:
          'Explore roles, select 1 Primary Lane and 2 Supporting Roles, and save your career summary.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Trying to pursue five unrelated lanes simultaneously at full intensity.',
            correction: 'Anchor one clear primary lane with two naturally complementary supporting roles.',
          },
        ],
        guidedPractice:
          'Notice how Teaching + Accompaniment + Arranging reinforce harmonic mastery.',
        independentPractice:
          'Revisit and refine your lane balance annually.',
        shortAssessment:
          'Save 1 Primary Specialization and 2 Supporting Roles.',
        completionCriteria:
          'Complete Lesson 98 portfolio career planner.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_99',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 99,
      regionNumber: 26,
      regionName: '100-Lesson Artistic Mastery Summit',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'The Capstone Project',
      subtitle: '20–30 Min Multi-Period Programme · Original Work · Collaboration · Notes & Recording',
      durationMinutes: 35,
      xpReward: 5500,
      isBoss: false,
      concept: 'A capstone concert programme unites historical contrast, original voice, collaboration, thoughtful programme notes, and honest recorded review',
      mentorDialogue:
        'Assemble your 20–30 minute Capstone Programme! Pick repertoire from completed Piano lessons or Songs, log your collaboration & programme notes, and record a live rehearsal take.',
      practiceTarget: 'Curate your capstone programme, write programme notes, record a self-review take, and perform the transition showcase',
      targetBpm: 74,
      passingAccuracy: 90,
      pedagogy: {
        learningObjective:
          'Organize a complete multi-period capstone recital programme integrating selected Piano lessons/Songs repertoire, an original work, collaboration, recorded self-review, and programme notes.',
        stepByStepExplanation: [
          'Select contrasting repertoire from completed Piano lessons or the Songs section.',
          'Add your original composition/arrangement title and collaborative performance plan.',
          'Author concise programme notes explaining artistic and interpretive choices.',
          'Record a rehearsal pass with Record Take and perform your transition showcase on the keys.',
        ],
        instrumentDemonstration:
          'Vibe performs a cross-period transitional showcase connecting Baroque/Classical clarity to modern quartal voicings.',
        practicalExercise:
          'Build your capstone checklist and programme notes, record a review pass, and perform the 5-chord transition showcase.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Programming three pieces with identical keys, tempos, and moods back-to-back.',
            correction: 'Balance contrasting stylistic eras, keys, and pacing from opener to encore.',
          },
        ],
        guidedPractice:
          'Rehearse smooth mental resets between contrasting programme movements.',
        independentPractice:
          'Run the full programme start-to-finish weeks ahead of recital day.',
        shortAssessment:
          'Curate capstone programme details and complete the showcase progression.',
        completionCriteria:
          'Complete Lesson 99 capstone project.',
        mediaStatus: 'interactive_synth_demo',
      },
    },
    {
      id: 'pk_100',
      instrument: 'keyboard',
      kingdomId: 'piano_kingdom',
      lessonNumber: 100,
      regionNumber: 26,
      regionName: '100-Lesson Artistic Mastery Summit',
      actNumber: 3,
      actName: 'Act III · Advanced',
      difficulty: 'advanced',
      title: 'Artistic Mastery and Lifelong Growth',
      subtitle: '100-Lesson Milestone · 1-Year Plan & 5-Year Vision · Final Performance',
      durationMinutes: 35,
      xpReward: 6000,
      isBoss: true,
      isFinalPerformance: true,
      bossTitle: '100-Lesson Piano Artistic Mastery Milestone',
      concept: 'True mastery has no finish line—it thrives through curious study, healthy hands and ears, teaching others, and lifelong joy at the acoustic piano',
      mentorDialogue:
        'Welcome to Lesson 100! Reflect with pride on your real progress, write your 1-year growth plan and 5-year musical vision, and perform your closing composition on the keys.',
      practiceTarget: 'Review your journey, author your 1-year and 5-year plans, and perform your selected final acoustic composition',
      targetBpm: 72,
      passingAccuracy: 90,
      pedagogy: {
        learningObjective:
          'Integrate lifelong practice habits, physical/hearing stewardship, and personal artistic curiosity into a concrete 1-year plan, 5-year vision, and closing performance.',
        stepByStepExplanation: [
          'Review your actual completed Piano progress.',
          'Reflect candidly on strengths, growth areas, healthy habits, and mentoring.',
          'Write a grounded 1-year development plan and 5-year musical vision.',
          'Select your closing acoustic showcase piece and perform it cleanly on the keys.',
        ],
        instrumentDemonstration:
          'Vibe performs a lyrical Cmaj9 → Fmaj7 → G7 → Cmaj9 closing piece celebrating curiosity and joy.',
        practicalExercise:
          'Save your 1-year plan and 5-year vision and complete your final acoustic performance.',
        commonMistakesAndCorrections: [
          {
            mistake: 'Viewing Lesson 100 as an endpoint rather than an ongoing creative conversation.',
            correction: 'Keep exploring new scores, listening deeply, protecting your hands, and sharing music joyfully.',
          },
        ],
        guidedPractice:
          'Breathe calmly and voice every melodic top note warmly on the finale.',
        independentPractice:
          'Use the daily capstone practice rhythm: maintenance, repertoire, collaborative work, recording, and quiet reflection.',
        shortAssessment:
          'Author 1-year/5-year vision and complete final performance.',
        completionCriteria:
          'Complete Lesson 100 Artistic Mastery finale.',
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
    34: { x: 350, y: 420 },
    35: { x: 225, y: 360 },
    36: { x: 300, y: 330, isBoss: true, landmarkNear: 'conservatoryColonnade' },
    // Region 10 · Grand Recital Hall (Act III)
    37: { x: 410, y: 315 },
    38: { x: 450, y: 305 },
    39: { x: 340, y: 295 },
    40: { x: 230, y: 285, isBoss: true, landmarkNear: 'royalConcertHall' },
    // Region 11 · Harmonic Sky Spire (Act III)
    41: { x: 190, y: 275 },
    42: { x: 280, y: 265 },
    43: { x: 400, y: 255 },
    44: { x: 455, y: 245, isBoss: true },
    // Region 12 · Gospel & Jazz Pavilion (Act III)
    45: { x: 375, y: 235 },
    46: { x: 250, y: 225 },
    47: { x: 195, y: 215 },
    48: { x: 285, y: 205, isBoss: true },
    // Region 13 · Celestial Soloist Crown (Act III)
    49: { x: 390, y: 195 },
    50: { x: 450, y: 186, isBoss: true },
    51: { x: 380, y: 178 },
    52: { x: 260, y: 170, isBoss: true },
    // Region 14 · Jazz Mastery Sanctuary (Act III)
    53: { x: 190, y: 162 },
    54: { x: 265, y: 154 },
    55: { x: 390, y: 146 },
    56: { x: 455, y: 138, isBoss: true },
    // Region 15 · Pinnacle Concert Summit (Act III)
    57: { x: 375, y: 130 },
    58: { x: 250, y: 122 },
    59: { x: 210, y: 115 },
    60: { x: 320, y: 108, isBoss: true },
    // Region 16 · Prism Harmony Observatory (Act III)
    61: { x: 425, y: 102 },
    62: { x: 450, y: 96 },
    63: { x: 335, y: 91 },
    64: { x: 220, y: 86, isBoss: true },
    // Region 17 · Master Improviser Amphitheatre (Act III)
    65: { x: 195, y: 82 },
    66: { x: 285, y: 78 },
    67: { x: 405, y: 74 },
    68: { x: 450, y: 71, isBoss: true },
    // Region 18 · Elysian Grand Piano Pantheon (Act III)
    69: { x: 370, y: 68 },
    70: { x: 255, y: 66, isBoss: true },
    71: { x: 205, y: 64 },
    72: { x: 295, y: 62, isBoss: true },
    // Region 19 · Collaborative Concert Salon (Act III)
    73: { x: 405, y: 60 },
    74: { x: 450, y: 58 },
    75: { x: 345, y: 57 },
    76: { x: 235, y: 56, isBoss: true },
    // Region 20 · Aurelia Working Musician Crown (Act III)
    77: { x: 195, y: 55 },
    78: { x: 270, y: 54 },
    79: { x: 375, y: 53 },
    80: { x: 445, y: 52, isBoss: true },
    // Region 21 · Lyric Interpretation Sanctuary (Act III)
    81: { x: 410, y: 52 },
    82: { x: 310, y: 51 },
    83: { x: 215, y: 51 },
    84: { x: 190, y: 51, isBoss: true },
    // Region 22 · Historical Conservatory & Studio (Act III)
    85: { x: 265, y: 50 },
    86: { x: 380, y: 50 },
    87: { x: 450, y: 50 },
    88: { x: 390, y: 50, isBoss: true },
    // Region 23 · Grand Artistry & Legacy Summit (Act III)
    89: { x: 270, y: 50 },
    90: { x: 320, y: 50, isBoss: true, landmarkNear: 'royalConcertHall' },
    // Region 24 · Contemporary & Cross-Arts Stage (Capstone)
    91: { x: 245, y: 50 },
    92: { x: 360, y: 50, isBoss: true },
    93: { x: 430, y: 50 },
    94: { x: 330, y: 50, isBoss: true },
    // Region 25 · Studio, Audience & Career Atelier (Capstone)
    95: { x: 220, y: 50 },
    96: { x: 295, y: 50, isBoss: true },
    97: { x: 410, y: 50 },
    98: { x: 350, y: 50, isBoss: true },
    // Region 26 · 100-Lesson Artistic Mastery Summit (Capstone Finale)
    99: { x: 255, y: 50 },
    100: { x: 320, y: 50, isBoss: true, landmarkNear: 'royalConcertHall' },
  },
  nodeStyle: {
    shape: 'piano_key',
    accentBorder: '#F9C30C',
    numberColor: '#b45309',
    decorSymbol: '🎹',
  },
};
