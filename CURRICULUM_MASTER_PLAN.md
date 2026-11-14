# VIBEX — Master Curriculum Architecture Blueprint
**Document:** CURRICULUM_MASTER_PLAN.md  
**Version:** 1.0.0  
**Framework:** 6-Level Progressive Mastery Across 4 Instruments  
**Target:** Production-Grade Complete Music Education Engine  

---

## 1. Master Curriculum Architecture Overview

The VIBEX curriculum architecture provides an educational journey from absolute novice to professional performer across four distinct instrument tracks:
1. **Guitar** (Acoustic / Electric / Classical)
2. **Keyboard / Piano** (Grand Piano / Synthesizer / Contemporary Keyboard)
3. **Violin** (Classical Orchestral / Indian Classical / Contemporary)
4. **Bansuri** (North Indian Bamboo Flute / Classical Hindustani / World Music)

Each instrument track is organized into **6 Progressive Levels** containing structured chapters and complete, standalone lessons.

```
┌────────────────────────────────────────────────────────────────────────┐
│                        VIBEX INSTRUMENT SELECTOR                       │
│              [Guitar]      [Keyboard]      [Violin]      [Bansuri]     │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                   6-LEVEL PROGRESSIVE MASTERY LADDER                   │
│                                                                        │
│  LEVEL 1: ABSOLUTE BEGINNER   ► First Contact, Posture, Anatomy, Notes │
│  LEVEL 2: FOUNDATION          ► Fundamental Playing, Terminology, Scales│
│  LEVEL 3: ELEMENTARY          ► Notation, Rhythm, Dynamics, Repertoire │
│  LEVEL 4: INTERMEDIATE        ► Barre Chords, Shifting, Solos, Theory  │
│  LEVEL 5: UPPER INTERMEDIATE  ► Advanced Articulation, Modes, Ragas    │
│  LEVEL 6: ADVANCED / PRO      ► Virtuoso Repertoire, Stage & Studio    │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                CHAPTER BREAKDOWN & PROGRESSION PIPELINE                │
│             Level ► Chapter ► Lesson (19-Point Structure)              │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Mandatory 19-Point Complete Lesson Structure

To ensure no lesson is ever a superficial placeholder, every lesson in VIBEX adheres strictly to this 19-point pedagogical schema:

| Phase | Component | Educational Function & Verification Requirement |
| :--- | :--- | :--- |
| **1** | **Lesson Introduction** | Context, historical/musical background, inspiration, and why this skill matters. |
| **2** | **Learning Objectives** | 3 to 5 clear, actionable, measurable competencies the student will master. |
| **3** | **Prerequisites** | Specific prior lessons, physical finger skills, or knowledge required. |
| **4** | **Theoretical Explanation** | In-depth music theory, acoustics, mechanical physics, and terminology. |
| **5** | **Instrument Illustrations** | Detailed anatomical diagrams, fretboards, keyboards, fingerboards, or flute schematics. |
| **6** | **Animated Instructor Demo** | 2D avatar (Aria / Alex) demonstrating correct biomechanics, posture, and facial expression. |
| **7** | **Step-by-Step Practical Demo** | Breakdown of finger movements, joint angles, and physical action vectors. |
| **8** | **Musical Notation & Diagrams** | Tablature, Western standard sheet notation (treble/bass clef), or Sargam notation. |
| **9** | **Reference Audio** | Crystal-clear acoustic reference tone synthesized via Web Audio API. |
| **10** | **Guided Practice** | Interactive play-along with real-time metronome, backing track, and visual cues. |
| **11** | **Independent Practice Drill** | Dedicated offline or solo practice exercise with prescribed repetitions and duration. |
| **12** | **Common Mistakes** | Visual and acoustic red flags, biomechanical pitfalls, and bad habits explained. |
| **13** | **Correction Instructions** | Explicit mechanical fixes ("Lift elbow 2cm", "Arch ring knuckle", "Tune up from flat"). |
| **14** | **AI-Assisted Practice** | Active evaluation using live MediaPipe Computer Vision or Web Audio DSP. |
| **15** | **Knowledge Assessment** | 3 to 5 interactive theory/ear-training multiple-choice questions. |
| **16** | **Performance Assessment** | Live microphone pitch/chord accuracy test with pass/fail threshold. |
| **17** | **Lesson Summary** | Key takeaways and muscle memory anchors recapping the session. |
| **18** | **Homework & Revision Plan** | Daily 5-minute drills to build long-term retention. |
| **19** | **Completion Criteria** | Strict unlocking conditions required to mark lesson complete and advance. |

---

## 3. Guitar Master Curriculum Plan

### Level 1: Absolute Beginner
- **Chapter 1: Anatomy & First Contact**:
  - `G1.1.1`: Guitar Anatomy: The Instrument Blueprint (Headstock to Bridge)
  - `G1.1.2`: Ergonomic Sitting Posture & Body Alignment (Casual & Classical)
  - `G1.1.3`: The 4 Points of Balance: Weightless Fretting Hand Freedom
  - `G1.1.4`: String Identification & Standard Tuning: E-A-D-G-B-E
  - `G1.1.5`: Right-Hand Pick Hold & Open String Plucking
- **Chapter 2: Dexterity & The First Chord**:
  - `G1.2.1`: The Daily Spider Walk: 1-2-3-4 Finger Independence
  - `G1.2.2`: Finger Placement & The Zero-Buzz Rule (1mm behind fret wire)
  - `G1.2.3`: Master E Minor (Em): Your First 2-Finger Acoustic Chord
  - `G1.2.4`: Song Application 1: *"Knockin' on Heaven's Door"* (4/4 Downstrokes)
  - `G1.2.5`: Song Application 2: *"Tum Hi Ho"* (Simplified Acoustic Verse)
- **Chapter 3: The 3 Core Chords (C, G, D)**:
  - `G1.3.1`: C Major Chord: The Diagonal 3-Finger Cascade
  - `G1.3.2`: G Major Chord: 3-Finger & 4-Finger Voicings
  - `G1.3.3`: D Major Chord: The Clean Triangular Voicing
  - `G1.3.4`: Chord Transitions Lab: G to C and D to G Smooth Changes
  - `G1.3.5`: Songs: *"Horse with No Name"* & *"Tera Ban Jaunga"*
- **Chapter 4: Rhythm, Strumming & The Open Chord Family**:
  - `G1.4.1`: A Major Chord & E Major Chord Mechanics
  - `G1.4.2`: Foundational Strumming Patterns: The Folk D-D-U-U-D Pattern
  - `G1.4.3`: A Minor (Am) Chord & The Am to C Pivot
  - `G1.4.4`: First Barre Preparation: F Major Mini-Barre
  - `G1.4.5`: Milestone Repertoire: *"Let It Be"* & *"Tujh Mein Rab Dikhta Hai"*

### Level 2: Foundation / Early Intermediate
- **Chapter 1: Barre Chords & Fingerpicking Foundations**:
  - `G2.1.1`: B Minor (Bm) Full Barre Chord Mechanics & Strength Building
  - `G2.1.2`: Fingerpicking: The Travis Picking Pattern (`P - I - M - A`)
  - `G2.1.3`: Song Application: *"Wish You Were Here"* (Pink Floyd Intro)
  - `G2.1.4`: Song Application: *"Tum Se Hi"* (Jab We Met)
- **Chapter 2: Scales & Soloing Foundations**:
  - `G2.2.1`: A Minor Pentatonic Scale: Box 1 at the 5th Fret
  - `G2.2.2`: Articulation Mechanics: Hammer-Ons, Pull-Offs & Slides
  - `G2.2.3`: Intro Solo: *"Californication"* (Red Hot Chili Peppers)
  - `G2.2.4`: Hindi Melodic Phrasing: *"Kun Faya Kun"* Intro Lead
- **Chapter 3: Advanced Rhythms & Dynamics**:
  - `G2.3.1`: Reggae & Ska Off-Beat Accents (`- D - U - D - U`)
  - `G2.3.2`: Acoustic Arpeggiation: 6-String Rolling Patterns
  - `G2.3.3`: Songs: *"No Woman No Cry"* & *"Ilahi"*

### Level 3: Elementary / Intermediate
- **Chapter 1: Movable Barre Shapes & Chord Theory**:
  - `G3.1.1`: Movable E-Shape Barre Chords (Roots on 6th String)
  - `G3.1.2`: Movable A-Shape Barre Chords (Roots on 5th String)
  - `G3.1.3`: Music Theory: Major vs Minor Triad Construction (`1-3-5` vs `1-b3-5`)
  - `G3.1.4`: The 5 Pentatonic Boxes Across the Entire Fretboard
  - `G3.1.5`: Repertoire: *"Hotel California"* (Eagles) & *"Ae Dil Hai Mushkil"*
- **Chapter 2: Expressive Soloing & Improvisation**:
  - `G3.2.1`: String Bending Mechanics: Whole-Step & Half-Step Reinforcement
  - `G3.2.2`: Vocal Vibrato: Axial Wrist Rotation
  - `G3.2.3`: The 12-Bar Blues Form & Minor Pentatonic Improvisation
  - `G3.2.4`: Solo Repertoire: *"Comfortably Numb"* Solo 1 & *"Phir Se Ud Chala"*

### Level 4: Intermediate
- **Chapter 1: Modes & Speed Mechanics**:
  - `G4.1.1`: Modal Harmony: D Dorian Mode over Dm7
  - `G4.1.2`: Modal Harmony: G Mixolydian Mode over G7
  - `G4.1.3`: Speed Mechanics: Alternate Picking & Economy Picking at 120+ BPM
  - `G4.1.4`: Chord Extensions: Major 7ths, Dominant 7ths, 9ths & Sus4 Chords
  - `G4.1.5`: Repertoire: *"Sweet Child O' Mine"* Solo & *"Nadaan Parindey"*
- **Chapter 2: Multi-Genre Style Mastery**:
  - `G4.2.1`: Jazz ii-V-I Progressions & Walking Bass Lines
  - `G4.2.2`: Indian Classical Ornamentation on Guitar: Meend & Gamaka
  - `G4.2.3`: Repertoire: *"Stairway to Heaven"* & *"Kun Faya Kun"* Full Arrangement

### Level 5: Upper Intermediate
- **Chapter 1: Virtuoso Techniques**:
  - `G5.1.1`: Sweep Picking across 3-String and 5-String Arpeggios
  - `G5.1.2`: Two-Handed Tapping & Perpendicular Hammer Techniques
  - `G5.1.3`: Hybrid Picking (Pick + Fingers P-I-M-A)
  - `G5.1.4`: Polyrhythms in Acoustic Guitar: 3 Over 4 and 5 Over 4
  - `G5.1.5`: Chord Melody Arranging: Integrating Bass, Chords & Melody

### Level 6: Advanced / Professional
- **Chapter 1: Professional Performance, Studio & Mastery**:
  - `G6.1.1`: DAW Tracking, Microphone Techniques & Acoustic Tone Shaping
  - `G6.1.2`: Masterclass Repertoire: *"Sultans of Swing"* & *"Cliffs of Dover"*
  - `G6.1.3`: Bollywood Fusion Masterclass: *"Tere Bina"* & *"Maula Mere"*
  - `G6.1.4`: Stage Performance Stamina, Audience Engagement & Improvisation
  - `G6.1.5`: Final Professional Graduation Assessment & Certification

---

## 4. Violin Master Curriculum Plan

### Level 1: Absolute Beginner
- **Chapter 1: Posture, Setup & Bow Hold**:
  - `V1.1.1`: Violin Anatomy, Strings (G-D-A-E) & Accessory Setup
  - `V1.1.2`: Collarbone Balance: Squeeze-Free Violin Position
  - `V1.1.3`: The Classical Bow Hold: Curved Thumb & Curved Pinky Mechanics
  - `V1.1.4`: Bow-Hold Flexibility: The Windshield Wiper Drill
- **Chapter 2: Open Strings & Tone Production**:
  - `V1.2.1`: Open D & A Long Bows: 4-Count Stroke at 50–60 BPM
  - `V1.2.2`: Contact Points: Fingerboard Lane vs Middle Lane vs Bridge Lane
  - `V1.2.3`: Silent Bow Direction Changes without Bumps
  - `V1.2.4`: Open-String String Crossings: D-A, A-E, G-D Rhythmic Ladders
- **Chapter 3: First Position Notes on the A String**:
  - `V1.3.1`: Note B on A String (Finger 1 Placement & Pitch Check)
  - `V1.3.2`: Note C# (High 2 Finger Pattern) & Note D (Finger 3 Resonance)
  - `V1.3.3`: Note E (Finger 4 Strength vs Open E Comparison)
  - `V1.3.4`: First Melodies: *"Ode to Joy"* & *"Mary Had a Little Lamb"*
  - `V1.3.5`: Indian Classical Intro: Sa-Re-Ga-Ma on One String over Drone

### Level 2: Foundation
- **Chapter 1: Left-Hand Finger Patterns & Scales**:
  - `V2.1.1`: The High 2 Major Scale Pattern (Whole-Whole-Half Step)
  - `V2.1.2`: The Low 2 Minor Scale Pattern (Whole-Half-Whole Step)
  - `V2.1.3`: One-Octave Scales: D Major, A Major & G Major
  - `V2.1.4`: Fourth-Finger Strength & Hand Frame Stability
- **Chapter 2: Bow Strokes & Articulation**:
  - `V2.2.1`: Detaché: Smooth, Equal Separate Bow Strokes
  - `V2.2.2`: Legato: Slurring 2 and 4 Notes in One Bow
  - `V2.2.3`: Martelé Preparation: Accented Starts & Clean Stops
  - `V2.2.4`: Repertoire: Petzold Minuet No. 1, Lightly Row & Raag Bilawal Phrases

### Level 3: Elementary / Early Intermediate
- **Chapter 1: Shifting into Third Position**:
  - `V3.1.1`: Third Position Geography & The Smooth Thumb Guide Shift
  - `V3.1.2`: Same-Finger Shifting & Guide-Finger Substitution
  - `V3.1.3`: Intonation Verification with Open-String Sympathetic Resonance
- **Chapter 2: Vibrato Preparation & Intermediate Bowing**:
  - `V3.2.1`: Pre-Vibrato Wall Drill & Tabletop Exercises
  - `V3.2.2`: Metronome-Controlled Vibrato Pulses (2, 3, 4 Motions per Beat)
  - `V3.2.3`: Bowing Dynamics: Pianissimo to Fortissimo & Hairpin Swells
  - `V3.2.4`: Repertoire: Bach Minuets BWV Anh. 114/116 & Vivaldi Student Concertos
  - `V3.2.5`: Indian Classical: Alaap, Meend (Glides) & Sustained Tone over Tanpura

### Level 4: Intermediate
- **Chapter 1: Position Mastery (1st through 5th Position)**:
  - `V4.1.1`: Shifting between 1st, 2nd, 3rd, 4th, and 5th Positions
  - `V4.1.2`: Two-Octave and Three-Octave Scales in All Keys
  - `V4.1.3`: Double Stops: Thirds, Sixths, and Open-String Octaves
- **Chapter 2: Advanced Bowing Articulation**:
  - `V4.2.1`: Spiccato: Controlled Bouncing Stroke near the Balance Point
  - `V4.2.2`: Sautillé: Rapid Natural Rebound for Fast Passagework
  - `V4.2.3`: Repertoire: Seitz Student Concertos, Rieding Op. 35 & Mozart Easy Movements

### Level 5: Upper Intermediate
- **Chapter 1: Virtuoso Techniques**:
  - `V5.1.1`: Ricochet & Collé Bowing Mechanics
  - `V5.1.2`: High Positions (6th and 7th Position) & Shifting Precision
  - `V5.1.3`: Natural and Artificial Harmonics
  - `V5.1.4`: Expressive Vibrato: Continuous Vibrato through Shifting
  - `V5.1.5`: Repertoire: Bach Solo Sonatas & Partitas, Bruch Concerto No. 1 (Prelude)

### Level 6: Advanced / Professional
- **Chapter 1: Concert Mastery & Performance**:
  - `V6.1.1`: Mendelssohn Violin Concerto in E Minor & Saint-Saëns Introduction & Rondo
  - `V6.1.2`: Sarasate Virtuoso Showpieces & Paganini Caprice Preparation
  - `V6.1.3`: Indian Classical Violin: Tala Mastery, Gamakas, Fast Taans & Fusion
  - `V6.1.4`: Professional Audio Recording, DAW Production & Studio Acoustic Capture
  - `V6.1.5`: Final Professional Violin Recital Assessment & Certification

---

## 5. Keyboard / Piano Master Curriculum Plan

### Level 1: Absolute Beginner
- **Chapter 1: Posture, Geography & Reading**:
  - `K1.1.1`: Piano Posture: Bench Height, Distance, Footing & Relaxed Spine
  - `K1.1.2`: Hand Shape: The Natural Curved Dome (Playing on Fingertips)
  - `K1.1.3`: Keyboard Geography: Finding Middle C & 12-Semitone Octaves
  - `K1.1.4`: Reading Notation: Treble Clef Lines/Spaces & Note Values (Whole, Half, Quarter)
- **Chapter 2: Five-Finger Patterns & First Melodies**:
  - `K1.2.1`: The Five-Finger Pattern in C Major: Right Hand (1-2-3-4-5) & Left Hand (5-4-3-2-1)
  - `K1.2.2`: Right-Hand Melody: *"Ode to Joy"* (Beethoven)
  - `K1.2.3`: Right-Hand Melody: *"Mary Had a Little Lamb"*
  - `K1.2.4`: Left-Hand Accompaniment: Sustained Root Notes & 5th Shells (C-G)
  - `K1.2.5`: Hands-Together Coordination: Sustained Bass with Melody
- **Chapter 3: Foundational Repertoire**:
  - `K1.3.1`: *"Twinkle, Twinkle, Little Star"* (Two-Hand Arrangement)
  - `K1.3.2`: *"Let It Be"* (Beatles: Simplified Lead Sheet with Left-Hand Roots)
  - `K1.3.3`: *"Heart and Soul"* (I-vi-IV-V Classic Progression)
  - `K1.3.4`: Indian Sargam on Piano: Sa-Re-Ga-Ma in C Major with Left-Hand Drone

### Level 2: Foundation
- **Chapter 1: Scales, Thumb Crossings & Triads**:
  - `K2.1.1`: C Major One-Octave Scale: Thumb-Under (`1-2-3-1-2-3-4-5`)
  - `K2.1.2`: G Major & F Major One-Octave Scales
  - `K2.1.3`: Building Major and Minor Triads: C, G, F, Am, Dm, Em
  - `K2.1.4`: Chord Progressions: `I - IV - V - I` and `I - V - vi - IV`
- **Chapter 2: Classical & Pop Foundation Repertoire**:
  - `K2.2.1`: Petzold: *"Minuet in G"* (from Anna Magdalena Notebook)
  - `K2.2.2`: Clementi: Sonatina in C Major, Op. 36 No. 1 (1st Movement)
  - `K2.2.3`: Burgmüller: *"Arabesque"* & *"La Candeur"* (Op. 100)
  - `K2.2.4`: Pop / Ballad: *"Imagine"* (John Lennon) & *"River Flows in You"* (Theme)

### Level 3: Elementary / Early Intermediate
- **Chapter 1: Two-Octave Scales, Arpeggios & Inversions**:
  - `K3.1.1`: Two-Octave Major & Minor Scales (Hands Together, Contrary Motion)
  - `K3.1.2`: Major and Minor Triad Arpeggios across Two Octaves
  - `K3.1.3`: Seventh Chords: Major 7th, Minor 7th, Dominant 7th, Diminished 7th
  - `K3.1.4`: Chord Inversions (Root, 1st, 2nd Inversion) & Smooth Voice Leading
- **Chapter 2: Technique Etudes & Intermediate Repertoire**:
  - `K3.2.1`: Hanon Exercises 1–10: Finger Independence & Wrist Relaxation
  - `K3.2.2`: Bach: Invention No. 1 in C Major (BWV 772)
  - `K3.2.3`: Beethoven: *"Für Elise"* (Main Theme & Transition)
  - `K3.2.4`: Mozart: Sonata in C Major, K. 545 (1st Movement)
  - `K3.2.5`: Contemporary: *"Someone Like You"* & *"Fly Me to the Moon"* (Jazz Intro)

### Level 4: Intermediate
- **Chapter 1: Advanced Harmony, Voicing & Hanon 11–20**:
  - `K4.1.1`: Three-Octave Scales & Arpeggios in All 12 Keys
  - `K4.1.2`: Hanon Exercises 11–20 & Czerny Op. 299 (*School of Velocity*)
  - `K4.1.3`: Jazz 2-5-1 Progressions in All Keys with Extended Voicings (9ths, 11ths, 13ths)
  - `K4.1.4`: Voicing Balance: Projecting the Melody above Harmony
- **Chapter 2: Romantic & Impressionist Repertoire**:
  - `K4.2.1`: Chopin: Nocturne in Eb Major (Op. 9 No. 2)
  - `K4.2.2`: Beethoven: Sonata in C# Minor (*"Moonlight"*, Op. 27 No. 2, 1st Movement)
  - `K4.2.3`: Debussy: *"Clair de Lune"* (Main Theme & Impressionist Pedaling)
  - `K4.2.4`: Jazz Standards: *"Autumn Leaves"* & *"All of Me"* (Lead Sheet Comping)

### Level 5: Upper Intermediate
- **Chapter 1: Polyrhythms, Virtuosity & Advanced Etudes**:
  - `K5.1.1`: Polyrhythm Mastery: 3 Against 2 and 4 Against 3
  - `K5.1.2`: Scales in Thirds, Sixths, and Octaves
  - `K5.1.3`: Czerny Op. 740 & Selected Chopin Études (Op. 10 No. 3, Op. 25 No. 1)
  - `K5.1.4`: Beethoven: Sonata in C Minor (*"Pathétique"*, Op. 13)
  - `K5.1.5`: Indian Classical / Bollywood Fusion Piano Arrangements with Tala

### Level 6: Advanced / Professional
- **Chapter 1: Professional Concert Mastery**:
  - `K6.1.1`: Bach: Well-Tempered Clavier (Prelude & Fugue in C Major / C Minor)
  - `K6.1.2`: Chopin: Ballade No. 1 in G Minor (Excerpts & Cadenzas)
  - `K6.1.3`: Professional DAW Tracking, Virtual Piano VST Mixing & MIDI Production
  - `K6.1.4`: Collaborative Accompaniment, Sight-Reading & Improvisation
  - `K6.1.5`: Final Professional Piano Recital Assessment & Certification

---

## 6. Bansuri (Bamboo Flute) Master Curriculum Plan

### Level 1: Absolute Beginner
- **Chapter 1: Posture, Embouchure & Swar Sadhana**:
  - `B1.1.1`: Bansuri Anatomy: Bamboo Body, Thread Bindings & The 7 Holes
  - `B1.1.2`: Seated Posture, Chest Expansion & Flute Holding Balance
  - `B1.1.3`: Embouchure Mechanics: Angle, Lower Lip Placement & Splitting the Air Stream
  - `B1.1.4`: Diaphragmatic Breathing: Inhalation Expansion & Controlled Exhalation
  - `B1.1.5`: Swar Sadhana: Sustained Long Tone on Swara Sa (8–12s) over Tanpura
- **Chapter 2: First Notes & Middle-Octave Fingering**:
  - `B1.2.1`: The Flat Finger-Pad Rule: Sealing Cylindrical Holes Airtight
  - `B1.2.2`: Swaras Sa, Re, Ga: Stepwise Fingering & Clean Tone
  - `B1.2.3`: Swaras Ma, Pa, Dha, Ni: Completing the Madhya Saptak
  - `B1.2.4`: Saral Sargam: Aroha & Avroha Stepwise Progression
  - `B1.2.5`: Double-Note Sargam (`Sa-Sa`, `Re-Re`, `Ga-Ga`...) with Metronome
- **Chapter 3: Note Frameworks & First Melodies**:
  - `B1.3.1`: Bilawal Framework (All Shuddha Swaras) Stepwise Melodies
  - `B1.3.2`: Yaman Framework: Introducing Tivra Ma (`Ni-Re-Ga-Ma-Dha-Ni-Sa`)
  - `B1.3.3`: Simple Devotional Bhajans in Bilawal / Yaman

### Level 2: Foundation
- **Chapter 1: Alankars & Breath Dynamics**:
  - `B2.1.1`: Three-Note Alankar Patterns (`Sa-Re-Ga`, `Re-Ga-Ma`, `Ga-Ma-Pa`...)
  - `B2.1.2`: Dynamic Breath Swells: Soft to Loud to Soft without Pitch Drift
  - `B2.1.3`: Middle to Upper Octave Transition: Producing Taar Sa (`Ṡa`)
- **Chapter 2: First Complete Ragas (Alaap & Bandish)**:
  - `B2.2.1`: Raag Bilawal: Aroha, Avroha, Slow Alaap & Bandish in Teentaal
  - `B2.2.2`: Raag Yaman: Tivra Ma Nuance, Romantic Mood & Bandish in Rupak
  - `B2.2.3`: Raag Kafi: Introducing Komal Ni in Devotional Phrasing
  - `B2.2.4`: Bollywood Lyrical Melodies based on Bilawal & Yaman

### Level 3: Elementary / Early Intermediate
- **Chapter 1: Two-Octave Range & Alankars in 3 Layas**:
  - `B3.1.1`: Expanding into Mandra Saptak (`Pa.`, `Dha.`, `Ni.`)
  - `B3.1.2`: Alankars in 3 Layas: Vilambit (Slow), Madhya (Medium), Drut (Fast)
  - `B3.1.3`: Skip Alankar Patterns (`Sa-Ga`, `Re-Ma`, `Ga-Pa`...)
  - `B3.1.4`: Zig-Zag Alankar Patterns (`Sa-Re-Ga-Re-Sa`, `Sa-Re-Ga-Ma-Ga-Re-Sa`)
- **Chapter 2: Foundational Ornamentation & Intermediate Ragas**:
  - `B3.2.1`: Meend Mechanics: The Continuous Finger-Peel Glide
  - `B3.2.2`: Kan Swar: Subtle Grace-Note Touch
  - `B3.2.3`: Raag Bhairavi: Mastering all 4 Komal Swaras (re, ga, dha, ni)
  - `B3.2.4`: Raag Durga: Pentatonic Heroic Phrasing (Sa-Re-Ma-Pa-Dha-Sa)
  - `B3.2.5`: Repertoire: Bhairavi Thumri & Durga Semi-Classical Compositions

### Level 4: Intermediate
- **Chapter 1: Microtonal Nuance & Advanced Ornamentation**:
  - `B4.1.1`: Gamak: Rapid Diaphragmatic Pulses on Paired Swaras
  - `B4.1.2`: Khatka & Murki: 3-Note and 4-Note Rapid Finger Clusters
  - `B4.1.3`: Andolan: Slow Microtonal Oscillation on Komal Swaras
- **Chapter 2: Master Ragas (Alaap, Jod, Jhala & Fast Taans)**:
  - `B4.2.1`: Raag Darbari Kanada: Grave Midnight Mood, Deep Meend & Andolan
  - `B4.2.2`: Raag Todi: Morning Raga with Komal Re, Ga, Dha and Tivra Ma
  - `B4.2.3`: Raag Bageshri: Night-Time Romantic Phrasing with Komal Dha & Ni
  - `B4.2.4`: Raag Malkauns: Meditative Pentatonic Midnight Raga (Sa-ga-Ma-dha-ni)
  - `B4.2.5`: Complete Classical Performance: Alaap → Jod → Jhala → Drut Bandish

### Level 5: Upper Intermediate
- **Chapter 1: 3-Octave Command & Complex Ragas**:
  - `B5.1.1`: 3-Octave Range Expansion into Taar Saptak Ga, Ma, Pa
  - `B5.1.2`: Circular Phrasing & Continuous Breath Technique
  - `B5.1.3`: Raag Puriya Dhanashri: Evening Sunset Mood with Tivra Ma & Komal Re
  - `B5.1.4`: Zamzama & Fast Folk Ornamentation Patterns
  - `B5.1.5`: Fusion & World Music Collaborations with Western Harmony

### Level 6: Advanced / Professional
- **Chapter 1: Concert Mastery, Gharanas & Teaching**:
  - `B6.1.1`: Time-of-Day Raga Concert Programming (Morning, Afternoon, Evening, Night)
  - `B6.1.2`: Multi-Taal Mastery: Teentaal, Jhaptaal, Rupak, Ektaal, Kaharva & Dhamar
  - `B6.1.3`: Professional Microphone Placement, Studio Tracking & Reverb Acoustics
  - `B6.1.4`: Stage Performance, Improvisatory Layakari & Jugalbandi Duets
  - `B6.1.5`: Final Professional Bansuri Recital Assessment & Certification
