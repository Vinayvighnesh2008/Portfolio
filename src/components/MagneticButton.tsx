import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useExperience, type CompanionMood } from '../context/useExperience';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  strength?: number;
  cursorLabel?: string;
  companionMood?: CompanionMood;
  companionLabel?: string;
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  disabled = false,
  strength = 0.28,
  cursorLabel = '',
  companionMood = 'curious',
  companionLabel,
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const { isTouchDevice, prefersReducedMotion, setCursor, resetCursor, triggerCompanion, resetCompanion } =
    useExperience();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 18, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 280, damping: 18, mass: 0.35 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || isTouchDevice || prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseEnter = () => {
    if (disabled) return;
    setCursor('button', cursorLabel);
    triggerCompanion(companionMood, companionLabel);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    resetCursor();
    resetCompanion();
  };

  const motionStyle = prefersReducedMotion ? undefined : { x: springX, y: springY };

  return (
    <motion.div
      ref={ref}
      style={motionStyle}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      className="inline-block will-change-transform"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          onClick={onClick}
          aria-label={ariaLabel}
          className={`group relative inline-flex items-center justify-center overflow-hidden ${className}`}
        >
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          {children}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled}
          onClick={onClick}
          aria-label={ariaLabel}
          className={`group relative inline-flex items-center justify-center overflow-hidden ${className}`}
        >
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          {children}
        </button>
      )}
    </motion.div>
  );
};
