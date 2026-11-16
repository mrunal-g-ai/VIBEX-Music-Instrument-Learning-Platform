/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PianoKingdomAdventureMap } from './PianoKingdomAdventureMap';
import { PianoLesson } from '../../types/pianoKingdom';

interface PianoKingdomMapProps {
  onSelectLearn: (lesson: PianoLesson) => void;
  onSelectPractice: (lesson: PianoLesson) => void;
}

export const PianoKingdomMap: React.FC<PianoKingdomMapProps> = (props) => {
  return <PianoKingdomAdventureMap {...props} />;
};

export { PianoKingdomAdventureMap };
