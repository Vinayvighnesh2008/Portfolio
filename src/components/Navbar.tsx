import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useExperience } from '../context/useExperience';
import { NAV_ITEMS, PROFILE, type SectionId } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

export const Navbar: React.FC = () => {
  const { activeSection, setActiveSection, prefersReducedMotion, setCursor, resetCursor } =
    useExperience();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 });

  // Track active section reliably via IntersectionObserver + scroll position
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          setActiveSection(id);
        }
      },
      {
        rootMargin: '-30% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [setActiveSection]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: SectionId) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: smoothProgress, originX: 0 }}
        className="fixed left-0 right-0 top-0 z-[95] h-[2px] bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
        aria-hidden="true"
      />

      {/* Floating Header */}
      <header className="fixed left-0 right-0 top-0 z-[90] px-4 pt-4 sm:px-6">
        <motion.nav
          initial={prefersReducedMotion ? false : { y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'glass-panel border-slate-700/50 shadow-[0_18px_48px_rgba(2,6,23,0.75)]'
              : 'border border-transparent bg-transparent'
          }`}
          aria-label="Primary navigation"
        >
          {/* Brand Monogram */}
          <MagneticButton
            onClick={() => scrollToSection('hero')}
            cursorLabel="Home"
            companionMood="wave"
            companionLabel="Back to top"
            className="rounded-xl px-2 py-1.5"
            ariaLabel="Scroll to top"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/35 bg-sky-500/10 font-display text-xs font-bold text-sky-300 shadow-[0_0_18px_rgba(56,189,248,0.25)]">
                {PROFILE.monogram}
              </div>
              <span className="hidden font-display text-sm font-semibold tracking-tight text-slate-100 sm:inline">
                {PROFILE.name}
              </span>
            </div>
          </MagneticButton>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-1 rounded-full border border-slate-800/70 bg-slate-950/55 p-1 backdrop-blur-md md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  onMouseEnter={() => setCursor('button')}
                  onMouseLeave={resetCursor}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full border border-sky-400/35 bg-gradient-to-r from-sky-500/20 to-violet-500/20 shadow-[0_0_16px_rgba(56,189,248,0.22)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <MagneticButton
              onClick={() => scrollToSection('contact')}
              cursorLabel="Ping"
              companionMood="excited"
              companionLabel="Let's build together!"
              className="hidden rounded-xl border border-sky-400/30 bg-sky-500/15 px-3.5 py-1.5 text-xs font-semibold text-sky-200 transition-colors hover:border-sky-400/60 hover:bg-sky-500/25 sm:inline-flex"
            >
              Let&apos;s Talk
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-200 transition-colors hover:border-sky-400/40 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </motion.nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden"
            >
              <div className="grid grid-cols-2 gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                        isActive
                          ? 'border border-sky-400/30 bg-sky-500/15 text-sky-200'
                          : 'text-slate-300 hover:bg-slate-800/50'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Desktop Right-Edge Section Rail */}
      <aside
        aria-label="Section indicator"
        className="fixed right-5 top-1/2 z-[70] hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              onMouseEnter={() => setCursor('button')}
              onMouseLeave={resetCursor}
              className="group flex items-center gap-2.5 py-0.5"
              aria-label={`Jump to ${item.label}`}
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-widest transition-all duration-200 ${
                  isActive
                    ? 'translate-x-0 text-sky-300 opacity-100'
                    : 'translate-x-2 text-slate-500 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {item.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-5 w-1.5 bg-gradient-to-b from-sky-400 to-violet-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]'
                    : 'h-1.5 w-1.5 bg-slate-600 group-hover:bg-sky-400/70'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
};
