/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { InstrumentType } from '../types/vibex';
import { MinimalistPracticeMapView } from '../components/practice/MinimalistPracticeMapView';

interface PracticeMapViewProps {
  activeInstrument: InstrumentType;
  onSelectExercise?: (exerciseId: string) => void;
  onOpenTuner?: () => void;
  streakCount?: number;
}

export const PracticeMapView: React.FC<PracticeMapViewProps> = ({
  activeInstrument,
  onSelectExercise,
  streakCount = 7,
}) => {
  return (
    <div className="w-full flex flex-col py-2">
      <MinimalistPracticeMapView
        initialInstrument={activeInstrument}
        onSelectExercise={onSelectExercise}
        streakCount={streakCount}
      />
    </div>
  );
};
