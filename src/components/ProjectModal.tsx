import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Sparkles, X } from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import { useExperience } from '../context/useExperience';
import type { ProjectItem } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { prefersReducedMotion, resetCursor, triggerCompanion } = useExperience();

  useEffect(() => {
    if (!project) return;
    triggerCompanion('focused', `Deep-diving ${project.title}`);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      resetCursor();
    };
  }, [project, onClose, resetCursor, triggerCompanion]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.26 }}
          onClick={onClose}
          className="fixed inset-0 z-[105] flex items-center justify-center bg-[#02050f]/80 p-4 backdrop-blur-xl sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            key={project.id}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.92, y: 24 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: 18 }
            }
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border-sky-400/25 shadow-[0_30px_90px_rgba(2,6,23,0.95)]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/70 bg-slate-950/80 text-slate-300 backdrop-blur-md transition-colors hover:border-sky-400/60 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Top Hero Visual */}
            <div className="relative h-56 w-full overflow-hidden border-b border-slate-800/80 sm:h-64">
              <ProjectVisual project={project} className="h-full w-full" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070b19] via-[#070b19]/60 to-transparent p-6 pt-16">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-0.5 font-mono text-[11px] uppercase tracking-wider text-sky-200">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{project.year}</span>
                </div>
                <h3
                  id="modal-project-title"
                  className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="text-sm text-sky-300/90">{project.subtitle}</p>
              </div>
            </div>

            {/* Detail Body */}
            <div className="space-y-6 p-6 sm:p-8">
              <p className="text-base leading-relaxed text-slate-300">{project.description}</p>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-slate-800/90 bg-slate-950/70 p-4 text-center"
                  >
                    <p className="font-display text-lg font-bold text-gradient-studio sm:text-xl">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{metric.label}</p>
                  </div>
                ))}
              </div>

              {/* Challenge & Solution */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-5">
                  <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-violet-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    Engineering Challenge
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {project.challenge}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-5">
                  <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    Architectural Solution
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-xl border border-slate-700/70 bg-slate-900/80 px-3 py-1.5 font-mono text-xs text-sky-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
                <MagneticButton
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  cursorLabel="Launch"
                  className="rounded-xl bg-gradient-to-r from-sky-400 to-violet-500 px-5 py-2.5 text-sm font-semibold text-slate-950"
                >
                  <span className="flex items-center gap-2">
                    Live Showcase
                    <ExternalLink className="h-4 w-4" />
                  </span>
                </MagneticButton>

                <MagneticButton
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  cursorLabel="Code"
                  className="rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-sky-400/50"
                >
                  <span className="flex items-center gap-2">
                    Source Code
                    <GitHubIcon className="h-4 w-4" />
                  </span>
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
