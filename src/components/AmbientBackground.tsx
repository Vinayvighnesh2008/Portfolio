import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useExperience } from '../context/useExperience';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  depth: number;
  hue: 'blue' | 'purple';
}

export const AmbientBackground: React.FC = () => {
  const { isTouchDevice, prefersReducedMotion, pointerX, pointerY } = useExperience();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { scrollYProgress } = useScroll();

  // Multi-depth scroll-linked parallax for ambient lighting orbs
  const orbOneY = useTransform(scrollYProgress, [0, 1], ['0%', '38%']);
  const orbOneX = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], ['0%', '-32%']);
  const orbTwoX = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const gridY = useTransform(scrollYProgress, [0, 1], ['0px', '-140px']);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    // Scale particle density conservatively for low-end / mobile hardware
    const cores = navigator.hardwareConcurrency || 4;
    const isCompact = width < 768 || cores <= 4;
    const particleCount = isCompact ? 28 : 54;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24 - 0.06,
      size: Math.random() * 1.6 + 0.7,
      alpha: Math.random() * 0.45 + 0.18,
      depth: Math.random() * 0.7 + 0.3,
      hue: i % 3 === 0 ? 'purple' : 'blue',
    }));

    const render = () => {
      const currentScroll = window.scrollY;
      const deltaScroll = currentScroll - lastScrollY;
      lastScrollY = currentScroll;
      scrollVelocity = scrollVelocity * 0.85 + deltaScroll * 0.15;

      ctx.clearRect(0, 0, width, height);

      const mx = pointerX.get();
      const my = pointerY.get();
      const pointerActive = !isTouchDevice && mx > -200 && my > -200;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy - scrollVelocity * 0.14 * p.depth;

        if (pointerActive) {
          const dx = p.x - mx;
          const dy = p.y - my;
          const distSq = dx * dx + dy * dy;
          if (distSq < 19000 && distSq > 4) {
            const force = (1 - distSq / 19000) * 0.28;
            p.x += (dx / Math.sqrt(distSq)) * force;
            p.y += (dy / Math.sqrt(distSq)) * force;
          }
        }

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle =
          p.hue === 'blue'
            ? `rgba(56, 189, 248, ${p.alpha})`
            : `rgba(167, 139, 250, ${p.alpha * 0.9})`;
        ctx.fill();
      }

      // Subtle short-range constellation links on desktop
      if (!isCompact) {
        ctx.lineWidth = 0.6;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const a = particles[i];
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 12500) {
              const opacity = (1 - d2 / 12500) * 0.11;
              ctx.strokeStyle = `rgba(96, 165, 250, ${opacity})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [isTouchDevice, prefersReducedMotion, pointerX, pointerY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Deep navy-black atmospheric base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#0b132b_0%,_#050917_48%,_#030611_100%)]" />

      {/* Scroll-parallax subtle architectural grid */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: gridY }}
        className="bg-studio-grid absolute -inset-y-40 inset-x-0 opacity-75 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_40%,#000_45%,transparent_100%)]"
      />

      {/* Ambient electric blue nebula */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: orbOneX, y: orbOneY }}
        className="absolute -left-[12%] -top-[14%] h-[58vw] max-h-[680px] w-[58vw] max-w-[680px] rounded-full bg-sky-500/[0.11] blur-[130px] will-change-transform"
      />

      {/* Ambient soft purple nebula */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: orbTwoX, y: orbTwoY }}
        className="absolute -bottom-[18%] -right-[10%] h-[54vw] max-h-[640px] w-[54vw] max-w-[640px] rounded-full bg-violet-600/[0.12] blur-[140px] will-change-transform"
      />

      {/* Subtle mid-page indigo bloom */}
      <div className="absolute left-1/2 top-[45%] h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/[0.06] blur-[150px]" />

      {/* Pointer-following soft ambient illumination (desktop non-reduced-motion) */}
      {!isTouchDevice && !prefersReducedMotion && (
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(620px circle at var(--pointer-x, 50%) var(--pointer-y, 30%), rgba(56, 189, 248, 0.08), rgba(139, 92, 246, 0.035) 38%, transparent 72%)',
          }}
        />
      )}

      {/* Interactive particle constellation */}
      {!prefersReducedMotion && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-90" />
      )}
    </div>
  );
};
