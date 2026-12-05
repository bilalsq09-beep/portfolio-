import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { tokenizeRiseText } from '../utils/portfolioLogic';

interface RiseTextProps {
  children: ReactNode;
  delay?: number;
  stepMs?: number;
  maxStaggerMs?: number;
  immediateReady?: boolean;
  className?: string;
}

type ObserverCallback = () => void;

const observerCallbacks = new WeakMap<Element, ObserverCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedRiseObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const cb = observerCallbacks.get(entry.target);
          if (cb) {
            cb();
            observerCallbacks.delete(entry.target);
            sharedObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' },
    );
  }
  return sharedObserver;
}

export function RiseText({
  children,
  delay = 0,
  stepMs = 18,
  maxStaggerMs = 460,
  immediateReady,
  className = '',
}: RiseTextProps) {
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const [inViewVisible, setInViewVisible] = useState<boolean>(false);

  const isControlled = immediateReady !== undefined;
  const isVisible = isControlled ? Boolean(immediateReady) : inViewVisible;

  useEffect(() => {
    if (isControlled) return;
    const el = rootRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setInViewVisible(true);
      return;
    }

    let rafA = 0;
    let rafB = 0;
    const triggerAnimatedReveal = () => {
      rafA = window.requestAnimationFrame(() => {
        rafB = window.requestAnimationFrame(() => {
          setInViewVisible(true);
        });
      });
    };

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      triggerAnimatedReveal();
      return () => {
        window.cancelAnimationFrame(rafA);
        window.cancelAnimationFrame(rafB);
      };
    }

    const observer = getSharedRiseObserver();
    if (!observer) {
      triggerAnimatedReveal();
      return () => {
        window.cancelAnimationFrame(rafA);
        window.cancelAnimationFrame(rafB);
      };
    }

    observerCallbacks.set(el, triggerAnimatedReveal);
    observer.observe(el);

    return () => {
      window.cancelAnimationFrame(rafA);
      window.cancelAnimationFrame(rafB);
      observerCallbacks.delete(el);
      observer.unobserve(el);
    };
  }, [isControlled]);

  const tokens = useMemo(() => {
    if (typeof children !== 'string' && typeof children !== 'number') {
      return null;
    }
    return tokenizeRiseText(String(children), delay, stepMs, maxStaggerMs);
  }, [children, delay, stepMs, maxStaggerMs]);

  if (!tokens) {
    return (
      <span
        ref={rootRef}
        className={`text-rise-root text-rise-mask ${className}`.trim()}
        data-rise-immediate={isControlled ? 'true' : undefined}
        data-rise-state={isVisible ? 'visible' : 'away'}
      >
        <span
          className="text-rise-inner"
          style={delay ? { transitionDelay: `${delay}ms` } : undefined}
        >
          {children}
        </span>
      </span>
    );
  }

  return (
    <span
      ref={rootRef}
      className={`text-rise-root ${className}`.trim()}
      data-rise-immediate={isControlled ? 'true' : undefined}
      data-rise-state={isVisible ? 'visible' : 'away'}
    >
      {tokens.map((token) => {
        if (token.type === 'space') {
          return (
            <span key={token.key} className="text-rise-space">
              {token.value}
            </span>
          );
        }
        return (
          <span key={token.key} className="text-rise-word">
            {token.letters.map((item) => (
              <span key={item.key} className="text-rise-mask">
                <span
                  className="text-rise-char"
                  style={item.delayMs ? { transitionDelay: `${item.delayMs}ms` } : undefined}
                >
                  {item.char}
                </span>
              </span>
            ))}
          </span>
        );
      })}
    </span>
  );
}
