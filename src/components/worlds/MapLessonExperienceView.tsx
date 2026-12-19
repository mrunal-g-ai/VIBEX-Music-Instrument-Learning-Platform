/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ResolvedMapLessonNode } from '../../services/mapLessonResolver';
import { getKingdomByInstrument } from '../../data/kingdoms/kingdomRegistry';
import { KingdomLesson } from '../../types/kingdomAdventure';
import { BansuriInteractiveLessonView } from '../lessons/BansuriInteractiveLessonView';
import { PianoInteractiveLessonView } from '../lessons/PianoInteractiveLessonView';
import { ViolinInteractiveLessonView } from '../lessons/ViolinInteractiveLessonView';
import { StringInstrumentLessonView } from '../lessons/StringInstrumentLessonView';
import { AdventureLessonShell } from '../lessons/AdventureLessonShell';

type EnrichedLesson = KingdomLesson & {
  actNumber?: 1 | 2 | 3;
  actName?: string;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
};

interface MapLessonExperienceViewProps {
  node: ResolvedMapLessonNode;
  onCompleteLesson: (
    lessonId: string,
    accuracyScore: number,
    options?: { keepLessonOpen?: boolean }
  ) => void;
  onBackToMap: () => void;
  onNavigateToPractice: () => void;
  onNavigateToSong?: (songId: string) => void;
  onSelectLessonNumber?: (lessonNumber: number) => void;
}

/**
 * Full-screen Map-integrated Lesson Experience across all 4 VIBEX instruments.
 * Routes directly to each instrument's dedicated interactive lesson studio
 * wrapped in the magical AdventureLessonShell (zero modals, quizzes, or clutter).
 */
export const MapLessonExperienceView: React.FC<MapLessonExperienceViewProps> = ({
  node,
  onCompleteLesson,
  onBackToMap,
  onNavigateToSong,
  onSelectLessonNumber,
}) => {
  const kingdom = getKingdomByInstrument(node.lesson.instrument);
  const totalLessons = kingdom.lessons.length;
  const lesson = node.lesson as EnrichedLesson;

  if (node.lesson.instrument === 'bansuri') {
    return (
      <BansuriInteractiveLessonView
        lessonNumber={node.lessonNumber}
        lessonId={node.lesson.id}
        isAlreadyCompleted={node.status === 'completed'}
        onBackToMap={onBackToMap}
        onCompleteLesson={onCompleteLesson}
        onNavigateToSong={onNavigateToSong}
      />
    );
  }

  if (node.lesson.instrument === 'keyboard') {
    return (
      <PianoInteractiveLessonView
        lessonNumber={node.lessonNumber}
        lessonId={node.lesson.id}
        isAlreadyCompleted={node.status === 'completed'}
        onBackToMap={onBackToMap}
        onCompleteLesson={onCompleteLesson}
        onSelectLessonNumber={onSelectLessonNumber}
      />
    );
  }

  if (node.lesson.instrument === 'violin') {
    return (
      <ViolinInteractiveLessonView
        lessonNumber={node.lessonNumber}
        lessonId={node.lesson.id}
        isAlreadyCompleted={node.status === 'completed'}
        onBackToMap={onBackToMap}
        onCompleteLesson={onCompleteLesson}
        onSelectLessonNumber={onSelectLessonNumber}
      />
    );
  }

  if (node.lesson.instrument === 'guitar') {
    return (
      <StringInstrumentLessonView
        instrument={node.lesson.instrument}
        initialLessonNumber={node.lessonNumber}
        initialLessonId={node.lesson.id}
        onBackToMap={onBackToMap}
        onCompleteLesson={onCompleteLesson}
      />
    );
  }

  return (
    <AdventureLessonShell
      instrument={node.lesson.instrument}
      lessonNumber={node.lessonNumber}
      totalLessons={totalLessons}
      lessonTitle={lesson.title}
      lessonIntro={lesson.subtitle || `Play ${lesson.practiceTarget || lesson.title}.`}
      xpReward={lesson.xpReward}
      onBackToMap={onBackToMap}
    >
      <div className="p-6 text-center text-sm text-purple-100">{lesson.title}</div>
    </AdventureLessonShell>
  );
};
