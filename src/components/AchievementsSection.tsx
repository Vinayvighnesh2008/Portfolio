import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Sparkles } from 'lucide-react';
import { useExperience } from '../context/useExperience';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { RevealBlock, SplitTextReveal } from './RevealText';

const AnimatedCounter: React.FC<{ value: number; suffix: string }> = ({ value, suffix }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: false, amount: 0.4 });
  const { prefersReducedMotion } = useExperience();
  const [display, setDisplay] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;
    const duration = 950;
    const start = performance.now();

    const step = (now: number) => {
      if (!inView) {
        setDisplay(0);
        return;
      }
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, value, prefersReducedMotion]);

  const shownValue = prefersReducedMotion ? value : display;

  return (
    <span ref={ref} className="font-display text-3xl font-bold text-gradient-studio sm:text-4xl">
      {shownValue.toLocaleString()}
      {suffix}
    </span>
  );
};

export const AchievementsSection: React.FC = () => {
  const { prefersReducedMotion, setCursor, resetCursor, triggerCompanion, resetCompanion } =
    useExperience();

  return (
    <section
      id="achievements"
      className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="max-w-2xl">
        <RevealBlock>
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-violet-400">
            <Award className="h-3.5 w-3.5" />
            04 // Achievements &amp; Milestones
          </span>
        </RevealBlock>
        <SplitTextReveal
          text="Measurable impact across shipping, craft, and performance."
          className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
        />
      </div>

      {/* Milestone Grid with Glowing Highlights & Number Reveals */}
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {ACHIEVEMENTS.map((item, idx) => (
          <RevealBlock key={item.id} delay={idx * 0.08} yOffset={26}>
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -5 }}
              onMouseEnter={() => {
                setCursor('card', item.highlight);
                triggerCompanion('excited', `${item.metricValue}${item.metricSuffix} ${item.metricLabel}`);
              }}
              onMouseLeave={() => {
                resetCursor();
                resetCompanion();
              }}
              className="glass-panel glass-panel-hover group relative h-full overflow-hidden rounded-3xl p-6 sm:p-7"
            >
              {/* Animated Ambient Corner Highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-sky-400/20 to-violet-500/20 opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-90"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-sky-300">
                  <Sparkles className="h-3 w-3" />
                  {item.highlight}
                </span>
                <span className="font-mono text-xs text-slate-400">{item.date}</span>
              </div>

              <div className="mt-5 flex items-baseline gap-3">
                <AnimatedCounter value={item.metricValue} suffix={item.metricSuffix} />
                <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  {item.metricLabel}
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-1 text-xs font-medium text-violet-300/90">{item.organization}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.description}</p>
            </motion.div>
          </RevealBlock>
        ))}
      </div>
    </section>
  );
};
