import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { useExperience, type CompanionMood } from '../context/useExperience';

interface DeveloperCharacterProps {
  mode?: 'hero' | 'dock';
  activeTargetAngle?: number | null;
  moodOverride?: CompanionMood;
  onInteract?: () => void;
  className?: string;
}

/**
 * Signature 3D-style interactive developer companion ("V-01").
 * Tracks cursor with zero React re-renders via MotionValues, blinks naturally,
 * breathes organically, and reacts to hovers, clicks, and hovered tech nodes.
 */
export const DeveloperCharacter: React.FC<DeveloperCharacterProps> = ({
  mode = 'hero',
  activeTargetAngle = null,
  moodOverride,
  onInteract,
  className = '',
}) => {
  const { normalizedX, normalizedY, prefersReducedMotion, companionReaction } = useExperience();
  const [isBlinking, setIsBlinking] = useState(false);
  const [tapPulse, setTapPulse] = useState(0);

  const mood: CompanionMood = moodOverride ?? companionReaction.mood;

  // Natural randomized blink cycle
  useEffect(() => {
    if (prefersReducedMotion) return;
    let timeoutId = 0;

    const scheduleBlink = () => {
      const delay = 2600 + Math.random() * 2600;
      timeoutId = window.setTimeout(() => {
        setIsBlinking(true);
        window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 145);
      }, delay);
    };

    scheduleBlink();
    return () => window.clearTimeout(timeoutId);
  }, [prefersReducedMotion]);

  // Smooth spring transforms driven directly by pointer MotionValues
  const headRotateYRaw = useTransform(normalizedX, [-1, 1], [-16, 16]);
  const headRotateXRaw = useTransform(normalizedY, [-1, 1], [12, -12]);
  const bodyRotateYRaw = useTransform(normalizedX, [-1, 1], [-7, 7]);
  const bodyRotateXRaw = useTransform(normalizedY, [-1, 1], [5, -5]);

  const pupilXRaw = useTransform(normalizedX, [-1, 1], [-4.2, 4.2]);
  const pupilYRaw = useTransform(normalizedY, [-1, 1], [-3.2, 3.2]);
  const visorGlintXRaw = useTransform(normalizedX, [-1, 1], [-12, 12]);

  const springConfig = { stiffness: 190, damping: 20, mass: 0.55 };
  const headRotateY = useSpring(headRotateYRaw, springConfig);
  const headRotateX = useSpring(headRotateXRaw, springConfig);
  const bodyRotateY = useSpring(bodyRotateYRaw, { stiffness: 120, damping: 22 });
  const bodyRotateX = useSpring(bodyRotateXRaw, { stiffness: 120, damping: 22 });
  const pupilX = useSpring(pupilXRaw, { stiffness: 320, damping: 24 });
  const pupilY = useSpring(pupilYRaw, { stiffness: 320, damping: 24 });
  const visorGlintX = useSpring(visorGlintXRaw, { stiffness: 160, damping: 24 });

  const isHero = mode === 'hero';
  const accentGlow =
    mood === 'excited'
      ? '#22D3EE'
      : mood === 'focused'
        ? '#A78BFA'
        : mood === 'curious'
          ? '#38BDF8'
          : '#38BDF8';

  const handleTap = () => {
    setTapPulse((n) => n + 1);
    onInteract?.();
  };

  return (
    <motion.div
      onClick={handleTap}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      style={{ perspective: 950 }}
      className={`relative select-none ${isHero ? 'h-[320px] w-[300px] sm:h-[360px] sm:w-[340px]' : 'h-[124px] w-[116px]'} ${className}`}
      role="img"
      aria-label="Interactive animated 3D-style developer companion character"
    >
      {/* Dynamic Atmospheric Aura behind character */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: mood === 'excited' ? [1, 1.12, 1] : [1, 1.05, 1],
                opacity: mood === 'excited' ? [0.45, 0.72, 0.45] : [0.35, 0.5, 0.35],
              }
        }
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-4 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(139,92,246,0.2) 52%, transparent 76%)',
        }}
      />

      {/* Interactive energy beam toward hovered hero satellite */}
      {isHero && activeTargetAngle !== null && !prefersReducedMotion && (
        <motion.div
          initial={{ opacity: 0, scaleX: 0.3 }}
          animate={{ opacity: 0.75, scaleX: 1 }}
          exit={{ opacity: 0 }}
          style={{
            rotate: `${activeTargetAngle}deg`,
            transformOrigin: 'left center',
          }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[2px] w-36 bg-gradient-to-r from-sky-400 via-violet-400 to-transparent blur-[0.5px]"
        />
      )}

      {/* 3D Torso & Base Rig */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: bodyRotateX,
                rotateY: bodyRotateY,
                transformStyle: 'preserve-3d',
              }
        }
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [0, -7, 0],
              }
        }
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative h-full w-full will-change-transform"
      >
        <svg
          viewBox="0 0 320 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full drop-shadow-[0_24px_38px_rgba(2,6,23,0.85)]"
        >
          <defs>
            <linearGradient id="jacketGrad" x1="60" y1="165" x2="260" y2="330" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="50%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#060B19" />
            </linearGradient>
            <linearGradient id="rimLight" x1="70" y1="170" x2="255" y2="270" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#818CF8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="skinShade" x1="115" y1="65" x2="205" y2="175" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="65%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
            <linearGradient id="hairGrad" x1="100" y1="35" x2="220" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="50%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
            <linearGradient id="visorGlass" x1="104" y1="98" x2="216" y2="138" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.26" />
              <stop offset="50%" stopColor="#020617" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.28" />
            </linearGradient>
            <radialGradient id="coreOrb" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="45%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0.15" />
            </radialGradient>
            <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle Orbital Back Ring */}
          <ellipse
            cx="160"
            cy="185"
            rx="126"
            ry="42"
            transform="rotate(-12 160 185)"
            stroke="url(#rimLight)"
            strokeOpacity="0.28"
            strokeWidth="1.2"
            strokeDasharray="6 6"
          />

          {/* Breathing Torso / Futuristic Tech Hoodie */}
          <motion.g
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    scaleY: [1, 1.018, 1],
                    y: [0, -1.5, 0],
                  }
            }
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '160px 260px' }}
          >
            {/* Shoulders & Jacket Silhouette */}
            <path
              d="M66 294C68 232 95 198 134 190H186C225 198 252 232 254 294C254 312 240 322 222 322H98C80 322 66 312 66 294Z"
              fill="url(#jacketGrad)"
              stroke="url(#rimLight)"
              strokeWidth="1.8"
            />

            {/* Jacket Lapels & Tech Collar */}
            <path
              d="M116 192L160 232L204 192"
              stroke="#38BDF8"
              strokeOpacity="0.55"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M128 190C138 206 182 206 192 190L184 172H136L128 190Z"
              fill="#0B1120"
              stroke="#475569"
              strokeWidth="1.4"
            />

            {/* Center Chest Seam & V-01 Core Emblem */}
            <line x1="160" y1="232" x2="160" y2="318" stroke="#1E293B" strokeWidth="2.5" />
            <rect
              x="146"
              y="246"
              width="28"
              height="18"
              rx="6"
              fill="#081226"
              stroke={accentGlow}
              strokeOpacity="0.7"
              strokeWidth="1.2"
            />
            <text
              x="160"
              y="258"
              textAnchor="middle"
              fill="#BAE6FD"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              V-01
            </text>

            {/* Subtle shoulder seam lighting */}
            <path
              d="M84 268C90 238 106 216 124 206"
              stroke="#38BDF8"
              strokeOpacity="0.35"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M236 268C230 238 214 216 196 206"
              stroke="#A78BFA"
              strokeOpacity="0.35"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Left Floating Stylized Hand (Waves on tap or 'wave' mood) */}
          <motion.g
            animate={
              prefersReducedMotion
                ? undefined
                : mood === 'wave' || tapPulse % 2 === 1
                  ? {
                      y: [0, -14, -8, -14, 0],
                      rotate: [0, -18, 10, -16, 0],
                    }
                  : {
                      y: [0, -5, 0],
                      rotate: [0, -3, 0],
                    }
            }
            transition={{
              duration: mood === 'wave' || tapPulse % 2 === 1 ? 1.15 : 4.2,
              repeat: mood === 'wave' ? 2 : Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '62px 245px' }}
          >
            <rect
              x="44"
              y="224"
              width="30"
              height="38"
              rx="14"
              fill="#0F172A"
              stroke="#38BDF8"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <circle cx="59" cy="243" r="5" fill="#38BDF8" fillOpacity="0.35" />
          </motion.g>

          {/* Right Floating Hand + Interactive Holographic Code Prism */}
          <motion.g
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -6, 0],
                    rotate: [0, 3, 0],
                  }
            }
            transition={{ duration: 3.9, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            style={{ transformOrigin: '258px 240px' }}
          >
            <rect
              x="246"
              y="226"
              width="30"
              height="38"
              rx="14"
              fill="#0F172A"
              stroke="#A78BFA"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <circle cx="261" cy="245" r="5" fill="#A78BFA" fillOpacity="0.35" />

            {/* Floating Holographic Code Core above right hand */}
            <motion.g
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: [0, -8, 0],
                      scale: mood === 'excited' || mood === 'curious' ? [1, 1.12, 1] : [1, 1.04, 1],
                    }
              }
              transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '268px 185px' }}
              filter="url(#softGlow)"
            >
              <polygon
                points="268,164 287,178 280,201 256,201 249,178"
                fill="url(#coreOrb)"
                fillOpacity="0.32"
                stroke="#38BDF8"
                strokeWidth="1.4"
              />
              <text
                x="268"
                y="188"
                textAnchor="middle"
                fill="#E0F2FE"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
              >
                &lt;/&gt;
              </text>
            </motion.g>
          </motion.g>
        </svg>

        {/* Independent 3D Cursor-Tracking Head Layer */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  rotateX: headRotateX,
                  rotateY: headRotateY,
                  transformStyle: 'preserve-3d',
                  transformOrigin: '50% 62%',
                }
          }
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <svg viewBox="0 0 320 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
            {/* Neck */}
            <path d="M144 162H176V188C176 194 144 194 144 188V162Z" fill="#94A3B8" />

            {/* Studio Headphones Band */}
            <path
              d="M94 126C94 74 122 50 160 50C198 50 226 74 226 126"
              stroke="#334155"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M94 126C94 74 122 50 160 50C198 50 226 74 226 126"
              stroke="url(#rimLight)"
              strokeOpacity="0.55"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Left & Right Ear Cups */}
            <rect x="85" y="106" width="16" height="40" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="93" cy="126" r="4" fill="#38BDF8" fillOpacity="0.8" />
            <rect x="219" y="106" width="16" height="40" rx="8" fill="#0F172A" stroke="#A78BFA" strokeWidth="1.5" />
            <circle cx="227" cy="126" r="4" fill="#A78BFA" fillOpacity="0.8" />

            {/* Sculpted Head Silhouette */}
            <rect
              x="104"
              y="66"
              width="112"
              height="110"
              rx="46"
              fill="url(#skinShade)"
              stroke="#E2E8F0"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />

            {/* Modern Tapered Developer Hair */}
            <path
              d="M102 106C100 72 124 52 160 52C196 52 220 72 218 104C211 88 197 82 178 83C157 84 140 76 126 86C116 93 108 98 102 106Z"
              fill="url(#hairGrad)"
            />
            <path
              d="M126 64C144 56 178 56 196 66"
              stroke="#38BDF8"
              strokeOpacity="0.35"
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            {/* Sleek Futuristic Smart-Visor Frame */}
            <rect
              x="110"
              y="98"
              width="100"
              height="40"
              rx="14"
              fill="url(#visorGlass)"
              stroke={accentGlow}
              strokeOpacity="0.72"
              strokeWidth="1.6"
            />

            {/* Moving Glass Specular Reflection */}
            <motion.g style={prefersReducedMotion ? undefined : { x: visorGlintX }}>
              <path
                d="M124 102L138 102L122 134L108 134Z"
                fill="white"
                fillOpacity="0.13"
              />
            </motion.g>

            {/* Left & Right Eye Sockets + Tracking Irises/Pupils + Blink Eyelids */}
            <g>
              {/* Left Eye */}
              <motion.g
                animate={{ scaleY: isBlinking ? 0.08 : 1 }}
                transition={{ duration: 0.09 }}
                style={{ transformOrigin: '138px 118px' }}
              >
                <ellipse cx="138" cy="118" rx="11" ry="10" fill="#020617" />
                <motion.g style={prefersReducedMotion ? undefined : { x: pupilX, y: pupilY }}>
                  <circle cx="138" cy="118" r="5.8" fill={accentGlow} filter="url(#softGlow)" />
                  <circle cx="138" cy="118" r="2.6" fill="#F8FAFC" />
                  <circle cx="140.5" cy="115.5" r="1.3" fill="#FFFFFF" />
                </motion.g>
              </motion.g>

              {/* Right Eye */}
              <motion.g
                animate={{ scaleY: isBlinking ? 0.08 : 1 }}
                transition={{ duration: 0.09 }}
                style={{ transformOrigin: '182px 118px' }}
              >
                <ellipse cx="182" cy="118" rx="11" ry="10" fill="#020617" />
                <motion.g style={prefersReducedMotion ? undefined : { x: pupilX, y: pupilY }}>
                  <circle cx="182" cy="118" r="5.8" fill={accentGlow} filter="url(#softGlow)" />
                  <circle cx="182" cy="118" r="2.6" fill="#F8FAFC" />
                  <circle cx="184.5" cy="115.5" r="1.3" fill="#FFFFFF" />
                </motion.g>
              </motion.g>
            </g>

            {/* Subtle Friendly Smile / Expression */}
            <motion.path
              d={
                mood === 'excited' || mood === 'wave'
                  ? 'M148 152C154 159 166 159 172 152'
                  : mood === 'focused'
                    ? 'M151 154H169'
                    : 'M150 153C156 157 164 157 170 153'
              }
              stroke="#334155"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
