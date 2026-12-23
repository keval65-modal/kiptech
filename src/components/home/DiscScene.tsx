"use client";

import {
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type RefObject,
} from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three-stdlib";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { Product } from "@/lib/constants";
import { catalog, coverFocusX } from "./disc-art";

/* ------------------------------------------------------------------ */
/* Artwork: covers, liner notes and disc labels are drawn on          */
/* 2D canvases from the product screenshots, then used as textures.   */
/* ------------------------------------------------------------------ */

type Art = {
  cover: THREE.Texture;
  liner: THREE.Texture;
  disc: THREE.Texture;
  /** Chrome tint for the case: the complement of the artwork's main colour. */
  chrome: THREE.Color;
};

/**
 * The complement of a screenshot's main colour. Hues are averaged on the colour
 * wheel, weighted by how vivid each pixel is, so white pages and grey UI don't
 * drown out the brand colour. The result is a bright, fairly saturated tint that
 * still reads as polished metal.
 */
function complementOf(img: HTMLImageElement) {
  const n = 48;
  const [, ctx] = canvas(n / 2, n / 2); // drawn at 2x: n × n pixels
  ctx.drawImage(img, 0, 0, n / 2, n / 2);
  const px = ctx.getImageData(0, 0, n, n).data;
  let x = 0;
  let y = 0;
  let w = 0;
  const hsl = { h: 0, s: 0, l: 0 };
  const c = new THREE.Color();
  for (let i = 0; i < px.length; i += 4) {
    c.setRGB(
      px[i] / 255,
      px[i + 1] / 255,
      px[i + 2] / 255,
      THREE.SRGBColorSpace,
    );
    c.getHSL(hsl, THREE.SRGBColorSpace);
    // Vivid, mid-lightness pixels count most.
    const weight = hsl.s * hsl.s * (1 - Math.abs(hsl.l - 0.5) * 2);
    x += Math.cos(hsl.h * Math.PI * 2) * weight;
    y += Math.sin(hsl.h * Math.PI * 2) * weight;
    w += weight;
  }
  const hue = w > 0 ? Math.atan2(y, x) / (Math.PI * 2) : 0.6;
  return new THREE.Color().setHSL(
    (hue + 0.5 + 1) % 1,
    0.6,
    0.62,
    THREE.SRGBColorSpace,
  );
}

const artCache = new Map<string, Promise<Art>>();

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    // Full-resolution screenshot via Next's optimizer (a sharp webp instead of a 1 MB png).
    img.src = `/_next/image?url=${encodeURIComponent(src)}&w=1920&q=92`;
  });
}

function fontVar(name: string, fallback: string) {
  const v = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  return v || fallback;
}

/** Artwork is laid out in 1024-unit coordinates but drawn at 2x (2048 px) for HD textures. */
const ART_SCALE = 2;

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w * ART_SCALE;
  c.height = h * ART_SCALE;
  const ctx = c.getContext("2d")!;
  ctx.scale(ART_SCALE, ART_SCALE);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  return [c, ctx] as const;
}

function toTexture(c: HTMLCanvasElement) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16; // three clamps this to the GPU's maximum
  t.flipY = false; // glTF UV convention
  t.generateMipmaps = true;
  return t;
}

/** Shrink a font until the text fits. */
function fitFont(
  ctx: CanvasRenderingContext2D,
  text: string,
  family: string,
  weight: number,
  size: number,
  maxW: number,
) {
  let s = size;
  ctx.font = `${weight} ${s}px ${family}`;
  while (ctx.measureText(text).width > maxW && s > 12) {
    s -= 2;
    ctx.font = `${weight} ${s}px ${family}`;
  }
  return s;
}

function drawCropped(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  size: number,
  fx: number,
) {
  const side = Math.min(img.width, img.height);
  const sx = (img.width - side) * fx;
  const sy = (img.height - side) / 2;
  ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
}

function buildArt(product: Product, index: number): Promise<Art> {
  const cached = artCache.get(product.slug);
  if (cached) return cached;

  const job = Promise.all([
    loadImage(product.image),
    document.fonts?.ready,
  ]).then(([img]) => {
    const display = fontVar("--font-display", "system-ui, sans-serif");
    const mono = fontVar("--font-mono", "ui-monospace, monospace");
    const sans = fontVar("--font-inter", "system-ui, sans-serif");
    const S = 1024;

    // Cover: screenshot, a dark label band, catalog number and name.
    const [cc, c] = canvas(S, S);
    drawCropped(c, img, S, coverFocusX(product.slug));
    const g = c.createLinearGradient(0, S * 0.5, 0, S);
    g.addColorStop(0, "rgba(12,9,18,0)");
    g.addColorStop(0.45, "rgba(12,9,18,0.6)");
    g.addColorStop(1, "rgba(12,9,18,0.92)");
    c.fillStyle = g;
    c.fillRect(0, S * 0.5, S, S * 0.5);
    c.fillStyle = "rgba(255,255,255,0.72)";
    c.font = `500 26px ${mono}`;
    c.textBaseline = "alphabetic";
    c.fillText(
      catalog(index).split("").join(String.fromCharCode(8202)),
      110,
      S - 190,
    );
    c.textAlign = "right";
    c.fillText("KIPTECH", S - 70, S - 190);
    c.textAlign = "left";
    c.fillStyle = "#fff";
    fitFont(c, product.name, display, 600, 120, S - 180);
    c.fillText(product.name, 104, S - 80);

    // Liner notes: the features as a tracklist.
    const [lc, l] = canvas(S, S);
    const lg = l.createLinearGradient(0, 0, S, S);
    lg.addColorStop(0, "#FBF8F3");
    lg.addColorStop(1, "#EFE7DC");
    l.fillStyle = lg;
    l.fillRect(0, 0, S, S);
    l.fillStyle = "rgba(23,19,31,0.5)";
    l.font = `500 24px ${mono}`;
    l.fillText("LINER NOTES", 100, 120);
    l.textAlign = "right";
    l.fillText(catalog(index), S - 90, 120);
    l.textAlign = "left";
    l.fillStyle = "#17131F";
    fitFont(l, product.name, display, 600, 84, S - 190);
    l.fillText(product.name, 98, 220);
    let y = 320;
    product.features.forEach((f, i) => {
      l.fillStyle = "rgba(23,19,31,0.4)";
      l.font = `500 30px ${mono}`;
      l.fillText(String(i + 1).padStart(2, "0"), 100, y);
      l.fillStyle = "rgba(23,19,31,0.82)";
      fitFont(l, f, sans, 500, 40, S - 290);
      l.fillText(f, 170, y);
      y += 76;
    });
    l.fillStyle = "rgba(23,19,31,0.45)";
    fitFont(
      l,
      product.technologies.join("  ·  ").toUpperCase(),
      mono,
      500,
      22,
      S - 190,
    );
    l.fillText(product.technologies.join("  ·  ").toUpperCase(), 100, S - 90);

    // Disc label: the screenshot printed on the disc, with the name below the hole.
    const [dc, d] = canvas(S, S);
    drawCropped(d, img, S, coverFocusX(product.slug));
    const dg = d.createLinearGradient(0, S * 0.55, 0, S);
    dg.addColorStop(0, "rgba(10,8,16,0)");
    dg.addColorStop(0.5, "rgba(10,8,16,0.55)");
    dg.addColorStop(1, "rgba(10,8,16,0.85)");
    d.fillStyle = dg;
    d.fillRect(0, S * 0.55, S, S * 0.45);
    d.textAlign = "center";
    d.fillStyle = "#fff";
    d.shadowColor = "rgba(0,0,0,0.5)";
    d.shadowBlur = 12;
    fitFont(d, product.name, display, 600, 92, S * 0.56);
    d.fillText(product.name, S / 2, S * 0.76);
    d.shadowBlur = 0;
    d.fillStyle = "rgba(255,255,255,0.75)";
    d.font = `500 24px ${mono}`;
    d.fillText(`${catalog(index)}  ·  KIPTECH`, S / 2, S * 0.82);

    return {
      cover: toTexture(cc),
      liner: toTexture(lc),
      disc: toTexture(dc),
      chrome: complementOf(img),
    };
  });

  artCache.set(product.slug, job);
  job.catch(() => artCache.delete(product.slug));
  return job;
}

function useArt(products: Product[], indexes: number[]) {
  const [art, setArt] = useState<(Art | null)[]>(() =>
    products.map(() => null),
  );
  const key = products.map((p) => p.slug).join("|");
  useEffect(() => {
    let live = true;
    setArt(products.map(() => null));
    products.forEach((p, i) => {
      buildArt(p, indexes[i])
        .then((a) => {
          if (!live) return;
          setArt((prev) => {
            const next = [...prev];
            next[i] = a;
            return next;
          });
        })
        .catch(() => {});
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return art;
}

/* ------------------------------------------------------------------ */
/* The jewel case model (built in Blender: scripts/build-jewel-case.py) */
/* ------------------------------------------------------------------ */

const MODEL = "/models/jewel-case.glb";
/** Case width in model units (the model is 1 unit tall). */
export const CASE_W = 142 / 125;

/** Plastic, tray and disc finishes shared by every case. `lite` skips real glass on phones. */
function makeShared(lite: boolean) {
  // A thin clear coat over the art rather than three.js transmission: transmission
  // shows whatever is behind the glass through a re-sampled offscreen image, which
  // softens the cover and disc print. Plain transparency keeps them pixel-sharp.
  void lite;
  const glass = new THREE.MeshPhysicalMaterial({
    color: "#e8ebf2",
    roughness: 0.03,
    metalness: 0,
    specularIntensity: 0,
    transparent: true,
    opacity: 0.1,
    envMapIntensity: 0.6,
    depthWrite: false,
  });
  return {
    Plastic: glass,
    Tray: new THREE.MeshPhysicalMaterial({
      color: "#0b0a0e",
      roughness: 0.3,
      clearcoat: 0.6,
      clearcoatRoughness: 0.25,
    }),
    Paper: new THREE.MeshStandardMaterial({ color: "#efe8dd", roughness: 0.9 }),
    DiscData: new THREE.MeshPhysicalMaterial({
      color: "#d4d6de",
      metalness: 1,
      roughness: 0.14,
      iridescence: 1,
      iridescenceIOR: 1.7,
      iridescenceThicknessRange: [180, 680],
    }),
    DiscClear: new THREE.MeshPhysicalMaterial({
      color: "#f2f4f8",
      roughness: 0.08,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    }),
    // Stand-ins until a project's artwork is drawn.
    Cover: new THREE.MeshStandardMaterial({ color: "#1b1622", roughness: 0.6 }),
    Liner: new THREE.MeshStandardMaterial({ color: "#efe8dd", roughness: 0.9 }),
    DiscLabel: new THREE.MeshStandardMaterial({
      color: "#2a2433",
      roughness: 0.5,
    }),
  } as Record<string, THREE.Material>;
}

const sharedCache = new Map<boolean, Record<string, THREE.Material>>();
const shared = (lite: boolean) => {
  if (!sharedCache.has(lite)) sharedCache.set(lite, makeShared(lite));
  return sharedCache.get(lite)!;
};

/**
 * How far a case is open, whether its disc is lifted off the hub, how fast it spins
 * (or, on the shelf, the exact angle it should be at), and whether the booklet shows.
 */
type CaseTargets = {
  lid: number;
  lift: number;
  spin: number;
  angle?: number;
  booklet: boolean;
};

function JewelCase({
  art,
  targets,
  lite,
}: {
  art: Art | null;
  targets: MutableRefObject<CaseTargets>;
  lite: boolean;
}) {
  const gltf = useLoader(GLTFLoader, MODEL);

  const parts = useMemo(() => {
    const root = gltf.scene.clone(true);
    root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh && !m.userData.slot)
        m.userData.slot = (m.material as THREE.Material).name;
    });
    const lid = root.getObjectByName("CaseLid")!;
    const disc = root.getObjectByName("Disc")!;
    const booklet = root.getObjectByName("Booklet")!;
    return { root, lid, disc, booklet, discZ: disc.position.z };
  }, [gltf]);

  const own = useMemo(() => {
    if (!art) return null;
    return {
      // Printed paper is unlit so its colours and text stay true; the plastic on top adds the shine.
      Cover: new THREE.MeshBasicMaterial({ map: art.cover, toneMapped: false }),
      Liner: new THREE.MeshBasicMaterial({ map: art.liner, toneMapped: false }),
      // The disc print is unlit too, so lighting never washes the artwork out.
      DiscLabel: new THREE.MeshBasicMaterial({
        map: art.disc,
        toneMapped: false,
      }),
      // The case's frame (spine, rails, back) and the disc tray in tinted chrome.
      Chrome: new THREE.MeshPhysicalMaterial({
        color: art.chrome,
        metalness: 1,
        roughness: 0.12,
        clearcoat: 1,
        clearcoatRoughness: 0.03,
        envMapIntensity: 1.6,
      }),
      Tray: new THREE.MeshPhysicalMaterial({
        color: art.chrome.clone().multiplyScalar(0.55),
        metalness: 1,
        roughness: 0.22,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.4,
      }),
    } as Record<string, THREE.Material>;
  }, [art]);

  useLayoutEffect(() => {
    const base = shared(lite);
    parts.root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      let slot = m.userData.slot as string;
      // The base's plastic (spine, rails, back plate) becomes chrome; the lid stays clear.
      if (slot === "Plastic" && m.name.startsWith("CaseBase")) slot = "Chrome";
      m.material = own?.[slot] ?? base[slot] ?? base.Paper;
    });
  }, [parts, own, lite]);

  useEffect(
    () => () => {
      if (own) Object.values(own).forEach((m) => m.dispose());
    },
    [own],
  );

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const t = targets.current;
    const { lid, disc, booklet, discZ } = parts;
    lid.rotation.y = THREE.MathUtils.damp(
      lid.rotation.y,
      -Math.PI * t.lid,
      3.2,
      dt,
    );
    // Lift the disc clear of the hub's teeth before it spins.
    disc.position.z = THREE.MathUtils.damp(
      disc.position.z,
      discZ + 0.016 * t.lift,
      6,
      dt,
    );
    if (t.angle !== undefined) disc.rotation.z = t.angle;
    else if (disc.position.z > discZ + 0.012) disc.rotation.z -= dt * t.spin;
    booklet.visible = t.booklet || lid.rotation.y < -0.02;
  });

  // Centre the case on its own depth so it pivots nicely.
  return <primitive object={parts.root} position={[0, 0, -0.042]} />;
}

/* ------------------------------------------------------------------ */
/* Lighting and reflections                                            */
/* ------------------------------------------------------------------ */

function Studio() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    // Turn the room so its bright panels sit off to the side, not straight behind the camera.
    scene.environmentRotation.set(0.35, 2.4, 0);
    scene.environmentIntensity = 0.5;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return (
    <>
      <ambientLight intensity={0.2} />
      {/* A key from the upper left and a cool rim from behind, like a product shot. */}
      <directionalLight position={[-3, 4, 4]} intensity={1.1} />
      <directionalLight position={[4, 1, -3]} intensity={0.8} color="#cfd8ff" />
    </>
  );
}

const FOV = 30;

/** Phones and low-core machines get see-through plastic instead of real glass. */
function isWeakDevice() {
  if (typeof navigator === "undefined") return false;
  return (navigator.hardwareConcurrency ?? 8) <= 4;
}
const CAM_Z = 10;

/* ------------------------------------------------------------------ */
/* The shelf: a row of cases, one per slot of the native scroller.     */
/* Each case follows its slot and turns gently toward the middle.      */
/* ------------------------------------------------------------------ */

export type Picker = (clientX: number, clientY: number) => number | null;

type ShelfProps = {
  products: Product[];
  items: MutableRefObject<(HTMLElement | null)[]>;
  scroller: RefObject<HTMLDivElement | null>;
  picker: MutableRefObject<Picker | null>;
  hovered: MutableRefObject<number | null>;
  active: number;
  reduce: boolean;
};

function ShelfCases({
  products,
  items,
  picker,
  hovered,
  lite,
}: ShelfProps & { lite: boolean }) {
  const art = useArt(
    products,
    products.map((_, i) => i),
  );
  const groups = useRef<(THREE.Group | null)[]>([]);
  // Discs sit still and upright in their trays, so the printed names read.
  const targets = useRef(
    products.map(() => ({
      current: {
        lid: 0,
        lift: 0,
        spin: 0,
        angle: 0,
        booklet: false,
      } as CaseTargets,
    })),
  );
  const { gl, camera } = useThree();
  const ray = useMemo(() => new THREE.Raycaster(), []);
  // 0..1 per case: eases toward 1 while the pointer is over it.
  const lifts = useRef(products.map(() => 0));

  // Which case is under a point on screen (the scroller above the canvas asks this on click/hover).
  useEffect(() => {
    picker.current = (x, y) => {
      const b = gl.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((x - b.left) / b.width) * 2 - 1,
        -((y - b.top) / b.height) * 2 + 1,
      );
      ray.setFromCamera(ndc, camera);
      let best: { i: number; d: number } | null = null;
      groups.current.forEach((g, i) => {
        if (!g) return;
        const hit = ray.intersectObject(g, true)[0];
        if (hit && (!best || hit.distance < best.d))
          best = { i, d: hit.distance };
      });
      return (best as { i: number; d: number } | null)?.i ?? null;
    };
    return () => {
      picker.current = null;
    };
  }, [picker, gl, camera, ray]);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const box = gl.domElement.getBoundingClientRect();
    if (!box.height) return;
    const cam = camera as THREE.PerspectiveCamera;
    const viewH = 2 * CAM_Z * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const perPx = viewH / box.height;

    items.current.forEach((el, i) => {
      const g = groups.current[i];
      if (!el || !g) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2 - box.left - box.width / 2;
      const cy = r.top + r.height / 2 - box.top - box.height / 2;
      const size = r.width * perPx;
      const d = cx / r.width; // slots from the middle
      const c = THREE.MathUtils.clamp(d, -1.6, 1.6);
      const a = Math.min(Math.abs(d), 2);

      // Hover: the case eases a little forward and up and turns to face you.
      // The lid stays shut, so the disc stays in view (no cover popping in).
      lifts.current[i] = THREE.MathUtils.damp(
        lifts.current[i],
        hovered.current === i ? 1 : 0,
        8,
        dt,
      );
      const h = lifts.current[i];

      g.scale.setScalar((size * 0.98) / CASE_W);
      g.position.set(
        cx * perPx,
        -cy * perPx - a * 0.1 * size + h * 0.035 * size,
        -a * 0.55 * size + h * 0.12 * size,
      );
      g.rotation.set(
        -0.08 - a * 0.04 + h * 0.05,
        c * -0.55 * (1 - h * 0.35),
        c * 0.035,
      );
    });
  });

  return (
    <>
      {products.map((p, i) => (
        <group
          key={p.slug}
          ref={(g) => {
            groups.current[i] = g;
          }}
        >
          <JewelCase art={art[i]} targets={targets.current[i]} lite={lite} />
        </group>
      ))}
    </>
  );
}

/** Pause rendering while the shelf is off screen. */
function useOnScreen(ref: RefObject<HTMLElement | null>) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), {
      rootMargin: "200px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return on;
}

export function ShelfCanvas(props: ShelfProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const on = useOnScreen(wrap);
  const mobile =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 767px)").matches;
  const lite = mobile || isWeakDevice();

  return (
    <div
      ref={wrap}
      aria-hidden
      className="pointer-events-none absolute inset-0"
    >
      <Canvas
        frameloop={on ? "always" : "never"}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.NeutralToneMapping;
        }}
        dpr={mobile ? [1, 1.75] : [1, 2]}
        camera={{ fov: FOV, near: 0.1, far: 60, position: [0, 0, CAM_Z] }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <Studio />
        <Suspense fallback={null}>
          <ShelfCases {...props} lite={lite} />
        </Suspense>
      </Canvas>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The opened case in the case-study view                              */
/* ------------------------------------------------------------------ */

function OpenRig({
  product,
  index,
  open,
  reduce,
  lite,
}: {
  product: Product;
  index: number;
  open: boolean;
  reduce: boolean;
  lite: boolean;
}) {
  const products = useMemo(() => [product], [product]);
  const indexes = useMemo(() => [index], [index]);
  const [art] = useArt(products, indexes);
  const rig = useRef<THREE.Group>(null);
  const targets = useRef<CaseTargets>({
    lid: 0,
    lift: 0,
    spin: 0,
    booklet: true,
  });

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    targets.current.lid = open ? 1 : 0;
    targets.current.lift = open ? 1 : 0;
    targets.current.spin = 0;
    const g = rig.current;
    if (!g) return;
    const px = reduce ? 0 : state.pointer.x;
    const py = reduce ? 0 : state.pointer.y;
    // Open, the lid lies to the left of the hinge: slide right so the spread is centred.
    g.position.x = THREE.MathUtils.damp(
      g.position.x,
      open ? CASE_W / 2 : 0,
      3,
      dt,
    );
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -0.36 - py * 0.12, 3, dt);
    g.rotation.y = THREE.MathUtils.damp(
      g.rotation.y,
      (open ? 0 : -0.35) + px * 0.18,
      3,
      dt,
    );
  });

  return (
    <group ref={rig} rotation={[-0.36, -0.35, 0]}>
      <JewelCase art={art} targets={targets} lite={lite} />
    </group>
  );
}

export function OpenCaseCanvas({
  product,
  index,
  open,
}: {
  product: Product;
  index: number;
  open: boolean;
}) {
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <div aria-hidden className="aspect-[16/11] w-full max-w-[640px]">
      <Canvas
        dpr={[1, 2]}
        camera={{ fov: FOV, near: 0.1, far: 30, position: [0, 0, 3.15] }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.NeutralToneMapping;
        }}
      >
        <Studio />
        <Suspense fallback={null}>
          <OpenRig
            product={product}
            index={index}
            open={open}
            reduce={reduce}
            lite={isWeakDevice()}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
