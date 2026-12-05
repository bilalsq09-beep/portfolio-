import { useCallback, useEffect, useRef, useState } from 'react';
import { CosmosBackdrop } from './components/CosmosBackdrop';
import { CustomCursor } from './components/CustomCursor';
import { ProjectModal, ResumeModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { NeoleafPreloader } from './components/NeoleafPreloader';
import {
  AboutSection,
  ExperienceSection,
  FaqSection,
  FooterSection,
  HeroSection,
  ProcessSection,
  ServicesSection,
} from './components/PortfolioSections';
import { SkillsSolarSystem } from './components/SkillsSolarSystem';
import { WorkSection } from './components/WorkSection';
import { ContactSection } from './components/ContactSection';
import { SECTION_IDS, computeScrollProgress, type ProjectItem } from './utils/portfolioLogic';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = window.localStorage.getItem('bilal-portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'dark';
  });

  const [preloaderDone, setPreloaderDone] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') === '1';
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [prefilledSubject, setPrefilledSubject] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const handleToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3200);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle('dark', theme === 'dark');

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#101113' : '#F4F0EA');
    }

    try {
      window.localStorage.setItem('bilal-portfolio-theme', theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const pct = computeScrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight,
      );
      setScrollProgress(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const zoomEls = Array.from(
      document.querySelectorAll<HTMLElement>('.zoom-reveal:not([data-zoom-immediate="true"])'),
    );

    if (reducedMotion) {
      zoomEls.forEach((el) => {
        el.dataset.zoomState = 'visible';
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          if (el.classList.contains('zoom-reveal')) {
            const delay = el.dataset.zoomDelay;
            if (delay) el.style.transitionDelay = `${delay}ms`;
            el.dataset.zoomState = 'visible';
          }
          revealObserver.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    zoomEls.forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        let bestId: string | null = null;
        let bestRatio = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestId = entry.target.id;
          }
        });
        if (bestId) setActiveSection(bestId);
      },
      { threshold: [0.2, 0.45, 0.7], rootMargin: '-15% 0px -35% 0px' },
    );

    SECTION_IDS.forEach((id) => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const handleSelectPackage = useCallback((packageName: string) => {
    setPrefilledSubject(`Quote Inquiry: ${packageName}`);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <div className="app-shell">
      <CustomCursor />

      {/* Top Scroll Progress Bar */}
      <div
        id="scroll-progress-bar"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
        data-testid="scroll-progress-bar"
        className="scroll-progress-bar"
      >
        <div
          id="scroll-progress-fill"
          data-testid="scroll-progress-fill"
          className="scroll-progress-fill"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {!preloaderDone && <NeoleafPreloader onComplete={handlePreloaderComplete} />}

      <a href="#home" className="skip-link">
        Skip to content
      </a>

      <CosmosBackdrop theme={theme} paused={!preloaderDone} />

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="main-content">
        <HeroSection
          theme={theme}
          preloaderDone={preloaderDone}
          onOpenResume={() => setResumeOpen(true)}
        />
        <AboutSection />
        <ServicesSection onSelectPackage={handleSelectPackage} />
        <ProcessSection />
        <SkillsSolarSystem />
        <WorkSection onSelectProject={(proj) => setSelectedProject(proj)} />
        <ExperienceSection />
        <FaqSection />
        <ContactSection prefilledSubject={prefilledSubject} onToast={handleToast} />
      </main>

      <FooterSection />

      {/* Floating Desktop Theme Toggle */}
      <div className="desktop-theme-toggle-wrap">
        <button
          type="button"
          id="desktop-theme-btn"
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={handleToggleTheme}
          className="desktop-theme-btn"
        >
          {theme === 'dark' ? (
            <svg
              id="desktop-theme-sun"
              className="icon-sm"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m6.34 17.66-1.41 1.41" />
              <path d="m19.07 4.93-1.41 1.41" />
            </svg>
          ) : (
            <svg
              id="desktop-theme-moon"
              className="icon-sm"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          )}
        </button>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {toastMessage && (
        <div id="toast-notification" role="status" aria-live="polite" className="toast">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
