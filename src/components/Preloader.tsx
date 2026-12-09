import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useExperience } from '../context/useExperience';
import { PROFILE } from '../data/portfolioData';

export const Preloader: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const { prefersReducedMotion } = useExperience();
  const [visible, setVisible] = useState(!prefersReducedMotion);
  const shouldShow = visible && !prefersReducedMotion;

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete?.();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 900);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          key="studio-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#030611]"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-400/30 bg-slate-900/70 shadow-[0_0_40px_rgba(56,189,248,0.22)]"
            >
              <span className="font-display text-lg font-bold tracking-wider text-sky-300">
                {PROFILE.monogram}
              </span>
              <motion.span
                initial={{ opacity: 0.3 }}
                animate={{ opacity: [0.3, 0.9, 0.3] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="absolute -inset-1 rounded-2xl border border-violet-400/30"
              />
            </motion.div>

            <div className="flex flex-col items-center gap-2">
              <div className="h-[2px] w-44 overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originX: 0 }}
                  className="h-full w-full bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400"
                />
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.75 }}
                transition={{ delay: 0.15 }}
                className="font-mono text-[11px] uppercase tracking-[0.26em] text-slate-400"
              >
                Initializing Experience
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
