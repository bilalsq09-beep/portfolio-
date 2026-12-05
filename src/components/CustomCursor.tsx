import { useEffect, useRef, useState } from 'react';
import { resolveCursorPresentation, stepCursorFollower } from '../utils/portfolioLogic';

export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [badgeLabel, setBadgeLabel] = useState('');

  useEffect(() => {
    const finePointer = window.matchMedia?.('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    document.documentElement.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let currentMode = 'default';
    let currentLabel = '';
    let rafId = 0;

    const updatePresentation = (target: EventTarget | null) => {
      const el = target instanceof HTMLElement ? target : null;
      const isTextInput = Boolean(
        el?.closest('input, textarea, select, [contenteditable="true"]'),
      );
      const labelEl = el?.closest('[data-cursor-label]') as HTMLElement | null;
      const cursorLabel = labelEl?.getAttribute('data-cursor-label') ?? null;
      const isInteractive = Boolean(
        el?.closest('a, button, [role="button"], label, summary, [tabindex]:not([tabindex="-1"])'),
      );
      const next = resolveCursorPresentation({ isTextInput, cursorLabel, isInteractive });
      if (next.mode !== currentMode && rootRef.current) {
        currentMode = next.mode;
        rootRef.current.setAttribute('data-mode', next.mode);
      }
      if (next.label !== currentLabel) {
        currentLabel = next.label;
        setBadgeLabel(next.label);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible && rootRef.current) {
        visible = true;
        ringX = targetX;
        ringY = targetY;
        rootRef.current.setAttribute('data-visible', 'true');
      }
      updatePresentation(e.target);
    };

    const onPointerLeave = () => {
      visible = false;
      rootRef.current?.setAttribute('data-visible', 'false');
    };

    const tick = () => {
      ringX = stepCursorFollower(ringX, targetX, 0.42, 6);
      ringY = stepCursorFollower(ringY, targetY, 0.42, 6);
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate3d(-50%, -50%, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0) translate3d(-50%, -50%, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="portfolio-cursor"
      data-visible="false"
      data-mode="default"
      aria-hidden="true"
    >
      <div ref={ringRef} className="cursor-ring">
        <span className="cursor-badge-label">{badgeLabel}</span>
        <svg
          className="cursor-badge-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 17 17 7" />
          <path d="M7 7h10v10" />
        </svg>
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}
