import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { useExperience } from '../context/useExperience';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

export const Footer: React.FC = () => {
  const { prefersReducedMotion } = useExperience();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-slate-800/70 bg-[#030611]/90 px-4 py-10 backdrop-blur-md sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 font-display text-xs font-bold text-sky-300">
            {PROFILE.monogram}
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-slate-100">{PROFILE.name}</p>
            <p className="font-mono text-[11px] text-slate-500">
              Crafted with React, Tailwind &amp; Framer Motion
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {[
            { icon: GitHubIcon, href: PROFILE.github, label: 'GitHub' },
            { icon: LinkedInIcon, href: PROFILE.linkedin, label: 'LinkedIn' },
            { icon: Mail, href: `mailto:${PROFILE.email}`, label: 'Email' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <MagneticButton
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                ariaLabel={item.label}
                cursorLabel={item.label}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-400 transition-colors hover:border-sky-400/50 hover:text-sky-300"
              >
                <Icon className="h-4 w-4" />
              </MagneticButton>
            );
          })}

          <MagneticButton
            onClick={scrollToTop}
            ariaLabel="Back to top"
            cursorLabel="Top"
            companionMood="wave"
            companionLabel="Returning to launchpad!"
            className="ml-2 flex h-9 items-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-500/10 px-3.5 text-xs font-semibold text-sky-200 hover:border-sky-400/60"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
};
