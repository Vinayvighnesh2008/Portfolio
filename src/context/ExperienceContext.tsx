import React, { useCallback, useEffect, useState } from 'react';
import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import type { SectionId } from '../data/portfolioData';
import {
  ExperienceContext,
  type CompanionMood,
  type CompanionReaction,
  type CursorVariant,
} from './experienceContextStore';

export const ExperienceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [cursorVariant, setCursorVariant] = useState<CursorVariant>('default');
  const [cursorLabel, setCursorLabel] = useState('');
  const [companionReaction, setCompanionReaction] = useState<CompanionReaction>({
    mood: 'idle',
  });

  // High-frequency pointer MotionValues — zero React re-renders on mousemove
  const pointerX = useMotionValue(-1000);
  const pointerY = useMotionValue(-1000);
  const normalizedX = useMotionValue(0);
  const normalizedY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 320, damping: 32, mass: 0.45 });
  const smoothY = useSpring(pointerY, { stiffness: 320, damping: 32, mass: 0.45 });

  useEffect(() => {
    const checkPointer = () => {
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      const hasTouch = 'ontouchstart' in window && navigator.maxTouchPoints > 0 && coarse;
      setIsTouchDevice(coarse || hasTouch);
    };

    checkPointer();
    const media = window.matchMedia('(pointer: coarse)');
    media.addEventListener?.('change', checkPointer);
    return () => media.removeEventListener?.('change', checkPointer);
  }, []);

  useEffect(() => {
    if (isTouchDevice || prefersReducedMotion) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }
    document.body.classList.add('custom-cursor-active');
    return () => {
      document.body.classList.remove('custom-cursor-active');
    };
  }, [isTouchDevice, prefersReducedMotion]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
      normalizedX.set((e.clientX / w) * 2 - 1);
      normalizedY.set((e.clientY / h) * 2 - 1);

      // Update CSS variables for GPU radial spotlight without React renders
      document.documentElement.style.setProperty('--pointer-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--pointer-y', `${e.clientY}px`);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [pointerX, pointerY, normalizedX, normalizedY]);

  const setCursor = useCallback((variant: CursorVariant, label = '') => {
    setCursorVariant(variant);
    setCursorLabel(label);
  }, []);

  const resetCursor = useCallback(() => {
    setCursorVariant('default');
    setCursorLabel('');
  }, []);

  const triggerCompanion = useCallback((mood: CompanionMood, label?: string) => {
    setCompanionReaction({ mood, label });
  }, []);

  const resetCompanion = useCallback(() => {
    setCompanionReaction({ mood: 'idle' });
  }, []);

  return (
    <ExperienceContext.Provider
      value={{
        pointerX,
        pointerY,
        smoothX,
        smoothY,
        normalizedX,
        normalizedY,
        isTouchDevice,
        prefersReducedMotion,
        activeSection,
        setActiveSection,
        cursorVariant,
        cursorLabel,
        setCursor,
        resetCursor,
        companionReaction,
        triggerCompanion,
        resetCompanion,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
};
