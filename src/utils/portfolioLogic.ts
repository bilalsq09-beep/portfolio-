export interface CodingLanguage {
  id: 'html' | 'css' | 'js' | 'php' | 'mysql';
  name: string;
  category: 'Frontend' | 'Backend' | 'Database';
  proficiencyPercent: number;
  role: string;
  usedFor: string;
  tasks: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  category: string;
  title: string;
  shortTitle: string;
  description: string;
  outcome: string;
  image: string;
  secondaryImage?: string;
  imageAlt: string;
  liveUrl: string;
  stack: string[];
  caseStudy: {
    goal: string;
    approach: string;
    highlights: string[];
  };
}

export interface CurtainLayerOffsets {
  primaryXPercent: number;
  secondaryXPercent: number;
  accentXPercent: number;
  primaryOpacity: number;
  secondaryOpacity: number;
  accentOpacity: number;
}

export interface NeoleafPreloaderState {
  phase: 'loading' | 'hold' | 'zoom-exit' | 'done';
  progress: number;
  fillRatio: number;
  milestoneText: string;
  wordmarkScale: number;
  wordmarkTranslateXPercent: number;
  wordmarkOpacity: number;
  backdropTranslateXPercent: number;
  backdropOpacity: number;
  counterOpacity: number;
  curtains: CurtainLayerOffsets;
}

export interface LiquidWaveDisturbance {
  pointerNormX?: number;
  pointerStrength?: number;
  rippleFocusNormX?: number;
  rippleStrength?: number;
  rippleElapsedSec?: number;
}

export interface PreloaderParticleSeed {
  xNorm: number;
  yNorm: number;
  radiusPx: number;
  speedY: number;
  driftAmp: number;
  driftSpeed: number;
  phase: number;
  alpha: number;
  tint: 'terracotta' | 'ivory';
}

export interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  captchaInput: string;
}

export interface ImageZoomState {
  scale: number;
  offsetX: number;
}

export interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export const INQUIRIES_STORAGE_KEY = 'bilal-portfolio-inquiries';

export const PROFILE = {
  name: 'Bilal Khan',
  monogram: 'BK',
  role: 'Web Developer',
  focus: 'Frontend & PHP/MySQL',
  location: 'Pakistan',
  email: 'billalsq09@gmail.com',
  githubUrl: 'https://github.com/bilalsq09-beep',
  linkedinUrl: 'https://www.linkedin.com/in/bilal-khan-00586b438/',
  resumePdfUrl: '/assets/aistudio/Bilal-Khan-Resume_9398aa34.pdf',
  heroImageUrl: '/assets/aistudio/image_b2d3368e.png',
  aboutImageUrl: '/assets/aistudio/image_b2d3368e.png',
};

export const SECTION_IDS = [
  'home',
  'about',
  'services',
  'skills',
  'work',
  'experience',
  'contact',
] as const;

export const TECH_MARQUEE = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'PHP',
  'MySQL',
  'Tailwind CSS',
  'GSAP',
  'Responsive Design',
  'Git & GitHub',
];

export const CODING_LANGUAGES: CodingLanguage[] = [
  {
    id: 'html',
    name: 'HTML5',
    category: 'Frontend',
    proficiencyPercent: 92,
    role: 'Semantic Markup & Structure',
    usedFor:
      'Builds the structural backbone of every website using clean semantic elements, accessible forms, and search-friendly document hierarchy.',
    tasks: [
      'Structuring responsive landing pages, portfolios, and product layouts',
      'Writing accessible landmarks, headings, and interactive form controls',
      'Configuring clean SEO metadata and Open Graph tags',
    ],
  },
  {
    id: 'css',
    name: 'CSS3',
    category: 'Frontend',
    proficiencyPercent: 88,
    role: 'Responsive Layouts & Motion',
    usedFor:
      'Styles visual design systems, responsive Flexbox and Grid layouts, dark/light themes, and smooth CSS transitions across mobile and desktop screens.',
    tasks: [
      'Crafting mobile-first layouts with Flexbox, CSS Grid, and Tailwind CSS',
      'Designing dark/light color tokens, typography scales, and visual spacing',
      'Building keyframe animations, hover feedback, and responsive UI states',
    ],
  },
  {
    id: 'js',
    name: 'JavaScript',
    category: 'Frontend',
    proficiencyPercent: 82,
    role: 'Interactive UI & Browser Logic',
    usedFor:
      'Powers interactive user experiences including dynamic DOM updates, filtering, modals, form validation, and scroll-driven animations.',
    tasks: [
      'Building interactive project filters, modals, drawers, and shopping cart flows',
      'Handling client-side form validation and dynamic UI state updates',
      'Choreographing smooth scroll motion and interactive reveals with GSAP & Lenis',
    ],
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'Backend',
    proficiencyPercent: 75,
    role: 'Server-Side Logic & Form Handling',
    usedFor:
      'Executes backend logic on the server to process forms securely, handle user sessions and authentication, and connect websites to databases.',
    tasks: [
      'Processing and validating contact, registration, and inquiry forms',
      'Implementing server-side CRUD workflows and authentication checks',
      'Rendering dynamic website content backed by structured server logic',
    ],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    proficiencyPercent: 78,
    role: 'Relational Databases & Queries',
    usedFor:
      'Stores, organizes, and queries structured application data in relational tables to power dynamic content, accounts, and backend records.',
    tasks: [
      'Designing normalized relational tables and foreign-key relationships',
      'Writing SQL queries for creating, reading, updating, and deleting records',
      'Connecting MySQL databases cleanly with PHP backend endpoints',
    ],
  },
];

export const ORBIT_PLANET_SCHEDULE: Record<
  CodingLanguage['id'],
  { startDeg: number; durationSec: number; orbitSizePercent: number }
> = {
  html: { startDeg: 355, durationSec: 14, orbitSizePercent: 40 },
  css: { startDeg: 295, durationSec: 18, orbitSizePercent: 53 },
  js: { startDeg: 240, durationSec: 22, orbitSizePercent: 66 },
  php: { startDeg: 185, durationSec: 26, orbitSizePercent: 79 },
  mysql: { startDeg: 110, durationSec: 30, orbitSizePercent: 92 },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vanta',
    index: '01',
    category: 'Footwear · E-Commerce',
    title: 'VANTA — Shoe Brand Website',
    shortTitle: 'VANTA',
    description:
      'A bold product experience for a performance sneaker brand featuring a 360-degree shoe study, collection browsing, and interactive cart flows.',
    outcome: 'Best for e-commerce brands: 360° product inspection + smooth cart drawer.',
    image: '/assets/previews/vanta.jpg',
    imageAlt: 'VANTA matte black and charcoal sneaker pair photographed in dark studio lighting',
    liveUrl: 'https://preeminent-kitten-8abe26.netlify.app/',
    stack: ['HTML', 'CSS', 'JavaScript'],
    caseStudy: {
      goal: 'Present a performance sneaker through a focused product experience that supports discovery and shopping.',
      approach:
        'Combined a 360-degree shoe study, collection browsing, and cart interactions so visitors can inspect the shoe and move directly into checkout.',
      highlights: [
        '240-frame rotation study framing the flagship silhouette',
        'Interactive collection browsing and cart drawer state',
        'High-contrast editorial typography paired with crisp product specs',
      ],
    },
  },
  {
    id: 'aurui',
    index: '02',
    category: 'Interior Architecture',
    title: 'AURUI — Design Studio',
    shortTitle: 'AURUI',
    description:
      'An editorial studio website presenting interior architecture services, completed residential spaces, and project packages with scroll-led motion.',
    outcome: 'Best for service studios: showcases portfolio spaces & consultation packages.',
    image: '/assets/previews/aurui.jpg',
    secondaryImage: '/assets/previews/aurui-hero.jpg',
    imageAlt: 'AURUI contemporary living space with floor-to-ceiling glass and warm natural light',
    liveUrl: 'https://soft-lollipop-dcc747.netlify.app/',
    stack: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    caseStudy: {
      goal: 'Showcase architectural interiors with an editorial rhythm that highlights spatial craft and consultation packages.',
      approach:
        'Structured clean section pacing with HTML and CSS while introducing GSAP scroll-driven reveals and frame sequencing.',
      highlights: [
        'Scroll-led spatial walkthrough across 240 architectural frames',
        'Clear presentation of studio services, packages, and consultations',
        'Warm neutral palette engineered to let interior photography lead',
      ],
    },
  },
  {
    id: 'luma-house',
    index: '03',
    category: 'Architecture · Smart Home',
    title: 'LUMA HOUSE — Smart Home Concept',
    shortTitle: 'LUMA HOUSE',
    description:
      'A responsive architectural concept focused on modern residential clarity, thermal comfort, and an integrated climate control story.',
    outcome: 'Best for real estate & tech: clear technical specs across mobile & desktop.',
    image: '/assets/previews/luma-house.jpg',
    imageAlt: 'LUMA HOUSE contemporary white architectural residence exterior view',
    liveUrl: 'https://astounding-horse-c1279d.netlify.app/',
    stack: ['HTML', 'Tailwind CSS', 'JavaScript'],
    caseStudy: {
      goal: 'Communicate architectural clarity alongside smart climate control features without overwhelming visitors.',
      approach:
        'Built responsive architectural sections and interactive technical details with Tailwind CSS and vanilla JavaScript.',
      highlights: [
        'Full-bleed architectural exterior framing with uncluttered navigation',
        'Interactive technical specification walkthroughs',
        'Responsive section transitions across desktop and mobile viewports',
      ],
    },
  },
  {
    id: 'aurum-coffee',
    index: '04',
    category: 'Artisan Coffee · Brand',
    title: 'Aurum Coffee — Brand Experience',
    shortTitle: 'Aurum Coffee',
    description:
      'A warm artisan coffee presentation built around single-origin roasts, menu discovery, and tactile brand storytelling.',
    outcome: 'Best for hospitality & retail: inviting storefront with effortless menu browsing.',
    image: '/assets/previews/aurum-coffee.jpg',
    imageAlt: 'Aurum Coffee artisan latte art and cold brew shared over a warm wooden table',
    liveUrl: 'https://stellular-sprinkles-e6d187.netlify.app/',
    stack: ['HTML', 'CSS', 'JavaScript'],
    caseStudy: {
      goal: 'Create an inviting digital storefront that highlights single-origin coffee craft and simplifies menu exploration.',
      approach:
        'Paired expressive serif headings with warm espresso tones, clear product discovery sections, and responsive layout grids.',
      highlights: [
        'Focused hero hierarchy leading directly to collection and story',
        'Structured roast catalog and gallery presentation',
        'Balanced contrast over warm photography',
      ],
    },
  },
  {
    id: 'lumora',
    index: '05',
    category: 'Smart Lighting · Product',
    title: 'LUMORA — Smart Lighting Product',
    shortTitle: 'LUMORA',
    description:
      'A refined product launch page for an architectural smart bulb highlighting borosilicate craft, light quality, and smooth scroll choreography.',
    outcome: 'Best for product launches: guided feature storytelling & spec clarity.',
    image: '/assets/previews/lumora.png',
    imageAlt: 'LUMORA architectural smart bulb with hand-blown borosilicate glass dome and machined metal base',
    liveUrl: 'https://charming-starship-0925f8.netlify.app/',
    stack: ['HTML', 'Tailwind CSS', 'JavaScript', 'GSAP', 'Lenis'],
    caseStudy: {
      goal: 'Make the smart bulb materials, photonic output, and technical specifications intuitive to explore.',
      approach:
        'Shaped the page as a tactile launch story using GSAP timelines and Lenis smooth scrolling to guide visitors through each engineering detail.',
      highlights: [
        'Editorial monochrome canvas spotlighting the machined bulb form',
        'Synchronized scroll progress indicator and smooth Lenis inertia',
        'Clean material and lumen breakdown for spec-conscious buyers',
      ],
    },
  },
];

export const PROJECT_STACK_FILTERS = ['All', 'HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'GSAP'];

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function resolvePreloaderMilestone(
  progress: number,
  phase: NeoleafPreloaderState['phase'],
): string {
  if (phase !== 'loading' || progress >= 96) {
    return 'Ready to explore';
  }
  if (progress >= 62) {
    return 'Loading selected works';
  }
  if (progress >= 28) {
    return 'Calibrating 3D studio';
  }
  return 'Preparing workspace';
}

export function createPreloaderParticles(count = 28): PreloaderParticleSeed[] {
  const safeCount = Math.max(0, Math.round(count));
  const seeds: PreloaderParticleSeed[] = [];
  for (let i = 0; i < safeCount; i += 1) {
    const h1 = Math.sin((i + 1) * 12.9898) * 43758.5453;
    const r1 = h1 - Math.floor(h1);
    const h2 = Math.sin((i + 1) * 78.233) * 24634.6345;
    const r2 = h2 - Math.floor(h2);
    const h3 = Math.sin((i + 1) * 45.164) * 19283.4712;
    const r3 = h3 - Math.floor(h3);

    seeds.push({
      xNorm: r1,
      yNorm: r2,
      radiusPx: 1 + r3 * 2.1,
      speedY: 0.016 + r3 * 0.026,
      driftAmp: 6 + r1 * 14,
      driftSpeed: 0.55 + r2 * 0.85,
      phase: r1 * Math.PI * 2,
      alpha: 0.16 + r3 * 0.34,
      tint: i % 3 === 0 ? 'ivory' : 'terracotta',
    });
  }
  return seeds;
}

export function computeRippleRingState(
  elapsedMs: number,
  durationMs = 950,
): { active: boolean; progress: number; radiusScale: number; opacity: number } {
  const safeDuration = Math.max(1, durationMs);
  if (elapsedMs < 0 || elapsedMs >= safeDuration) {
    return { active: false, progress: 1, radiusScale: 1, opacity: 0 };
  }
  const progress = elapsedMs / safeDuration;
  const easedOut = 1 - Math.pow(1 - progress, 3);
  return {
    active: true,
    progress,
    radiusScale: 0.15 + easedOut * 0.85,
    opacity: Math.max(0, (1 - progress) * (1 - progress * 0.35)),
  };
}

/**
 * Pure state machine for the NeoLeaf-inspired loading screen:
 * 1. `loading` (0 -> loadDurationMs): liquid wave rises slowly from 0% to 100% inside the centered wordmark.
 * 2. `hold` (loadDurationMs -> +holdMs): brief beat at 100% solid white fill as `loading... 100 %` fades out.
 * 3. `zoom-exit` (+holdMs -> +exitMs): wordmark & staggered multi-layer curtains glide right out to reveal the portfolio.
 * 4. `done`: preloader unmounts and exposes the portfolio below.
 */
export function computeNeoleafPreloaderState(
  elapsedMs: number,
  loadDurationMs = 3800,
  holdDurationMs = 380,
  exitDurationMs = 1080,
): NeoleafPreloaderState {
  const safeLoad = Math.max(1, loadDurationMs);
  const safeHold = Math.max(0, holdDurationMs);
  const safeExit = Math.max(1, exitDurationMs);
  const t = Math.max(0, elapsedMs);

  if (t < safeLoad) {
    const linear = t / safeLoad;
    const eased = linear < 0.5 ? 2 * linear * linear : 1 - Math.pow(-2 * linear + 2, 2) / 2;
    const progress = Math.min(99, Math.round(eased * 100));
    return {
      phase: 'loading',
      progress,
      fillRatio: eased,
      milestoneText: resolvePreloaderMilestone(progress, 'loading'),
      wordmarkScale: 1,
      wordmarkTranslateXPercent: 0,
      wordmarkOpacity: 1,
      backdropTranslateXPercent: 0,
      backdropOpacity: 1,
      counterOpacity: 1,
      curtains: {
        primaryXPercent: 0,
        secondaryXPercent: 0,
        accentXPercent: 0,
        primaryOpacity: 1,
        secondaryOpacity: 1,
        accentOpacity: 1,
      },
    };
  }

  if (t < safeLoad + safeHold) {
    const holdRatio = safeHold === 0 ? 1 : (t - safeLoad) / safeHold;
    return {
      phase: 'hold',
      progress: 100,
      fillRatio: 1,
      milestoneText: resolvePreloaderMilestone(100, 'hold'),
      wordmarkScale: 1,
      wordmarkTranslateXPercent: 0,
      wordmarkOpacity: 1,
      backdropTranslateXPercent: 0,
      backdropOpacity: 1,
      counterOpacity: Math.max(0, 1 - holdRatio * 2),
      curtains: {
        primaryXPercent: 0,
        secondaryXPercent: 0,
        accentXPercent: 0,
        primaryOpacity: 1,
        secondaryOpacity: 1,
        accentOpacity: 1,
      },
    };
  }

  const exitElapsed = t - (safeLoad + safeHold);
  if (exitElapsed < safeExit) {
    const p = exitElapsed / safeExit;
    const wordmarkProgress = easeInOutCubic(Math.min(1, p / 0.72));
    const wordmarkTranslateXPercent = wordmarkProgress * 115;
    const wordmarkScale = 1 + wordmarkProgress * 0.06;
    const wordmarkOpacity = Math.max(0, 1 - Math.pow(Math.min(1, p / 0.8), 1.6));

    const primaryEased = easeInOutCubic((p - 0.08) / 0.7);
    const secondaryEased = easeInOutCubic((p - 0.22) / 0.68);
    const accentEased = easeInOutCubic((p - 0.34) / 0.66);

    const primaryXPercent = primaryEased * 102;
    const secondaryXPercent = secondaryEased * 102;
    const accentXPercent = accentEased * 100;
    const backdropTranslateXPercent = Math.min(100, secondaryXPercent);
    const backdropOpacity = Math.max(0, 1 - Math.max(0, (p - 0.72) / 0.28));

    return {
      phase: 'zoom-exit',
      progress: 100,
      fillRatio: 1,
      milestoneText: resolvePreloaderMilestone(100, 'zoom-exit'),
      wordmarkScale,
      wordmarkTranslateXPercent,
      wordmarkOpacity,
      backdropTranslateXPercent,
      backdropOpacity,
      counterOpacity: 0,
      curtains: {
        primaryXPercent,
        secondaryXPercent,
        accentXPercent,
        primaryOpacity: 1,
        secondaryOpacity: 1,
        accentOpacity: Math.max(0, 1 - Math.max(0, (p - 0.8) / 0.2) * 0.35),
      },
    };
  }

  return {
    phase: 'done',
    progress: 100,
    fillRatio: 1,
    milestoneText: resolvePreloaderMilestone(100, 'done'),
    wordmarkScale: 1.06,
    wordmarkTranslateXPercent: 115,
    wordmarkOpacity: 0,
    backdropTranslateXPercent: 100,
    backdropOpacity: 0,
    counterOpacity: 0,
    curtains: {
      primaryXPercent: 102,
      secondaryXPercent: 102,
      accentXPercent: 100,
      primaryOpacity: 0,
      secondaryOpacity: 0,
      accentOpacity: 0,
    },
  };
}

/**
 * Pure sine wave surface vertical position in canvas pixel coordinates,
 * optionally modulated by interactive cursor focus and click splash ripples.
 */
export function computeLiquidWaveY(
  x: number,
  width: number,
  height: number,
  fillRatio: number,
  timeRad: number,
  amplitude = 10,
  frequency = 2.1,
  disturbance?: LiquidWaveDisturbance,
): number {
  const clamped = Math.max(0, Math.min(1, fillRatio));
  const safeWidth = Math.max(1, width);
  const travel = height + amplitude * 4;
  const baseLevel = height + amplitude * 2 - clamped * travel;
  const waveAmp = clamped <= 0.01 || clamped >= 0.99 ? amplitude * 0.25 : amplitude;
  const xRatio = x / safeWidth;
  const normalizedX = xRatio * Math.PI * 2 * frequency;
  let y = baseLevel + Math.sin(normalizedX + timeRad) * waveAmp;

  if (disturbance && clamped > 0.02 && clamped < 0.985) {
    const ptrStrength = clamp01(disturbance.pointerStrength ?? 0);
    if (ptrStrength > 0.001 && disturbance.pointerNormX !== undefined) {
      const dxPtr = xRatio - clamp01(disturbance.pointerNormX);
      const envelope = Math.exp(-(dxPtr * dxPtr) / 0.022);
      y += Math.sin(dxPtr * 22 - timeRad * 2.1) * amplitude * 0.9 * ptrStrength * envelope;
    }

    const ripStrength = clamp01(disturbance.rippleStrength ?? 0);
    if (ripStrength > 0.001 && disturbance.rippleFocusNormX !== undefined) {
      const dxRip = xRatio - clamp01(disturbance.rippleFocusNormX);
      const elapsedSec = disturbance.rippleElapsedSec ?? 0;
      const envelope = Math.exp(-(dxRip * dxRip) / 0.055);
      y +=
        Math.cos(Math.abs(dxRip) * 28 - elapsedSec * 14) *
        amplitude *
        1.55 *
        ripStrength *
        envelope;
    }
  }

  return y;
}

export function stepHero3dZoomDistance(
  currentDistance: number,
  action: 'in' | 'out' | 'reset',
  minDistance = 2.4,
  maxDistance = 5.4,
  defaultDistance = 3.75,
): { distance: number; zoomPercent: number } {
  const STEP = 0.45;
  let nextDistance = defaultDistance;
  if (action === 'in') {
    nextDistance = Math.max(minDistance, Math.round((currentDistance - STEP) * 100) / 100);
  } else if (action === 'out') {
    nextDistance = Math.min(maxDistance, Math.round((currentDistance + STEP) * 100) / 100);
  }
  const zoomPercent = Math.round((defaultDistance / Math.max(0.1, nextDistance)) * 100);
  return { distance: nextDistance, zoomPercent };
}

export function computeOrbitAngleDeg(startDeg: number, durationSec: number, elapsedSec: number): number {
  const deg = (startDeg + (elapsedSec / durationSec) * 360) % 360;
  return deg < 0 ? deg + 360 : deg;
}

export function angularDistanceFromTop(angleDeg: number): number {
  const norm = ((angleDeg % 360) + 360) % 360;
  return Math.min(norm, 360 - norm);
}

export function pickTopZenithLanguage(
  angles: Record<CodingLanguage['id'], number>,
  currentId: CodingLanguage['id'],
  thresholdDeg = 22,
): CodingLanguage['id'] {
  let bestId: CodingLanguage['id'] | null = null;
  let bestDist = Infinity;
  for (const lang of CODING_LANGUAGES) {
    const dist = angularDistanceFromTop(angles[lang.id]);
    if (dist <= thresholdDeg && dist < bestDist) {
      bestDist = dist;
      bestId = lang.id;
    }
  }
  return bestId ?? currentId;
}

export function filterProjectsByStack(projects: ProjectItem[], filter: string): ProjectItem[] {
  if (filter === 'All') return projects;
  const normalized = filter.toLowerCase();
  return projects.filter((project) =>
    project.stack.some((tech) => tech.toLowerCase() === normalized),
  );
}

export function createMathChallenge(): { a: number; b: number; answer: number; label: string } {
  const a = Math.floor(Math.random() * 9) + 1;
  const b = Math.floor(Math.random() * 9) + 1;
  return { a, b, answer: a + b, label: `${a} + ${b}` };
}

export function validateContactForm(
  values: ContactValues,
  expectedCaptchaAnswer: number,
): Partial<Record<keyof ContactValues, string>> {
  const errors: Partial<Record<keyof ContactValues, string>> = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write a message (at least 10 characters).';
  }
  const trimmedCaptcha = values.captchaInput.trim();
  if (!trimmedCaptcha || Number(trimmedCaptcha) !== expectedCaptchaAnswer) {
    errors.captchaInput = 'Incorrect answer — please check the math question.';
  }
  return errors;
}

export function buildMailtoHref(values: ContactValues): string {
  const subject = encodeURIComponent(`[Portfolio Inquiry] ${values.subject.trim()}`);
  const body = encodeURIComponent(
    `Hi Bilal,\n\n${values.message.trim()}\n\nFrom: ${values.name.trim()} (${values.email.trim()})`,
  );
  return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
}

export function saveInquiryToStorage(values: ContactValues): StoredInquiry[] {
  const record: StoredInquiry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: values.name.trim(),
    email: values.email.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
    createdAt: new Date().toISOString(),
  };
  let existing: StoredInquiry[] = [];
  try {
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    }
  } catch {
    existing = [];
  }
  const updated = [record, ...existing];
  try {
    window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function stepCursorFollower(
  current: number,
  target: number,
  ease = 0.42,
  maxLagPx = 6,
): number {
  const next = current + (target - current) * ease;
  const delta = target - next;
  if (Math.abs(delta) <= maxLagPx) return next;
  return target - Math.sign(delta) * maxLagPx;
}

export function resolveCursorPresentation(meta: {
  isTextInput: boolean;
  cursorLabel: string | null;
  isInteractive: boolean;
}): { mode: 'default' | 'pointer' | 'badge' | 'text'; label: string } {
  if (meta.isTextInput) return { mode: 'text', label: '' };
  const cleanLabel = (meta.cursorLabel || '').trim();
  if (cleanLabel.length > 0) return { mode: 'badge', label: cleanLabel };
  if (meta.isInteractive) return { mode: 'pointer', label: '' };
  return { mode: 'default', label: '' };
}

export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  clientHeight: number,
): number {
  const scrollable = scrollHeight - clientHeight;
  if (scrollable <= 0) return 0;
  const raw = (scrollY / scrollable) * 100;
  return Math.max(0, Math.min(100, Math.round(raw * 10) / 10));
}

export function formatKarachiClock(date: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Karachi',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  } catch {
    return 'PKT';
  }
}

export function stepImageZoomState(
  current: ImageZoomState,
  action: 'in' | 'out' | 'left' | 'right' | 'reset',
): ImageZoomState {
  const MIN_SCALE = 1;
  const MAX_SCALE = 2.25;
  const SCALE_STEP = 0.25;
  const PAN_STEP = 35;

  const clampPan = (offset: number, scale: number) => {
    const maxOffset = Math.round(140 * Math.max(0, scale - 1));
    if (maxOffset === 0) return 0;
    return Math.max(-maxOffset, Math.min(maxOffset, offset));
  };

  switch (action) {
    case 'reset':
      return { scale: 1, offsetX: 0 };
    case 'in': {
      const nextScale = Math.min(MAX_SCALE, Math.round((current.scale + SCALE_STEP) * 100) / 100);
      return { scale: nextScale, offsetX: clampPan(current.offsetX, nextScale) };
    }
    case 'out': {
      const nextScale = Math.max(MIN_SCALE, Math.round((current.scale - SCALE_STEP) * 100) / 100);
      return { scale: nextScale, offsetX: clampPan(current.offsetX, nextScale) };
    }
    case 'left': {
      const targetScale = current.scale <= 1 ? 1.5 : current.scale;
      return { scale: targetScale, offsetX: clampPan(current.offsetX + PAN_STEP, targetScale) };
    }
    case 'right': {
      const targetScale = current.scale <= 1 ? 1.5 : current.scale;
      return { scale: targetScale, offsetX: clampPan(current.offsetX - PAN_STEP, targetScale) };
    }
    default:
      return current;
  }
}

export type RiseTextToken =
  | { type: 'space'; key: string; value: string }
  | {
      type: 'word';
      key: string;
      letters: Array<{ key: string; char: string; delayMs: number }>;
    };

export function tokenizeRiseText(
  rawText: string,
  delay = 0,
  stepMs = 18,
  maxStaggerMs = 460,
): RiseTextToken[] {
  const parts = rawText.split(/(\s+)/);
  const nonSpaceChars = Array.from(rawText.replace(/\s+/g, '')).length;
  const totalChars = Math.max(1, nonSpaceChars);
  const effectiveStep = Math.min(stepMs, maxStaggerMs / totalChars);
  let charCounter = 0;

  const tokens: RiseTextToken[] = [];
  parts.forEach((part, partIdx) => {
    if (!part) return;
    if (/^\s+$/.test(part)) {
      tokens.push({ type: 'space', key: `sp-${partIdx}`, value: part });
      return;
    }
    const letters = Array.from(part).map((char, letterIdx) => {
      const charDelay = Math.round(delay + charCounter * effectiveStep);
      charCounter += 1;
      return {
        key: `ch-${partIdx}-${letterIdx}`,
        char,
        delayMs: charDelay,
      };
    });
    tokens.push({
      type: 'word',
      key: `wd-${partIdx}`,
      letters,
    });
  });

  return tokens;
}

