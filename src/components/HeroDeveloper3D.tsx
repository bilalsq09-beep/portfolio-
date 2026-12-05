import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { stepHero3dZoomDistance } from '../utils/portfolioLogic';

interface HeroDeveloper3DProps {
  theme: 'dark' | 'light';
  paused?: boolean;
}

const DEFAULT_CAM_DIST = 3.75;
const MIN_CAM_DIST = 2.4;
const MAX_CAM_DIST = 5.4;

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createWoodGrainTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#3b281c';
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 2) {
    const wave = Math.sin(y * 0.045) * 14 + Math.cos(y * 0.13) * 5;
    const shade = 44 + Math.round(Math.sin(y * 0.09 + wave * 0.05) * 11);
    ctx.fillStyle = `rgb(${shade + 20}, ${shade}, ${Math.max(12, shade - 14)})`;
    ctx.fillRect(0, y, 512, 2);
  }

  // Subtle plank variation bands
  ctx.globalAlpha = 0.08;
  for (let i = 0; i < 18; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#1b110b' : '#6b4933';
    ctx.fillRect(0, i * 28, 512, 10);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  tex.anisotropy = anisotropy;
  return tex;
}

function createMonitorCodeTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;

  // Editor background
  ctx.fillStyle = '#0d1117';
  ctx.fillRect(0, 0, 1024, 640);

  // Top title bar
  ctx.fillStyle = '#161b22';
  ctx.fillRect(0, 0, 1024, 42);
  ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(28 + i * 22, 21, 6.5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#8b949e';
  ctx.font = '600 16px monospace';
  ctx.fillText('portfolio-engine.tsx — Bilal Khan Studio', 120, 27);

  // Left sidebar explorer
  ctx.fillStyle = '#11161d';
  ctx.fillRect(0, 42, 200, 598);
  ctx.fillStyle = '#e7b99b';
  ctx.font = '600 15px monospace';
  ctx.fillText('WORKSPACE', 20, 78);

  const files = ['src/', '  App.tsx', '  Hero3D.tsx', '  api.php', '  schema.sql', '  theme.css'];
  files.forEach((f, idx) => {
    ctx.fillStyle = idx === 2 ? '#ffffff' : '#7d8590';
    if (idx === 2) {
      ctx.fillStyle = 'rgba(196, 119, 82, 0.22)';
      ctx.fillRect(10, 96 + idx * 34, 180, 28);
      ctx.fillStyle = '#f4f0ea';
    }
    ctx.font = '14px monospace';
    ctx.fillText(f, 20, 115 + idx * 34);
  });

  // Syntax highlighted code lines
  const lines: Array<[string, string][]> = [
    [
      ['import ', '#ff7b72'],
      ['{ createExperience } ', '#d2a8ff'],
      ['from ', '#ff7b72'],
      ["'./studio/core';", '#a5d6ff'],
    ],
    [],
    [
      ['export const ', '#ff7b72'],
      ['bilalPortfolio ', '#79c0ff'],
      ['= ', '#c9d1d9'],
      ['defineBuild({', '#d2a8ff'],
    ],
    [
      ['  stack: ', '#79c0ff'],
      ["['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL']", '#a5d6ff'],
      [',', '#c9d1d9'],
    ],
    [
      ['  motion: ', '#79c0ff'],
      ["'interactive-3d-viewport'", '#a5d6ff'],
      [',', '#c9d1d9'],
    ],
    [
      ['  database: ', '#79c0ff'],
      ['connectMySQL(', '#d2a8ff'],
      ["'bilal_prod'", '#a5d6ff'],
      ['),', '#c9d1d9'],
    ],
    [
      ['  craft: ', '#79c0ff'],
      ['() => ', '#ff7b72'],
      ['renderResponsiveExperience()', '#7ee787'],
      [',', '#c9d1d9'],
    ],
    [['});', '#d2a8ff']],
    [],
    [['// Live Preview Telemetry · 60 FPS · Responsive Ready', '#6e7681']],
    [
      ['await ', '#ff7b72'],
      ['deployToClient(', '#d2a8ff'],
      ['{ status: ', '#c9d1d9'],
      ["'READY'", '#7ee787'],
      [' });', '#c9d1d9'],
    ],
  ];

  ctx.font = '18px monospace';
  lines.forEach((segments, row) => {
    const y = 104 + row * 34;
    ctx.fillStyle = '#484f58';
    ctx.fillText(String(row + 1).padStart(2, ' '), 222, y);

    let x = 272;
    segments.forEach(([text, color]) => {
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
      x += ctx.measureText(text).width;
    });
  });

  // Mini live preview card on right side of monitor
  ctx.fillStyle = '#161b22';
  ctx.strokeStyle = '#c47752';
  ctx.lineWidth = 2;
  ctx.fillRect(675, 420, 310, 175);
  ctx.strokeRect(675, 420, 310, 175);

  ctx.fillStyle = '#e7b99b';
  ctx.font = '700 15px sans-serif';
  ctx.fillText('LIVE BUILD PREVIEW', 696, 454);
  ctx.fillStyle = '#f4f0ea';
  ctx.font = '700 22px sans-serif';
  ctx.fillText('Bilal Khan Studio', 696, 492);
  ctx.fillStyle = '#8b949e';
  ctx.font = '14px monospace';
  ctx.fillText('Frontend · PHP · MySQL', 696, 522);

  ctx.fillStyle = '#c47752';
  ctx.fillRect(696, 545, 116, 30);
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 13px sans-serif';
  ctx.fillText('DEPLOYED OK', 712, 565);

  // Bottom terminal strip
  ctx.fillStyle = '#090c10';
  ctx.fillRect(200, 560, 455, 80);
  ctx.fillStyle = '#7ee787';
  ctx.font = '14px monospace';
  ctx.fillText('$ npm run build  ✓ compiled cleanly (0 errors)', 218, 594);
  ctx.fillStyle = '#79c0ff';
  ctx.fillText('$ mysql> SELECT * FROM projects WHERE live = 1;', 218, 620);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

function createLaptopScreenTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0b1018';
  ctx.fillRect(0, 0, 512, 320);

  ctx.fillStyle = '#161e2b';
  ctx.fillRect(0, 0, 512, 32);
  ctx.fillStyle = '#e7b99b';
  ctx.font = '600 13px monospace';
  ctx.fillText('zsh · ~/bilal-projects/api-server', 18, 21);

  const rows = [
    ['[PHP 8.3]', ' PDO MySQL connection established', '#7ee787'],
    ['[SQL]', ' Indexing portfolio_inquiries (0.4ms)', '#79c0ff'],
    ['[GSAP]', ' ScrollReveal timeline registered', '#d2a8ff'],
    ['[CSS]', ' Responsive grid breakpoints verified', '#e7b99b'],
    ['[BUILD]', ' Bundle ready -> https://bilal.dev', '#7ee787'],
  ];

  ctx.font = '13px monospace';
  rows.forEach(([tag, msg, col], i) => {
    const y = 72 + i * 42;
    ctx.fillStyle = col;
    ctx.fillText(tag, 20, y);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(msg, 108, y);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 124);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.58)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.24)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function HeroDeveloper3D({ theme, paused = false }: HeroDeveloper3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(paused);
  const targetDistanceRef = useRef(DEFAULT_CAM_DIST);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const themeUpdateRef = useRef<((nextTheme: 'dark' | 'light') => void) | null>(null);
  const [zoomPercent, setZoomPercent] = useState(100);
  const [sceneReady, setSceneReady] = useState(false);

  pausedRef.current = paused;

  useEffect(() => {
    themeUpdateRef.current?.(theme);
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(320, container.clientWidth);
    const height = Math.max(320, container.clientHeight);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.className = 'hero-3d-canvas';
    renderer.domElement.setAttribute('data-testid', 'hero-3d-canvas');
    renderer.domElement.setAttribute(
      'aria-label',
      'Interactive 3D developer character working at a studio computer setup',
    );
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const applySceneTheme = (t: 'dark' | 'light') => {
      const bgHex = t === 'dark' ? 0x121418 : 0xe9e1d5;
      scene.background = new THREE.Color(bgHex);
      scene.fog = new THREE.Fog(bgHex, 6.5, 14.5);
    };
    applySceneTheme(theme);
    themeUpdateRef.current = applySceneTheme;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 30);
    // Hero 3/4 studio framing facing the seated developer + monitor setup
    camera.position.set(1.95, 1.88, 3.1);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0.05, 1.02, -0.05);
    controls.enablePan = false;
    controls.enableZoom = false; // Prevent scroll-hijack; zoom controlled via buttons
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.minAzimuthAngle = -Math.PI * 0.42;
    controls.maxAzimuthAngle = Math.PI * 0.45;
    controls.update();

    // Sync initial distance exactly to DEFAULT_CAM_DIST along the view ray
    const initialDir = camera.position.clone().sub(controls.target).normalize();
    camera.position.copy(controls.target).addScaledVector(initialDir, DEFAULT_CAM_DIST);
    controls.update();

    // 3-Point Warm/Cool Studio Lighting + Screen Glow
    const hemiLight = new THREE.HemisphereLight(0xc8dcff, 0x2a211b, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffead4, 2.25);
    keyLight.position.set(3.2, 4.4, 3.1);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 12;
    keyLight.shadow.camera.left = -2.5;
    keyLight.shadow.camera.right = 2.5;
    keyLight.shadow.camera.top = 2.5;
    keyLight.shadow.camera.bottom = -2.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe7b99b, 1.15);
    rimLight.position.set(-3.2, 2.8, -2.5);
    scene.add(rimLight);

    const screenBounceLight = new THREE.PointLight(0x7cc6ff, 1.45, 3.6, 1.8);
    screenBounceLight.position.set(0.0, 1.24, -0.18);
    scene.add(screenBounceLight);

    const lampGlowLight = new THREE.PointLight(0xffb884, 1.25, 2.6, 2);
    lampGlowLight.position.set(0.92, 1.25, -0.2);
    scene.add(lampGlowLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const woodTex = createWoodGrainTexture(maxAniso);
    const monitorTex = createMonitorCodeTexture(maxAniso);
    const laptopTex = createLaptopScreenTexture(maxAniso);
    const shadowTex = createContactShadowTexture();

    const disposables: Array<{ dispose: () => void }> = [woodTex, monitorTex, laptopTex, shadowTex, envRT];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposables.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      disposables.push(m);
      return m;
    };

    // Grounded Floor Disc & Contact Shadow
    const floorMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: theme === 'dark' ? 0x16191f : 0xdfd6c8,
        roughness: 0.92,
        metalness: 0.04,
      }),
    );
    const floorDisc = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(3.8, 48)), floorMat);
    floorDisc.rotation.x = -Math.PI / 2;
    floorDisc.receiveShadow = true;
    scene.add(floorDisc);

    // Update floor color cleanly on theme toggle
    const origApplyTheme = applySceneTheme;
    themeUpdateRef.current = (nextTheme) => {
      origApplyTheme(nextTheme);
      floorMat.color.setHex(nextTheme === 'dark' ? 0x16191f : 0xdfd6c8);
      requestRenderRef.current?.();
    };

    const contactShadow = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(3.2, 2.7)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
        }),
      ),
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.set(0, 0.015, 0.1);
    scene.add(contactShadow);

    // Materials with calibrated PBR roughness/metalness contrast
    const walnutMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: woodTex,
        roughness: 0.52,
        metalness: 0.05,
      }),
    );
    const matteSteelMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x20242c,
        roughness: 0.45,
        metalness: 0.82,
      }),
    );
    const brushedAlumMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xc2c7d0,
        roughness: 0.24,
        metalness: 0.92,
      }),
    );
    const deskMatMaterial = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1a1d23,
        roughness: 0.88,
        metalness: 0.02,
      }),
    );
    const terracottaMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xc47752,
        roughness: 0.38,
        metalness: 0.12,
      }),
    );

    // Realistic Skin, Hair, Cloth, Eye & Glasses Materials
    const skinMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xc88d68,
        roughness: 0.52,
        metalness: 0.0,
        clearcoat: 0.06,
        clearcoatRoughness: 0.65,
        sheen: 0.22,
        sheenColor: new THREE.Color(0xf2b594),
        sheenRoughness: 0.75,
      }),
    );
    const hairMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x171413,
        roughness: 0.78,
        metalness: 0.04,
      }),
    );
    const hoodieMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x232833,
        roughness: 0.86,
        metalness: 0.02,
        sheen: 0.55,
        sheenColor: new THREE.Color(0x525d73),
        sheenRoughness: 0.8,
      }),
    );
    const shirtInnerMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe7d8ca,
        roughness: 0.85,
        metalness: 0.0,
      }),
    );
    const trouserMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x181b21,
        roughness: 0.82,
        metalness: 0.03,
      }),
    );
    const shoeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x2c3038,
        roughness: 0.65,
        metalness: 0.08,
      }),
    );
    const soleMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe8e2d9,
        roughness: 0.72,
        metalness: 0.0,
      }),
    );
    const glassesFrameMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x15171c,
        roughness: 0.22,
        metalness: 0.75,
      }),
    );
    const scleraMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xfaf7f2,
        roughness: 0.25,
        metalness: 0.0,
      }),
    );
    const irisMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x241914,
        roughness: 0.14,
        metalness: 0.08,
      }),
    );

    const workspaceGroup = new THREE.Group();
    scene.add(workspaceGroup);

    // =========================================================================
    // 1. STUDIO DESK & ACCESSORIES (Top surface at Y = 0.76)
    // =========================================================================
    const deskGroup = new THREE.Group();
    workspaceGroup.add(deskGroup);

    const deskTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.18, 0.05, 0.98)), walnutMat);
    deskTop.position.set(0, 0.735, -0.35);
    deskTop.castShadow = true;
    deskTop.receiveShadow = true;
    deskGroup.add(deskTop);

    // Desk steel frame & legs (grounded Y = 0)
    const legGeo = trackGeo(new THREE.BoxGeometry(0.05, 0.71, 0.05));
    const legOffsets: Array<[number, number]> = [
      [-0.98, -0.76],
      [0.98, -0.76],
      [-0.98, 0.06],
      [0.98, 0.06],
    ];
    legOffsets.forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(legGeo, matteSteelMat);
      leg.position.set(lx, 0.355, lz);
      leg.castShadow = true;
      deskGroup.add(leg);
    });
    const crossbarGeo = trackGeo(new THREE.BoxGeometry(1.96, 0.035, 0.035));
    const backCrossbar = new THREE.Mesh(crossbarGeo, matteSteelMat);
    backCrossbar.position.set(0, 0.22, -0.76);
    deskGroup.add(backCrossbar);

    // Desk Mat (offset >= 0.02 from top of desk to avoid Z-fighting)
    const deskMat = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.12, 0.02, 0.48)), deskMatMaterial);
    deskMat.position.set(0.06, 0.77, -0.18);
    deskMat.receiveShadow = true;
    deskGroup.add(deskMat);

    // =========================================================================
    // 2. PRIMARY STUDIO MONITOR (Widescreen IDE Display)
    // =========================================================================
    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(0.04, 0.76, -0.58);
    workspaceGroup.add(monitorGroup);

    const monitorBase = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.14, 0.16, 0.02, 24)), brushedAlumMat);
    monitorBase.position.y = 0.01;
    monitorBase.castShadow = true;
    monitorGroup.add(monitorBase);

    const monitorStem = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.055, 0.34, 0.035)), brushedAlumMat);
    monitorStem.position.set(0, 0.18, -0.05);
    monitorStem.rotation.x = -0.1;
    monitorGroup.add(monitorStem);

    const monitorChassis = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.06, 0.58, 0.034)), matteSteelMat);
    monitorChassis.position.set(0, 0.46, 0.01);
    monitorChassis.castShadow = true;
    monitorGroup.add(monitorChassis);

    const monitorScreen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.0, 0.52)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: monitorTex,
          emissiveMap: monitorTex,
          emissive: new THREE.Color(0xffffff),
          emissiveIntensity: 0.82,
          roughness: 0.2,
          metalness: 0.05,
        }),
      ),
    );
    monitorScreen.position.set(0, 0.46, 0.029);
    monitorGroup.add(monitorScreen);

    // =========================================================================
    // 3. SECONDARY ANGLED LAPTOP (Left side of desk)
    // =========================================================================
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(-0.68, 0.76, -0.34);
    laptopGroup.rotation.y = 0.48;
    workspaceGroup.add(laptopGroup);

    const laptopBase = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.016, 0.29)), brushedAlumMat);
    laptopBase.position.y = 0.008;
    laptopBase.castShadow = true;
    laptopGroup.add(laptopBase);

    const laptopDeck = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.35, 0.004, 0.14)), matteSteelMat);
    laptopDeck.position.set(0, 0.018, -0.03);
    laptopGroup.add(laptopDeck);

    const laptopLidPivot = new THREE.Group();
    laptopLidPivot.position.set(0, 0.016, -0.14);
    laptopLidPivot.rotation.x = -0.34;
    laptopGroup.add(laptopLidPivot);

    const laptopLid = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.27, 0.012)), brushedAlumMat);
    laptopLid.position.set(0, 0.135, 0);
    laptopLid.castShadow = true;
    laptopLidPivot.add(laptopLid);

    const laptopScreen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.39, 0.24)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: laptopTex,
          emissiveMap: laptopTex,
          emissive: new THREE.Color(0xffffff),
          emissiveIntensity: 0.75,
          roughness: 0.22,
          metalness: 0.04,
        }),
      ),
    );
    laptopScreen.position.set(0, 0.135, 0.008);
    laptopLidPivot.add(laptopScreen);

    // =========================================================================
    // 4. MECHANICAL KEYBOARD (InstancedMesh Keycaps) & MOUSE
    // =========================================================================
    const keyboardGroup = new THREE.Group();
    keyboardGroup.position.set(-0.04, 0.78, -0.17);
    workspaceGroup.add(keyboardGroup);

    const kbBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.46, 0.018, 0.165)), matteSteelMat);
    kbBody.position.y = 0.009;
    kbBody.castShadow = true;
    keyboardGroup.add(kbBody);

    const keyGeo = trackGeo(new THREE.BoxGeometry(0.022, 0.012, 0.022));
    const keyMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xe6e0d6, roughness: 0.55, metalness: 0.05 }));
    const cols = 14;
    const rows = 4;
    const keysInstanced = new THREE.InstancedMesh(keyGeo, keyMat, cols * rows);
    const dummy = new THREE.Object3D();
    const keyColor = new THREE.Color();
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        dummy.position.set(-0.195 + c * 0.03, 0.022, -0.045 + r * 0.03);
        dummy.scale.set(r === 3 && c >= 4 && c <= 8 ? 1.25 : 1, 1, 1);
        dummy.updateMatrix();
        keysInstanced.setMatrixAt(idx, dummy.matrix);
        if ((r === 0 && c === 0) || (r === 2 && c === cols - 1)) {
          keyColor.setHex(0xc47752);
        } else {
          keyColor.setHex(0xd6d0c6);
        }
        keysInstanced.setColorAt(idx, keyColor);
        idx++;
      }
    }
    keysInstanced.instanceMatrix.needsUpdate = true;
    if (keysInstanced.instanceColor) keysInstanced.instanceColor.needsUpdate = true;
    keysInstanced.computeBoundingSphere();
    keyboardGroup.add(keysInstanced);

    // Wireless Ergonomic Mouse
    const mouseMesh = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.032, 0.042, 8, 16)), matteSteelMat);
    mouseMesh.rotation.x = Math.PI / 2;
    mouseMesh.scale.set(1.15, 1, 0.65);
    mouseMesh.position.set(0.36, 0.794, -0.15);
    mouseMesh.castShadow = true;
    workspaceGroup.add(mouseMesh);

    // =========================================================================
    // 5. STUDIO COFFEE MUG (LatheGeometry) & ARCHITECT DESK LAMP
    // =========================================================================
    const mugPoints = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.044, 0),
      new THREE.Vector2(0.048, 0.015),
      new THREE.Vector2(0.048, 0.105),
      new THREE.Vector2(0.042, 0.108),
      new THREE.Vector2(0.04, 0.095),
      new THREE.Vector2(0, 0.095),
    ];
    const mugGroup = new THREE.Group();
    mugGroup.position.set(0.68, 0.76, -0.14);
    const mugBody = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(mugPoints, 24)), terracottaMat);
    mugBody.castShadow = true;
    mugGroup.add(mugBody);

    const mugCoffee = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(0.041, 20)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x2a1810, roughness: 0.15, metalness: 0.05 })),
    );
    mugCoffee.rotation.x = -Math.PI / 2;
    mugCoffee.position.y = 0.096;
    mugGroup.add(mugCoffee);

    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.045, 0.082, 0),
      new THREE.Vector3(0.078, 0.072, 0),
      new THREE.Vector3(0.078, 0.034, 0),
      new THREE.Vector3(0.045, 0.024, 0),
    ]);
    const mugHandle = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(handleCurve, 16, 0.007, 8, false)), terracottaMat);
    mugGroup.add(mugHandle);
    workspaceGroup.add(mugGroup);

    // Architect Desk Lamp (right back corner)
    const lampGroup = new THREE.Group();
    lampGroup.position.set(0.84, 0.76, -0.58);
    workspaceGroup.add(lampGroup);

    const lampBase = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.09, 0.1, 0.022, 24)), matteSteelMat);
    lampBase.position.y = 0.011;
    lampGroup.add(lampBase);

    const lampArm1 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.012, 0.014, 0.34, 12)), brushedAlumMat);
    lampArm1.position.set(0.04, 0.18, -0.02);
    lampArm1.rotation.z = -0.22;
    lampGroup.add(lampArm1);

    const lampArm2 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.011, 0.012, 0.32, 12)), brushedAlumMat);
    lampArm2.position.set(-0.04, 0.42, 0.08);
    lampArm2.rotation.z = 0.72;
    lampArm2.rotation.x = 0.32;
    lampGroup.add(lampArm2);

    const lampShade = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.095, 0.13, 24, 1, false)), terracottaMat);
    lampShade.position.set(-0.14, 0.49, 0.16);
    lampShade.rotation.z = 0.65;
    lampShade.rotation.x = 0.28;
    lampShade.castShadow = true;
    lampGroup.add(lampShade);

    const lampBulb = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.032, 14, 14)),
      trackMat(new THREE.MeshBasicMaterial({ color: 0xffd7b0 })),
    );
    lampBulb.position.set(-0.16, 0.45, 0.18);
    lampGroup.add(lampBulb);

    // =========================================================================
    // 6. ERGONOMIC STUDIO CHAIR (Grounded at Y = 0)
    // =========================================================================
    const chairGroup = new THREE.Group();
    chairGroup.position.set(0.02, 0, 0.36);
    workspaceGroup.add(chairGroup);

    const chairHub = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.045, 0.055, 0.06, 16)), brushedAlumMat);
    chairHub.position.y = 0.08;
    chairGroup.add(chairHub);

    const spokeGeo = trackGeo(new THREE.BoxGeometry(0.3, 0.026, 0.034));
    const casterGeo = trackGeo(new THREE.CylinderGeometry(0.028, 0.028, 0.024, 14));
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2;
      const spoke = new THREE.Mesh(spokeGeo, brushedAlumMat);
      spoke.position.set(Math.cos(ang) * 0.15, 0.065, Math.sin(ang) * 0.15);
      spoke.rotation.y = -ang;
      chairGroup.add(spoke);

      const caster = new THREE.Mesh(casterGeo, matteSteelMat);
      caster.rotation.z = Math.PI / 2;
      caster.position.set(Math.cos(ang) * 0.28, 0.028, Math.sin(ang) * 0.28);
      chairGroup.add(caster);
    }

    const piston = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.03, 0.035, 0.38, 16)), matteSteelMat);
    piston.position.y = 0.27;
    chairGroup.add(piston);

    const seatCushion = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.5, 0.08, 0.48)), trouserMat);
    seatCushion.position.set(0, 0.48, 0);
    seatCushion.castShadow = true;
    chairGroup.add(seatCushion);

    const spineStem = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.075, 0.42, 0.035)), brushedAlumMat);
    spineStem.position.set(0, 0.68, 0.25);
    spineStem.rotation.x = 0.12;
    chairGroup.add(spineStem);

    const backrest = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.46, 0.56, 0.06)), trouserMat);
    backrest.position.set(0, 0.86, 0.24);
    backrest.rotation.x = 0.1;
    backrest.castShadow = true;
    chairGroup.add(backrest);

    [-0.27, 0.27].forEach((ax) => {
      const armPost = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.035, 0.2, 0.035)), brushedAlumMat);
      armPost.position.set(ax, 0.57, 0.02);
      chairGroup.add(armPost);

      const armPad = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.028, 0.26)), matteSteelMat);
      armPad.position.set(ax, 0.67, -0.02);
      chairGroup.add(armPad);
    });

    // =========================================================================
    // 7. REALISTIC ARTICULATED HUMAN DEVELOPER CHARACTER
    // =========================================================================
    const characterRoot = new THREE.Group();
    characterRoot.position.set(0.02, 0, 0.34);
    workspaceGroup.add(characterRoot);

    // Lower body: hips, thighs, knees, calves, sneakers
    const pelvis = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.34, 0.13, 0.24)), trouserMat);
    pelvis.position.set(0, 0.55, 0.01);
    pelvis.castShadow = true;
    characterRoot.add(pelvis);

    [-0.1, 0.1].forEach((lx) => {
      const thigh = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.076, 0.28, 8, 16)), trouserMat);
      thigh.rotation.x = Math.PI / 2 - 0.08;
      thigh.position.set(lx, 0.54, -0.17);
      thigh.castShadow = true;
      characterRoot.add(thigh);

      const shin = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.064, 0.32, 8, 16)), trouserMat);
      shin.position.set(lx, 0.28, -0.32);
      shin.rotation.x = -0.08;
      shin.castShadow = true;
      characterRoot.add(shin);

      const shoe = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.056, 0.12, 8, 14)), shoeMat);
      shoe.rotation.x = Math.PI / 2;
      shoe.scale.set(1, 1.15, 0.72);
      shoe.position.set(lx, 0.06, -0.37);
      shoe.castShadow = true;
      characterRoot.add(shoe);

      const sole = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.115, 0.024, 0.24)), soleMat);
      sole.position.set(lx, 0.014, -0.37);
      characterRoot.add(sole);
    });

    // Articulated Torso (breathing pivot)
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.61, 0.03);
    torsoGroup.rotation.x = -0.12; // Natural engaged forward lean toward keyboard
    characterRoot.add(torsoGroup);

    const abdomen = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.155, 0.145, 0.24, 20)), hoodieMat);
    abdomen.position.set(0, 0.13, 0);
    abdomen.scale.set(1.18, 1, 0.76);
    abdomen.castShadow = true;
    torsoGroup.add(abdomen);

    const chest = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.19, 0.155, 0.28, 22)), hoodieMat);
    chest.position.set(0, 0.35, -0.005);
    chest.scale.set(1.22, 1, 0.74);
    chest.castShadow = true;
    torsoGroup.add(chest);

    // Shoulder girdle & collar detail
    const shoulderCap = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.095, 0.28, 10, 18)), hoodieMat);
    shoulderCap.rotation.z = Math.PI / 2;
    shoulderCap.scale.set(0.95, 1, 0.78);
    shoulderCap.position.set(0, 0.455, 0);
    shoulderCap.castShadow = true;
    torsoGroup.add(shoulderCap);

    const innerTeeCollar = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.072, 0.088, 0.07, 18)), shirtInnerMat);
    innerTeeCollar.position.set(0, 0.505, -0.015);
    torsoGroup.add(innerTeeCollar);

    const hoodieCollarRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.095, 0.028, 12, 24)), hoodieMat);
    hoodieCollarRing.rotation.x = Math.PI / 2 + 0.15;
    hoodieCollarRing.position.set(0, 0.495, 0.01);
    torsoGroup.add(hoodieCollarRing);

    // Neck & Articulated Head Group
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.52, -0.01);
    torsoGroup.add(headPivot);

    const neck = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.056, 0.064, 0.11, 18)), skinMat);
    neck.position.set(0, 0.045, 0);
    neck.castShadow = true;
    headPivot.add(neck);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.165, -0.01);
    headPivot.add(headGroup);

    // Sculpted Cranium + Jawline
    const cranium = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.116, 28, 24)), skinMat);
    cranium.scale.set(0.92, 1.08, 1.0);
    cranium.castShadow = true;
    headGroup.add(cranium);

    const jaw = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.082, 0.056, 0.085, 20)), skinMat);
    jaw.position.set(0, -0.072, -0.012);
    jaw.scale.set(0.94, 1, 0.96);
    jaw.castShadow = true;
    headGroup.add(jaw);

    // Sculpted Nose
    const nose = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.017, 0.048, 12)), skinMat);
    nose.rotation.x = -Math.PI * 0.42;
    nose.position.set(0, -0.016, -0.115);
    headGroup.add(nose);

    // Ears
    [-0.106, 0.106].forEach((ex) => {
      const ear = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.024, 12, 12)), skinMat);
      ear.scale.set(0.45, 1.15, 0.72);
      ear.position.set(ex, -0.015, 0.01);
      headGroup.add(ear);
    });

    // Styled Dark Hair (Crown + Tapered Side Fade + Soft Textured Fringe)
    const hairCrown = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.121, 24, 20)), hairMat);
    hairCrown.scale.set(0.95, 0.98, 1.03);
    hairCrown.position.set(0, 0.026, 0.012);
    hairCrown.castShadow = true;
    headGroup.add(hairCrown);

    const hairQuiff = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.045, 0.088, 8, 14)), hairMat);
    hairQuiff.rotation.z = Math.PI / 2 - 0.12;
    hairQuiff.rotation.y = 0.25;
    hairQuiff.position.set(-0.01, 0.102, -0.048);
    headGroup.add(hairQuiff);

    // Trimmed Groomed Beard Contour
    const beard = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.085, 0.06, 0.065, 20)), hairMat);
    beard.position.set(0, -0.082, -0.016);
    beard.scale.set(0.95, 1, 0.98);
    headGroup.add(beard);

    // Expressive Eyes + Brows + Blink Eyelids
    const leftEyelid = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.019, 12, 12)), skinMat);
    const rightEyelid = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.019, 12, 12)), skinMat);
    [-0.036, 0.036].forEach((ex, i) => {
      const sclera = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.016, 14, 14)), scleraMat);
      sclera.scale.set(1, 0.85, 0.7);
      sclera.position.set(ex, 0.008, -0.102);
      headGroup.add(sclera);

      const iris = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.009, 12, 12)), irisMat);
      iris.position.set(ex, 0.008, -0.111);
      headGroup.add(iris);

      const brow = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.032, 0.007, 0.012)), hairMat);
      brow.position.set(ex, 0.032, -0.106);
      brow.rotation.z = i === 0 ? -0.08 : 0.08;
      headGroup.add(brow);

      const lid = i === 0 ? leftEyelid : rightEyelid;
      lid.scale.set(1.05, 0.1, 0.8);
      lid.position.set(ex, 0.014, -0.102);
      headGroup.add(lid);
    });

    // Sleek Developer Glasses
    const bridge = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.02, 0.006, 0.006)), glassesFrameMat);
    bridge.position.set(0, 0.014, -0.125);
    headGroup.add(bridge);

    [-0.038, 0.038].forEach((gx) => {
      const rim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.023, 0.0032, 8, 24)), glassesFrameMat);
      rim.position.set(gx, 0.01, -0.124);
      rim.scale.set(1.18, 0.92, 1);
      headGroup.add(rim);

      const temple = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.004, 0.005, 0.115)), glassesFrameMat);
      temple.position.set(gx < 0 ? -0.068 : 0.068, 0.012, -0.065);
      headGroup.add(temple);
    });

    // Articulated Left & Right Arms reaching Keyboard & Mouse
    const buildArm = (side: 'left' | 'right') => {
      const sign = side === 'left' ? -1 : 1;
      const shoulder = new THREE.Group();
      shoulder.position.set(sign * 0.225, 0.435, -0.01);
      torsoGroup.add(shoulder);

      const upperArm = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.056, 0.23, 8, 14)), hoodieMat);
      upperArm.position.set(0, -0.12, -0.02);
      upperArm.castShadow = true;
      shoulder.add(upperArm);

      const elbow = new THREE.Group();
      elbow.position.set(0, -0.25, -0.03);
      shoulder.add(elbow);

      const forearm = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.044, 0.22, 8, 14)), hoodieMat);
      forearm.rotation.x = Math.PI / 2 - 0.18;
      forearm.position.set(0, -0.02, -0.12);
      forearm.castShadow = true;
      elbow.add(forearm);

      const cuff = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.045, 0.045, 0.035, 14)), hoodieMat);
      cuff.rotation.x = Math.PI / 2 - 0.18;
      cuff.position.set(0, -0.04, -0.235);
      elbow.add(cuff);

      const handGroup = new THREE.Group();
      handGroup.position.set(0, -0.045, -0.27);
      elbow.add(handGroup);

      const palm = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.064, 0.024, 0.072)), skinMat);
      palm.castShadow = true;
      handGroup.add(palm);

      const fingerGeo = trackGeo(new THREE.CapsuleGeometry(0.008, 0.036, 6, 8));
      for (let f = 0; f < 4; f++) {
        const finger = new THREE.Mesh(fingerGeo, skinMat);
        finger.rotation.x = Math.PI / 2 + 0.24;
        finger.position.set(-0.022 + f * 0.015, -0.006, -0.046);
        handGroup.add(finger);
      }
      return { shoulder, elbow, handGroup };
    };

    const leftArm = buildArm('left');
    leftArm.shoulder.rotation.set(0.32, 0.14, 0.1);
    leftArm.elbow.rotation.set(0.16, -0.28, 0);

    const rightArm = buildArm('right');
    rightArm.shoulder.rotation.set(0.28, -0.16, -0.1);
    rightArm.elbow.rotation.set(0.14, 0.22, 0);

    // Interactive pointer gaze target
    const pointerTarget = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerTarget.x = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointerTarget.y = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    };
    renderer.domElement.addEventListener('pointermove', onPointerMove, { passive: true });

    // Visibility observer so offscreen 3D canvas never consumes CPU/GPU
    let isVisible = true;
    const visibilityObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
            },
            { threshold: 0.05 },
          )
        : null;
    visibilityObserver?.observe(container);

    // Pre-allocated scratch vectors for zero-GC animation loop
    const _camOffset = new THREE.Vector3();
    const clock = new THREE.Clock();
    let frameId = 0;
    let isMounted = true;
    let currentCamDist = DEFAULT_CAM_DIST;
    let renderBusy = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (!isMounted) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const updateScene = (delta: number, elapsed: number) => {
      // Smoothly damp camera distance for Zoom In / Zoom Out controls
      const desiredDist = targetDistanceRef.current;
      if (Math.abs(currentCamDist - desiredDist) > 0.002) {
        currentCamDist = THREE.MathUtils.damp(currentCamDist, desiredDist, 7.5, Math.min(delta, 0.08));
        _camOffset.copy(camera.position).sub(controls.target).normalize();
        camera.position.copy(controls.target).addScaledVector(_camOffset, currentCamDist);
      }

      controls.update();

      // Subtle breathing & organic human developer motion
      torsoGroup.rotation.x = -0.12 + Math.sin(elapsed * 1.45) * 0.014;
      torsoGroup.position.y = 0.61 + Math.sin(elapsed * 1.45) * 0.003;

      // Natural typing hands rhythm + glance between main IDE & secondary laptop
      const typingWaveL = Math.sin(elapsed * 7.8) * 0.012;
      const typingWaveR = Math.cos(elapsed * 6.4) * 0.008;
      leftArm.handGroup.position.y = -0.045 + Math.abs(typingWaveL);
      rightArm.handGroup.position.x = 0.02 + typingWaveR * 0.65;
      rightArm.handGroup.position.y = -0.045 + Math.sin(elapsed * 5.2) * 0.004;

      const glanceCycle = Math.sin(elapsed * 0.42) * 0.065;
      const targetYaw = glanceCycle + pointerTarget.x * 0.14;
      const targetPitch = -0.06 + pointerTarget.y * 0.08;
      headGroup.rotation.y = THREE.MathUtils.damp(headGroup.rotation.y, targetYaw, 4.5, Math.min(delta, 0.08));
      headGroup.rotation.x = THREE.MathUtils.damp(headGroup.rotation.x, targetPitch, 4.5, Math.min(delta, 0.08));

      // Realistic periodic eye blink every ~4.2 seconds
      const blinkCycle = elapsed % 4.2;
      const blinkScale = blinkCycle > 4.02 && blinkCycle < 4.16 ? 1.05 : 0.08;
      leftEyelid.scale.y = blinkScale;
      rightEyelid.scale.y = blinkScale;
    };

    const drawFrame = () => {
      if (!isMounted) return;
      if (pausedRef.current || !isVisible) {
        frameId = window.setTimeout(drawFrame, 180);
        return;
      }

      const delta = clock.getDelta();
      const elapsed = clock.elapsedTime;
      updateScene(delta, elapsed);
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(drawFrame);
      } else {
        frameId = window.requestAnimationFrame(drawFrame);
      }
    };

    requestRenderRef.current = () => {
      if (renderBusy || !isMounted) return;
      renderBusy = true;
      window.requestAnimationFrame(() => {
        if (!isMounted) return;
        updateScene(0.016, clock.elapsedTime);
        renderer.render(scene, camera);
        renderBusy = false;
      });
    };

    // Initial render
    updateScene(0.016, 0);
    renderer.render(scene, camera);
    setSceneReady(true);

    if (isSoftwareGl) {
      afterDraw(drawFrame);
    } else {
      renderer.compile(scene, camera);
      frameId = window.requestAnimationFrame(drawFrame);
    }

    const handleResize = () => {
      if (!container || !isMounted) return;
      const w = Math.max(280, container.clientWidth);
      const h = Math.max(280, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      requestRenderRef.current?.();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      isMounted = false;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      visibilityObserver?.disconnect();
      controls.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  const handleZoomAction = (action: 'in' | 'out' | 'reset') => {
    const res = stepHero3dZoomDistance(
      targetDistanceRef.current,
      action,
      MIN_CAM_DIST,
      MAX_CAM_DIST,
      DEFAULT_CAM_DIST,
    );
    targetDistanceRef.current = res.distance;
    setZoomPercent(res.zoomPercent);
    requestRenderRef.current?.();
  };

  return (
    <div
      id="hero-3d-stage"
      data-testid="hero-3d-stage"
      data-scene-ready={sceneReady ? 'true' : 'false'}
      className="hero-3d-card"
    >
      <div ref={mountRef} className="hero-3d-mount" />

      <div className="hero-3d-bottom-bar">
        <div className="hero-3d-caption">
          <span className="hero-3d-title">Bilal Khan · 3D Studio</span>
          <span className="hero-3d-hint font-mono-tabular">Drag to orbit</span>
        </div>

        <div className="hero-3d-zoom-controls" role="group" aria-label="3D character zoom controls">
          <button
            type="button"
            id="hero-3d-zoom-out"
            onClick={() => handleZoomAction('out')}
            aria-label="Zoom out 3D character"
            title="Zoom out"
            className="hero-3d-ctrl-btn"
          >
            −
          </button>
          <button
            type="button"
            id="hero-3d-zoom-reset"
            onClick={() => handleZoomAction('reset')}
            aria-label="Reset 3D camera zoom"
            title="Reset view"
            className="hero-3d-zoom-readout font-mono-tabular"
          >
            {zoomPercent}%
          </button>
          <button
            type="button"
            id="hero-3d-zoom-in"
            onClick={() => handleZoomAction('in')}
            aria-label="Zoom in 3D character"
            title="Zoom in"
            className="hero-3d-ctrl-btn"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
