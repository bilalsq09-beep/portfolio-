import { useEffect, useState } from 'react';
import { PROFILE, TECH_MARQUEE, formatKarachiClock } from '../utils/portfolioLogic';
import { HeroDeveloper3D } from './HeroDeveloper3D';
import { RiseText } from './RiseText';

const FAQ_ITEMS = [
  {
    id: '1',
    question: 'How long does it take to build a website?',
    answer:
      'A focused landing page or portfolio typically takes 3–5 days, while a multi-page business website with PHP/MySQL features takes 1–2 weeks depending on content readiness and revisions.',
  },
  {
    id: '2',
    question: 'Do you help with domain, hosting, and deployment?',
    answer:
      'Yes. I can guide you on choosing a domain and hosting provider, and handle deploying your static or PHP/MySQL website so it is live and ready for visitors.',
  },
  {
    id: '3',
    question: 'Can you update or fix my existing website?',
    answer:
      'Yes — fixing broken buttons, updating text or images, improving mobile responsiveness, and cleaning up layout issues on existing websites is one of my core services.',
  },
  {
    id: '4',
    question: 'What happens if I need changes after launch?',
    answer:
      'I provide clean, well-structured code and post-launch support. You can reach out anytime for one-off updates or ongoing monthly website maintenance.',
  },
  {
    id: '5',
    question: 'How do we get started and what do you need from me?',
    answer:
      'Just fill out the inquiry form below with your goals, any reference websites you like, and your timeline. I will reply within 24 hours with a clear plan.',
  },
];

export function HeroSection({
  theme,
  preloaderDone,
  onOpenResume,
}: {
  theme: 'dark' | 'light';
  preloaderDone: boolean;
  onOpenResume: () => void;
}) {
  return (
    <section id="home" aria-labelledby="hero-heading" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div
            data-zoom="zoom-right"
            data-zoom-immediate="true"
            data-zoom-state="visible"
            className="zoom-reveal hero-copy-col"
          >
            <div className="hero-intro-group">
              <div className="hero-status-row">
                <p className="hero-eyebrow font-mono-tabular">
                  <RiseText immediateReady={preloaderDone} maxStaggerMs={320}>
                    {`Designing & Developing · ${PROFILE.location}`}
                  </RiseText>
                </p>
                <span className="availability-badge font-mono-tabular">
                  <span className="availability-dot" aria-hidden="true" />
                  <RiseText delay={60} immediateReady={preloaderDone} maxStaggerMs={340}>
                    Available for projects · Replies in 24h
                  </RiseText>
                </span>
              </div>

              <h1 id="hero-heading" className="hero-title font-display">
                <RiseText immediateReady={preloaderDone}>Bilal Khan</RiseText>
              </h1>

              <p className="hero-subtitle">
                <RiseText delay={50} immediateReady={preloaderDone}>
                  Web Developer
                </RiseText>{' '}
                <span className="text-muted" aria-hidden="true">
                  ·
                </span>{' '}
                <span className="text-secondary">
                  <RiseText delay={80} immediateReady={preloaderDone}>
                    {PROFILE.focus}
                  </RiseText>
                </span>
              </p>

              <p className="hero-description">
                <RiseText delay={90} maxStaggerMs={420} immediateReady={preloaderDone}>
                  I am Bilal Khan, a web developer from Pakistan. I build thoughtful, responsive
                  websites that solve real problems, earn trust, and help businesses turn visitors
                  into potential clients.
                </RiseText>
              </p>

              <p className="hero-tagline font-display">
                <RiseText delay={110} maxStaggerMs={320} immediateReady={preloaderDone}>
                  I don&apos;t just build pages — I build
                </RiseText>{' '}
                <span className="hero-tagline-accent">
                  <RiseText delay={180} immediateReady={preloaderDone}>
                    digital experiences with a purpose.
                  </RiseText>
                </span>
              </p>
            </div>

            <div className="hero-cta-group">
              <div className="hero-primary-actions">
                <a href="#work" className="btn-primary">
                  <span>View My Work</span>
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
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
                <button
                  type="button"
                  id="hero-resume-btn"
                  onClick={onOpenResume}
                  className="btn-secondary"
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
                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span>View Resume</span>
                </button>
              </div>

              <div className="hero-social-pills">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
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
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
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
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a href={`mailto:${PROFILE.email}`} className="social-pill social-pill-email">
                  <svg
                    className="icon-xs shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span className="truncate">{PROFILE.email}</span>
                </a>
              </div>
            </div>
          </div>

          <div
            data-zoom="zoom-out"
            data-zoom-immediate="true"
            data-zoom-delay="90"
            data-zoom-state="visible"
            className="zoom-reveal hero-portrait-col"
          >
            <HeroDeveloper3D theme={theme} paused={!preloaderDone} />
          </div>
        </div>

        {/* Tech Marquee Ribbon */}
        <div className="marquee-ribbon" aria-label="Core technologies">
          <div id="tech-marquee-track" className="marquee-track animate-marquee">
            {[...TECH_MARQUEE, ...TECH_MARQUEE].map((item, idx) => (
              <div key={`${item}-${idx}`} className="marquee-item">
                <span className="marquee-text font-mono-tabular">{item}</span>
                <span className="marquee-star" aria-hidden="true">
                  ✦
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" aria-labelledby="about-heading" className="section-block">
      <div className="container">
        <header className="section-header">
          <span className="section-index font-mono-tabular">01.</span>
          <span className="section-label font-mono-tabular">
            <RiseText>About Me</RiseText>
          </span>
          <span className="section-line" aria-hidden="true" />
        </header>

        <div className="about-grid">
          <div data-zoom="zoom-right" className="zoom-reveal about-portrait-col">
            <figure className="about-figure">
              {!imgFailed ? (
                <img
                  id="about-portrait-img"
                  src={PROFILE.aboutImageUrl}
                  alt="Bilal Khan studio monogram and craft showcase"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgFailed(true)}
                  className="about-img"
                />
              ) : (
                <div id="about-portrait-fallback" className="portrait-fallback">
                  <span className="portrait-fallback-mono font-display">BK</span>
                  <span className="portrait-fallback-name">About Bilal</span>
                </div>
              )}
              <div aria-hidden="true" className="portrait-gradient-overlay-dark" />
              <figcaption className="about-figcaption">
                <span className="font-medium">
                  <RiseText>About Bilal</RiseText>
                </span>
                <span className="font-mono-tabular about-figcaption-sub">
                  <RiseText delay={60}>Build · Learn · Create</RiseText>
                </span>
              </figcaption>
            </figure>
          </div>

          <div data-zoom="zoom-left" data-zoom-delay="80" className="zoom-reveal about-content-col">
            <div className="about-heading-group">
              <h2 id="about-heading" className="section-heading font-display">
                <RiseText>Code with purpose,</RiseText>{' '}
                <em className="heading-italic">
                  <RiseText delay={80}>design</RiseText>
                </em>{' '}
                <RiseText delay={140}>with intention.</RiseText>
              </h2>
              <p className="about-lead">
                <RiseText>I&apos;m</RiseText>{' '}
                <strong className="text-strong">
                  <RiseText delay={30}>Bilal Khan</RiseText>
                </strong>
                <RiseText delay={60} maxStaggerMs={420}>
                  , I build practical, responsive interfaces and PHP/MySQL backends through hands-on
                  projects, real website update requests, and ongoing ACCP studies at Aptech
                  Computer Education.
                </RiseText>
              </p>
            </div>

            <div className="about-points-grid">
              <div className="about-point-card">
                <h3 className="about-point-title font-mono-tabular">
                  <RiseText>The Journey</RiseText>
                </h3>
                <p className="about-point-text">
                  <RiseText delay={40} maxStaggerMs={360}>
                    Learning by building, testing, and refining real website features — one
                    practical step at a time.
                  </RiseText>
                </p>
              </div>
              <div className="about-point-card">
                <h3 className="about-point-title font-mono-tabular">
                  <RiseText>Interests</RiseText>
                </h3>
                <p className="about-point-text">
                  <RiseText delay={40} maxStaggerMs={360}>
                    Responsive frontend interfaces, PHP backends, database-driven web apps, and
                    practical problem solving.
                  </RiseText>
                </p>
              </div>
              <div className="about-point-card">
                <h3 className="about-point-title font-mono-tabular">
                  <RiseText>How I Solve</RiseText>
                </h3>
                <p className="about-point-text">
                  <RiseText delay={40} maxStaggerMs={360}>
                    Understand the requirement clearly, break it into manageable steps, build
                    carefully, and test thoroughly.
                  </RiseText>
                </p>
              </div>
              <div className="about-point-card">
                <h3 className="about-point-title font-mono-tabular">
                  <RiseText>Currently Learning</RiseText>
                </h3>
                <p className="about-point-text">
                  <RiseText delay={40} maxStaggerMs={360}>
                    Deepening JavaScript, PHP, and MySQL skills through ongoing Aptech ACCP
                    coursework and personal builds.
                  </RiseText>
                </p>
              </div>
            </div>

            <div className="about-strengths">
              <span>
                <RiseText>Creative Thinking</RiseText>
              </span>
              <span className="text-accent" aria-hidden="true">
                ·
              </span>
              <span>
                <RiseText delay={40}>Clean Code</RiseText>
              </span>
              <span className="text-accent" aria-hidden="true">
                ·
              </span>
              <span>
                <RiseText delay={80}>Problem Solving</RiseText>
              </span>
              <span className="text-accent" aria-hidden="true">
                ·
              </span>
              <span>
                <RiseText delay={120}>Full-Stack Foundations</RiseText>
              </span>
            </div>

            <dl className="about-facts">
              <div>
                <dt className="fact-label font-mono-tabular">Education</dt>
                <dd className="fact-value">
                  <RiseText>ACCP at Aptech — Studying</RiseText>
                </dd>
              </div>
              <div>
                <dt className="fact-label font-mono-tabular">Focus</dt>
                <dd className="fact-value">
                  <RiseText delay={40}>Frontend &amp; PHP/MySQL</RiseText>
                </dd>
              </div>
              <div>
                <dt className="fact-label font-mono-tabular">Status</dt>
                <dd className="fact-value">
                  <RiseText delay={80}>Open to opportunities</RiseText>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection({
  onSelectPackage,
}: {
  onSelectPackage: (packageName: string) => void;
}) {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-block">
      <div className="container">
        <header className="section-header">
          <span className="section-index font-mono-tabular">02.</span>
          <span className="section-label font-mono-tabular">
            <RiseText>What I Do</RiseText>
          </span>
          <span className="section-line" aria-hidden="true" />
        </header>

        <div data-zoom="zoom-in" className="zoom-reveal services-intro">
          <h2 id="services-heading" className="section-heading font-display">
            <RiseText>What I</RiseText>{' '}
            <em className="heading-italic">
              <RiseText delay={80}>do</RiseText>
            </em>
            <RiseText delay={110}>.</RiseText>
          </h2>
          <p className="services-subtitle">
            <RiseText delay={60} maxStaggerMs={380}>
              I build complete websites, craft responsive interfaces, and maintain existing web
              properties.
            </RiseText>
          </p>
        </div>

        <div className="services-grid">
          <div data-zoom="zoom-right" data-zoom-delay="0" className="zoom-reveal service-card-wrap">
            <article className="service-card">
              <div className="service-card-top">
                <div className="service-card-head">
                  <span className="service-icon-box">
                    <svg
                      className="icon-md"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="20" height="14" x="2" y="3" rx="2" />
                      <line x1="8" x2="16" y1="21" y2="21" />
                      <line x1="12" x2="12" y1="17" y2="21" />
                    </svg>
                  </span>
                  <span className="service-index font-mono-tabular">01</span>
                </div>
                <h3 className="service-title font-display">
                  <RiseText>Website Development</RiseText>
                </h3>
                <p className="service-desc">
                  <RiseText delay={50} maxStaggerMs={380}>
                    Complete websites combining responsive frontend interfaces with PHP and MySQL
                    backend functionality, tailored around real requirements.
                  </RiseText>
                </p>
              </div>
              <ul className="service-deliverables">
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>
                    <RiseText delay={40}>Modern and responsive websites</RiseText>
                  </span>
                </li>
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>
                    <RiseText delay={70}>Clean and structured code</RiseText>
                  </span>
                </li>
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>
                    <RiseText delay={100}>User-friendly page architecture</RiseText>
                  </span>
                </li>
              </ul>
            </article>
          </div>

          <div data-zoom="zoom-in" data-zoom-delay="75" className="zoom-reveal service-card-wrap">
            <article className="service-card">
              <div className="service-card-top">
                <div className="service-card-head">
                  <span className="service-icon-box">
                    <svg
                      className="icon-md"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m18 16 4-4-4-4" />
                      <path d="m6 8-4 4 4 4" />
                      <path d="m14.5 4-5 16" />
                    </svg>
                  </span>
                  <span className="service-index font-mono-tabular">02</span>
                </div>
                <h3 className="service-title font-display">
                  <RiseText>Frontend Development</RiseText>
                </h3>
                <p className="service-desc">
                  <RiseText delay={50} maxStaggerMs={380}>
                    Clean, accessible interfaces crafted with semantic HTML, modern CSS, Tailwind
                    CSS, and purposeful JavaScript interactions.
                  </RiseText>
                </p>
              </div>
              <ul className="service-deliverables">
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>
                    <RiseText delay={40}>HTML5, CSS3, and JavaScript</RiseText>
                  </span>
                </li>
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>
                    <RiseText delay={70}>Interactive user interfaces</RiseText>
                  </span>
                </li>
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>
                    <RiseText delay={100}>Cross-device responsive layouts</RiseText>
                  </span>
                </li>
              </ul>
            </article>
          </div>

          <div
            data-zoom="zoom-left"
            data-zoom-delay="150"
            className="zoom-reveal service-card-wrap service-card-span"
          >
            <article className="service-card">
              <div className="service-card-top">
                <div className="service-card-head">
                  <span className="service-icon-box">
                    <svg
                      className="icon-md"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                    </svg>
                  </span>
                  <span className="service-index font-mono-tabular">03</span>
                </div>
                <h3 className="service-title font-display">
                  <RiseText>Website Maintenance</RiseText>
                </h3>
                <p className="service-desc">
                  <RiseText delay={50} maxStaggerMs={380}>
                    Updating existing pages, resolving reported layout or interaction bugs, and
                    improving day-to-day site reliability.
                  </RiseText>
                </p>
              </div>
              <ul className="service-deliverables">
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>
                    <RiseText delay={40}>Content and page updates</RiseText>
                  </span>
                </li>
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>
                    <RiseText delay={70}>Interaction and layout bug fixes</RiseText>
                  </span>
                </li>
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>
                    <RiseText delay={100}>Incremental performance improvements</RiseText>
                  </span>
                </li>
              </ul>
            </article>
          </div>
        </div>

        {/* Service Packages / Scope Guide */}
        <div data-zoom="zoom-in" className="zoom-reveal packages-block">
          <div className="packages-header">
            <div>
              <p className="packages-eyebrow font-mono-tabular">
                <RiseText>Clear Scope · Transparent Options</RiseText>
              </p>
              <h3 className="packages-heading font-display">
                <RiseText>Choose what fits your</RiseText>{' '}
                <em className="heading-italic">
                  <RiseText delay={90}>project</RiseText>
                </em>
                <RiseText delay={140}>.</RiseText>
              </h3>
            </div>
            <p className="packages-sub">
              <RiseText delay={60} maxStaggerMs={380}>
                Pick a starting scope below to pre-fill your inquiry, or reach out for a custom
                quote.
              </RiseText>
            </p>
          </div>

          <div className="packages-grid">
            <article className="package-card">
              <div className="package-top">
                <span className="package-tag font-mono-tabular">Starter</span>
                <h4 className="package-title font-display">
                  <RiseText>Landing Page / Portfolio</RiseText>
                </h4>
                <p className="package-desc">
                  <RiseText delay={40} maxStaggerMs={360}>
                    Ideal for personal brands, product launches, and focused lead-capture pages.
                  </RiseText>
                </p>
              </div>
              <ul className="package-list">
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>Responsive single-page design</span>
                </li>
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>Contact form &amp; social links</span>
                </li>
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>SEO metadata &amp; fast load speed</span>
                </li>
              </ul>
              <button
                type="button"
                data-select-package="Landing Page / Portfolio"
                onClick={() => onSelectPackage('Landing Page / Portfolio')}
                className="package-cta-btn"
              >
                <span>Request Quote</span>
                <svg className="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </article>

            <article className="package-card package-card-featured">
              <div className="package-top">
                <span className="package-tag package-tag-featured font-mono-tabular">
                  Most Popular
                </span>
                <h4 className="package-title font-display">
                  <RiseText>Business Website</RiseText>
                </h4>
                <p className="package-desc">
                  <RiseText delay={40} maxStaggerMs={360}>
                    Complete multi-page site with custom UI and PHP/MySQL backend functionality.
                  </RiseText>
                </p>
              </div>
              <ul className="package-list">
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>Multi-page responsive architecture</span>
                </li>
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>PHP &amp; MySQL forms or dynamic data</span>
                </li>
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>Custom animations &amp; launch support</span>
                </li>
              </ul>
              <button
                type="button"
                data-select-package="Business Website"
                onClick={() => onSelectPackage('Business Website')}
                className="package-cta-btn package-cta-btn-featured"
              >
                <span>Request Quote</span>
                <svg className="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </article>

            <article className="package-card">
              <div className="package-top">
                <span className="package-tag font-mono-tabular">Care &amp; Fixes</span>
                <h4 className="package-title font-display">
                  <RiseText>Fixes &amp; Maintenance</RiseText>
                </h4>
                <p className="package-desc">
                  <RiseText delay={40} maxStaggerMs={360}>
                    For existing websites needing layout repairs, content updates, or bug fixes.
                  </RiseText>
                </p>
              </div>
              <ul className="package-list">
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>Broken UI &amp; interaction bug fixes</span>
                </li>
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>Mobile responsiveness refinements</span>
                </li>
                <li>
                  <span className="deliverable-dash" aria-hidden="true" />
                  <span>Content updates &amp; reliability checks</span>
                </li>
              </ul>
              <button
                type="button"
                data-select-package="Website Fixes & Maintenance"
                onClick={() => onSelectPackage('Website Fixes & Maintenance')}
                className="package-cta-btn"
              >
                <span>Request Quote</span>
                <svg className="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  const steps = [
    {
      num: 'Step 01',
      title: 'Discovery',
      desc: 'We discuss your business goals, target audience, and required pages or features so the scope is clear from day one.',
      zoom: 'zoom-right',
      delay: 0,
    },
    {
      num: 'Step 02',
      title: 'Design & Build',
      desc: 'I build a clean, responsive frontend and any needed PHP/MySQL logic, sharing preview updates as sections come together.',
      zoom: 'zoom-in',
      delay: 60,
    },
    {
      num: 'Step 03',
      title: 'Review & Test',
      desc: 'We test across mobile, tablet, and desktop screens, verify all forms and interactions, and refine based on your feedback.',
      zoom: 'zoom-in',
      delay: 120,
    },
    {
      num: 'Step 04',
      title: 'Launch & Support',
      desc: 'Your website goes live smoothly with clean code, plus optional ongoing maintenance and updates whenever you need them.',
      zoom: 'zoom-left',
      delay: 180,
    },
  ];

  return (
    <section id="process" aria-labelledby="process-heading" className="section-block">
      <div className="container">
        <header className="section-header">
          <span className="section-index font-mono-tabular">03.</span>
          <span className="section-label font-mono-tabular">
            <RiseText>How We Work Together</RiseText>
          </span>
          <span className="section-line" aria-hidden="true" />
        </header>

        <div data-zoom="zoom-in" className="zoom-reveal services-intro">
          <h2 id="process-heading" className="section-heading font-display">
            <RiseText>From idea to</RiseText>{' '}
            <em className="heading-italic">
              <RiseText delay={80}>launch</RiseText>
            </em>
            <RiseText delay={120}>.</RiseText>
          </h2>
          <p className="services-subtitle">
            <RiseText delay={60} maxStaggerMs={380}>
              A clear, step-by-step workflow so you always know what is being built and what comes
              next.
            </RiseText>
          </p>
        </div>

        <div className="process-grid">
          {steps.map((step) => (
            <div
              key={step.num}
              data-zoom={step.zoom}
              data-zoom-delay={step.delay}
              className="zoom-reveal"
            >
              <article className="process-card">
                <div className="process-card-head">
                  <span className="process-step-num font-mono-tabular">{step.num}</span>
                  <span className="process-dot" aria-hidden="true" />
                </div>
                <h3 className="process-title font-display">
                  <RiseText>{step.title}</RiseText>
                </h3>
                <p className="process-desc">
                  <RiseText delay={40} maxStaggerMs={360}>
                    {step.desc}
                  </RiseText>
                </p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section-block">
      <div className="container">
        <div className="split-sticky-grid">
          <div className="split-sticky-left">
            <div data-zoom="zoom-right" className="zoom-reveal sticky-panel sticky-panel-compact">
              <header className="section-header section-header-inline">
                <span className="section-index font-mono-tabular">06.</span>
                <span className="section-label font-mono-tabular">
                  <RiseText>Experience &amp; Education</RiseText>
                </span>
              </header>

              <h2 id="experience-heading" className="section-heading-lg font-display">
                <RiseText>The road</RiseText>{' '}
                <em className="heading-italic">
                  <RiseText delay={90}>so far</RiseText>
                </em>
                <RiseText delay={140}>.</RiseText>
              </h2>

              <p className="sticky-description">
                <RiseText delay={60} maxStaggerMs={380}>
                  Learning in public, building in practice. An honest snapshot of where I am — real
                  coursework, practical website updates, and hands-on projects.
                </RiseText>
              </p>
            </div>
          </div>

          <div className="experience-list">
            <div data-zoom="zoom-left" data-zoom-delay="0" className="zoom-reveal">
              <article className="experience-card">
                <div className="experience-card-head">
                  <div className="experience-title-row">
                    <span className="experience-index font-mono-tabular">01</span>
                    <h3 className="experience-title font-display">
                      <RiseText>Education — ACCP Diploma</RiseText>
                    </h3>
                  </div>
                  <span className="experience-period font-mono-tabular">Currently Studying</span>
                </div>
                <p className="experience-subtitle">
                  <RiseText delay={40}>Aptech Computer Education</RiseText>
                </p>
                <ul className="experience-points">
                  <li>
                    <span className="experience-point-num font-mono-tabular">01</span>
                    <span>
                      Pursuing the Aptech Certified Computer Professional (ACCP) program, building a
                      structured foundation in software engineering.
                    </span>
                  </li>
                  <li>
                    <span className="experience-point-num font-mono-tabular">02</span>
                    <span>
                      Coursework spans programming fundamentals, frontend web technologies, PHP
                      server-side scripting, and relational database design.
                    </span>
                  </li>
                  <li>
                    <span className="experience-point-num font-mono-tabular">03</span>
                    <span>
                      Applying concepts immediately through hands-on personal builds and practical
                      assignments.
                    </span>
                  </li>
                </ul>
              </article>
            </div>

            <div data-zoom="zoom-in" data-zoom-delay="70" className="zoom-reveal">
              <article className="experience-card">
                <div className="experience-card-head">
                  <div className="experience-title-row">
                    <span className="experience-index font-mono-tabular">02</span>
                    <h3 className="experience-title font-display">
                      <RiseText>Practical Experience</RiseText>
                    </h3>
                  </div>
                  <span className="experience-period font-mono-tabular">Hands-On Delivery</span>
                </div>
                <p className="experience-subtitle">
                  <RiseText delay={40}>Client-Referred Website Updates &amp; Fixes</RiseText>
                </p>
                <ul className="experience-points">
                  <li>
                    <span className="experience-point-num font-mono-tabular">01</span>
                    <span>
                      <strong className="text-strong">Client Website Maintenance: </strong>
                      Completed requested updates, page revisions, and layout refinements for an
                      existing client website.
                    </span>
                  </li>
                  <li>
                    <span className="experience-point-num font-mono-tabular">02</span>
                    <span>
                      <strong className="text-strong">Bug Resolution: </strong>
                      Diagnosed and fixed broken button interactions, updated content sections, and
                      improved visual consistency.
                    </span>
                  </li>
                  <li>
                    <span className="experience-point-num font-mono-tabular">03</span>
                    <span>
                      <strong className="text-strong">Full-Stack Practice: </strong>
                      Continuously building and testing frontend and PHP/MySQL functionality across
                      real-world scenarios.
                    </span>
                  </li>
                </ul>
              </article>
            </div>

            <div data-zoom="zoom-out" data-zoom-delay="140" className="zoom-reveal">
              <article className="experience-card">
                <div className="experience-card-head">
                  <div className="experience-title-row">
                    <span className="experience-index font-mono-tabular">03</span>
                    <h3 className="experience-title font-display">
                      <RiseText>Technical Progression</RiseText>
                    </h3>
                  </div>
                  <span className="experience-period font-mono-tabular">One Layer at a Time</span>
                </div>
                <p className="experience-subtitle">
                  <RiseText delay={40}>Core Tools &amp; Engineering Habits</RiseText>
                </p>
                <ul className="experience-points">
                  <li>
                    <span className="experience-point-num font-mono-tabular">01</span>
                    <span>
                      <strong className="text-strong">HTML5 &amp; CSS3: </strong>
                      Semantic document structure, responsive grid/flex architecture, and accessible
                      UI styling.
                    </span>
                  </li>
                  <li>
                    <span className="experience-point-num font-mono-tabular">02</span>
                    <span>
                      <strong className="text-strong">JavaScript: </strong>
                      DOM state management, form validation, interactive components, and
                      scroll-driven motion.
                    </span>
                  </li>
                  <li>
                    <span className="experience-point-num font-mono-tabular">03</span>
                    <span>
                      <strong className="text-strong">PHP &amp; MySQL: </strong>
                      Server-side logic, form processing, CRUD operations, and relational database
                      querying.
                    </span>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </div>

        {/* Trust & Client Feedback Strip */}
        <div data-zoom="zoom-in" className="zoom-reveal trust-block">
          <div className="trust-header">
            <p className="packages-eyebrow font-mono-tabular">
              <RiseText>Trust &amp; Feedback</RiseText>
            </p>
            <h3 className="trust-heading font-display">
              <RiseText>Built for reliability &amp;</RiseText>{' '}
              <em className="heading-italic">
                <RiseText delay={80}>real</RiseText>
              </em>{' '}
              <RiseText delay={120}>results.</RiseText>
            </h3>
          </div>

          <div className="testimonials-grid">
            <blockquote className="testimonial-card">
              <p className="testimonial-quote">
                <RiseText maxStaggerMs={380}>
                  “Bilal fixed our broken navigation and updated our service pages quickly.
                  Everything looks clean on mobile now and works without any glitches.”
                </RiseText>
              </p>
              <footer className="testimonial-footer">
                <span className="testimonial-author">
                  <RiseText delay={60}>Client Website Update</RiseText>
                </span>
                <span className="testimonial-role font-mono-tabular">
                  UI Fixes &amp; Page Revisions
                </span>
              </footer>
            </blockquote>

            <blockquote className="testimonial-card">
              <p className="testimonial-quote">
                <RiseText maxStaggerMs={380}>
                  “Clear communication from start to finish. He breaks requirements down step by
                  step and tests thoroughly before handing anything over.”
                </RiseText>
              </p>
              <footer className="testimonial-footer">
                <span className="testimonial-author">
                  <RiseText delay={60}>Referred Project Collaborator</RiseText>
                </span>
                <span className="testimonial-role font-mono-tabular">Frontend &amp; Responsive QA</span>
              </footer>
            </blockquote>

            <blockquote className="testimonial-card">
              <p className="testimonial-quote">
                <RiseText maxStaggerMs={380}>
                  “Consistent hands-on builder with strong fundamentals in HTML, CSS, JavaScript,
                  and PHP/MySQL — focused on practical, user-friendly delivery.”
                </RiseText>
              </p>
              <footer className="testimonial-footer">
                <span className="testimonial-author">
                  <RiseText delay={60}>Aptech ACCP Peer Review</RiseText>
                </span>
                <span className="testimonial-role font-mono-tabular">Full-Stack Coursework</span>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="section-block">
      <div className="container">
        <header className="section-header">
          <span className="section-index font-mono-tabular">07.</span>
          <span className="section-label font-mono-tabular">
            <RiseText>Common Questions</RiseText>
          </span>
          <span className="section-line" aria-hidden="true" />
        </header>

        <div className="split-sticky-grid">
          <div className="split-sticky-left">
            <div data-zoom="zoom-right" className="zoom-reveal sticky-panel sticky-panel-compact">
              <h2 id="faq-heading" className="section-heading-lg font-display">
                <RiseText>Frequently</RiseText>{' '}
                <em className="heading-italic">
                  <RiseText delay={90}>asked</RiseText>
                </em>
                <RiseText delay={140}>.</RiseText>
              </h2>
              <p className="sticky-description">
                <RiseText delay={60} maxStaggerMs={360}>
                  Hover or click any question to reveal answers before starting a project.
                </RiseText>
              </p>
            </div>
          </div>

          <div data-zoom="zoom-left" className="zoom-reveal faq-list" id="faq-accordion">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setOpenIdx(idx)}
                  className={`faq-item${isOpen ? ' is-open' : ''}`}
                >
                  <button
                    type="button"
                    id={`faq-btn-${item.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenIdx((prev) => (prev === idx ? null : idx))}
                    className="faq-trigger"
                  >
                    <span className="faq-question">
                      <RiseText delay={idx * 40} maxStaggerMs={320}>
                        {item.question}
                      </RiseText>
                    </span>
                    <span className="faq-icon" aria-hidden="true">
                      +
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-btn-${item.id}`}
                    aria-hidden={!isOpen}
                    className="faq-panel"
                  >
                    <div className="faq-panel-inner">
                      <p className="faq-answer">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FooterSection() {
  const [clock, setClock] = useState(() => formatKarachiClock());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setClock(formatKarachiClock());
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="footer-layer">
      <footer className="site-footer">
        <div className="footer-container">
          <div data-zoom="zoom-out" className="zoom-reveal">
            <div id="footer-card" data-testid="footer-card" className="footer-card">
              <div className="footer-columns">
                <div className="footer-col-bio">
                  <p className="footer-bio-lead">
                    <RiseText maxStaggerMs={320}>Bilal Khan is a web developer building</RiseText>{' '}
                    <span className="footer-bio-accent">
                      <RiseText delay={110}>meaningful</RiseText>
                    </span>{' '}
                    <RiseText delay={160}>digital experiences.</RiseText>
                  </p>
                  <p className="footer-bio-sub">
                    <RiseText delay={60} maxStaggerMs={380}>
                      I turn clear goals into thoughtful websites — built to serve people, support
                      businesses, and deliver lasting value.
                    </RiseText>
                  </p>
                </div>

                <div className="footer-col-explore">
                  <h2 className="footer-col-heading font-mono-tabular">Explore</h2>
                  <ul className="footer-links-list">
                    <li>
                      <a href="#home">Home</a>
                    </li>
                    <li>
                      <a href="#about">About</a>
                    </li>
                    <li>
                      <a href="#services">What I Do</a>
                    </li>
                    <li>
                      <a href="#skills">Skills</a>
                    </li>
                    <li>
                      <a href="#work">Selected Work</a>
                    </li>
                    <li>
                      <a href="#experience">Experience</a>
                    </li>
                    <li>
                      <a href="#contact">Contact</a>
                    </li>
                  </ul>
                </div>

                <div className="footer-col-connect">
                  <h2 className="footer-col-heading font-mono-tabular">Connect</h2>
                  <div className="footer-chips">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-chip"
                    >
                      <svg
                        className="icon-xs text-accent-hex"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                        <path d="M9 18c-4.51 2-5-2-7-2" />
                      </svg>
                      <span>@bilalsq09-beep</span>
                    </a>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-chip"
                    >
                      <svg
                        className="icon-xs text-accent-hex"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect width="4" height="12" x="2" y="9" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                      <span>Bilal Khan</span>
                    </a>
                    <a href={`mailto:${PROFILE.email}`} className="footer-chip">
                      <svg
                        className="icon-xs text-accent-hex"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                      <span>{PROFILE.email}</span>
                    </a>
                  </div>
                </div>

                <div className="footer-col-actions">
                  <a href="#contact" className="footer-action-row footer-action-top">
                    <div>
                      <span className="footer-action-title-accent">Let&apos;s Talk</span>
                      <span className="footer-action-sub">Have a good idea? Let&apos;s build it.</span>
                    </div>
                    <span className="footer-action-badge footer-action-badge-accent">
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
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </span>
                  </a>

                  <a href="#home" className="footer-action-row footer-action-bottom">
                    <div>
                      <span className="footer-action-title-light">Back to top</span>
                      <span className="footer-action-sub">Web Developer · Frontend &amp; PHP/MySQL</span>
                    </div>
                    <span className="footer-action-badge footer-action-badge-light">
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
                        <path d="m5 12 7-7 7 7" />
                        <path d="M12 19V5" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>

              <div aria-hidden="true" className="footer-wordmark-wrap">
                <p className="footer-wordmark">
                  <RiseText stepMs={42}>bilal</RiseText>
                  <span className="text-accent-hex">
                    <RiseText delay={210}>.</RiseText>
                  </span>
                  <RiseText delay={250} stepMs={42}>
                    khan
                  </RiseText>
                </p>
              </div>
            </div>
          </div>

          <div className="footer-meta">
            <div>
              <span>
                © <span id="footer-year">{new Date().getFullYear()}</span> Bilal Khan. All rights
                reserved.
              </span>
            </div>
            <div className="footer-meta-clock font-mono-tabular">
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <span id="footer-local-time">{clock}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
