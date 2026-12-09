import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { useExperience } from '../context/useExperience';
import { SKILL_CATEGORIES, SKILLS } from '../data/portfolioData';
import { RevealBlock, SplitTextReveal } from './RevealText';

type CategoryId = (typeof SKILL_CATEGORIES)[number]['id'];

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('frontend');
  const { prefersReducedMotion, setCursor, resetCursor, triggerCompanion, resetCompanion } =
    useExperience();

  const filteredSkills = SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <RevealBlock>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-violet-400">
              <Cpu className="h-3.5 w-3.5" />
              02 // Technical Capabilities
            </span>
          </RevealBlock>
          <SplitTextReveal
            text="Interactive stack tuned for speed and craft."
            className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          />
        </div>

        {/* Category Filter Tabs */}
        <RevealBlock>
          <div
            role="tablist"
            aria-label="Skill categories"
            className="glass-panel inline-flex flex-wrap gap-1 rounded-2xl p-1.5"
          >
            {SKILL_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    triggerCompanion('focused', `Viewing ${cat.label}`);
                  }}
                  onMouseEnter={() => setCursor('button')}
                  onMouseLeave={resetCursor}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                    isSelected ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl border border-sky-400/35 bg-gradient-to-r from-sky-500/20 to-violet-500/20 shadow-[0_0_20px_rgba(56,189,248,0.2)]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </RevealBlock>
      </div>

      {/* Interactive Skill Cards Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: idx * 0.05 }}
              whileHover={prefersReducedMotion ? undefined : { y: -5, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onMouseEnter={() => {
                setCursor('card', `${skill.level}%`);
                triggerCompanion('curious', `${skill.name}: ${skill.tagline}`);
              }}
              onMouseLeave={() => {
                resetCursor();
                resetCompanion();
              }}
              className="glass-panel glass-panel-hover group relative overflow-hidden rounded-2xl p-5"
            >
              {/* Subtle top accent glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-45"
                style={{ backgroundColor: skill.accent }}
              />

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90 font-mono text-xs font-bold transition-transform duration-300 group-hover:scale-110"
                    style={{
                      color: skill.accent,
                      boxShadow: `0 0 18px ${skill.accent}22`,
                    }}
                  >
                    {skill.name.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-slate-400">{skill.tagline}</p>
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-sky-300">{skill.level}%</span>
              </div>

              {/* Animated Proficiency Track */}
              <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: skill.level / 100 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 0.85, delay: 0.1 + idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    originX: 0,
                    background: `linear-gradient(90deg, ${skill.accent}, #8B5CF6)`,
                  }}
                  className="h-full w-full rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
