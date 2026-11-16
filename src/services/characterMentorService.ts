/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InstrumentType } from '../types/vibex';
import {
  MentorId,
  MentorCharacterProfile,
  VIBE_MENTOR_PROFILE,
  ECHO_MENTOR_PROFILE,
} from '../types/characterMentor';

export class CharacterMentorService {
  private static instance: CharacterMentorService;

  private constructor() {}

  public static getInstance(): CharacterMentorService {
    if (!CharacterMentorService.instance) {
      CharacterMentorService.instance = new CharacterMentorService();
    }
    return CharacterMentorService.instance;
  }

  /**
   * Get the designated official AI mentor for an instrument.
   * STRICT ENFORCEMENT:
   * - Piano & Guitar -> VIBE (Female AI Mentor)
   * - Violin & Bansuri -> ECHO (Male AI Mentor)
   */
  public getMentorForInstrument(instrument: InstrumentType): MentorCharacterProfile {
    switch (instrument) {
      case 'keyboard':
      case 'guitar':
        return VIBE_MENTOR_PROFILE;
      case 'violin':
      case 'bansuri':
        return ECHO_MENTOR_PROFILE;
      default:
        return VIBE_MENTOR_PROFILE;
    }
  }

  public getMentorById(id: MentorId): MentorCharacterProfile {
    return id === 'echo' ? ECHO_MENTOR_PROFILE : VIBE_MENTOR_PROFILE;
  }

  /**
   * Validates that instrument assignment strictly adheres to official rules.
   */
  public validateInstrumentAssignment(mentorId: MentorId, instrument: InstrumentType): boolean {
    if (mentorId === 'vibe') {
      return instrument === 'keyboard' || instrument === 'guitar';
    }
    if (mentorId === 'echo') {
      return instrument === 'violin' || instrument === 'bansuri';
    }
    return false;
  }

  /**
   * Returns expression asset URL with safe fallback to portrait.
   */
  public getExpressionAsset(mentorId: MentorId, expressionName: string): string {
    const profile = this.getMentorById(mentorId);
    return profile.assets.expressions[expressionName] || profile.assets.portrait;
  }

  /**
   * Returns chibi asset URL for reactions, achievements, and loading states.
   */
  public getChibiAsset(mentorId: MentorId, action: keyof typeof VIBE_MENTOR_PROFILE.assets.chibis): string {
    const profile = this.getMentorById(mentorId);
    return profile.assets.chibis[action] || profile.assets.portrait;
  }
}
