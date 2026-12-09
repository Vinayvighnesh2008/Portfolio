import React from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Bespoke product-showcase SVG scenes for each project so previews remain
 * ultra-crisp at any DPI and animate cleanly without external asset lag.
 */
export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project, className = '' }) => {
  const { visualTheme, accent, secondaryAccent } = project;

  return (
    <div
      className={`relative overflow-hidden bg-[#050917] ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 22% 20%, ${accent}24, transparent 58%), radial-gradient(circle at 82% 80%, ${secondaryAccent}24, transparent 55%)`,
      }}
    >
      {/* Subtle Grid */}
      <div className="bg-studio-grid absolute inset-0 opacity-60" />

      <svg
        viewBox="0 0 440 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
      >
        {visualTheme === 'spatial' && (
          <g>
            <path d="M90 120C140 60 220 75 265 118C305 155 340 125 365 88" stroke={accent} strokeWidth="2" strokeDasharray="5 5" strokeOpacity="0.65" />
            <path d="M120 175C175 155 215 110 280 125" stroke={secondaryAccent} strokeWidth="1.8" strokeOpacity="0.65" />
            <rect x="48" y="88" width="96" height="58" rx="12" fill="#0B1328" stroke={accent} strokeOpacity="0.7" />
            <rect x="60" y="102" width="54" height="7" rx="3.5" fill={accent} fillOpacity="0.7" />
            <rect x="60" y="116" width="72" height="5" rx="2.5" fill="#64748B" fillOpacity="0.6" />
            <rect x="206" y="54" width="114" height="66" rx="14" fill="#0E1730" stroke={secondaryAccent} strokeOpacity="0.75" />
            <circle cx="228" cy="76" r="8" fill={secondaryAccent} fillOpacity="0.45" />
            <rect x="244" y="72" width="58" height="7" rx="3.5" fill="#E2E8F0" fillOpacity="0.8" />
            <rect x="220" y="96" width="84" height="5" rx="2.5" fill="#64748B" fillOpacity="0.6" />
            <rect x="282" y="140" width="110" height="62" rx="12" fill="#0B1328" stroke={accent} strokeOpacity="0.55" />
            <rect x="296" y="156" width="64" height="7" rx="3.5" fill={accent} fillOpacity="0.75" />
            <rect x="296" y="170" width="78" height="5" rx="2.5" fill="#64748B" fillOpacity="0.55" />
          </g>
        )}

        {visualTheme === 'neural' && (
          <g>
            {[75, 120, 165].map((y1) =>
              [65, 120, 175].map((y2) => (
                <line
                  key={`${y1}-${y2}`}
                  x1="120"
                  y1={y1}
                  x2="220"
                  y2={y2}
                  stroke={accent}
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                />
              ))
            )}
            {[65, 120, 175].map((y2) =>
              [90, 150].map((y3) => (
                <line
                  key={`b-${y2}-${y3}`}
                  x1="220"
                  y1={y2}
                  x2="325"
                  y2={y3}
                  stroke={secondaryAccent}
                  strokeOpacity="0.35"
                  strokeWidth="1.4"
                />
              ))
            )}
            {[75, 120, 165].map((y) => (
              <circle key={`l-${y}`} cx="120" cy={y} r="10" fill="#0F172A" stroke={accent} strokeWidth="2" />
            ))}
            {[65, 120, 175].map((y) => (
              <circle key={`m-${y}`} cx="220" cy={y} r="12" fill="#0F172A" stroke={secondaryAccent} strokeWidth="2" />
            ))}
            {[90, 150].map((y) => (
              <circle key={`r-${y}`} cx="325" cy={y} r="13" fill="#0F172A" stroke={accent} strokeWidth="2.2" />
            ))}
          </g>
        )}

        {visualTheme === 'compiler' && (
          <g>
            <rect x="64" y="42" width="312" height="156" rx="16" fill="#091024" stroke="#334155" strokeWidth="1.4" />
            <circle cx="88" cy="64" r="4.5" fill="#F43F5E" fillOpacity="0.7" />
            <circle cx="104" cy="64" r="4.5" fill="#FBBF24" fillOpacity="0.7" />
            <circle cx="120" cy="64" r="4.5" fill="#34D399" fillOpacity="0.7" />
            <rect x="86" y="88" width="120" height="9" rx="4.5" fill={accent} fillOpacity="0.8" />
            <rect x="104" y="108" width="196" height="8" rx="4" fill={secondaryAccent} fillOpacity="0.55" />
            <rect x="104" y="126" width="164" height="8" rx="4" fill="#94A3B8" fillOpacity="0.45" />
            <rect x="86" y="144" width="142" height="8" rx="4" fill={accent} fillOpacity="0.5" />
            <rect x="292" y="96" width="60" height="60" rx="14" fill={accent} fillOpacity="0.14" stroke={accent} strokeOpacity="0.7" />
            <path d="M312 126L320 134L334 118" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {visualTheme === 'telemetry' && (
          <g>
            <rect x="52" y="48" width="336" height="144" rx="16" fill="#091024" stroke="#1E293B" strokeWidth="1.5" />
            <path
              d="M72 152L118 134L154 142L198 92L242 114L286 76L334 98L368 68"
              stroke={accent}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M72 168L118 158L154 162L198 128L242 140L286 112L334 128L368 106"
              stroke={secondaryAccent}
              strokeWidth="2"
              strokeOpacity="0.6"
              strokeLinecap="round"
            />
            <circle cx="198" cy="92" r="5" fill={accent} />
            <circle cx="286" cy="76" r="5" fill={accent} />
            <circle cx="368" cy="68" r="5" fill="#E0F2FE" />
          </g>
        )}

        {visualTheme === 'audio' && (
          <g>
            {Array.from({ length: 18 }, (_, i) => {
              const barH = [26, 48, 72, 42, 92, 118, 64, 134, 96, 54, 126, 84, 48, 102, 68, 44, 78, 34][i];
              const x = 68 + i * 17.5;
              const y = 120 - barH / 2;
              return (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width="9"
                  height={barH}
                  rx="4.5"
                  fill={i % 2 === 0 ? accent : secondaryAccent}
                  fillOpacity={0.78}
                />
              );
            })}
          </g>
        )}

        {visualTheme === 'commerce' && (
          <g>
            <rect x="60" y="54" width="150" height="132" rx="14" fill="#0B1328" stroke={accent} strokeOpacity="0.65" />
            <rect x="230" y="54" width="150" height="132" rx="14" fill="#0B1328" stroke={secondaryAccent} strokeOpacity="0.65" />
            <rect x="78" y="76" width="90" height="10" rx="5" fill={accent} fillOpacity="0.7" />
            <rect x="78" y="98" width="114" height="58" rx="8" fill="#131F3E" />
            <rect x="248" y="76" width="90" height="10" rx="5" fill={secondaryAccent} fillOpacity="0.7" />
            <rect x="248" y="98" width="114" height="58" rx="8" fill="#131F3E" />
            <path d="M210 120H230" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="3 3" />
          </g>
        )}
      </svg>
    </div>
  );
};
