import React, { useEffect, useRef } from "react";
import {
  AdditiveBlending,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DynamicDrawUsage,
  Fog,
  Group,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Quaternion,
  Scene,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
  WireframeGeometry,
  TextureLoader,
  SRGBColorSpace,
} from "three";
import { getScrollLimit } from "@/lib/scroll-limit";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import imgLab from "@/assets/founder-lab-portrait.webp";
import imgAwards from "@/assets/honor-presidential-trio.webp";
import imgHead from "@/assets/founder-archival.webp";
import imgNow from "@/assets/founder-editorial.webp";
import filmStill from "@/assets/film-still-origin.webp";
import { CHAPTER_BANDS, N_CHAPTERS } from "./chapterBands";

/**
 * An original 3D world behind the page, one continuous flight through seven
 * stations (one per chapter). Technique:
 *
 *  - The page keeps its native scroll. The camera position is a pure function
 *    of window.scrollY, so the world and the page can never disagree.
 *  - Render on demand. There is no animation loop: a frame is drawn only after
 *    a scroll or resize event, at most once per display frame. An idle page
 *    does no work at all.
 *  - Everything is built once at load (instanced meshes, point clouds, line
 *    segments). Nothing is fetched, decoded or allocated while scrolling.
 *  - Quality follows the device: weak or touch devices get fewer instances,
 *    1x pixel density and no antialiasing; devices without WebGL, or with
 *    reduced motion, get one still image.
 *
 * The scene is procedural and authored here; it uses no outside assets.
 */

const STATION = 90; // world units between stations
const FLIGHT = STATION * (N_CHAPTERS - 1);

type Props = {
  onReady?: () => void;
  onProgress?: (pct: number) => void;
  // Kept so the page can swap this in for the film layer unchanged.
  lenisRef?: unknown;
};

/** Seeded random so the world is identical on every load. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Fog and sky colour at each station; blended by scroll progress.
const SKY: Color[] = [
  new Color("#07090d"), // workbench, near black
  new Color("#0a0d12"),
  new Color("#0d0b09"), // hall, warm dark
  new Color("#04070d"), // earth, deep blue black
  new Color("#031316"), // lattice, teal black
  new Color("#0a0e0c"), // industrial
  new Color("#161018"), // city dusk
];

function buildWorld(lite: boolean) {
  const scene = new Scene();
  scene.background = SKY[0].clone();
  scene.fog = new Fog(SKY[0].clone(), 20, 150);
  const k = lite ? 0.5 : 1;
  const r = rng(7);
  const m4 = new Matrix4();
  const q = new Quaternion();
  const sc = new Vector3();
  const pos = new Vector3();
  const at = (i: number) => -i * STATION;

  // 0. Workbench: a long bench, warm dust motes and a few LEDs.
  {
    const g = new Group();
    g.position.z = at(0);
    const bench = new Mesh(
      new BoxGeometry(60, 1, 28),
      new MeshBasicMaterial({ color: "#2a2318" }),
    );
    bench.position.set(0, -6, -6);
    g.add(bench);
    const n = Math.round(900 * k);
    const a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      a[i * 3] = (r() - 0.5) * 70;
      a[i * 3 + 1] = -5 + r() * 26;
      a[i * 3 + 2] = -r() * 80 + 10;
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(a, 3));
    g.add(
      new Points(
        geo,
        new PointsMaterial({
          color: "#d9a35b",
          size: 0.22,
          transparent: true,
          opacity: 0.7,
          blending: AdditiveBlending,
          depthWrite: false,
        }),
      ),
    );
    const leds = new InstancedMesh(
      new SphereGeometry(0.22, 8, 6),
      new MeshBasicMaterial({ color: "#7fe0ff" }),
      14,
    );
    for (let i = 0; i < 14; i++) {
      pos.set(-22 + i * 3.4, -5.2, -4 - r() * 8);
      m4.compose(pos, q, sc.set(1, 1, 1));
      leds.setMatrixAt(i, m4);
    }
    g.add(leds);
    scene.add(g);
  }

  // 1. Early works: drifting wireframe parts (boxes, rings) in a loose cloud.
  {
    const g = new Group();
    g.position.z = at(1);
    const lines = new LineSegments(
      new WireframeGeometry(new BoxGeometry(1, 1, 1)),
      new LineBasicMaterial({ color: "#6fc3e6", transparent: true, opacity: 0.8 }),
    );
    const n = Math.round(46 * k);
    const boxLine = new BufferGeometry();
    const verts: number[] = [];
    const base = (lines.geometry.getAttribute("position") as BufferAttribute).array as Float32Array;
    for (let i = 0; i < n; i++) {
      const s = 1.2 + r() * 3.2;
      const ox = (r() - 0.5) * 60;
      const oy = (r() - 0.5) * 26;
      const oz = (r() - 0.5) * 70;
      const rot = r() * Math.PI;
      const c = Math.cos(rot);
      const sn = Math.sin(rot);
      for (let j = 0; j < base.length; j += 3) {
        const x = base[j] * s;
        const y = base[j + 1] * s;
        const z = base[j + 2] * s;
        verts.push(x * c - z * sn + ox, y + oy, x * sn + z * c + oz);
      }
    }
    boxLine.setAttribute("position", new BufferAttribute(new Float32Array(verts), 3));
    g.add(
      new LineSegments(
        boxLine,
        new LineBasicMaterial({ color: "#6fc3e6", transparent: true, opacity: 0.55 }),
      ),
    );
    scene.add(g);
  }

  // 2. Hall: two rows of tall columns, a gold floor line grid.
  {
    const g = new Group();
    g.position.z = at(2);
    const cols = Math.round(26 * k) * 2;
    const inst = new InstancedMesh(
      new CylinderGeometry(1.1, 1.3, 40, lite ? 8 : 14),
      new MeshBasicMaterial({ color: "#4a3a26" }),
      cols,
    );
    for (let i = 0; i < cols; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const row = Math.floor(i / 2);
      const step = 80 / (cols / 2);
      pos.set(side * 12, 4, 30 - row * step);
      m4.compose(pos, q, sc.set(1, 1, 1));
      inst.setMatrixAt(i, m4);
    }
    g.add(inst);
    const fl: number[] = [];
    for (let i = -8; i <= 8; i++) {
      fl.push(i * 3, -16, -50, i * 3, -16, 40);
    }
    for (let z = -50; z <= 40; z += 6) fl.push(-24, -16, z, 24, -16, z);
    const fg = new BufferGeometry();
    fg.setAttribute("position", new BufferAttribute(new Float32Array(fl), 3));
    g.add(
      new LineSegments(
        fg,
        new LineBasicMaterial({ color: "#a8823e", transparent: true, opacity: 0.35 }),
      ),
    );
    scene.add(g);
  }

  // 3. Earth: a dotted globe with great-circle arcs.
  {
    const g = new Group();
    g.position.z = at(3);
    const n = Math.round(2600 * k);
    const a = new Float32Array(n * 3);
    const R = 16;
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const th = i * 2.399963;
      a[i * 3] = Math.cos(th) * rad * R;
      a[i * 3 + 1] = y * R;
      a[i * 3 + 2] = Math.sin(th) * rad * R;
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(a, 3));
    const globe = new Points(
      geo,
      new PointsMaterial({
        color: "#79b7ff",
        size: 0.32,
        transparent: true,
        opacity: 0.85,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
    );
    globe.position.set(10, 0, -30);
    g.add(globe);
    const arcs: number[] = [];
    const pt = (lat: number, lon: number, h: number) =>
      new Vector3(
        Math.cos(lat) * Math.cos(lon) * (R + h),
        Math.sin(lat) * (R + h),
        Math.cos(lat) * Math.sin(lon) * (R + h),
      );
    const hub = pt(0.35, 1.3, 0);
    for (let i = 0; i < Math.round(9 * k) + 3; i++) {
      const dst = pt((r() - 0.5) * 2.2, r() * Math.PI * 2, 0);
      let prev = hub.clone();
      for (let s = 1; s <= 24; s++) {
        const t = s / 24;
        const p = hub.clone().lerp(dst, t).normalize().multiplyScalar(R + Math.sin(t * Math.PI) * 5);
        arcs.push(prev.x, prev.y, prev.z, p.x, p.y, p.z);
        prev = p;
      }
    }
    const ag = new BufferGeometry();
    ag.setAttribute("position", new BufferAttribute(new Float32Array(arcs), 3));
    const arcLines = new LineSegments(
      ag,
      new LineBasicMaterial({
        color: "#ffd48a",
        transparent: true,
        opacity: 0.8,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
    );
    arcLines.position.copy(globe.position);
    g.add(arcLines);
    scene.add(g);
  }

  // 4. Lattice: a hexagonal sheet of atoms with bonds, seen at an angle.
  {
    const g = new Group();
    g.position.z = at(4);
    const atoms: Vector3[] = [];
    const bonds: number[] = [];
    const a = 3.2;
    const cols = lite ? 9 : 14;
    const rows = lite ? 7 : 10;
    for (let i = -cols; i <= cols; i++) {
      for (let j = -rows; j <= rows; j++) {
        const x = i * a * 1.5;
        const z = j * a * Math.sqrt(3) + (i % 2 ? (a * Math.sqrt(3)) / 2 : 0);
        atoms.push(new Vector3(x, 0, z));
      }
    }
    const inst = new InstancedMesh(
      new SphereGeometry(0.55, lite ? 8 : 12, lite ? 6 : 10),
      new MeshBasicMaterial({ color: "#8ff3ea" }),
      atoms.length,
    );
    atoms.forEach((p, i) => {
      m4.compose(p, q, sc.set(1, 1, 1));
      inst.setMatrixAt(i, m4);
    });
    for (let i = 0; i < atoms.length; i++) {
      for (let j = i + 1; j < atoms.length; j++) {
        if (atoms[i].distanceTo(atoms[j]) < a * 1.1) {
          bonds.push(atoms[i].x, 0, atoms[i].z, atoms[j].x, 0, atoms[j].z);
        }
      }
    }
    const bg = new BufferGeometry();
    bg.setAttribute("position", new BufferAttribute(new Float32Array(bonds), 3));
    const sheet = new Group();
    sheet.add(inst);
    sheet.add(
      new LineSegments(
        bg,
        new LineBasicMaterial({ color: "#2fb3b0", transparent: true, opacity: 0.75 }),
      ),
    );
    sheet.rotation.x = -1.1;
    sheet.position.set(6, -2, -36);
    g.add(sheet);
    scene.add(g);
  }

  // 5. Industrial: tower blocks and a field of solar panels.
  {
    const g = new Group();
    g.position.z = at(5);
    const n = Math.round(60 * k);
    const inst = new InstancedMesh(
      new BoxGeometry(1, 1, 1),
      new MeshBasicMaterial({ color: "#2c3a34" }),
      n,
    );
    for (let i = 0; i < n; i++) {
      const h = 6 + r() * 26;
      pos.set((r() - 0.5) * 70, -16 + h / 2, -r() * 80 + 20);
      m4.compose(pos, q, sc.set(3 + r() * 4, h, 3 + r() * 4));
      inst.setMatrixAt(i, m4);
    }
    g.add(inst);
    const panels = new InstancedMesh(
      new PlaneGeometry(4, 2.4),
      new MeshBasicMaterial({ color: "#2f7aa3" }),
      Math.round(70 * k),
    );
    const flat = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -Math.PI / 2 + 0.4);
    for (let i = 0; i < Math.round(70 * k); i++) {
      pos.set(-34 + (i % 10) * 7, -15.5, 30 - Math.floor(i / 10) * 7);
      m4.compose(pos, flat, sc.set(1, 1, 1));
      panels.setMatrixAt(i, m4);
    }
    g.add(panels);
    scene.add(g);
  }

  // 6. City: a dusk skyline with lit windows and a glowing core tower.
  {
    const g = new Group();
    g.position.z = at(6);
    const n = Math.round(110 * k);
    const inst = new InstancedMesh(
      new BoxGeometry(1, 1, 1),
      new MeshBasicMaterial({ color: "#2c2434" }),
      n,
    );
    inst.instanceMatrix.setUsage(DynamicDrawUsage);
    const win: number[] = [];
    for (let i = 0; i < n; i++) {
      const h = 6 + r() * r() * 46;
      const w = 2.5 + r() * 4;
      const x = (r() - 0.5) * 90;
      const z = -r() * 90 + 25;
      pos.set(x, -16 + h / 2, z);
      m4.compose(pos, q, sc.set(w, h, w));
      inst.setMatrixAt(i, m4);
      const rows = Math.floor(h / 2.2);
      for (let rr = 0; rr < rows; rr++) {
        if (r() > 0.45) win.push(x + (r() - 0.5) * w * 0.8, -16 + rr * 2.2 + 1, z + w / 2 + 0.05);
      }
    }
    g.add(inst);
    const wg = new BufferGeometry();
    wg.setAttribute("position", new BufferAttribute(new Float32Array(win), 3));
    g.add(
      new Points(
        wg,
        new PointsMaterial({
          color: "#ffcf7a",
          size: lite ? 0.5 : 0.35,
          transparent: true,
          opacity: 0.9,
          blending: AdditiveBlending,
          depthWrite: false,
        }),
      ),
    );
    const core = new Mesh(
      new CylinderGeometry(0.8, 2.2, 70, 12),
      new MeshBasicMaterial({ color: "#69e7de" }),
    );
    core.position.set(6, 19, -22);
    g.add(core);
    scene.add(g);
  }

  return scene;
}

// Real photographs of the founder hang in the world at four stations.
// Textures load after the first render; each load asks for one more frame.
function addPhotos(scene: Scene, onLoad: () => void, lite: boolean) {
  const loader = new TextureLoader();
  const defs: [string, number, number, number, number, number][] = [
    // src, station, x, width, aspect(h/w), yaw
    [imgLab, 1, -7, 11, 809 / 1445, 0.28],
    [imgHead, 3, -6.5, 8, 1, 0.3],
    [imgNow, 6, -6.5, 7, 1537 / 1023, 0.3],
  ];
  for (const [src, st, x, w, asp, yaw] of defs) {
    const h = w * asp;
    const g = new Group();
    g.position.set(x, 0.6 + h / 2 - 2, -st * STATION + 8);
    g.rotation.y = yaw;
    const halo = new Mesh(
      new PlaneGeometry(w + 0.7, h + 0.7),
      new MeshBasicMaterial({
        color: "#69e7de",
        transparent: true,
        opacity: 0.35,
        blending: AdditiveBlending,
        fog: false,
        depthWrite: false,
      }),
    );
    halo.position.z = -0.05;
    g.add(halo);
    const mat = new MeshBasicMaterial({ color: "#000", fog: false });
    const photo = new Mesh(new PlaneGeometry(w, h), mat);
    g.add(photo);
    scene.add(g);
    loader.load(src, (t) => {
      t.colorSpace = SRGBColorSpace;
      if (lite) t.generateMipmaps = true;
      mat.map = t;
      mat.color.set("#ffffff");
      mat.needsUpdate = true;
      onLoad();
    });
  }
}

// The journey line: a ribbon of light along the camera path, brighter at
// each chapter station, with beams of light marking the stations.
function addJourney(scene: Scene, lite: boolean) {
  const n = lite ? 260 : 600;
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const a = new Color("#ffb86b");
  const b = new Color("#69e7de");
  const c = new Color();
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    const f = u * (N_CHAPTERS - 1);
    const sway = Math.sin(f * 1.7);
    const wob = (((i * 7919) % 13) - 6) * 0.02;
    pos[i * 3] = sway * 3.2 + 1.2 + wob;
    pos[i * 3 + 1] = 1.5 + Math.cos(f * 1.3) * 1.2 - 2.4 + wob;
    pos[i * 3 + 2] = 24 - u * FLIGHT - 14;
    c.copy(a).lerp(b, u);
    const near = 0.55 + 0.45 * Math.pow(Math.cos((f % 1) * Math.PI * 2), 2);
    col[i * 3] = c.r * near;
    col[i * 3 + 1] = c.g * near;
    col[i * 3 + 2] = c.b * near;
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(pos, 3));
  geo.setAttribute("color", new BufferAttribute(col, 3));
  scene.add(
    new Points(
      geo,
      new PointsMaterial({
        size: 0.35,
        vertexColors: true,
        transparent: true,
        blending: AdditiveBlending,
        depthWrite: false,
        fog: false,
      }),
    ),
  );
  for (let i = 0; i < N_CHAPTERS; i++) {
    const beam = new Mesh(
      new CylinderGeometry(0.06, 0.9, 40, 10, 1, true),
      new MeshBasicMaterial({
        color: i < 3 ? "#ffb86b" : "#69e7de",
        transparent: true,
        opacity: 0.12,
        blending: AdditiveBlending,
        depthWrite: false,
        side: 2,
      }),
    );
    beam.position.set(Math.sin((i * 1.7)) * 3.2 + 1.2, 18, -i * STATION + 10);
    scene.add(beam);
  }
}

// Image world: every real photo from the site becomes a plane in space,
// layered at several depths so camera travel gives true parallax.
const IMG_WORLD = import.meta.env.VITE_IMG_WORLD === "1";
const A = "/src/assets/";
const IMG_SETS: string[][] = [
  ["early/solka", "early/enabler", "scene-early-workshop", "scene-about-notebook"],
  ["early/shewatch", "early/supersense", "early/powergen", "early/rectofit", "scene-02-ideate"],
  ["hof/award-kalam", "hof/award-pratibha-patil", "hof/award-pranab-trophy", "honor-awards-cinematic", "hof/award-pranab-mukherjee"],
  ["hof/fellowship-mit-lab", "hof/fellowship-nasa", "honor-mit-fab", "honor-mit-tr35", "honor-intel-iris"],
  ["innovations/graphene-fabric", "innovations/graphyre", "innovations/voltaphene", "innovations/graphosite", "innovations/thermaphene"],
  ["hof/keynote-gmr-innovex", "hof/honor-nitin-gadkari", "hof/honor-ministry-power-bee", "hof/honor-ieema-finalists", "innovations/hydrocell"],
  ["hof/keynote-silicon-valley", "hof/honor-startup20-g20", "hof/keynote-josh-talks", "hof/honor-brics-diplomat", "scene-future-signal"],
];
const IMG_URLS = import.meta.glob("/src/assets/**/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;

function addImageWorld(scene: Scene, onLoad: () => void, lite: boolean) {
  const loader = new TextureLoader();
  const r = rng(21);
  const stations: { loaded: boolean; mats: [MeshBasicMaterial, string][] }[] = [];
  IMG_SETS.forEach((set, st) => {
    const entry = { loaded: false, mats: [] as [MeshBasicMaterial, string][] };
    const list = lite ? set.slice(0, 3) : set;
    list.forEach((name, k) => {
      const url = IMG_URLS[A + name + ".webp"];
      if (!url) return;
      const big = k % 2 === 0;
      const w = big ? 8 + r() * 4 : 4 + r() * 2.5;
      const h = w * (0.62 + r() * 0.35);
      const depth = (k - 1) * 9 + r() * 6; // layers in front and behind
      const left = k % 3 !== 2;
      const x = left ? -(7 + r() * 9) : 11 + r() * 6;
      const y = -1.5 + r() * 6.5;
      const g = new Group();
      g.position.set(x, y, -st * STATION + 4 - depth);
      g.rotation.y = left ? 0.3 + r() * 0.2 : -0.4;
      const mat = new MeshBasicMaterial({ color: "#000", fog: true, transparent: true, opacity: big ? 0.9 : 0.7 });
      g.add(new Mesh(new PlaneGeometry(w, h), mat));
      const halo = new Mesh(
        new PlaneGeometry(w + 0.4, h + 0.4),
        new MeshBasicMaterial({ color: st < 3 ? "#ffb86b" : "#69e7de", transparent: true, opacity: 0.18, blending: AdditiveBlending, depthWrite: false }),
      );
      halo.position.z = -0.04;
      g.add(halo);
      scene.add(g);
      entry.mats.push([mat, url]);
    });
    stations.push(entry);
  });
  // Load a station's textures when the camera is within ~1.5 stations.
  return (f: number) => {
    stations.forEach((s, i) => {
      if (s.loaded || Math.abs(i - f) > 1.6) return;
      s.loaded = true;
      s.mats.forEach(([mat, url]) =>
        loader.load(url, (t) => {
          t.colorSpace = SRGBColorSpace;
          mat.map = t;
          mat.color.set("#ffffff");
          mat.needsUpdate = true;
          onLoad();
        }),
      );
    });
  };
}

export default function WorldLayer({ onReady, onProgress }: Props) {
  const reduce = useReducedMotionSafe();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = React.useState(false);

  useEffect(() => {
    if (reduce) {
      onProgress?.(100);
      onReady?.();
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const lite =
      touch ||
      (navigator.hardwareConcurrency || 8) <= 4 ||
      ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        canvas,
        antialias: !lite,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setFallback(true);
      onProgress?.(100);
      onReady?.();
      return;
    }
    const dprCap = lite ? 1 : 1.5;
    const scene = buildWorld(lite);
    addJourney(scene, lite);
    const loadNear = IMG_WORLD ? addImageWorld(scene, () => { lastKey = ""; schedule(); }, lite) : null;
    addPhotos(scene, () => { lastKey = ""; schedule(); }, lite);
    const camera = new PerspectiveCamera(60, 1, 0.5, 400);
    const sky = new Color();
    const target = new Vector3();
    let destroyed = false;
    let queued = 0;
    let lastKey = "";

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Narrow screens need a wider field to keep the same framing.
      camera.fov = w / h < 0.8 ? 74 : 60;
      camera.updateProjectionMatrix();
      lastKey = "";
    };

    const render = () => {
      queued = 0;
      if (destroyed) return;
      const limit = getScrollLimit();
      const p = limit > 0 ? Math.min(1, Math.max(0, window.scrollY / limit)) : 0;
      const key = p.toFixed(5) + window.innerWidth + "x" + window.innerHeight;
      if (key === lastKey) return;
      lastKey = key;

      // Camera flies down the corridor of stations; a slow sway keeps depth.
      // Station coordinate: chapter centres map to whole stations, so each
      // scene sits behind its own chapter's copy whatever the band width.
      let f = 0;
      for (let c = 0; c < N_CHAPTERS - 1; c++) {
        const a0 = (CHAPTER_BANDS[c][0] + CHAPTER_BANDS[c][1]) / 2;
        const a1 = (CHAPTER_BANDS[c + 1][0] + CHAPTER_BANDS[c + 1][1]) / 2;
        if (p >= a0 && p <= a1) f = c + (p - a0) / (a1 - a0);
        else if (p > a1) f = c + 1;
      }
      loadNear?.(f);
      const z = -(f / (N_CHAPTERS - 1)) * FLIGHT + 24;
      const sway = Math.sin(f * 1.7);
      camera.position.set(sway * 3.2, 1.5 + Math.cos(f * 1.3) * 1.2, z);
      target.set(sway * 1.4 + 3, 0.5, z - 30);
      camera.lookAt(target);

      // Sky: blend between the two stations either side of the camera.
      const i = Math.min(N_CHAPTERS - 2, Math.floor(f));
      sky.copy(SKY[i]).lerp(SKY[i + 1], f - i);
      (scene.background as Color).copy(sky);
      (scene.fog as Fog).color.copy(sky);

      renderer.render(scene, camera);
      canvas.dataset.target = String(Math.round(p * 480));
    };

    const schedule = () => {
      if (!queued && !destroyed) queued = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", () => {
      resize();
      schedule();
    });
    render();
    // Shaders compile on the first render above, so the world is ready now.
    onProgress?.(100);
    onReady?.();

    return () => {
      destroyed = true;
      cancelAnimationFrame(queued);
      window.removeEventListener("scroll", schedule);
      renderer.dispose();
      scene.traverse((o) => {
        const m = o as Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as MeshBasicMaterial | MeshBasicMaterial[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose?.();
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[1] overflow-clip pointer-events-none cinematic-stage-overlay"
      style={{
        backgroundColor: "oklch(0.03 0.006 260)",
        contain: "layout paint style",
        touchAction: "pan-y",
      }}
    >
      {reduce || fallback ? (
        <img
          src={filmStill}
          alt=""
          className="absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
          style={{ filter: "brightness(0.65) saturate(0.52)" }}
        />
      ) : (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 select-none pointer-events-none"
          style={{ width: "100%", height: "100%" }}
        />
      )}
    </div>
  );
}

// Referenced so the band table stays the single source of truth for chapter
// count; the world has one station per band.
void CHAPTER_BANDS;
