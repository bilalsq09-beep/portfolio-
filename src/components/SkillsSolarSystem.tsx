import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CODING_LANGUAGES,
  ORBIT_PLANET_SCHEDULE,
  computeOrbitAngleDeg,
  pickTopZenithLanguage,
  type CodingLanguage,
} from '../utils/portfolioLogic';
import { RiseText } from './RiseText';

function PlanetIcon({
  id,
  sizeClass = 'planet-svg',
}: {
  id: CodingLanguage['id'];
  sizeClass?: string;
}) {
  switch (id) {
    case 'html':
      return (
        <svg viewBox="0 0 32 32" className={sizeClass} aria-hidden="true">
          <path fill="#E44D26" d="M5.9 27.2 3.7 2.5h24.6l-2.2 24.7L16 30z" />
          <path fill="#F16529" d="M16 27.9V4.5h10.1l-1.9 21.1z" />
          <path
            fill="#EBEBEB"
            d="M16 13.7h-4.1l-.3-3.1H16v-3H8.3l.8 9.2H16zm0 7.9-3.4-.9-.2-2.4h-3l.4 4.8 6.2 1.7z"
          />
          <path
            fill="#FFFFFF"
            d="M16 13.7v3.1h3.8l-.4 4-3.4.9v3.1l6.2-1.7.8-9.4zm0-6.1v3h7.4l.3-3z"
          />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 32 32" className={sizeClass} aria-hidden="true">
          <path fill="#1572B6" d="M5.9 27.2 3.7 2.5h24.6l-2.2 24.7L16 30z" />
          <path fill="#33A9DC" d="M16 27.9V4.5h10.1l-1.9 21.1z" />
          <path
            fill="#EBEBEB"
            d="M16 13.7H9.1l.3 3H16zm0-6.1H8.3l.3 3H16zm0 14-3.4-.9-.2-2.4h-3l.4 4.8 6.2 1.7z"
          />
          <path
            fill="#FFFFFF"
            d="M16 13.7v3h3.8l-.4 4-3.4.9v3.1l6.2-1.7.8-9.3zm0-6.1v3h7.4l.3-3z"
          />
        </svg>
      );
    case 'js':
      return (
        <svg viewBox="0 0 32 32" className={sizeClass} aria-hidden="true">
          <rect width="26" height="26" x="3" y="3" rx="4" fill="#F7DF1E" />
          <path
            fill="#18181B"
            d="M14.7 22.8c0 2.4-1.4 3.5-3.4 3.5-1.6 0-2.7-.8-3.2-1.9l1.8-1.1c.3.6.7 1.1 1.4 1.1.7 0 1.2-.3 1.2-1.5v-8.1h2.2v8zm6.4 3.5c-2.2 0-3.7-1.1-4.4-2.5l1.8-1c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.9-.7-1.2-1.9-1.7l-.7-.3c-1.9-.8-3.1-1.8-3.1-3.9 0-1.9 1.5-3.4 3.8-3.4 1.6 0 2.8.6 3.7 2.1l-1.8 1.1c-.4-.7-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.7.3c2.2.9 3.5 1.9 3.5 4.1 0 2.3-1.8 3.6-4.5 3.6z"
          />
        </svg>
      );
    case 'php':
      return (
        <svg
          viewBox="0 0 32 32"
          className={sizeClass === 'planet-svg' ? 'planet-svg-php' : sizeClass}
          aria-hidden="true"
        >
          <ellipse cx="16" cy="16" rx="14" ry="9" fill="#777BB4" />
          <text
            x="16"
            y="19"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
            fontStyle="italic"
          >
            php
          </text>
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 32 32" className={sizeClass} aria-hidden="true">
          <ellipse cx="16" cy="8.5" rx="9.5" ry="3.8" fill="#4479A1" />
          <path
            fill="#4479A1"
            d="M6.5 10.5v5.3c0 2.1 4.25 3.8 9.5 3.8s9.5-1.7 9.5-3.8v-5.3c-1.9 1.6-5.5 2.5-9.5 2.5s-7.6-.9-9.5-2.5zm0 7.4v5.6c0 2.1 4.25 3.8 9.5 3.8s9.5-1.7 9.5-3.8v-5.6c-1.9 1.6-5.5 2.5-9.5 2.5s-7.6-.9-9.5-2.5z"
          />
          <ellipse cx="16" cy="8.5" rx="9.5" ry="3.8" fill="#67A4CC" opacity="0.5" />
        </svg>
      );
  }
}

export function SkillsSolarSystem() {
  const [selectedId, setSelectedId] = useState<CodingLanguage['id']>('html');
  const solarRef = useRef<HTMLDivElement | null>(null);
  const orbitRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const planetRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const selectedIdRef = useRef<CodingLanguage['id']>(selectedId);
  selectedIdRef.current = selectedId;

  const hoverPausedRef = useRef(false);
  const manualUntilRef = useRef(0);

  const selectedLang = useMemo(
    () => CODING_LANGUAGES.find((l) => l.id === selectedId) ?? CODING_LANGUAGES[0],
    [selectedId],
  );

  useEffect(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const container = solarRef.current;
    if (!container) return;

    let inView = false;
    let rafId = 0;
    let startTime = performance.now();
    let pausedAt = 0;
    let totalPausedMs = 0;
    let lastZenithCheck = 0;

    const applyAngles = (elapsedSec: number) => {
      const angles = {} as Record<CodingLanguage['id'], number>;
      for (const lang of CODING_LANGUAGES) {
        const cfg = ORBIT_PLANET_SCHEDULE[lang.id];
        const angle = computeOrbitAngleDeg(cfg.startDeg, cfg.durationSec, elapsedSec);
        angles[lang.id] = angle;

        const orbitEl = orbitRefs.current[lang.id];
        if (orbitEl) {
          orbitEl.style.transform = `rotate(${angle.toFixed(2)}deg)`;
        }
        const planetEl = planetRefs.current[lang.id];
        if (planetEl) {
          planetEl.style.transform = `rotate(${(-angle).toFixed(2)}deg)`;
        }
      }
      return angles;
    };

    // Initial placement
    applyAngles(0);
    if (reducedMotion) return;

    const tick = (now: number) => {
      if (!inView) return;

      if (hoverPausedRef.current) {
        if (pausedAt === 0) pausedAt = now;
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      if (pausedAt !== 0) {
        totalPausedMs += now - pausedAt;
        pausedAt = 0;
      }

      const elapsedSec = (now - startTime - totalPausedMs) / 1000;
      const angles = applyAngles(elapsedSec);

      if (now >= manualUntilRef.current && now - lastZenithCheck > 220) {
        lastZenithCheck = now;
        const zenithLang = pickTopZenithLanguage(angles, selectedIdRef.current, 22);
        if (zenithLang !== selectedIdRef.current) {
          setSelectedId(zenithLang);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (visible && !inView) {
          inView = true;
          if (pausedAt !== 0) {
            totalPausedMs += performance.now() - pausedAt;
            pausedAt = 0;
          }
          rafId = window.requestAnimationFrame(tick);
        } else if (!visible && inView) {
          inView = false;
          if (pausedAt === 0) pausedAt = performance.now();
          window.cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(container);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const handleSelectLanguage = (id: CodingLanguage['id']) => {
    manualUntilRef.current = performance.now() + 5500;
    setSelectedId(id);
  };

  return (
    <section id="skills" aria-labelledby="skills-heading" className="skills-section">
      <div className="container">
        <header className="section-header section-header-compact">
          <span className="section-index font-mono-tabular">04.</span>
          <span className="section-label font-mono-tabular">
            <RiseText>Tools &amp; Technologies</RiseText>
          </span>
          <span className="section-line" aria-hidden="true" />
        </header>

        <div data-zoom="zoom-in" className="zoom-reveal skills-intro">
          <div className="skills-heading-wrap">
            <p className="skills-eyebrow font-mono-tabular">
              <RiseText>My Toolkit · Always Evolving</RiseText>
            </p>
            <h2 id="skills-heading" className="skills-heading font-display">
              <RiseText>Skills that</RiseText>{' '}
              <em className="heading-italic">
                <RiseText delay={80}>build</RiseText>
              </em>{' '}
              <RiseText delay={120}>the bigger picture.</RiseText>
            </h2>
          </div>
          <p className="skills-subtitle">
            <RiseText delay={60} maxStaggerMs={380}>
              Each coding language automatically displays its proficiency and role on the right as
              it passes over the top of
            </RiseText>{' '}
            <strong className="text-strong">
              <RiseText delay={180}>BK</RiseText>
            </strong>{' '}
            <RiseText delay={200} maxStaggerMs={200}>
              — or click any icon anytime.
            </RiseText>
          </p>
        </div>

        <div className="skills-grid">
          {/* Left: Solar System */}
          <div data-zoom="zoom-right" className="zoom-reveal skills-solar-col">
            <div
              ref={solarRef}
              id="skills-solar-system"
              data-testid="skills-solar-system"
              className="solar-system"
              onMouseEnter={() => {
                hoverPausedRef.current = true;
              }}
              onMouseLeave={() => {
                hoverPausedRef.current = false;
              }}
            >
              <div aria-hidden="true" className="solar-glow" />
              <div aria-hidden="true" className="solar-zenith-beam">
                <span className="solar-zenith-dot" />
                <span className="solar-zenith-line" />
              </div>

              <div id="solar-orbits-root" className="solar-orbits-root">
                {CODING_LANGUAGES.map((lang) => {
                  const cfg = ORBIT_PLANET_SCHEDULE[lang.id];
                  const isSelected = selectedId === lang.id;
                  return (
                    <div
                      key={lang.id}
                      ref={(el) => {
                        orbitRefs.current[lang.id] = el;
                      }}
                      className={`solar-orbit${isSelected ? ' is-selected' : ''}`}
                      style={{
                        width: `${cfg.orbitSizePercent}%`,
                        height: `${cfg.orbitSizePercent}%`,
                      }}
                    >
                      <div className="solar-planet-anchor">
                        <button
                          ref={(el) => {
                            planetRefs.current[lang.id] = el;
                          }}
                          type="button"
                          aria-label={`${lang.name} (${lang.proficiencyPercent}%)`}
                          aria-pressed={isSelected}
                          onClick={() => handleSelectLanguage(lang.id)}
                          className={`solar-planet${isSelected ? ' is-selected' : ''}`}
                        >
                          <PlanetIcon id={lang.id} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div aria-label="BK core" className="solar-sun">
                <span className="solar-sun-text font-display">BK</span>
              </div>
            </div>
          </div>

          {/* Right: Skill Detail Panel */}
          <div data-zoom="zoom-left" data-zoom-delay="80" className="zoom-reveal">
            <div className="skill-detail-stack" data-testid="skill-detail-panel">
              <div className="skill-detail-card">
                <div className="skill-detail-head">
                  <div className="skill-detail-identity">
                    <span id="skill-detail-icon" className="skill-detail-icon-box">
                      <PlanetIcon id={selectedLang.id} />
                    </span>
                    <h3 id="skill-detail-name" data-testid="skill-detail-name" className="skill-detail-name">
                      {selectedLang.name}
                    </h3>
                  </div>

                  <div className="skill-detail-meta">
                    <span id="skill-detail-category" className="text-secondary">
                      {selectedLang.category}
                    </span>
                    <span className="text-accent" aria-hidden="true">
                      ·
                    </span>
                    <span
                      id="skill-detail-percent"
                      data-testid="skill-detail-percent"
                      className="skill-detail-percent font-mono-tabular"
                    >
                      {selectedLang.proficiencyPercent}%
                    </span>
                  </div>
                </div>

                <div
                  id="skill-detail-progressbar"
                  role="progressbar"
                  aria-label={`${selectedLang.name} proficiency`}
                  aria-valuenow={selectedLang.proficiencyPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="skill-progress-track"
                >
                  <div
                    id="skill-detail-progressfill"
                    className="skill-progress-fill"
                    style={{ width: `${selectedLang.proficiencyPercent}%` }}
                  />
                </div>

                <div className="skill-detail-body">
                  <p id="skill-detail-usage" data-testid="skill-detail-usage" className="skill-detail-usage">
                    {selectedLang.usedFor}
                  </p>
                  <ul id="skill-detail-tasks" className="skill-detail-tasks">
                    {selectedLang.tasks.map((task) => (
                      <li key={task}>
                        <span className="skill-task-dot" aria-hidden="true" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div
                id="skill-switcher-group"
                role="group"
                aria-label="Select coding language"
                className="skill-switcher-group"
              >
                {CODING_LANGUAGES.map((lang) => {
                  const isSelected = selectedId === lang.id;
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectLanguage(lang.id)}
                      className={`skill-switch-btn${isSelected ? ' is-selected' : ''}`}
                    >
                      <span className="skill-switch-icon">
                        <PlanetIcon id={lang.id} />
                      </span>
                      <span>{lang.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
