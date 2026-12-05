import { useEffect, useRef, useState } from 'react';
import {
  PROFILE,
  computeLiquidWaveY,
  computeNeoleafPreloaderState,
  type NeoleafPreloaderState,
} from '../utils/portfolioLogic';

interface NeoleafPreloaderProps {
  onComplete: () => void;
}

const LOAD_DURATION_MS = 3800;
const HOLD_DURATION_MS = 380;
const EXIT_DURATION_MS = 1080;

export function NeoleafPreloader({ onComplete }: NeoleafPreloaderProps) {
  const [phase, setPhase] = useState<NeoleafPreloaderState['phase']>('loading');

  const preloaderRef = useRef<HTMLDivElement | null>(null);
  const primaryCurtainRef = useRef<HTMLDivElement | null>(null);
  const secondaryCurtainRef = useRef<HTMLDivElement | null>(null);
  const accentCurtainRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const wordmarkBoxRef = useRef<HTMLDivElement | null>(null);
  const counterWrapRef = useRef<HTMLDivElement | null>(null);
  const counterNumRef = useRef<HTMLSpanElement | null>(null);
  const skipBtnRef = useRef<HTMLButtonElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const completedRef = useRef(false);
  const skipStartElapsedRef = useRef<number | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      completedRef.current = true;
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPhase('hold');
      if (counterNumRef.current) counterNumRef.current.textContent = '100';
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (canvas && ctx) {
        const rect = canvas.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          canvas.width = Math.round(rect.width * dpr);
          canvas.height = Math.round(rect.height * dpr);
          const baseSize = Math.min(canvas.width * 0.165, canvas.height * 0.72);
          ctx.font = `900 ${baseSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
          const measured = ctx.measureText(PROFILE.name);
          const fitted =
            measured.width > canvas.width * 0.94
              ? baseSize * ((canvas.width * 0.94) / measured.width)
              : baseSize;
          ctx.font = `900 ${fitted.toFixed(1)}px "Plus Jakarta Sans", system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const exact = ctx.measureText(PROFILE.name);
          const leftInk = exact.actualBoundingBoxLeft ?? exact.width / 2;
          const rightInk = exact.actualBoundingBoxRight ?? exact.width / 2;
          const opticalCenterX = canvas.width / 2 + (leftInk - rightInk) / 2;
          ctx.fillStyle = '#ffffff';
          ctx.fillText(PROFILE.name, opticalCenterX, canvas.height / 2);
        }
      }
      const timer = window.setTimeout(() => {
        if (!completedRef.current) {
          completedRef.current = true;
          document.body.style.overflow = prevOverflow;
          onComplete();
        }
      }, 240);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = prevOverflow;
      };
    }

    let rafId = 0;
    let isMounted = true;
    let prevNow: number | null = null;
    let accumulatedMs = 0;
    let skipAccumulatedMs = 0;
    let lastPhase: NeoleafPreloaderState['phase'] = 'loading';
    let lastProgress = -1;

    let cachedW = 0;
    let cachedH = 0;
    let cachedFont = '';
    let cachedCenterX = 0;
    let cachedCenterY = 0;
    let cachedTextTop = 0;
    let cachedInkHeight = 0;

    document.fonts?.ready?.then(() => {
      if (isMounted) {
        cachedW = 0;
      }
    });

    const ensureWordmarkLayout = (
      canvas: HTMLCanvasElement,
      ctx: CanvasRenderingContext2D,
      offscreen: HTMLCanvasElement,
    ) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return false;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);

      if (targetW === cachedW && targetH === cachedH && cachedFont) {
        return true;
      }

      cachedW = targetW;
      cachedH = targetH;
      canvas.width = targetW;
      canvas.height = targetH;
      offscreen.width = targetW;
      offscreen.height = targetH;

      const label = PROFILE.name;
      const baseFontSize = Math.min(targetW * 0.165, targetH * 0.72);
      ctx.font = `900 ${baseFontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
      ctx.textAlign = 'center';
      const measured = ctx.measureText(label);
      const maxTextWidth = targetW * 0.94;
      const fittedSize =
        measured.width > maxTextWidth ? baseFontSize * (maxTextWidth / measured.width) : baseFontSize;

      cachedFont = `900 ${fittedSize.toFixed(1)}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
      ctx.font = cachedFont;
      ctx.textAlign = 'center';
      const exactMetrics = ctx.measureText(label);
      const leftInk = exactMetrics.actualBoundingBoxLeft ?? exactMetrics.width / 2;
      const rightInk = exactMetrics.actualBoundingBoxRight ?? exactMetrics.width / 2;
      cachedCenterX = targetW / 2 + (leftInk - rightInk) / 2;

      const ascent = exactMetrics.actualBoundingBoxAscent || fittedSize * 0.56;
      const descent = exactMetrics.actualBoundingBoxDescent || fittedSize * 0.16;
      cachedInkHeight = Math.max(20, ascent + descent);
      cachedCenterY = targetH / 2 + (ascent - descent) * 0.1;
      cachedTextTop = cachedCenterY - ascent;
      return true;
    };

    const drawLiquidWordmark = (fillRatio: number, nowMs: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      if (!maskCanvasRef.current) {
        maskCanvasRef.current = document.createElement('canvas');
      }
      const offscreen = maskCanvasRef.current;
      const octx = offscreen.getContext('2d');
      if (!octx) return;

      if (!ensureWordmarkLayout(canvas, ctx, offscreen)) return;

      const label = PROFILE.name;
      const targetW = cachedW;
      const targetH = cachedH;
      const timeSec = nowMs * 0.001;
      const baselineY = cachedTextTop + cachedInkHeight * 0.88;

      ctx.clearRect(0, 0, targetW, targetH);

      // 1. Clean muted gray base wordmark (no outline pulse or glow)
      ctx.save();
      ctx.font = cachedFont;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = 'rgba(170, 170, 170, 0.24)';
      ctx.fillText(label, cachedCenterX, baselineY);
      ctx.restore();

      // 2. Clean monochrome liquid wave clipped inside the letterforms
      octx.clearRect(0, 0, targetW, targetH);
      octx.save();

      const waveAmp = Math.max(4, cachedInkHeight * 0.085);
      const step = Math.max(6, Math.round(targetW / 72));

      // Secondary translucent trailing wave crest
      octx.globalCompositeOperation = 'source-over';
      octx.beginPath();
      for (let x = 0; x <= targetW + step; x += step) {
        const yOffset = computeLiquidWaveY(
          x,
          targetW,
          cachedInkHeight,
          fillRatio,
          -timeSec * 2.3 + 1.4,
          waveAmp * 1.15,
          1.8,
        );
        const y = cachedTextTop + yOffset - waveAmp * 0.4;
        if (x === 0) octx.moveTo(x, y);
        else octx.lineTo(x, y);
      }
      octx.lineTo(targetW, targetH);
      octx.lineTo(0, targetH);
      octx.closePath();
      octx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      octx.fill();

      // Primary pure white liquid fill
      octx.beginPath();
      for (let x = 0; x <= targetW + step; x += step) {
        const yOffset = computeLiquidWaveY(
          x,
          targetW,
          cachedInkHeight,
          fillRatio,
          timeSec * 2.9,
          waveAmp,
          2.1,
        );
        const y = cachedTextTop + yOffset;
        if (x === 0) octx.moveTo(x, y);
        else octx.lineTo(x, y);
      }
      octx.lineTo(targetW, targetH);
      octx.lineTo(0, targetH);
      octx.closePath();
      octx.fillStyle = '#ebebeb';
      octx.fill();

      // Crisp waterline edge highlight
      octx.beginPath();
      for (let x = 0; x <= targetW + step; x += step) {
        const yOffset = computeLiquidWaveY(
          x,
          targetW,
          cachedInkHeight,
          fillRatio,
          timeSec * 2.9,
          waveAmp,
          2.1,
        );
        const y = cachedTextTop + yOffset;
        if (x === 0) octx.moveTo(x, y);
        else octx.lineTo(x, y);
      }
      octx.strokeStyle = '#ffffff';
      octx.lineWidth = Math.max(2, waveAmp * 0.34);
      octx.stroke();

      // Clip cleanly to "Bilal Khan" letterforms (horizontally centered on ink box)
      octx.globalCompositeOperation = 'destination-in';
      octx.font = cachedFont;
      octx.textAlign = 'center';
      octx.textBaseline = 'alphabetic';
      octx.fillStyle = '#ffffff';
      octx.fillText(label, cachedCenterX, baselineY);

      octx.restore();
      ctx.drawImage(offscreen, 0, 0);
    };

    // Draw initial frame synchronously on mount to prevent any blank flash
    drawLiquidWordmark(0.02, performance.now());

    const tick = (now: number) => {
      if (prevNow === null) {
        prevNow = now;
      }
      const dt = Math.min(48, Math.max(0, now - prevNow));
      prevNow = now;

      let elapsed: number;
      if (skipStartElapsedRef.current !== null) {
        skipAccumulatedMs += dt;
        elapsed = LOAD_DURATION_MS + HOLD_DURATION_MS + skipAccumulatedMs;
      } else {
        accumulatedMs += dt;
        elapsed = accumulatedMs;
      }

      const nextState = computeNeoleafPreloaderState(
        elapsed,
        LOAD_DURATION_MS,
        HOLD_DURATION_MS,
        EXIT_DURATION_MS,
      );

      // Staggered multi-layer right-out curtain exit
      if (preloaderRef.current) {
        preloaderRef.current.style.opacity = nextState.backdropOpacity.toFixed(4);
        preloaderRef.current.setAttribute('data-progress', String(nextState.progress));
      }
      if (primaryCurtainRef.current) {
        primaryCurtainRef.current.style.transform = `translate3d(${nextState.curtains.primaryXPercent.toFixed(2)}%, 0, 0)`;
        primaryCurtainRef.current.style.opacity = nextState.curtains.primaryOpacity.toFixed(4);
      }
      if (secondaryCurtainRef.current) {
        secondaryCurtainRef.current.style.transform = `translate3d(${nextState.curtains.secondaryXPercent.toFixed(2)}%, 0, 0)`;
        secondaryCurtainRef.current.style.opacity = nextState.curtains.secondaryOpacity.toFixed(4);
      }
      if (accentCurtainRef.current) {
        accentCurtainRef.current.style.transform = `translate3d(${nextState.curtains.accentXPercent.toFixed(2)}%, 0, 0)`;
        accentCurtainRef.current.style.opacity = nextState.curtains.accentOpacity.toFixed(4);
      }

      if (stageRef.current) {
        stageRef.current.style.transform = `translate3d(${nextState.wordmarkTranslateXPercent.toFixed(2)}%, 0, 0) scale(${nextState.wordmarkScale.toFixed(4)})`;
        stageRef.current.style.opacity = nextState.wordmarkOpacity.toFixed(4);
      }
      if (counterWrapRef.current) {
        counterWrapRef.current.style.opacity = nextState.counterOpacity.toFixed(4);
        counterWrapRef.current.setAttribute('aria-valuenow', String(nextState.progress));
      }
      if (skipBtnRef.current) {
        skipBtnRef.current.style.opacity = nextState.counterOpacity.toFixed(4);
      }
      if (counterNumRef.current && nextState.progress !== lastProgress) {
        lastProgress = nextState.progress;
        counterNumRef.current.textContent = String(nextState.progress);
      }
      if (nextState.phase !== lastPhase) {
        lastPhase = nextState.phase;
        setPhase(nextState.phase);
      }

      drawLiquidWordmark(nextState.fillRatio, now);

      if (nextState.phase === 'done') {
        if (!completedRef.current) {
          completedRef.current = true;
          document.body.style.overflow = prevOverflow;
          onComplete();
        }
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      isMounted = false;
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (skipStartElapsedRef.current === null) {
      skipStartElapsedRef.current = performance.now();
    }
  };

  return (
    <div
      ref={preloaderRef}
      id="portfolio-preloader"
      role="dialog"
      aria-modal="true"
      aria-label="Loading Bilal Khan portfolio"
      data-testid="portfolio-preloader"
      data-stage={phase}
      data-progress={0}
      data-exiting={phase === 'zoom-exit' || phase === 'done' ? 'true' : 'false'}
      className="neoleaf-preloader"
    >
      {/* Layer 1 (Bottom Curtain): Terracotta accent veil gliding right last */}
      <div
        ref={accentCurtainRef}
        data-testid="preloader-curtain-accent"
        className="neoleaf-curtain neoleaf-curtain-accent"
        aria-hidden="true"
      />

      {/* Layer 2 (Middle Curtain): Deep charcoal veil gliding right second */}
      <div
        ref={secondaryCurtainRef}
        data-testid="preloader-curtain-secondary"
        className="neoleaf-curtain neoleaf-curtain-secondary"
        aria-hidden="true"
      />

      {/* Layer 3 (Top Curtain): Clean obsidian canvas gliding right first */}
      <div
        ref={primaryCurtainRef}
        data-testid="preloader-curtain-primary"
        className="neoleaf-curtain neoleaf-curtain-primary"
        aria-hidden="true"
      />

      <button
        ref={skipBtnRef}
        type="button"
        id="preloader-skip-btn"
        onClick={handleSkip}
        className="neoleaf-skip-btn font-mono-tabular"
      >
        <span>Skip intro</span>
        <svg
          className="icon-xs"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </button>

      {/* Horizontally & vertically centered classic wordmark + loading counter */}
      <div ref={stageRef} className="neoleaf-stage">
        <div
          ref={wordmarkBoxRef}
          data-testid="neoleaf-wordmark-box"
          className="neoleaf-wordmark-box"
          aria-label={PROFILE.name}
        >
          <canvas
            ref={canvasRef}
            data-testid="neoleaf-preloader-canvas"
            className="neoleaf-canvas"
          />
        </div>

        <div
          ref={counterWrapRef}
          className="neoleaf-counter"
          role="progressbar"
          aria-label="Portfolio loading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
        >
          loading...{' '}
          <span ref={counterNumRef} data-testid="preloader-percent" className="neoleaf-counter-num">
            0
          </span>{' '}
          %
        </div>
      </div>
    </div>
  );
}
