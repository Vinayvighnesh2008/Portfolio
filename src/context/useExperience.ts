import { useContext } from 'react';
import { ExperienceContext, type ExperienceContextValue } from './experienceContextStore';

export type { CompanionMood, CompanionReaction, CursorVariant } from './experienceContextStore';

export function useExperience(): ExperienceContextValue {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error('useExperience must be used within ExperienceProvider');
  }
  return ctx;
}
