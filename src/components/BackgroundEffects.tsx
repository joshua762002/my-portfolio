import { useEffect, useRef } from 'react';
import type { Theme } from '../hooks/useTheme';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  pulseOffset: number;
  hue: 'crimson' | 'rose';
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

interface BackgroundEffectsProps {
  theme: Theme;
}

export default function BackgroundEffects({ theme }: BackgroundEffectsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<Theme>(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let animId = 0;
    let frame = 0;
    let particles: Particle[] = [];
    const ripples: Ripple[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const initParticles = () => {
      const count = width < 768 ? 28 : 54;
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        radius: Math.random() * 1.6 + 0.9,
        pulseOffset: Math.random() * Math.PI * 2,
        hue: idx % 2 === 0 ? 'crimson' : 'rose',
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const drawFrame = () => {
      frame += 0.03;
      const isDark = themeRef.current === 'dark';
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 768 ? 120 : 165;

      // Subtle interactive crimson cursor aura
      if (pointer.active && !prefersReduced) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          280
        );
        glow.addColorStop(
          0,
          isDark ? 'rgba(239, 68, 68, 0.14)' : 'rgba(220, 38, 38, 0.08)'
        );
        glow.addColorStop(
          0.45,
          isDark ? 'rgba(244, 63, 94, 0.05)' : 'rgba(225, 29, 72, 0.03)'
        );
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      // Click ripple waves
      for (let r = ripples.length - 1; r >= 0; r -= 1) {
        const rip = ripples[r];
        rip.radius += 3.2;
        rip.alpha *= 0.945;
        if (rip.alpha < 0.015) {
          ripples.splice(r, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(248, 113, 113, ${rip.alpha})`
          : `rgba(220, 38, 38, ${rip.alpha * 0.75})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        const pulse = prefersReduced
          ? 1
          : 0.72 + Math.sin(frame + p.pulseOffset) * 0.28;

        // Node glow halo
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? p.hue === 'crimson'
            ? `rgba(239, 68, 68, ${0.1 * pulse})`
            : `rgba(244, 63, 94, ${0.09 * pulse})`
          : `rgba(220, 38, 38, ${0.07 * pulse})`;
        ctx.fill();

        // Draw crisp core node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? p.hue === 'crimson'
            ? `rgba(248, 113, 113, ${0.65 * pulse})`
            : `rgba(251, 113, 133, ${0.58 * pulse})`
          : p.hue === 'crimson'
          ? `rgba(220, 38, 38, ${0.42 * pulse})`
          : `rgba(225, 29, 72, ${0.38 * pulse})`;
        ctx.fill();

        // Connect node to cursor when nearby
        if (pointer.active) {
          const pdx = p.x - pointer.x;
          const pdy = p.y - pointer.y;
          const pDist = Math.hypot(pdx, pdy);
          if (pDist < 190) {
            const pAlpha = (1 - pDist / 190) * (isDark ? 0.36 : 0.24);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = isDark
              ? `rgba(239, 68, 68, ${pAlpha})`
              : `rgba(220, 38, 38, ${pAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Draw subtle network links between nearby nodes
        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.19 : 0.13);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = isDark
              ? p.hue === 'crimson'
                ? `rgba(239, 68, 68, ${alpha})`
                : `rgba(244, 63, 94, ${alpha})`
              : `rgba(220, 38, 38, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      if (!prefersReduced && !document.hidden) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (prefersReduced) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        alpha: 0.42,
      });
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    const handleVisibility = () => {
      if (!document.hidden && !prefersReduced) {
        window.cancelAnimationFrame(animId);
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const isDark = theme === 'dark';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FAF7F8] dark:bg-[#070507] transition-colors duration-300"
    >
      {/* Layered Atmospheric Radial Wash */}
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(239, 68, 68, 0.18), transparent 65%), radial-gradient(ellipse 65% 50% at 90% 85%, rgba(244, 63, 94, 0.14), transparent 65%), radial-gradient(ellipse 55% 45% at 10% 70%, rgba(220, 38, 38, 0.1), transparent 65%)'
            : 'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(239, 68, 68, 0.09), transparent 65%), radial-gradient(ellipse 65% 50% at 90% 85%, rgba(244, 63, 94, 0.08), transparent 65%), radial-gradient(ellipse 55% 45% at 10% 70%, rgba(220, 38, 38, 0.05), transparent 65%)',
        }}
      />

      {/* Slow Breathing Crimson Aurora Orbs */}
      <div className="aurora-orb-crimson absolute -top-36 -left-24 w-[560px] h-[560px] rounded-full bg-red-500/[0.08] dark:bg-red-600/[0.14] blur-[140px]" />
      <div className="aurora-orb-rose absolute top-1/2 -right-32 w-[520px] h-[520px] rounded-full bg-rose-500/[0.08] dark:bg-rose-600/[0.13] blur-[140px]" />

      {/* Fine Radial-Masked Dot Matrix */}
      <div
        className="absolute inset-0 bg-dot-matrix opacity-45 dark:opacity-55"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 40%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 40%, black 35%, transparent 100%)',
        }}
      />

      {/* Interactive Crimson Constellation & Click Ripple Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-95" />
    </div>
  );
}
