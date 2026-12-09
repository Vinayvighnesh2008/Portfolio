import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useExperience } from '../context/useExperience';

export const CustomCursor: React.FC = () => {
  const {
    pointerX,
    pointerY,
    smoothX,
    smoothY,
    isTouchDevice,
    prefersReducedMotion,
    cursorVariant,
    cursorLabel,
  } = useExperience();

  if (isTouchDevice || prefersReducedMotion || cursorVariant === 'hidden') {
    return null;
  }

  const ringScale =
    cursorVariant === 'button' ? 1.65 : cursorVariant === 'card' ? 2.1 : cursorVariant === 'text' ? 0.85 : 1;

  return (
    <div className="pointer-events-none fixed inset-0 z-[110] overflow-hidden" aria-hidden="true">
      {/* Subtle outer glowing halo */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: ringScale,
          borderColor:
            cursorVariant === 'card'
              ? 'rgba(167, 139, 250, 0.65)'
              : cursorVariant === 'button'
                ? 'rgba(56, 189, 248, 0.75)'
                : 'rgba(148, 163, 184, 0.45)',
          backgroundColor:
            cursorVariant === 'card'
              ? 'rgba(139, 92, 246, 0.12)'
              : cursorVariant === 'button'
                ? 'rgba(56, 189, 248, 0.1)'
                : 'rgba(56, 189, 248, 0.03)',
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="fixed left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border shadow-[0_0_24px_rgba(56,189,248,0.22)] backdrop-blur-[1px] will-change-transform"
      >
        <AnimatePresence>
          {cursorLabel && (
            <motion.span
              key={cursorLabel}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 0.55 }}
              exit={{ opacity: 0, scale: 0.7 }}
              className="whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-widest text-sky-100"
            >
              {cursorLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Instant precision inner dot */}
      <motion.div
        style={{
          x: pointerX,
          y: pointerY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: cursorVariant === 'button' || cursorVariant === 'card' ? 0.35 : 1,
          opacity: cursorLabel ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed left-0 top-0 h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.95)] will-change-transform"
      />
    </div>
  );
};
