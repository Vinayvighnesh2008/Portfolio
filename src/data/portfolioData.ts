export type SectionId =
  | 'hero'
  | 'about'
  | 'skills'
  | 'projects'
  | 'achievements'
  | 'education'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  companionCue: string;
}

export interface TechSatellite {
  id: string;
  label: string;
  short: string;
  accent: string;
  orbitAngle: number;
  orbitRadius: number;
  speed: number;
}

export interface SkillItem {
  name: string;
  level: number;
  tagline: string;
  category: 'frontend' | 'backend' | 'ai' | 'cloud';
  accent: string;
}

export type ProjectCategory = 'All' | 'Interactive Web' | 'AI & Systems' | 'Developer Tools';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  accent: string;
  secondaryAccent: string;
  description: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  tech: string[];
  liveUrl: string;
  repoUrl: string;
  visualTheme: 'neural' | 'spatial' | 'compiler' | 'telemetry' | 'audio' | 'commerce';
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  metricValue: number;
  metricSuffix: string;
  metricLabel: string;
  description: string;
  highlight: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  grade: string;
  summary: string;
  coursework: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home', companionCue: 'System online — welcome' },
  { id: 'about', label: 'About', companionCue: 'Exploring engineering profile' },
  { id: 'skills', label: 'Skills', companionCue: 'Inspecting core tech stack' },
  { id: 'projects', label: 'Projects', companionCue: 'Showcasing interactive builds' },
  { id: 'achievements', label: 'Milestones', companionCue: 'Scanning key achievements' },
  { id: 'education', label: 'Education', companionCue: 'Reviewing academic foundation' },
  { id: 'contact', label: 'Contact', companionCue: 'Ready to collaborate' },
];

export const PROFILE = {
  name: 'Vinay Vighnesh S',
  shortName: 'Vinay',
  monogram: 'V-01',
  role: 'Creative Frontend & Full-Stack Systems Engineer',
  availability: 'Available for Select Projects & Roles',
  location: 'Bengaluru, India',
  email: 'vinay.vighnesh@example.dev',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  x: 'https://x.com',
  heroRoles: [
    'Interactive Web Architect',
    'Motion & UI Systems Engineer',
    'AI-Native Product Builder',
    'Full-Stack TypeScript Craftsman',
  ],
  heroSummary:
    'Designing and engineering expressive digital products where sub-frame motion physics, resilient architecture, and intelligent interfaces converge into unforgettable web experiences.',
};

export const HERO_SATELLITES: TechSatellite[] = [
  { id: 'react', label: 'React 19', short: 'React', accent: '#38BDF8', orbitAngle: -32, orbitRadius: 185, speed: 1 },
  { id: 'motion', label: 'Framer Motion', short: 'Motion', accent: '#A78BFA', orbitAngle: 28, orbitRadius: 205, speed: 1.2 },
  { id: 'ts', label: 'TypeScript', short: 'TS', accent: '#60A5FA', orbitAngle: 145, orbitRadius: 190, speed: 0.9 },
  { id: 'ai', label: 'AI Systems', short: 'AI/LLM', accent: '#C084FC', orbitAngle: 205, orbitRadius: 200, speed: 1.1 },
  { id: 'webgl', label: 'Shaders & 3D', short: '3D/GPU', accent: '#22D3EE', orbitAngle: -145, orbitRadius: 175, speed: 1.3 },
];

export const ABOUT_HIGHLIGHTS = [
  {
    label: 'Motion Architecture',
    value: '60 FPS',
    detail: 'GPU-composited physics & zero-jank interaction systems',
  },
  {
    label: 'Shipped Products',
    value: '24+',
    detail: 'Production web apps, design systems & AI tools',
  },
  {
    label: 'Core Focus',
    value: 'UI + AI',
    detail: 'Bridging tactile interfaces with intelligent backends',
  },
];

export const ABOUT_PILLARS = [
  {
    title: 'Choreographed Precision',
    description:
      'Every transition carries physical weight and spatial intent — guiding attention without delaying interaction.',
  },
  {
    title: 'Systems-First Craft',
    description:
      'Composable component primitives, strict TypeScript contracts, and scalable design tokens from day zero.',
  },
  {
    title: 'Accessible by Default',
    description:
      'Fluid across desktop pointers, trackpads, touch screens, and prefers-reduced-motion accessibility modes.',
  },
];

export const SKILL_CATEGORIES = [
  { id: 'frontend', label: 'Frontend & Motion' },
  { id: 'backend', label: 'Backend & Systems' },
  { id: 'ai', label: 'AI & Interactive 3D' },
  { id: 'cloud', label: 'Cloud & Tooling' },
] as const;

export const SKILLS: SkillItem[] = [
  { name: 'React & Next.js', level: 96, tagline: 'Concurrent rendering, RSC & custom hooks', category: 'frontend', accent: '#38BDF8' },
  { name: 'TypeScript', level: 95, tagline: 'End-to-end type safety & ergonomic APIs', category: 'frontend', accent: '#60A5FA' },
  { name: 'Framer Motion', level: 94, tagline: 'Spring physics, scroll-linked & layout choreography', category: 'frontend', accent: '#A78BFA' },
  { name: 'Tailwind CSS', level: 96, tagline: 'Tokenized design systems & fluid responsive grids', category: 'frontend', accent: '#22D3EE' },
  { name: 'CSS Architecture', level: 92, tagline: 'GPU layers, 3D perspective & custom shaders', category: 'frontend', accent: '#818CF8' },
  { name: 'Accessibility & Perf', level: 90, tagline: 'Core Web Vitals, ARIA & reduced-motion craft', category: 'frontend', accent: '#34D399' },

  { name: 'Node.js & Bun', level: 91, tagline: 'Event-driven APIs & streaming runtimes', category: 'backend', accent: '#34D399' },
  { name: 'PostgreSQL & Redis', level: 87, tagline: 'Relational modeling, caching & pub/sub', category: 'backend', accent: '#38BDF8' },
  { name: 'GraphQL & tRPC', level: 88, tagline: 'Typed schemas & low-latency data graphs', category: 'backend', accent: '#F472B6' },
  { name: 'WebSockets & Realtime', level: 89, tagline: 'Multiplayer sync & CRDT collaboration', category: 'backend', accent: '#A78BFA' },

  { name: 'LLM Orchestration', level: 90, tagline: 'Streaming tool-use, RAG & agentic UIs', category: 'ai', accent: '#C084FC' },
  { name: 'Three.js / WebGL', level: 84, tagline: 'Custom GLSL lighting & interactive scenes', category: 'ai', accent: '#38BDF8' },
  { name: 'Canvas 2D & Physics', level: 92, tagline: 'Particle fields, fluid dynamics & 60fps loops', category: 'ai', accent: '#22D3EE' },
  { name: 'Python & FastAPI', level: 86, tagline: 'ML inference services & async pipelines', category: 'ai', accent: '#FBBF24' },

  { name: 'Vite & Build Systems', level: 93, tagline: 'Bundle splitting, tree-shaking & HMR tuning', category: 'cloud', accent: '#A78BFA' },
  { name: 'Docker & Edge Cloud', level: 85, tagline: 'Containers, Vercel Edge & Cloudflare Workers', category: 'cloud', accent: '#38BDF8' },
  { name: 'CI/CD & Testing', level: 88, tagline: 'Playwright E2E, Vitest & automated pipelines', category: 'cloud', accent: '#34D399' },
  { name: 'Figma to Code', level: 92, tagline: 'Micro-interaction prototyping & token sync', category: 'cloud', accent: '#F472B6' },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Interactive Web',
  'AI & Systems',
  'Developer Tools',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aether-studio',
    title: 'Aether Canvas OS',
    subtitle: 'Spatial AI Workspace & Infinite Node Canvas',
    category: 'Interactive Web',
    year: '2026',
    accent: '#38BDF8',
    secondaryAccent: '#8B5CF6',
    description:
      'A multiplayer spatial workspace combining infinite pan-zoom canvas rendering with real-time AI synthesis nodes and fluid spring choreography.',
    challenge:
      'Rendering 1,500+ interactive glass nodes and animated bezier connections simultaneously without dropping frames on trackpads.',
    solution:
      'Built a quadtree-culled hybrid Canvas + DOM viewport layer with GPU transform batching and WebSocket delta compression.',
    metrics: [
      { label: 'Frame Budget', value: '60 FPS' },
      { label: 'Sync Latency', value: '18 ms' },
      { label: 'Active Workspaces', value: '12K+' },
    ],
    tech: ['React 19', 'TypeScript', 'Framer Motion', 'Canvas 2D', 'WebSockets'],
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
    visualTheme: 'spatial',
  },
  {
    id: 'synapse-core',
    title: 'Synapse Neural Router',
    subtitle: 'Adaptive Multi-Model Inference & Telemetry Engine',
    category: 'AI & Systems',
    year: '2026',
    accent: '#A78BFA',
    secondaryAccent: '#38BDF8',
    description:
      'Intelligent routing layer that dynamically dispatches LLM prompts across latency, cost, and reasoning tiers with live token streaming.',
    challenge:
      'Preventing cascading timeouts and cold-start spikes when orchestrating streaming responses across multiple model providers.',
    solution:
      'Implemented speculative hedging, semantic response caching in Redis, and a live WebGL-style observability HUD.',
    metrics: [
      { label: 'Cost Reduction', value: '42%' },
      { label: 'P95 TTFT', value: '210 ms' },
      { label: 'Uptime SLA', value: '99.98%' },
    ],
    tech: ['TypeScript', 'Node.js', 'Redis', 'FastAPI', 'Streaming SSE'],
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
    visualTheme: 'neural',
  },
  {
    id: 'kinetix-ui',
    title: 'Kinetix Motion Kit',
    subtitle: 'Physics-Driven React Micro-Interaction Primitives',
    category: 'Developer Tools',
    year: '2025',
    accent: '#22D3EE',
    secondaryAccent: '#818CF8',
    description:
      'Zero-bloat library of magnetic buttons, 3D tilt containers, scroll-linked timelines, and accessible reduced-motion hooks for React.',
    challenge:
      'Eliminating React re-render cascades during high-frequency pointer tracking and scroll scrubbing.',
    solution:
      'Engineered pure MotionValue pipelines that drive CSS transforms directly on the compositor thread with automatic touch fallback.',
    metrics: [
      { label: 'Gzipped Size', value: '6.4 KB' },
      { label: 'GitHub Stars', value: '1.8K' },
      { label: 'Zero Rerenders', value: '100%' },
    ],
    tech: ['React', 'Framer Motion', 'TypeScript', 'Tailwind CSS', 'Vitest'],
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
    visualTheme: 'compiler',
  },
  {
    id: 'pulse-telemetry',
    title: 'Pulse Edge Observatory',
    subtitle: 'Real-Time Distributed Systems Visual Debugger',
    category: 'AI & Systems',
    year: '2025',
    accent: '#60A5FA',
    secondaryAccent: '#C084FC',
    description:
      'High-density telemetry cockpit visualizing distributed microservice traces, anomaly heatmaps, and AI root-cause summaries in real time.',
    challenge:
      'Displaying tens of thousands of streaming span events without overwhelming operators or locking the main UI thread.',
    solution:
      'Offloaded trace aggregation to a Web Worker ring buffer and rendered interactive flamegraphs via hardware-accelerated canvas.',
    metrics: [
      { label: 'Events / Sec', value: '50K+' },
      { label: 'MTTR Drop', value: '-58%' },
      { label: 'Worker Offload', value: '94%' },
    ],
    tech: ['React', 'Web Workers', 'Canvas 2D', 'PostgreSQL', 'Tailwind CSS'],
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
    visualTheme: 'telemetry',
  },
  {
    id: 'sonic-prism',
    title: 'SonicPrism Synthesizer',
    subtitle: 'Browser-Native Spatial Audio & Shader Studio',
    category: 'Interactive Web',
    year: '2025',
    accent: '#C084FC',
    secondaryAccent: '#22D3EE',
    description:
      'Interactive generative soundscape playground pairing Web Audio API granular synthesis with reactive geometric light fields.',
    challenge:
      'Synchronizing sub-millisecond audio FFT frequency bins seamlessly with smooth visual particle choreography.',
    solution:
      'Unified an AudioWorklet analysis loop with spring-interpolated visual uniforms for tactile, instrument-grade responsiveness.',
    metrics: [
      { label: 'Audio Latency', value: '< 8 ms' },
      { label: 'Visual Modes', value: '8' },
      { label: 'Preset Share', value: 'URL State' },
    ],
    tech: ['Web Audio API', 'TypeScript', 'React', 'Canvas', 'CSS 3D'],
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
    visualTheme: 'audio',
  },
  {
    id: 'orbit-deploy',
    title: 'Orbit CLI & Preview Grid',
    subtitle: 'Instant Ephemeral Branch Previews & Visual Diffs',
    category: 'Developer Tools',
    year: '2024',
    accent: '#38BDF8',
    secondaryAccent: '#34D399',
    description:
      'Developer workflow suite that spins up isolated edge preview environments per commit with automated visual regression snapshots.',
    challenge:
      'Giving frontend teams fast visual confidence across desktop and mobile viewports before merging pull requests.',
    solution:
      'Combined Cloudflare Workers edge routing with headless Playwright diffing and an interactive side-by-side review overlay.',
    metrics: [
      { label: 'Preview Boot', value: '4.2 s' },
      { label: 'Catch Rate', value: '97%' },
      { label: 'PR Velocity', value: '2.4x' },
    ],
    tech: ['Node.js', 'Playwright', 'Cloudflare', 'Docker', 'React'],
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
    visualTheme: 'commerce',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    title: 'Production Systems & UI Platforms Shipped',
    organization: 'Independent & Studio Collaborations',
    date: '2022 – 2026',
    metricValue: 24,
    metricSuffix: '+',
    metricLabel: 'Live Launches',
    description:
      'Architected and delivered interactive web applications, design systems, and AI-powered SaaS products with consistent sub-second loads.',
    highlight: 'Featured Craft',
  },
  {
    id: 'ach-2',
    title: 'National Full-Stack & AI Hackathon Winner',
    organization: 'DevSpark Global Summit',
    date: '2025',
    metricValue: 1,
    metricSuffix: 'st',
    metricLabel: 'Out of 450+ Teams',
    description:
      'Led frontend architecture and real-time visualization for an autonomous incident-response cockpit built in 36 hours.',
    highlight: 'Grand Prize',
  },
  {
    id: 'ach-3',
    title: 'Open-Source Motion & UI Contributions',
    organization: 'Community Ecosystem',
    date: '2024 – 2026',
    metricValue: 1800,
    metricSuffix: '+',
    metricLabel: 'Developer Stars',
    description:
      'Published lightweight React animation primitives, pointer spotlight hooks, and accessible component patterns used by frontend teams.',
    highlight: 'Open Source',
  },
  {
    id: 'ach-4',
    title: 'Lighthouse Performance & Accessibility Benchmark',
    organization: 'Production Web Audits',
    date: '2025',
    metricValue: 99,
    metricSuffix: '%',
    metricLabel: 'Core Web Vitals',
    description:
      'Engineered motion-rich interfaces that consistently hit 99+ Performance and Accessibility scores without sacrificing visual depth.',
    highlight: 'Engineering Bar',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'B.E. / B.Tech in Computer Science & Engineering',
    institution: 'Institute of Technology & Engineering',
    period: '2021 – 2025',
    location: 'India',
    grade: 'First Class with Distinction · 9.1 CGPA',
    summary:
      'Focused on human-computer interaction, distributed systems, computer graphics, and applied machine learning.',
    coursework: [
      'Human-Computer Interaction',
      'Computer Graphics',
      'Distributed Systems',
      'Algorithms & Data Structures',
      'Applied Machine Learning',
    ],
  },
  {
    id: 'edu-2',
    degree: 'Interactive Systems & Creative Computing Specialization',
    institution: 'Independent Studio Research & Labs',
    period: '2023 – Present',
    location: 'Continuous',
    grade: 'Capstone Distinction',
    summary:
      'Deep practical study in WebGL shaders, physics-based UI choreography, design engineering, and AI-native product UX.',
    coursework: [
      'GLSL & Lighting',
      'Spring Motion Physics',
      'Design Systems Architecture',
      'Edge Runtime Engineering',
    ],
  },
];
