"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three-stdlib";
import { featuredProducts, journeySteps } from "@/lib/constants";
import { measureRoad, roadStore, useRoadState, type StationId } from "@/lib/road-store";
import { sound } from "@/lib/sound";

/* ------------------------------------------------------------------ */
/* Palette                                                             */
/* ------------------------------------------------------------------ */

const C = {
  tile: "#FFFDFB",
  tileAlt: ["#C9C2F0", "#B9D3F0", "#F7C59F"],
  coral: "#F6675E",
  gate: ["#F6675E", "#F7A072", "#F7C59F", "#B9A4F2", "#8FB8F0"],
  grass: ["#A9C48C", "#B8CF98", "#97B77E"],
  dirt: "#E9B99C",
  dirtDark: "#D9A285",
  trunk: "#B98A6A",
  coin: "#F2B33D",
  shapes: ["#F7C59F", "#C9C2F0", "#F6675E", "#FFFFFF", "#B9D3F0", "#F4B396"],
};

/** Fog colour per station, close to the CSS sky so distant things melt into it. */
const fogColors: Record<StationId, string> = {
  start: "#F4BFA6",
  road: "#EFBDC3",
  products: "#E3A7BE",
  night: "#1D1340",
  faq: "#F6F1EA",
  contact: "#F6F1EA",
};

/** Deterministic random so the world looks the same on every visit. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/* ------------------------------------------------------------------ */
/* The road path                                                       */
/* ------------------------------------------------------------------ */

const ROAD_START = 0.015;
const ROAD_SPAN = 0.95;
/** Page progress (0 → 1) to a position on the curve. */
const toU = (p: number) => ROAD_START + Math.min(Math.max(p, 0), 1) * ROAD_SPAN;

function useRoadCurve() {
  return useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 18; i++) {
      pts.push(new THREE.Vector3(7 * Math.sin(i * 0.85) + 3 * Math.sin(i * 0.37), -i * 2.1, -i * 14));
    }
    return new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
  }, []);
}

const UP = new THREE.Vector3(0, 1, 0);

function frameAt(curve: THREE.CatmullRomCurve3, u: number) {
  const pos = curve.getPointAt(u);
  const tangent = curve.getTangentAt(u).normalize();
  const side = new THREE.Vector3().crossVectors(tangent, UP).normalize();
  return { pos, tangent, side };
}

/* ------------------------------------------------------------------ */
/* Tiles                                                               */
/* ------------------------------------------------------------------ */

/**
 * A "joiner" is a tile that starts out floating loose above its gap and
 * drops into place, on a spring, as the marble gets close: the road builds
 * itself in front of you. Scroll back and they lift away again.
 */
type Joiner = {
  index: number;
  u: number;
  homePos: THREE.Vector3;
  homeQuat: THREE.Quaternion;
  awayPos: THREE.Vector3;
  awayQuat: THREE.Quaternion;
  value: number;
  velocity: number;
  landed: boolean;
};

/** How far ahead of the marble (in road units) tiles start and finish joining. */
const JOIN_FAR = 0.06;
const JOIN_NEAR = 0.014;

function Tiles({
  curve,
  gateUs,
  mobile,
  reduce,
}: {
  curve: THREE.CatmullRomCurve3;
  gateUs: number[];
  mobile: boolean;
  reduce: boolean;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const spacing = 1.75;
  const count = Math.floor(curve.getLength() / spacing);
  const geometry = useMemo(() => new RoundedBoxGeometry(3.2, 0.45, 1.5, 3, 0.16), []);
  const joiners = useRef<Joiner[]>([]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const lastClack = useRef(0);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const color = new THREE.Color();
    const rand = rng(7);
    const jr = rng(1234);
    const list: Joiner[] = [];

    for (let i = 0; i < count; i++) {
      const u = i / (count - 1);
      const { pos, tangent, side } = frameAt(curve, u);
      dummy.position.copy(pos);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.lookAt(pos.clone().add(tangent));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      const nearGate = gateUs.some((g) => Math.abs(g - u) < 0.004);
      const r = rand();
      color.set(nearGate ? C.coral : r < 0.08 ? C.tileAlt[Math.floor(r * 100) % 3] : C.tile);
      mesh.setColorAt(i, color);

      // Roughly 4 in 10 tiles join in, but never the first stretch or gate tiles.
      const j = jr();
      if (!reduce && i > 10 && !nearGate && j < 0.42) {
        const homeQuat = dummy.quaternion.clone();
        const tumble = new THREE.Quaternion().setFromEuler(
          new THREE.Euler((jr() - 0.5) * 2.2, (jr() - 0.5) * 2.2, (jr() - 0.5) * 2.2),
        );
        list.push({
          index: i,
          u,
          homePos: pos.clone(),
          homeQuat,
          awayPos: pos
            .clone()
            .addScaledVector(UP, 3.5 + jr() * 5)
            .addScaledVector(side, (jr() - 0.5) * 9)
            .addScaledVector(tangent, (jr() - 0.5) * 3),
          awayQuat: homeQuat.clone().multiply(tumble),
          value: 0,
          velocity: 0,
          landed: false,
        });
      }
    }
    joiners.current = list;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [curve, count, gateUs, reduce, dummy]);

  useFrame((state, rawDt) => {
    const mesh = ref.current;
    const list = joiners.current;
    if (!mesh || !list.length) return;
    const dt = Math.min(rawDt, 0.05);
    const u = toU(displayProgress.current);
    const t = state.clock.elapsedTime;

    for (const jn of list) {
      // 1 when the marble is close (or past), 0 when the tile is far ahead.
      const ahead = jn.u - u;
      const target = 1 - THREE.MathUtils.smoothstep(ahead, JOIN_NEAR, JOIN_FAR);

      // Under-damped spring: the tile overshoots a touch and settles, like a snap.
      jn.velocity += ((target - jn.value) * 140 - jn.velocity * 13) * dt;
      jn.value += jn.velocity * dt;

      const v = jn.value;
      const c = THREE.MathUtils.clamp(v, 0, 1);

      // Clack when a tile lands; re-arm once it lifts away again.
      if (!jn.landed && v > 0.97 && jn.velocity > 0.5) {
        jn.landed = true;
        if (t - lastClack.current > 0.05 && Math.abs(ahead) < JOIN_FAR) {
          lastClack.current = t;
          sound.clack();
        }
      } else if (jn.landed && v < 0.5) {
        jn.landed = false;
      }

      // Overshoot past 1 dips the tile slightly below the road, then it springs back.
      dummy.position.lerpVectors(jn.awayPos, jn.homePos, v);
      if (c < 1) dummy.position.y += Math.sin(t * 1.4 + jn.index) * 0.25 * (1 - c);
      dummy.quaternion.slerpQuaternions(jn.awayQuat, jn.homeQuat, c);
      dummy.scale.setScalar(0.65 + 0.35 * c);
      dummy.updateMatrix();
      mesh.setMatrixAt(jn.index, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[geometry, undefined, count]} receiveShadow={!mobile}>
      <meshStandardMaterial roughness={0.55} metalness={0} />
    </instancedMesh>
  );
}

/* ------------------------------------------------------------------ */
/* Gates: one arch per journey step                                    */
/* ------------------------------------------------------------------ */

function Gates({ curve, us }: { curve: THREE.CatmullRomCurve3; us: number[] }) {
  const geometry = useMemo(() => new THREE.TorusGeometry(2.05, 0.14, 12, 40, Math.PI), []);
  return (
    <>
      {us.map((u, i) => {
        const { pos, tangent } = frameAt(curve, u);
        const target = pos.clone().add(tangent);
        return (
          <group
            key={i}
            position={pos}
            ref={(g) => {
              if (g) g.lookAt(target);
            }}
          >
            <mesh geometry={geometry} position={[0, 0.2, 0]} castShadow>
              <meshStandardMaterial color={C.gate[i % C.gate.length]} roughness={0.35} />
            </mesh>
            <mesh position={[0, 2.6, 0]}>
              <sphereGeometry args={[0.22, 16, 16]} />
              <meshStandardMaterial color="#FFFFFF" emissive={C.gate[i % C.gate.length]} emissiveIntensity={0.6} />
            </mesh>
          </group>
        );
      })}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Coins: one per product, collected as the marble rolls over them     */
/* ------------------------------------------------------------------ */

function Coins({ curve, us, reduce }: { curve: THREE.CatmullRomCurve3; us: number[]; reduce: boolean }) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const collected = useRef<number[]>(us.map(() => 0));

  useFrame((state, dt) => {
    const u = toU(displayProgress.current);
    let count = 0;
    us.forEach((cu, i) => {
      const g = refs.current[i];
      if (!g) return;
      const hit = u >= cu - 0.0015;
      if (hit) count++;
      // 0 → 1 as the coin pops; reverses if you scroll back up.
      collected.current[i] = THREE.MathUtils.damp(collected.current[i], hit ? 1 : 0, 6, dt);
      const c = collected.current[i];
      g.scale.setScalar(Math.max(1 - c, 0.0001));
      g.position.y = 1.5 + c * 2.5 + (reduce ? 0 : Math.sin(state.clock.elapsedTime * 2 + i) * 0.12);
      g.rotation.y = (reduce ? 0 : state.clock.elapsedTime * 1.6) + c * 6;
    });
    if (count !== roadStore.get().coins) roadStore.set({ coins: count });
  });

  return (
    <>
      {us.map((u, i) => {
        const { pos } = frameAt(curve, u);
        return (
          <group key={i} position={[pos.x, pos.y, pos.z]}>
            <group ref={(g) => void (refs.current[i] = g)}>
              <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.55, 0.55, 0.14, 32]} />
                <meshStandardMaterial color={C.coin} metalness={0.7} roughness={0.25} emissive="#7A4A00" emissiveIntensity={0.25} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.42, 0.04, 8, 32]} />
                <meshStandardMaterial color="#FFE3A3" metalness={0.6} roughness={0.3} />
              </mesh>
            </group>
          </group>
        );
      })}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Floating islands and pastel shapes                                  */
/* ------------------------------------------------------------------ */

type IslandSpec = { pos: THREE.Vector3; r: number; trees: { x: number; z: number; s: number }[]; grass: string; phase: number };

function Islands({ curve, mobile, reduce }: { curve: THREE.CatmullRomCurve3; mobile: boolean; reduce: boolean }) {
  const specs = useMemo<IslandSpec[]>(() => {
    const rand = rng(42);
    const n = mobile ? 16 : 30;
    return Array.from({ length: n }, (_, k) => {
      const u = Math.min((k + rand() * 0.6) / n, 1);
      const { pos, tangent, side } = frameAt(curve, u);
      const sign = k % 2 === 0 ? 1 : -1;
      const p = pos
        .clone()
        .addScaledVector(side, sign * (8 + rand() * 12))
        .addScaledVector(UP, -4 + rand() * 7)
        .addScaledVector(tangent, (rand() - 0.5) * 6);
      const r = 1.6 + rand() * 2.6;
      const trees = Array.from({ length: 1 + Math.floor(rand() * 3) }, () => ({
        x: (rand() - 0.5) * r,
        z: (rand() - 0.5) * r,
        s: 0.7 + rand() * 0.6,
      }));
      return { pos: p, r, trees, grass: C.grass[k % 3], phase: rand() * Math.PI * 2 };
    });
  }, [curve, mobile]);

  const groups = useRef<(THREE.Group | null)[]>([]);
  useFrame((state) => {
    if (reduce) return;
    const t = state.clock.elapsedTime;
    specs.forEach((s, i) => {
      const g = groups.current[i];
      if (g) g.position.y = s.pos.y + Math.sin(t * 0.6 + s.phase) * 0.35;
    });
  });

  return (
    <>
      {specs.map((s, i) => (
        <group key={i} position={s.pos} ref={(g) => void (groups.current[i] = g)}>
          <mesh>
            <cylinderGeometry args={[s.r, s.r * 0.96, 0.5, 28]} />
            <meshStandardMaterial color={s.grass} roughness={0.9} />
          </mesh>
          <mesh position={[0, -0.25 - s.r * 0.55, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[s.r * 0.96, s.r * 1.1, 28]} />
            <meshStandardMaterial color={i % 2 ? C.dirt : C.dirtDark} roughness={1} />
          </mesh>
          {s.trees.map((t, j) => (
            <group key={j} position={[t.x, 0.25, t.z]} scale={t.s}>
              <mesh position={[0, 0.45, 0]}>
                <cylinderGeometry args={[0.1, 0.14, 0.9, 8]} />
                <meshStandardMaterial color={C.trunk} roughness={1} />
              </mesh>
              <mesh position={[0, 1.25, 0]}>
                <sphereGeometry args={[0.65, 20, 16]} />
                <meshStandardMaterial color={C.grass[(i + j + 1) % 3]} roughness={0.8} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </>
  );
}

function FloatingShapes({ curve, mobile, reduce }: { curve: THREE.CatmullRomCurve3; mobile: boolean; reduce: boolean }) {
  const items = useMemo(() => {
    const rand = rng(99);
    const n = mobile ? 12 : 26;
    return Array.from({ length: n }, (_, k) => {
      const { pos, side } = frameAt(curve, rand());
      return {
        pos: pos
          .clone()
          .addScaledVector(side, (rand() < 0.5 ? -1 : 1) * (6 + rand() * 16))
          .addScaledVector(UP, 4 + rand() * 9),
        kind: k % 4,
        color: C.shapes[k % C.shapes.length],
        s: 0.5 + rand() * 0.9,
        spin: (rand() - 0.5) * 0.8,
      };
    });
  }, [curve, mobile]);

  const refs = useRef<(THREE.Mesh | null)[]>([]);
  useFrame((_, dt) => {
    if (reduce) return;
    items.forEach((it, i) => {
      const m = refs.current[i];
      if (m) {
        m.rotation.x += it.spin * dt;
        m.rotation.y += it.spin * 0.7 * dt;
      }
    });
  });

  return (
    <>
      {items.map((it, i) => (
        <mesh key={i} position={it.pos} scale={it.s} ref={(m) => void (refs.current[i] = m)}>
          {it.kind === 0 && <boxGeometry args={[1.2, 0.35, 1.2]} />}
          {it.kind === 1 && <torusGeometry args={[0.6, 0.22, 16, 32]} />}
          {it.kind === 2 && <sphereGeometry args={[0.55, 24, 16]} />}
          {it.kind === 3 && <cylinderGeometry args={[0.7, 0.7, 0.25, 32]} />}
          <meshStandardMaterial color={it.color} roughness={0.45} />
        </mesh>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Marble, camera and lights                                           */
/* ------------------------------------------------------------------ */

/** Smoothed road progress, shared by everything in the scene. */
const displayProgress = { current: 0 };

const MARBLE_R = 0.55;

/** Bounce tuning. */
const GRAVITY = 32;
const GATE_HOP = 8.5;

function Rig({
  curve,
  mobile,
  reduce,
  gateUs,
}: {
  curve: THREE.CatmullRomCurve3;
  mobile: boolean;
  reduce: boolean;
  gateUs: number[];
}) {
  const marble = useRef<THREE.Mesh>(null);
  const body = useRef<THREE.Group>(null);
  /** Vertical hop state: height above the tile, vertical speed, and squash. */
  const hop = useRef({ y: 0, vy: 0, squash: 0, lastU: -1 });
  const marbleMat = useRef<THREE.MeshPhysicalMaterial>(null);
  const sun = useRef<THREE.DirectionalLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const { camera, scene } = useThree();

  const mouse = useRef({ x: 0, target: 0 });
  const night = useRef(0);
  const lastPos = useRef<THREE.Vector3 | null>(null);
  const fog = useMemo(() => new THREE.Fog(fogColors.start, 28, 120), []);
  const tmp = useMemo(
    () => ({ fog: new THREE.Color(), look: new THREE.Vector3(), cam: new THREE.Vector3(), axis: new THREE.Vector3(), q: new THREE.Quaternion() }),
    [],
  );

  useEffect(() => {
    scene.fog = fog;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") mouse.current.target = (e.clientX / window.innerWidth) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      scene.fog = null;
    };
  }, [scene, fog]);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const { progress, station } = roadStore.get();

    // Weighted follow: the marble eases towards where the scroll says it should be.
    const before = displayProgress.current;
    displayProgress.current = THREE.MathUtils.damp(displayProgress.current, progress, 5, dt);
    sound.setRoll(Math.abs(displayProgress.current - before) / Math.max(dt, 1e-3));
    mouse.current.x = THREE.MathUtils.damp(mouse.current.x, mouse.current.target, 3, dt);

    const u = toU(displayProgress.current);
    const { pos, tangent, side } = frameAt(curve, u);

    // Marble sits on the tile and drifts sideways with the mouse ("tilt").
    const groundPos = pos.clone().addScaledVector(UP, 0.225 + MARBLE_R).addScaledVector(side, mouse.current.x * 0.85);

    // Rolling: spin by the distance travelled along the ground.
    const prev = lastPos.current;
    const travelled = prev ? groundPos.distanceTo(prev) : 0;
    if (marble.current && prev && travelled > 1e-5) {
      const delta = groundPos.clone().sub(prev);
      tmp.axis.crossVectors(UP, delta).normalize();
      tmp.q.setFromAxisAngle(tmp.axis, travelled / MARBLE_R);
      marble.current.quaternion.premultiply(tmp.q);
    }
    lastPos.current = groundPos.clone();

    // Bouncing: little hops while moving, a big one through each gate.
    const h = hop.current;
    if (!reduce) {
      const speed = travelled / dt;
      const crossedGate = h.lastU >= 0 && gateUs.some((g) => (h.lastU < g && u >= g) || (h.lastU > g && u <= g));
      const grounded = h.y <= 0.001 && h.vy <= 0;
      if (crossedGate && h.y < 0.6) {
        h.vy = Math.max(h.vy, GATE_HOP);
        sound.boing();
      } else if (grounded && speed > 1.2) {
        h.vy = Math.min(2.2 + speed * 0.1, 6);
      }
      h.vy -= GRAVITY * dt;
      h.y += h.vy * dt;
      if (h.y < 0) {
        // Landing: squash in proportion to how hard it hit.
        const impact = -h.vy;
        if (impact > 2.5) {
          h.squash = Math.min(impact / 26, 0.32);
          if (impact > 6) sound.thud(Math.min(impact / 14, 1));
        }
        h.y = 0;
        h.vy = 0;
      }
      h.squash = THREE.MathUtils.damp(h.squash, 0, 9, dt);
    }
    h.lastU = u;

    const marblePos = groundPos.clone().addScaledVector(UP, h.y);
    if (body.current) {
      // Squash on landing, stretch while rising or falling fast.
      const stretch = THREE.MathUtils.clamp(Math.abs(h.vy) / 60, 0, 0.12);
      const sy = 1 - h.squash + stretch;
      const sxz = 1 + h.squash * 0.6 - stretch * 0.5;
      body.current.position.copy(marblePos).addScaledVector(UP, (sy - 1) * MARBLE_R);
      body.current.scale.set(sxz, sy, sxz);
    }

    // Chase camera: behind, above and a little to the side, looking down the road.
    tmp.cam
      .copy(pos)
      .addScaledVector(tangent, mobile ? -12 : -10)
      .addScaledVector(UP, mobile ? 8.5 : 6.5)
      .addScaledVector(side, mobile ? 1.5 : -3 + mouse.current.x * 0.8);
    camera.position.lerp(tmp.cam, 1 - Math.exp(-dt * 4));
    const ahead = frameAt(curve, Math.min(u + 0.035, 1)).pos;
    // Aim left of the road on desktop so the road sits on the right, clear of the text.
    ahead.addScaledVector(UP, mobile ? 0.5 : 1.2).addScaledVector(side, mobile ? 0 : -4.5);
    tmp.look.lerp(ahead, 1 - Math.exp(-dt * 4));
    camera.lookAt(tmp.look);

    // Day → night.
    night.current = THREE.MathUtils.damp(night.current, station === "night" ? 1 : 0, 2.5, dt);
    const n = night.current;
    tmp.fog.set(fogColors[station]);
    fog.color.lerp(tmp.fog, 1 - Math.exp(-dt * 2.5));
    if (hemi.current) {
      hemi.current.intensity = THREE.MathUtils.lerp(1.15, 0.45, n);
      hemi.current.color.set("#FFE9DC").lerp(new THREE.Color("#8C7BFF"), n);
    }
    if (sun.current) {
      sun.current.intensity = THREE.MathUtils.lerp(1.7, 0.35, n);
      sun.current.position.copy(marblePos).add(new THREE.Vector3(8, 16, 6));
      sun.current.target.position.copy(marblePos);
      sun.current.target.updateMatrixWorld();
    }
    if (marbleMat.current) marbleMat.current.emissiveIntensity = THREE.MathUtils.lerp(0.05, 0.9, n);
  });

  return (
    <>
      <hemisphereLight ref={hemi} args={["#FFE9DC", "#C9B3E6", 1.15]} />
      <directionalLight
        ref={sun}
        intensity={1.7}
        color="#FFF4EA"
        castShadow={!mobile}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-bias={-0.0005}
      />
      <group ref={body}>
      <mesh ref={marble} castShadow>
        <sphereGeometry args={[MARBLE_R, 48, 32]} />
        <meshPhysicalMaterial
          ref={marbleMat}
          color={C.coral}
          roughness={0.12}
          metalness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.08}
          emissive={C.coral}
          emissiveIntensity={0.05}
        />
      </mesh>
      </group>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* World                                                               */
/* ------------------------------------------------------------------ */

function World({ mobile, reduce }: { mobile: boolean; reduce: boolean }) {
  const curve = useRoadCurve();
  const layout = useRoadState((s) => s.layout);

  // Gates sit along "The road" section, coins along "Products".
  const gateUs = useMemo(
    () =>
      journeySteps.map((_, i) =>
        toU(THREE.MathUtils.lerp(layout.road, layout.products, (i + 0.6) / (journeySteps.length + 0.4))),
      ),
    [layout],
  );
  const coinUs = useMemo(
    () =>
      featuredProducts.map((_, i) =>
        toU(THREE.MathUtils.lerp(layout.products, layout.night, (i + 0.5) / featuredProducts.length)),
      ),
    [layout],
  );

  return (
    <>
      <Tiles curve={curve} gateUs={gateUs} mobile={mobile} reduce={reduce} />
      <Gates curve={curve} us={gateUs} />
      <Coins curve={curve} us={coinUs} reduce={reduce} />
      <Islands curve={curve} mobile={mobile} reduce={reduce} />
      <FloatingShapes curve={curve} mobile={mobile} reduce={reduce} />
      <Rig curve={curve} mobile={mobile} reduce={reduce} gateUs={gateUs} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Canvas + scroll binding                                             */
/* ------------------------------------------------------------------ */

export default function RoadScene() {
  const station = useRoadState((s) => s.station);
  const [env, setEnv] = useState<{ mobile: boolean; reduce: boolean } | null>(null);

  // Scroll → progress, and keep the layout in sync with the page.
  useEffect(() => {
    let total = 1;
    const remeasure = () => {
      const m = measureRoad();
      total = m.total;
      roadStore.set({ layout: m.layout });
      onScroll();
    };
    const onScroll = () => roadStore.set({ progress: window.scrollY / total });

    setEnv({
      mobile: window.matchMedia("(max-width: 767px)").matches,
      reduce: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });

    remeasure();
    // Fonts and images can shift the layout after first paint.
    const late = window.setTimeout(remeasure, 1200);
    const ro = new ResizeObserver(remeasure);
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(late);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Start the marble where the page already is (e.g. after a reload mid-page).
  useEffect(() => {
    displayProgress.current = roadStore.get().progress;
  }, []);

  const hidden = station === "faq" || station === "contact";
  if (!env) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] transition-opacity duration-1000"
      style={{ opacity: hidden ? 0 : 1 }}
    >
      <Canvas
        frameloop={hidden ? "never" : "always"}
        dpr={env.mobile ? [1, 1.5] : [1, 1.75]}
        shadows={!env.mobile}
        camera={{ fov: env.mobile ? 55 : 42, near: 0.1, far: 220, position: [6, 8, 12] }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <World mobile={env.mobile} reduce={env.reduce} />
      </Canvas>
    </div>
  );
}
