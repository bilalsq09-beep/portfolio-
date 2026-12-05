import { useEffect, useState } from 'react';
import { PROFILE } from '../utils/portfolioLogic';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'services', label: 'What I Do', index: '03' },
  { id: 'skills', label: 'Skills', index: '04' },
  { id: 'work', label: 'Work', index: '05' },
  { id: 'experience', label: 'Experience', index: '06' },
  { id: 'contact', label: 'Contact', index: '07' },
] as const;

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onOpenResume,
}: {
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenResume: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header className="navbar-wrapper">
        <div className={`pill-navbar${scrolled ? ' is-scrolled' : ''}`}>
          <a
            href="#home"
            aria-label={`${PROFILE.name} — Back to top`}
            data-scrolled={scrolled ? 'true' : 'false'}
            className="navbar-brand"
          >
            <span className="brand-full">{PROFILE.name}</span>
            <span className="brand-mono">{PROFILE.monogram}</span>
          </a>

          <div className="navbar-divider navbar-divider-desktop" aria-hidden="true" />

          <nav aria-label="Primary navigation" className="navbar-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link${activeSection === item.id ? ' is-active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="navbar-divider" aria-hidden="true" />

          <div className="navbar-actions">
            <a href="#contact" className="navbar-cta">
              <span className="navbar-cta-dot" aria-hidden="true" />
              <span>Let&apos;s Talk</span>
              <span className="navbar-cta-circle" aria-hidden="true">
                <svg
                  className="icon-xxs navbar-cta-arrow"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </span>
            </a>

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className="mobile-menu-btn"
            >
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
                <line x1="4" x2="20" y1="8" y2="8" />
                <line x1="4" x2="20" y1="16" y2="16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!drawerOpen}
        className={`mobile-drawer${drawerOpen ? ' is-open' : ''}`}
      >
        <div className="mobile-drawer-header">
          <span className="mobile-drawer-brand">{PROFILE.name}</span>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
            className="mobile-drawer-close"
          >
            <svg
              className="icon-sm"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <nav aria-label="Mobile sections" className="mobile-drawer-nav">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setDrawerOpen(false)}
              className={`mobile-nav-link${activeSection === item.id ? ' is-active' : ''}`}
            >
              <span>{item.label}</span>
              <span className="mobile-nav-index font-mono-tabular">{item.index}</span>
            </a>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              onOpenResume();
            }}
            className="mobile-action-pill"
          >
            <span>View Resume</span>
          </button>

          <button type="button" onClick={onToggleTheme} className="mobile-action-pill">
            <span>{theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
          </button>
        </div>
      </div>
    </>
  );
}
