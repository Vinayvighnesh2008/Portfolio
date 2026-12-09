import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Compass, Cpu, Sparkles, Terminal } from 'lucide-react';
import { useExperience } from '../context/useExperience';
import { ABOUT_HIGHLIGHTS, ABOUT_PILLARS, PROFILE } from '../data/portfolioData';
import { RevealBlock, SplitTextReveal } from './RevealText';

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { prefersReducedMotion, triggerCompanion, resetCompanion, setCursor, resetCursor } =
    useExperience();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Layered depth parallax for floating cards & profile frame
  const leftCardY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [54, -44]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      {/* Section Header */}
      <div className="mb-14 max-w-2xl">
        <RevealBlock>
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-sky-400">
            <Compass className="h-3.5 w-3.5" />
            01 // About & Philosophy
          </span>
        </RevealBlock>
        <SplitTextReveal
          text="Engineering interfaces with tactile depth and clarity."
          className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
        />
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-12">
        {/* Left: Animated Profile Telemetry Module + Floating Stat Cards */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: leftCardY }}
          className="relative lg:col-span-5"
        >
          <RevealBlock>
            <div
              onMouseEnter={() => {
                setCursor('card', 'Profile');
                triggerCompanion('curious', 'Inspecting engineering bio');
              }}
              onMouseLeave={() => {
                resetCursor();
                resetCompanion();
              }}
              className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-7"
            >
              {/* Soft radial corner glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-sky-500/15 blur-2xl"
              />

              <div className="flex items-center gap-4">
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-sky-400/35 bg-gradient-to-br from-sky-500/20 via-slate-900 to-violet-500/20 font-display text-xl font-bold text-sky-200 shadow-[0_0_28px_rgba(56,189,248,0.2)]">
                  VV
                  <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-[#070b19] bg-emerald-400" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">{PROFILE.name}</h3>
                  <p className="text-sm text-sky-300/90">{PROFILE.role}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-400">{PROFILE.location}</p>
                </div>
              </div>

              <div className="my-6 h-px bg-gradient-to-r from-sky-400/25 via-slate-700/60 to-transparent" />

              {/* Terminal-style Identity Spec */}
              <div className="space-y-2.5 rounded-2xl border border-slate-800/80 bg-[#040814]/85 p-4 font-mono text-xs">
                <div className="flex items-center gap-2 text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-sky-400" />
                  <span>studio.profile.json</span>
                </div>
                <p className="text-slate-300">
                  <span className="text-violet-300">craft</span>:{' '}
                  <span className="text-sky-200">&quot;Design Engineering &amp; AI Systems&quot;</span>
                </p>
                <p className="text-slate-300">
                  <span className="text-violet-300">obsession</span>:{' '}
                  <span className="text-emerald-300">&quot;60 FPS Motion &amp; Clean Architecture&quot;</span>
                </p>
                <p className="text-slate-300">
                  <span className="text-violet-300">status</span>:{' '}
                  <span className="text-amber-200">&quot;Building Next-Gen Web&quot;</span>
                </p>
              </div>
            </div>
          </RevealBlock>

          {/* Floating Highlights Grid */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <RevealBlock key={item.label} delay={idx * 0.08} yOffset={22}>
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  className="glass-panel glass-panel-hover rounded-2xl p-4"
                >
                  <p className="font-display text-xl font-bold text-gradient-studio">{item.value}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-200">{item.label}</p>
                  <p className="mt-1 text-[11px] leading-snug text-slate-400">{item.detail}</p>
                </motion.div>
              </RevealBlock>
            ))}
          </div>
        </motion.div>

        {/* Right: Narrative + Philosophy Pillars */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: rightCardY }}
          className="space-y-6 lg:col-span-7"
        >
          <RevealBlock>
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                I build digital experiences that bridge expressive visual storytelling with rock-solid
                systems engineering. From GPU-accelerated motion choreography and custom spatial
                interfaces to low-latency TypeScript APIs and LLM orchestration, I care deeply about
                every millisecond between a user&apos;s gesture and the screen&apos;s response.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                Instead of treating animation as decoration, I use physics, lighting, and progressive
                disclosure to clarify hierarchy, create emotional resonance, and make complex tools
                feel effortless on desktop, trackpad, and touch devices alike.
              </p>
            </div>
          </RevealBlock>

          <div className="grid gap-4 sm:grid-cols-3">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = idx === 0 ? Sparkles : idx === 1 ? Cpu : Compass;
              return (
                <RevealBlock key={pillar.title} delay={0.08 * idx} yOffset={24}>
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                    onMouseEnter={() => triggerCompanion('curious', pillar.title)}
                    onMouseLeave={resetCompanion}
                    className="glass-panel glass-panel-hover h-full rounded-2xl p-5"
                  >
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {pillar.description}
                    </p>
                  </motion.div>
                </RevealBlock>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
