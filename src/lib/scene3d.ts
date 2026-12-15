/**
 * Hero 3D scene (three.js, no React). mountHeroScene(canvas) → dispose().
 *
 * An extruded Arabic Alif (ا) floats in the middle, wrapped by tilted orbit rings
 * with small "tech" nodes travelling on them, inside a slow particle field.
 * Colours come from the site's CSS variables and follow the theme switcher.
 * The loop pauses when the canvas is off-screen or the tab is hidden, and a
 * single still frame is drawn when the visitor prefers reduced motion.
 */
import {
  AmbientLight,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Clock,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  SphereGeometry,
  TorusGeometry,
  WebGLRenderer,
} from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { ALIF_PATH } from "./alif";

type Opts = { reducedMotion?: boolean };

function cssColor(name: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

export function mountHeroScene(canvas: HTMLCanvasElement, opts: Opts = {}) {
  const reduced = !!opts.reducedMotion;
  const small = window.matchMedia("(max-width: 900px)").matches;

  const renderer = new WebGLRenderer({ canvas, antialias: !small, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0.25, 9);

  // ---------- lights
  scene.add(new AmbientLight(0xffffff, 0.75));
  const key = new DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 4, 6);
  scene.add(key);
  const rim = new PointLight(0xffffff, 18, 20);
  rim.position.set(-4, -2, 3);
  scene.add(rim);

  // ---------- materials (colours set by applyTheme)
  const alifMat = new MeshStandardMaterial({ metalness: 0.35, roughness: 0.32 });
  const ringMat = new MeshBasicMaterial({ transparent: true, opacity: 0.45 });
  const nodeMat = new MeshStandardMaterial({ metalness: 0.2, roughness: 0.4, emissiveIntensity: 0.35 });
  const inkNodeMat = new MeshStandardMaterial({ metalness: 0.1, roughness: 0.6 });
  const pointsMat = new PointsMaterial({ size: small ? 0.045 : 0.035, transparent: true, opacity: 0.55, depthWrite: false });
  const wireMat = new MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.12 });

  const root = new Group();
  scene.add(root);

  // ---------- extruded Alif
  const shapes = new SVGLoader()
    .parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${ALIF_PATH}"/></svg>`)
    .paths.flatMap((p) => SVGLoader.createShapes(p));
  const alifGeo = new ExtrudeGeometry(shapes, {
    depth: 3.2,
    bevelEnabled: true,
    bevelThickness: 0.9,
    bevelSize: 0.55,
    bevelSegments: small ? 2 : 4,
    curveSegments: small ? 6 : 12,
  });
  alifGeo.center();
  const alif = new Mesh(alifGeo, alifMat);
  alif.scale.set(0.075, -0.075, 0.075); // SVG y is down
  root.add(alif);

  // inner wire sphere for depth
  const wire = new Mesh(new IcosahedronGeometry(1.9, 1), wireMat);
  root.add(wire);

  // ---------- orbit rings with travelling nodes
  type Orbit = { group: Group; nodes: Mesh[]; speed: number; radius: number };
  const orbits: Orbit[] = [];
  const ringDefs = [
    { r: 2.55, tilt: [1.15, 0.2, 0.3], speed: 0.32, nodes: 3 },
    { r: 3.15, tilt: [1.45, -0.45, -0.2], speed: -0.22, nodes: 4 },
    { r: 3.75, tilt: [1.0, 0.6, 0.9], speed: 0.16, nodes: small ? 3 : 5 },
  ];
  const nodeGeo = new SphereGeometry(0.11, 16, 12);
  const cubeGeo = new BoxGeometry(0.18, 0.18, 0.18);
  ringDefs.forEach((d, i) => {
    const g = new Group();
    g.rotation.set(d.tilt[0], d.tilt[1], d.tilt[2]);
    const ring = new Mesh(new TorusGeometry(d.r, 0.008, 6, small ? 90 : 160), ringMat);
    g.add(ring);
    const nodes: Mesh[] = [];
    for (let n = 0; n < d.nodes; n++) {
      const m = new Mesh(n % 2 ? cubeGeo : nodeGeo, n % 2 ? inkNodeMat : nodeMat);
      m.userData.phase = (n / d.nodes) * Math.PI * 2 + i;
      g.add(m);
      nodes.push(m);
    }
    root.add(g);
    orbits.push({ group: g, nodes, speed: d.speed, radius: d.r });
  });

  // ---------- particle field
  const count = small ? 260 : 620;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 3 + Math.random() * 4.5;
    const t = Math.random() * Math.PI * 2;
    const p = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(p) * Math.cos(t);
    pos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t) * 0.7;
    pos[i * 3 + 2] = r * Math.cos(p) - 1.5;
  }
  const pGeo = new BufferGeometry();
  pGeo.setAttribute("position", new BufferAttribute(pos, 3));
  const points = new Points(pGeo, pointsMat);
  scene.add(points);

  // ---------- theme colours
  const applyTheme = () => {
    const ac = new Color(cssColor("--ac", "#1C8A57"));
    const ink = new Color(cssColor("--dark", "#17251E"));
    alifMat.color.copy(ac);
    alifMat.emissive.copy(ac).multiplyScalar(0.18);
    ringMat.color.copy(ink);
    wireMat.color.copy(ac);
    nodeMat.color.copy(ac);
    nodeMat.emissive.copy(ac);
    inkNodeMat.color.copy(ink);
    pointsMat.color.copy(ink);
    rim.color.copy(ac);
  };
  applyTheme();
  const themeObserver = new MutationObserver(() => {
    applyTheme();
    if (!running) renderer.render(scene, camera);
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // ---------- sizing
  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (!running) renderer.render(scene, camera);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  // ---------- pointer parallax
  const target = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    target.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
    target.y = (e.clientY / window.innerHeight - 0.5) * 0.4;
  };
  if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });

  // ---------- loop
  let running = false;
  let visible = true;
  let raf = 0;
  const clock = new Clock();
  const place = (t: number) => {
    alif.rotation.y = Math.sin(t * 0.5) * 0.55;
    alif.position.y = Math.sin(t * 0.9) * 0.08;
    wire.rotation.y = t * 0.08;
    wire.rotation.x = t * 0.05;
    orbits.forEach((o) => {
      o.nodes.forEach((n) => {
        const a = n.userData.phase + t * o.speed;
        n.position.set(Math.cos(a) * o.radius, Math.sin(a) * o.radius, 0);
        n.rotation.set(t, t * 0.7, 0);
      });
    });
    points.rotation.y = t * 0.02;
    root.rotation.y += (target.x - root.rotation.y) * 0.04;
    root.rotation.x += (target.y - root.rotation.x) * 0.04;
  };
  const frame = () => {
    raf = requestAnimationFrame(frame);
    place(clock.getElapsedTime());
    renderer.render(scene, camera);
  };
  const start = () => {
    if (running || reduced || !visible || document.hidden) return;
    running = true;
    clock.start();
    frame();
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  });
  io.observe(canvas);
  const onVis = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", onVis);

  resize();
  place(1.2);
  renderer.render(scene, camera);
  start();

  return () => {
    stop();
    io.disconnect();
    ro.disconnect();
    themeObserver.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    window.removeEventListener("pointermove", onPointer);
    scene.traverse((o) => {
      const m = o as Mesh;
      m.geometry?.dispose?.();
    });
    [alifMat, ringMat, nodeMat, inkNodeMat, pointsMat, wireMat].forEach((m) => m.dispose());
    renderer.dispose();
  };
}
