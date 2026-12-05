// The hero's 3D sculpture: geometry modelled in Blender (design/blender/hero_core.py),
// materials, light and motion here. Lazy-loaded by HeroSection on capable desktops
// only, so three.js never weighs on the first paint or on phones.
//
// Motion follows docs/MOTION.md: it arrives already composed (no bounce, no spin-up),
// drifts slowly, leans gently toward the pointer and dissolves on the first scroll.

import {
  ACESFilmicToneMapping,
  Color,
  DirectionalLight,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  PointLight,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
  type Object3D,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface SculptureHandle {
  /** Stops the loop and frees GPU memory. */
  dispose: () => void;
}

interface Options {
  canvas: HTMLCanvasElement;
  modelUrl: string;
  /** Pointer position, -1..1 on each axis, smoothed by the hero. */
  pointer: () => { x: number; y: number };
  /** First-scroll dissolve, 0..1. */
  scroll: () => number;
  /** CTA-hover warmth, 0..1. */
  warmth: () => number;
  /** Called once the model has loaded and the first frame is drawn. */
  onReady: () => void;
}

const BRAND = {
  violet: new Color('#553B9B'),
  violetGlow: new Color('#3B2690'),
  lavender: new Color('#CFC4FA'),
  amber: new Color('#F6A463'),
};

export async function mountSculpture(o: Options): Promise<SculptureHandle> {
  const { canvas } = o;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new PerspectiveCamera(28, 1, 0.1, 50);

  const key = new DirectionalLight(new Color('#DCD4FF'), 2.4);
  key.position.set(-3, 3.5, 4);
  const rim = new PointLight(BRAND.amber, 18, 12, 2);
  rim.position.set(3.2, 0.6, -1.4);
  scene.add(key, rim);

  const materials = {
    thread: new MeshPhysicalMaterial({
      color: BRAND.lavender, metalness: 0.2, roughness: 0.14,
      clearcoat: 1, clearcoatRoughness: 0.08, iridescence: 0.45, iridescenceIOR: 1.4,
      sheen: 0.4, sheenColor: BRAND.lavender, envMapIntensity: 1.2,
    }),
    core: new MeshPhysicalMaterial({
      color: BRAND.violet, metalness: 0.3, roughness: 0.3,
      clearcoat: 1, clearcoatRoughness: 0.12, emissive: BRAND.violetGlow, emissiveIntensity: 0.35,
    }),
    orbit: new MeshStandardMaterial({ color: BRAND.amber, emissive: BRAND.amber, emissiveIntensity: 1.1, roughness: 0.45 }),
    halo: new MeshBasicMaterial({ color: BRAND.lavender, transparent: true, opacity: 0.32, depthWrite: false }),
  };

  const gltf = await new GLTFLoader().loadAsync(o.modelUrl);
  const root = new Group();
  const parts: Record<string, Object3D> = {};
  gltf.scene.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    node.geometry.computeVertexNormals(); // exported without normals to stay small
    const name = (node.name || node.parent?.name || '').toLowerCase();
    const kind = (['thread', 'core', 'orbit', 'halo'] as const).find((k) => name.includes(k))
      ?? (node.geometry.attributes.position.count > 6000 ? 'thread' : 'orbit');
    node.material = materials[kind];
    parts[kind] = node;
  });
  root.add(gltf.scene);
  scene.add(root);

  // ---- layout: keep the sculpture centred where the particle constellation sits
  let W = 0, H = 0;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    // Same centre and radius as the canvas constellation (HeroSection: cx = 68% W, R = 30% of min side).
    const R = Math.min(W, H) * 0.30;
    const targetPx = R * 1.02;           // halo radius on screen, in px
    const halfFov = MathUtils.degToRad(camera.fov / 2);
    camera.position.set(0, 0.35, (1.25 / targetPx) * H / (2 * Math.tan(halfFov)));
    camera.lookAt(0, 0, 0);
    camera.setViewOffset(W, H, -(0.68 - 0.5) * W, 0, W, H);
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize);

  // ---- motion
  let raf = 0, running = false, last = performance.now(), t = 0, visible = true;
  const tilt = { x: 0, y: 0 };
  const frame = (now: number) => {
    const dt = Math.min(64, now - last); last = now; t += dt / 1000;
    const p = o.pointer(), sc = o.scroll(), wv = o.warmth();
    const k = 1 - Math.exp(-dt / 420);
    tilt.x += (p.y * 0.22 - tilt.x) * k;
    tilt.y += (p.x * 0.32 - tilt.y) * k;
    root.rotation.set(tilt.x + 0.12, tilt.y + t * 0.06, 0);
    if (parts.thread) parts.thread.rotation.y = t * 0.11;
    if (parts.orbit) parts.orbit.rotation.y = -t * 0.05;
    if (parts.core) parts.core.scale.setScalar(1 + Math.sin(t * 1.3) * 0.012);
    root.scale.setScalar(1 + sc * 0.25);
    materials.core.emissive.copy(BRAND.violetGlow).lerp(BRAND.amber, wv * 0.35);
    materials.core.emissiveIntensity = 0.35 + wv * 0.25;
    rim.intensity = 18 + wv * 14;
    canvas.style.opacity = String(Math.max(0, 1 - sc * 1.15));
    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(frame);
  };
  const sync = () => {
    const should = visible && document.visibilityState === 'visible';
    if (should && !running) { running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
    if (!should && running) { running = false; cancelAnimationFrame(raf); }
  };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
  io.observe(canvas);
  document.addEventListener('visibilitychange', sync);

  renderer.render(scene, camera);
  sync();
  o.onReady();

  return {
    dispose: () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', sync);
      gltf.scene.traverse((n) => { if (n instanceof Mesh) n.geometry.dispose(); });
      Object.values(materials).forEach((m) => m.dispose());
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
