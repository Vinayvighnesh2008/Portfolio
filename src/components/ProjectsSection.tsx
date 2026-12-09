import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
import { useExperience } from '../context/useExperience';
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisual';
import { RevealBlock, SplitTextReveal } from './RevealText';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onSelect }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { isTouchDevice, prefersReducedMotion, setCursor, resetCursor, triggerCompanion, resetCompanion } =
    useExperience();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 260, damping: 24 });
  const springRotateY = useSpring(rotateY, { stiffness: 260, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice || prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateY.set((px - 0.5) * 10);
    rotateX.set((0.5 - py) * 10);

    // Update GPU radial spotlight position on card without React state renders
    cardRef.current.style.setProperty('--card-x', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--card-y', `${e.clientY - rect.top}px`);
  };

  const handleMouseEnter = () => {
    setCursor('card', 'Inspect');
    triggerCompanion('excited', `Previewing ${project.title}`);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    resetCursor();
    resetCompanion();
  };

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.48, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        role="button"
        tabIndex={0}
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
        style={
          prefersReducedMotion || isTouchDevice
            ? undefined
            : {
                rotateX: springRotateX,
                rotateY: springRotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="glass-panel group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-800/80 transition-colors duration-300 hover:border-sky-400/50 will-change-transform"
      >
        {/* Pointer-responsive surface spotlight */}
        {!isTouchDevice && !prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(380px circle at var(--card-x, 50%) var(--card-y, 50%), rgba(56, 189, 248, 0.14), rgba(139, 92, 246, 0.06) 42%, transparent 72%)',
            }}
          />
        )}

        {/* Animated Gradient Border Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-sky-400/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Visual Product Stage */}
        <div className="relative h-48 w-full overflow-hidden border-b border-slate-800/70">
          <ProjectVisual project={project} className="h-full w-full" />

          {/* Category & Year Badges */}
          <div className="absolute left-4 top-4 z-20 flex items-center gap-2">
            <span className="rounded-full border border-slate-700/70 bg-slate-950/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-sky-300 backdrop-blur-md">
              {project.category}
            </span>
          </div>
          <span className="absolute right-4 top-4 z-20 rounded-full border border-slate-700/60 bg-slate-950/70 px-2.5 py-1 font-mono text-[10px] text-slate-300 backdrop-blur-md">
            {project.year}
          </span>
        </div>

        {/* Card Body */}
        <div className="relative z-10 flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-sky-200">
                {project.title}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-sky-300/80">{project.subtitle}</p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-400 transition-all duration-300 group-hover:border-sky-400/50 group-hover:bg-sky-500/15 group-hover:text-sky-200">
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.description}</p>

          {/* Metrics Strip */}
          <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-slate-800/80 bg-[#040814]/80 p-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="text-center">
                <p className="font-display text-sm font-bold text-slate-100">{metric.value}</p>
                <p className="text-[10px] text-slate-400">{metric.label}</p>
              </div>
            ))}
          </div>

          {/* Interactive Tech Stack Pills */}
          <div className="mt-5 flex flex-wrap gap-1.5 pt-1">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors group-hover:border-sky-400/30 group-hover:text-sky-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
};

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const { setCursor, resetCursor, triggerCompanion } = useExperience();

  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <RevealBlock>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-sky-400">
              <Layers className="h-3.5 w-3.5" />
              03 // Featured Work
            </span>
          </RevealBlock>
          <SplitTextReveal
            text="Selected systems built like flagship products."
            className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          />
        </div>

        {/* Animated Category Filters */}
        <RevealBlock>
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="glass-panel inline-flex flex-wrap gap-1 rounded-2xl p-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    triggerCompanion('curious', `Filtered: ${category}`);
                  }}
                  onMouseEnter={() => setCursor('button')}
                  onMouseLeave={resetCursor}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl border border-sky-400/35 bg-gradient-to-r from-sky-500/20 to-violet-500/20 shadow-[0_0_20px_rgba(56,189,248,0.2)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </RevealBlock>
      </div>

      {/* 3D Interactive Project Grid */}
      <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={(proj) => setActiveProject(proj)}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project Detail Modal */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
};
