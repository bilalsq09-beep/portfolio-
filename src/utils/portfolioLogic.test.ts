import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  computeLiquidWaveY,
  computeNeoleafPreloaderState,
  computeRippleRingState,
  createPreloaderParticles,
  filterProjectsByStack,
  pickTopZenithLanguage,
  resolvePreloaderMilestone,
  stepHero3dZoomDistance,
  stepImageZoomState,
  tokenizeRiseText,
  validateContactForm,
} from './portfolioLogic';

test('NeoLeaf preloader state stays centered during loading and exits cleanly with staggered right-out curtains', () => {
  const defaultMid = computeNeoleafPreloaderState(1900);
  assert.equal(defaultMid.phase, 'loading');
  assert.equal(defaultMid.progress, 50);
  assert.equal(defaultMid.wordmarkTranslateXPercent, 0);
  assert.equal(defaultMid.milestoneText, 'Calibrating 3D studio');

  const start = computeNeoleafPreloaderState(0, 3800, 380, 1080);
  assert.equal(start.phase, 'loading');
  assert.equal(start.progress, 0);
  assert.equal(start.wordmarkTranslateXPercent, 0);
  assert.equal(start.backdropTranslateXPercent, 0);
  assert.equal(start.backdropOpacity, 1);
  assert.equal(start.curtains.primaryXPercent, 0);
  assert.equal(start.curtains.secondaryXPercent, 0);
  assert.equal(start.curtains.accentXPercent, 0);

  const hold = computeNeoleafPreloaderState(3950, 3800, 380, 1080);
  assert.equal(hold.phase, 'hold');
  assert.equal(hold.progress, 100);
  assert.equal(hold.fillRatio, 1);
  assert.equal(hold.wordmarkTranslateXPercent, 0);
  assert.equal(hold.milestoneText, 'Ready to explore');

  // Mid-exit stagger check: primary curtain leads secondary, which leads terracotta accent
  const exit = computeNeoleafPreloaderState(4750, 3800, 380, 1080);
  assert.equal(exit.phase, 'zoom-exit');
  assert.ok(exit.wordmarkTranslateXPercent > 45);
  assert.ok(exit.curtains.primaryXPercent > exit.curtains.secondaryXPercent);
  assert.ok(exit.curtains.secondaryXPercent > exit.curtains.accentXPercent);
  assert.ok(exit.backdropTranslateXPercent > 15);
  assert.ok(exit.wordmarkOpacity < 1 && exit.wordmarkOpacity >= 0);

  const done = computeNeoleafPreloaderState(5400, 3800, 380, 1080);
  assert.equal(done.phase, 'done');
  assert.ok(done.wordmarkTranslateXPercent >= 100);
  assert.equal(done.backdropTranslateXPercent, 100);
  assert.equal(done.backdropOpacity, 0);
  assert.equal(done.curtains.accentXPercent, 100);
});

test('Preloader milestone phrases, deterministic particles, and ripple rings resolve cleanly', () => {
  assert.equal(resolvePreloaderMilestone(5, 'loading'), 'Preparing workspace');
  assert.equal(resolvePreloaderMilestone(42, 'loading'), 'Calibrating 3D studio');
  assert.equal(resolvePreloaderMilestone(76, 'loading'), 'Loading selected works');
  assert.equal(resolvePreloaderMilestone(97, 'loading'), 'Ready to explore');
  assert.equal(resolvePreloaderMilestone(100, 'hold'), 'Ready to explore');

  const particles = createPreloaderParticles(28);
  assert.equal(particles.length, 28);
  assert.ok(particles.every((p) => p.xNorm >= 0 && p.xNorm <= 1 && p.alpha > 0));

  const ringStart = computeRippleRingState(120, 950);
  const ringMid = computeRippleRingState(500, 950);
  const ringEnd = computeRippleRingState(1000, 950);
  assert.equal(ringStart.active, true);
  assert.ok(ringMid.radiusScale > ringStart.radiusScale);
  assert.ok(ringMid.opacity < ringStart.opacity);
  assert.equal(ringEnd.active, false);
  assert.equal(ringEnd.opacity, 0);
});

test('Liquid wave Y coordinate moves smoothly bottom-to-top and responds to pointer/ripple disturbance', () => {
  const y0 = computeLiquidWaveY(100, 800, 200, 0, 0, 10);
  const yMid = computeLiquidWaveY(100, 800, 200, 0.5, 0, 10);
  const y1 = computeLiquidWaveY(100, 800, 200, 1, 0, 10);
  assert.ok(y0 > 200);
  assert.ok(yMid > 75 && yMid < 125);
  assert.ok(y1 < 0);

  const calmMid = computeLiquidWaveY(400, 800, 200, 0.5, 1.2, 10, 2.1);
  const splashedMid = computeLiquidWaveY(400, 800, 200, 0.5, 1.2, 10, 2.1, {
    pointerNormX: 0.52,
    pointerStrength: 0.9,
    rippleFocusNormX: 0.5,
    rippleStrength: 1,
    rippleElapsedSec: 0.08,
  });
  assert.notEqual(calmMid, splashedMid);
});

test('Hero 3D camera zoom clamps between min and max distances and computes zoom percentage', () => {
  const zoomedIn = stepHero3dZoomDistance(3.75, 'in', 2.4, 5.4, 3.75);
  assert.equal(zoomedIn.distance, 3.3);
  assert.ok(zoomedIn.zoomPercent > 100);

  const clampedIn = stepHero3dZoomDistance(2.4, 'in', 2.4, 5.4, 3.75);
  assert.equal(clampedIn.distance, 2.4);

  const clampedOut = stepHero3dZoomDistance(5.4, 'out', 2.4, 5.4, 3.75);
  assert.equal(clampedOut.distance, 5.4);

  const reset = stepHero3dZoomDistance(2.4, 'reset', 2.4, 5.4, 3.75);
  assert.deepEqual(reset, { distance: 3.75, zoomPercent: 100 });
});

test('Project stack filter returns all or matching stack subsets', () => {
  assert.equal(filterProjectsByStack(PROJECTS, 'All').length, 5);
  assert.equal(filterProjectsByStack(PROJECTS, 'GSAP').length, 2);
  assert.equal(filterProjectsByStack(PROJECTS, 'Tailwind CSS').length, 2);
});

test('Skills zenith language picker selects closest language within threshold', () => {
  const selected = pickTopZenithLanguage(
    { html: 120, css: 4, js: 240, php: 190, mysql: 90 },
    'html',
    22,
  );
  assert.equal(selected, 'css');
});

test('Contact form validation rejects missing fields & wrong math and accepts valid input', () => {
  const bad = validateContactForm(
    { name: 'A', email: 'bad', subject: 'Hi', message: 'Short', captchaInput: '99' },
    7,
  );
  assert.ok(bad.name);
  assert.ok(bad.email);
  assert.ok(bad.subject);
  assert.ok(bad.message);
  assert.ok(bad.captchaInput);

  const good = validateContactForm(
    {
      name: 'Ayesha',
      email: 'ayesha@example.com',
      subject: 'Website Redesign',
      message: 'Looking to build a responsive company website.',
      captchaInput: '7',
    },
    7,
  );
  assert.equal(Object.keys(good).length, 0);
});

test('Image zoom state clamps scale and pan offsets', () => {
  const zoomedIn = stepImageZoomState({ scale: 1, offsetX: 0 }, 'in');
  assert.equal(zoomedIn.scale, 1.25);
  const panned = stepImageZoomState(zoomedIn, 'left');
  assert.equal(panned.offsetX, 35);
  const reset = stepImageZoomState(panned, 'reset');
  assert.deepEqual(reset, { scale: 1, offsetX: 0 });
});

test('tokenizeRiseText preserves word boundaries and caps per-letter stagger delay', () => {
  const tokens = tokenizeRiseText('Bilal Khan', 50, 20, 460);
  assert.equal(tokens.length, 3);
  assert.equal(tokens[0].type, 'word');
  assert.equal(tokens[1].type, 'space');
  assert.equal(tokens[2].type, 'word');
  if (tokens[0].type === 'word' && tokens[2].type === 'word') {
    assert.equal(tokens[0].letters.length, 5);
    assert.equal(tokens[0].letters[0].delayMs, 50);
    assert.equal(tokens[2].letters[0].delayMs, 150);
  }

  const longTokens = tokenizeRiseText('A'.repeat(100), 0, 20, 300);
  if (longTokens[0].type === 'word') {
    const lastDelay = longTokens[0].letters[longTokens[0].letters.length - 1].delayMs;
    assert.ok(lastDelay <= 300);
  }
});
