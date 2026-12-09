import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Code2, Cpu, Layers, Mail, Sparkles } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { useExperience } from '../context/useExperience';
import { HERO_SATELLITES, PROFILE } from '../data/portfolioData';
import { DeveloperCharacter } from './DeveloperCharacter';
import { MagneticButton } from './MagneticButton';

const SATELLITE_ICONS: Record<string, React.ReactNode> = {
  react: <Code2 className="h-3.5 w-3.5 text-sky-300" />,
  motion: <Sparkles className="h-3.5 w-3.5 text-violet-300" />,
  ts: <Layers className="h-3.5 w-3.5 text-blue-300" />,
  ai: <Cpu className="h-3.5 w-3.5 text-fuchsia-300" />,
  webgl: <Sparkles className="h-3.5 w-3.5 text-cyan-300" />,
};

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const { prefersReducedMotion, setCursor, resetCursor, triggerCompanion, resetCompanion } =
    useExperience();

  const [roleIndex, setRoleIndex] = useState(0);
  const [hoveredSatellite, setHoveredSatellite] = useState<(typeof HERO_SATELLITES)[number] | null>(
    null
  );

  // Scroll-linked layered parallax inside Hero (reverses naturally on scroll up)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const characterParallaxY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const characterScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.heroRoles.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-20 pt-28 sm:px-6 lg:px-8"
    >
      {/* Subtle Hero Horizon Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-sky-400/30 to-transparent"
      />

      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: heroOpacity }}
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-8"
      >
        {/* Left Column: Kinetic Typography & Interactive CTAs */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: textParallaxY }}
          className="flex flex-col items-start lg:col-span-7"
        >
          {/* Availability Beacon */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-sky-400/25 bg-slate-900/70 px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-slate-300">
              {PROFILE.availability}
            </span>
          </motion.div>

          {/* Intro Line */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-sky-300/90 sm:text-sm"
          >
            Hello, I&apos;m
          </motion.p>

          {/* Signature Name Typography */}
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
            {PROFILE.name.split(' ').map((word, idx) => (
              <span key={word} className="mr-3 inline-block overflow-hidden align-bottom">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.28 + idx * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block ${
                    idx >= 1 ? 'text-gradient-studio animate-gradient-slow' : ''
                  }`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Animated Role Switcher */}
          <div className="mt-4 flex h-8 items-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={PROFILE.heroRoles[roleIndex]}
                initial={prefersReducedMotion ? false : { y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { y: -18, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-lg font-medium text-slate-300 sm:text-xl"
              >
                {PROFILE.heroRoles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Value Proposition */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {PROFILE.heroSummary}
          </motion.p>

          {/* Interactive Magnetic CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => scrollTo('projects')}
              cursorLabel="Explore"
              companionMood="excited"
              companionLabel="Let's check out the builds!"
              className="rounded-2xl bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_14px_38px_rgba(56,189,248,0.32)] transition-shadow hover:shadow-[0_18px_46px_rgba(56,189,248,0.48)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore Selected Work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </span>
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollTo('contact')}
              cursorLabel="Connect"
              companionMood="wave"
              companionLabel="Say hello anytime!"
              className="glass-panel rounded-2xl border-slate-700/70 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-400/50 hover:text-sky-200"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start a Conversation
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </MagneticButton>
          </motion.div>

          {/* Quick Social Links */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.72 }}
            className="mt-8 flex items-center gap-3"
          >
            <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
              Connect
            </span>
            <span className="h-px w-8 bg-slate-800" />
            {[
              { icon: GitHubIcon, href: PROFILE.github, label: 'GitHub' },
              { icon: LinkedInIcon, href: PROFILE.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: `mailto:${PROFILE.email}`, label: 'Email' },
            ].map((social) => {
              const Icon = social.icon;
              return (
                <MagneticButton
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                  ariaLabel={social.label}
                  cursorLabel={social.label}
                  companionMood="curious"
                  companionLabel={`Opening ${social.label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800/90 bg-slate-900/60 text-slate-300 transition-colors hover:border-sky-400/50 hover:text-sky-300"
                >
                  <Icon className="h-4 w-4" />
                </MagneticButton>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive 3D Character Stage & Floating Tech Satellites */}
        <motion.div
          style={
            prefersReducedMotion ? undefined : { y: characterParallaxY, scale: characterScale }
          }
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative flex h-[370px] w-[350px] items-center justify-center sm:h-[430px] sm:w-[420px]">
            {/* Outer Ambient Orbital Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full border border-sky-400/10"
            />
            <motion.div
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute inset-12 rounded-full border border-dashed border-violet-400/15"
            />

            {/* Interactive Floating Tech Satellites */}
            {HERO_SATELLITES.map((sat, idx) => {
              const rad = (sat.orbitAngle * Math.PI) / 180;
              const radius = sat.orbitRadius * 0.86;
              const xPos = Math.cos(rad) * radius;
              const yPos = Math.sin(rad) * radius;
              const isHovered = hoveredSatellite?.id === sat.id;

              return (
                <motion.button
                  key={sat.id}
                  type="button"
                  onMouseEnter={() => {
                    setHoveredSatellite(sat);
                    setCursor('button', sat.short);
                    triggerCompanion('excited', `Interacting with ${sat.label}`);
                  }}
                  onMouseLeave={() => {
                    setHoveredSatellite(null);
                    resetCursor();
                    resetCompanion();
                  }}
                  onClick={() => {
                    setHoveredSatellite(sat);
                    triggerCompanion('excited', `${sat.label} — core stack`);
                  }}
                  style={{
                    left: `calc(50% + ${xPos}px)`,
                    top: `calc(50% + ${yPos}px)`,
                    translateX: '-50%',
                    translateY: '-50%',
                  }}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: [0, idx % 2 === 0 ? -8 : 8, 0],
                        }
                  }
                  transition={{
                    duration: 3.4 + idx * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.14 }}
                  whileTap={{ scale: 0.94 }}
                  className={`glass-panel absolute z-20 hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:inline-flex ${
                    isHovered
                      ? 'border-sky-400/70 text-white shadow-[0_0_24px_rgba(56,189,248,0.45)]'
                      : 'border-slate-700/60 text-slate-300'
                  }`}
                >
                  {SATELLITE_ICONS[sat.id]}
                  <span>{sat.short}</span>
                </motion.button>
              );
            })}

            {/* Interactive Developer Character */}
            <DeveloperCharacter
              mode="hero"
              activeTargetAngle={hoveredSatellite ? hoveredSatellite.orbitAngle : null}
              onInteract={() =>
                triggerCompanion('wave', 'Hey! Move your pointer or scroll to explore.')
              }
              className="cursor-pointer"
            />

            {/* Subtle Character Caption Pill */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85 }}
              className="glass-panel absolute -bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border-slate-700/60 px-3.5 py-1.5 text-[11px] text-slate-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38BDF8]" />
              <span className="font-mono">
                {hoveredSatellite
                  ? `Linked: ${hoveredSatellite.label}`
                  : 'Interactive Companion · Move cursor or tap'}
              </span>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Elegant Scroll Exploration Cue */}
      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        onMouseEnter={() => setCursor('button', 'Scroll')}
        onMouseLeave={resetCursor}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.05 }}
        aria-label="Scroll to About section"
        className="group absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-slate-400 transition-colors hover:text-sky-300"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.28em]">Scroll to Explore</span>
        <div className="flex h-8 w-5 items-start justify-center rounded-full border border-slate-700 p-1 transition-colors group-hover:border-sky-400/60">
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 10, 0], opacity: [0.9, 0.3, 0.9] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
            className="h-2 w-1 rounded-full bg-sky-400"
          />
        </div>
      </motion.button>
    </section>
  );
};
