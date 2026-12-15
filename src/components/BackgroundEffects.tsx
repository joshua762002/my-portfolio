import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: 'blue' | 'violet';
}

export default function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let animId = 0;
    let particles: Particle[] = [];

    const initParticles = () => {
      const count = width < 768 ? 24 : 46;
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: Math.random() * 1.4 + 0.8,
        hue: idx % 2 === 0 ? 'blue' : 'violet',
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
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 768 ? 115 : 145;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        // Draw node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle =
          p.hue === 'blue' ? 'rgba(96, 165, 250, 0.45)' : 'rgba(167, 139, 250, 0.4)';
        ctx.fill();

        // Draw subtle network links between nearby nodes
        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle =
              p.hue === 'blue'
                ? `rgba(59, 130, 246, ${alpha})`
                : `rgba(139, 92, 246, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      if (!prefersReduced && !document.hidden) {
        animId = window.requestAnimationFrame(drawFrame);
      }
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
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#06070C]"
    >
      {/* Layered Deep Atmospheric Radial Wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(59, 130, 246, 0.16), transparent 65%), radial-gradient(ellipse 65% 50% at 90% 85%, rgba(139, 92, 246, 0.13), transparent 65%), radial-gradient(ellipse 55% 45% at 10% 70%, rgba(14, 165, 233, 0.08), transparent 65%)',
        }}
      />

      {/* Slow Breathing Aurora Accents */}
      <div className="aurora-orb-blue absolute -top-36 -left-24 w-[540px] h-[540px] rounded-full bg-blue-600/[0.11] blur-[140px]" />
      <div className="aurora-orb-violet absolute top-1/2 -right-32 w-[500px] h-[500px] rounded-full bg-violet-600/[0.11] blur-[140px]" />

      {/* Fine Radial-Masked Dot Matrix */}
      <div
        className="absolute inset-0 bg-dot-matrix opacity-55"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 40%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 40%, black 35%, transparent 100%)',
        }}
      />

      {/* Subtle Network Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-85" />
    </div>
  );
}
