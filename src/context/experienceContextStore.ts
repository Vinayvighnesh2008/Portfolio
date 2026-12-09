import { createContext } from 'react';
import type { MotionValue } from 'framer-motion';
import type { SectionId } from '../data/portfolioData';

export type CursorVariant = 'default' | 'button' | 'card' | 'text' | 'hidden';
export type CompanionMood = 'idle' | 'curious' | 'excited' | 'focused' | 'wave';

export interface CompanionReaction {
  mood: CompanionMood;
  label?: string;
}

export interface ExperienceContextValue {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  smoothX: MotionValue<number>;
  smoothY: MotionValue<number>;
  normalizedX: MotionValue<number>;
  normalizedY: MotionValue<number>;
  isTouchDevice: boolean;
  prefersReducedMotion: boolean;
  activeSection: SectionId;
  setActiveSection: (id: SectionId) => void;
  cursorVariant: CursorVariant;
  cursorLabel: string;
  setCursor: (variant: CursorVariant, label?: string) => void;
  resetCursor: () => void;
  companionReaction: CompanionReaction;
  triggerCompanion: (mood: CompanionMood, label?: string) => void;
  resetCompanion: () => void;
}

export const ExperienceContext = createContext<ExperienceContextValue | null>(null);
