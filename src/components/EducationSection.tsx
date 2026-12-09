import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { useExperience } from '../context/useExperience';
import { EDUCATION } from '../data/portfolioData';
import { RevealBlock, SplitTextReveal } from './RevealText';

export const EducationSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { prefersReducedMotion, setCursor, resetCursor, triggerCompanion, resetCompanion } =
    useExperience();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  return (
    <section
      id="education"
      className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="max-w-2xl">
        <RevealBlock>
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-sky-400">
            <GraduationCap className="h-3.5 w-3.5" />
            05 // Education &amp; Foundations
          </span>
        </RevealBlock>
        <SplitTextReveal
          text="Academic rigor paired with continuous studio experimentation."
          className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
        />
      </div>

      {/* Vertical Timeline with Scroll-Driven Progress Indicator */}
      <div ref={timelineRef} className="relative mt-14 pl-8 sm:pl-12">
        {/* Background Rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-slate-800/90 sm:left-4"
        />

        {/* Animated Progress Spine */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? { scaleY: 1 } : { scaleY: lineScale, originY: 0 }}
          className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-gradient-to-b from-sky-400 via-indigo-400 to-violet-500 shadow-[0_0_16px_rgba(56,189,248,0.75)] sm:left-4"
        />

        <div className="space-y-8">
          {EDUCATION.map((item, idx) => (
            <RevealBlock key={item.id} delay={idx * 0.1} yOffset={28}>
              <div className="relative">
                {/* Glowing Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-sky-400/70 bg-[#050917] shadow-[0_0_16px_rgba(56,189,248,0.85)] sm:-left-[39px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                </span>

                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                  onMouseEnter={() => {
                    setCursor('card', 'Academic');
                    triggerCompanion('focused', item.institution);
                  }}
                  onMouseLeave={() => {
                    resetCursor();
                    resetCompanion();
                  }}
                  className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs text-sky-300">{item.period}</span>
                      <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-300">{item.institution}</p>
                    </div>

                    <div className="flex flex-col items-start gap-1.5 sm:items-end">
                      <span className="rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-1 font-mono text-xs text-violet-200">
                        {item.grade}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                        <MapPin className="h-3 w-3 text-sky-400" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{item.summary}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-xl border border-slate-800 bg-slate-900/75 px-3 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
};
