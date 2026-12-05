import { useEffect, useRef } from 'react';

interface StarParticle {
  xNorm: number;
  yNorm: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  terracotta: boolean;
}

export function CosmosBackdrop({
  theme,
  paused = false,
}: {
  theme: 'dark' | 'light';
  paused?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const count = 46;
    const particles: StarParticle[] = Array.from({ length: count }, (_, i) => {
      const h1 = Math.sin((i + 1) * 19.31) * 43758.5453;
      const h2 = Math.sin((i + 1) * 73.19) * 24634.6345;
      const h3 = Math.sin((i + 1) * 41.73) * 19283.4712;
      const r1 = h1 - Math.floor(h1);
      const r2 = h2 - Math.floor(h2);
      const r3 = h3 - Math.floor(h3);
      return {
        xNorm: r1,
        yNorm: r2,
        radius: 0.7 + r3 * 1.4,
        vx: (r1 - 0.5) * 0.008,
        vy: -0.004 - r3 * 0.008,
        alpha: 0.16 + r3 * 0.34,
        terracotta: i % 4 === 0,
      };
    });

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      const isDark = theme === 'dark';
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const x = (((p.xNorm + p.vx * timeSec) % 1) + 1) % 1;
        const y = (((p.yNorm + p.vy * timeSec) % 1) + 1) % 1;
        const twinkle = 0.72 + 0.28 * Math.sin(timeSec * 1.3 + i);
        const alpha = p.alpha * twinkle * (isDark ? 1 : 0.7);
        ctx.beginPath();
        ctx.arc(x * width, y * height, p.radius, 0, Math.PI * 2);
        if (p.terracotta) {
          ctx.fillStyle = `rgba(196, 119, 82, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = isDark
            ? `rgba(244, 240, 234, ${(alpha * 0.75).toFixed(3)})`
            : `rgba(16, 17, 19, ${(alpha * 0.45).toFixed(3)})`;
        }
        ctx.fill();
      }
    };

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    drawFrame(0);

    if (paused || reducedMotion) {
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    let rafId = 0;
    const startMs = performance.now();
    const renderLoop = (now: number) => {
      drawFrame((now - startMs) * 0.001);
      rafId = window.requestAnimationFrame(renderLoop);
    };
    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [theme, paused]);

  return (
    <div className="cosmos-backdrop" aria-hidden="true">
      <div className="cosmos-glow-tr" />
      <div className="cosmos-glow-bl" />
      <canvas ref={canvasRef} className="cosmos-canvas" />
    </div>
  );
}
