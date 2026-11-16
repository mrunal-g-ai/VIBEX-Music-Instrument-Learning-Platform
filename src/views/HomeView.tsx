/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useInstrument } from '../contexts/InstrumentContext';
import { InstrumentHomeView } from '../components/layout/InstrumentHomeView';
import { GuitarLesson } from '../types/guitarLessons';

interface HomeViewProps {
  onNavigateToLearn: () => void;
  onNavigateToPractice: () => void;
  onNavigateToSongs: () => void;
  onStartLesson?: (lesson: GuitarLesson, initialStepIndex?: number) => void;
  streakCount?: number;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigateToLearn,
  onNavigateToPractice,
  onNavigateToSongs,
}) => {
  const { activeInstrument } = useInstrument();

  return (
    <InstrumentHomeView
      activeInstrument={activeInstrument}
      onNavigateToLearn={onNavigateToLearn}
      onNavigateToPractice={onNavigateToPractice}
      onNavigateToSongs={onNavigateToSongs}
    />
  );
};
