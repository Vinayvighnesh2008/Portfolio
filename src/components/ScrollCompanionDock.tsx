import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { useExperience } from '../context/useExperience';
import { NAV_ITEMS } from '../data/portfolioData';
import { DeveloperCharacter } from './DeveloperCharacter';

/**
 * Scroll-synced companion dock: appears smoothly once the user scrolls past the Hero
 * so the character acts as a persistent digital guide across all portfolio sections.
 */
export const ScrollCompanionDock: React.FC = () => {
  const { activeSection, companionReaction, prefersReducedMotion, triggerCompanion } = useExperience();
  const [pastHero, setPastHero] = useState(false);
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > window.innerHeight * 0.55);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentNav = NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];
  const displayCue = companionReaction.label || currentNav.companionCue;
  const shouldShow = pastHero || activeSection !== 'hero';

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          key="scroll-companion-dock"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="fixed bottom-4 right-4 z-[80] hidden items-end gap-2.5 sm:flex sm:bottom-6 sm:right-6"
        >
          {/* Contextual Companion Thought Bubble */}
          {!minimized && (
            <motion.div
              layout
              className="glass-panel mb-3 max-w-[215px] rounded-2xl rounded-br-sm border-sky-400/25 px-3.5 py-2.5 shadow-[0_14px_34px_rgba(2,6,23,0.75)]"
            >
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-sky-300">
                  <Sparkles className="h-3 w-3" />
                  V-01 Companion
                </span>
                <button
                  type="button"
                  onClick={() => setMinimized(true)}
                  aria-label="Minimize companion dock"
                  className="rounded p-0.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200"
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={displayCue}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="text-xs leading-snug text-slate-200"
                >
                  {displayCue}
                </motion.p>
              </AnimatePresence>
            </motion.div>
          )}

          {/* Docked Character Pod */}
          <button
            type="button"
            onClick={() => {
              if (minimized) {
                setMinimized(false);
              }
              triggerCompanion('wave', 'Glad you are exploring!');
            }}
            aria-label={minimized ? 'Expand companion guide' : 'Interact with V-01 companion'}
            className="glass-panel group relative flex items-center justify-center rounded-2xl border-sky-400/30 p-1.5 transition-all hover:border-sky-400/60 hover:shadow-[0_0_28px_rgba(56,189,248,0.28)]"
          >
            {minimized ? (
              <div className="flex items-center gap-2 px-2.5 py-1.5">
                <span className="h-2 w-2 animate-pulse rounded-full bg-sky-400" />
                <span className="font-mono text-[11px] text-sky-200">V-01</span>
              </div>
            ) : (
              <DeveloperCharacter
                mode="dock"
                onInteract={() => triggerCompanion('excited', 'Systems running at 60 FPS!')}
              />
            )}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
