import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  AdaptiveDpr,
  ContactShadows,
  Environment,
  Lightformer,
  PerformanceMonitor,
  RoundedBox,
} from "@react-three/drei";
import { EffectComposer, Bloom, SMAA, Vignette, Noise } from "@react-three/postprocessing";
import { ACESFilmicToneMapping, CanvasTexture, MathUtils, Quaternion, SRGBColorSpace, Vector3 } from "three";
import type { Group, Mesh, MeshPhysicalMaterial, PointLight } from "three";
import type { StoryState } from "./prefs";

/**
 * Marketing hero scene — the Mizan balance as a physical object.
 * Every tunable lives in PARAMS; see docs/3D_SCENE.md.
 */
export const PARAMS = {
  bg: "#060809",
  obsidian: { color: "#0b0e12", metalness: 0.35, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.05 },
  gold: { color: "#c9a25b", metalness: 1, roughness: 0.2 },
  teal: { color: "#2ee6c5", emissive: "#2ee6c5", base: 1.4, pulse: 3.2 },
  /** Beam tilt (rad) at progress 0 — cash pan heavier. */
  startTilt: 0.16,
  /** Max extra tilt from cursor. */
  cursorTilt: 0.07,
  spring: { stiffness: 38, damping: 7.5 },
  beamHalf: 1.75,
  pivotY: 2.55,
  hang: 1.15,
  sheets: 5,
  camera: { pos: [0, 1.85, 9.6] as [number, number, number], fov: 32, pushIn: 2.4 },
  /** Max drag yaw (rad). */
  maxYaw: (60 * Math.PI) / 180,
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Paper texture: warm off-white sheet with faint ruled lines and a header block. */
const usePaperTexture = () =>
  useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 340;
    const g = c.getContext("2d")!;
    g.fillStyle = "#e9e6de";
    g.fillRect(0, 0, 256, 340);
    g.fillStyle = "#c9c4b8";
    g.fillRect(22, 24, 90, 10);
    g.fillRect(170, 24, 64, 10);
    g.strokeStyle = "rgba(60,70,80,0.18)";
    g.lineWidth = 1;
    for (let y = 60; y < 320; y += 14) {
      g.beginPath();
      g.moveTo(22, y);
      g.lineTo(234, y);
      g.stroke();
    }
    g.fillStyle = "rgba(20,120,110,0.35)";
    g.fillRect(170, 300, 64, 6);
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, []);

const Obsidian = () => <meshPhysicalMaterial {...PARAMS.obsidian} />;
const Gold = () => <meshStandardMaterial {...PARAMS.gold} />;

/** Three thin gold hangers from a beam tip down to a pan rim. */
const Hangers = () => {
  const items = useMemo(() => {
    const r = 0.62;
    return [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((a) => {
      const end = new Vector3(Math.cos(a) * r, -PARAMS.hang, Math.sin(a) * r);
      const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), end.clone().normalize());
      return { a, len: end.length(), mid: end.clone().multiplyScalar(0.5), q };
    });
  }, []);
  return (
    <>
      {items.map((h) => (
        <mesh key={h.a} position={h.mid} quaternion={h.q}>
          <cylinderGeometry args={[0.006, 0.006, h.len, 6]} />
          <Gold />
        </mesh>
      ))}
    </>
  );
};

const Pan = () => (
  <group position={[0, -PARAMS.hang, 0]}>
    <mesh castShadow>
      <cylinderGeometry args={[0.68, 0.52, 0.08, 64]} />
      <Obsidian />
    </mesh>
    <mesh position={[0, 0.042, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.66, 0.012, 12, 96]} />
      <Gold />
    </mesh>
  </group>
);

/** Cash pan contents: a neat stack of banded notes. */
const CashStack = () => (
  <group position={[0, -PARAMS.hang + 0.05, 0]}>
    {[0, 1, 2, 3].map((i) => (
      <group key={i} position={[0, 0.045 + i * 0.07, 0]} rotation={[0, i * 0.18 - 0.2, 0]}>
        <RoundedBox args={[0.7, 0.06, 0.36]} radius={0.01} smoothness={2}>
          <meshPhysicalMaterial color="#1c2a27" roughness={0.6} metalness={0.1} clearcoat={0.3} />
        </RoundedBox>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.12, 0.062, 0.365]} />
          <Gold />
        </mesh>
      </group>
    ))}
  </group>
);

/** Ledger pan contents: a closed ledger book; sheets land on top. */
const Ledger = ({ story, shown }: { story: MutableRefObject<number>; shown: number }) => {
  const tex = usePaperTexture();
  const sheets = useRef<(Mesh | null)[]>([]);
  const seeds = useMemo(
    () => Array.from({ length: PARAMS.sheets }, (_, i) => ({ x: (i % 2 ? 1 : -1) * (0.3 + i * 0.07), r: (i - 2) * 0.22 })),
    [],
  );
  useFrame(({ clock }) => {
    const p = story.current;
    const t = clock.elapsedTime;
    seeds.forEach((s, i) => {
      const m = sheets.current[i];
      if (!m) return;
      const k = smooth(0.06 + i * 0.12, 0.2 + i * 0.12, p);
      m.visible = k > 0.001;
      const restY = 0.2 + i * 0.012;
      m.position.set(MathUtils.lerp(s.x, 0, k), MathUtils.lerp(2.6, restY, k), MathUtils.lerp(0.25, 0, k));
      const flutter = (1 - k) * Math.sin(t * 2.2 + i) * 0.35;
      m.rotation.set(-Math.PI / 2 + flutter * 0.6, 0, MathUtils.lerp(s.r + flutter, s.r * 0.15, k));
    });
  });
  return (
    <group position={[0, -PARAMS.hang + 0.05, 0]}>
      <RoundedBox args={[0.78, 0.13, 0.56]} radius={0.02} position={[0, 0.1, 0]}>
        <meshPhysicalMaterial color="#14181f" roughness={0.45} clearcoat={0.6} />
      </RoundedBox>
      <mesh position={[0, 0.1, 0.282]}>
        <boxGeometry args={[0.74, 0.1, 0.004]} />
        <meshStandardMaterial color="#d8d3c7" roughness={0.9} />
      </mesh>
      <mesh position={[-0.39, 0.1, 0]}>
        <boxGeometry args={[0.01, 0.135, 0.565]} />
        <Gold />
      </mesh>
      {seeds.map((_, i) => (
        <mesh key={i} ref={(el) => (sheets.current[i] = el)} visible={shown > 0}>
          <planeGeometry args={[0.52, 0.68]} />
          <meshStandardMaterial map={tex} roughness={0.85} side={2} />
        </mesh>
      ))}
    </group>
  );
};

const Scale = ({ storyRef, onReady }: { storyRef: MutableRefObject<StoryState>; onReady: () => void }) => {
  const root = useRef<Group>(null);
  const beam = useRef<Group>(null);
  const leftPan = useRef<Group>(null);
  const rightPan = useRef<Group>(null);
  const needle = useRef<Group>(null);
  const inlay = useRef<MeshPhysicalMaterial>(null);
  const sweep = useRef<PointLight>(null);
  const shown = useRef(0);
  const sim = useRef({ angle: PARAMS.startTilt, vel: 0, yaw: 0, p: storyRef.current.progress, pulse: 1, fired: false, frames: 0 });
  const { camera } = useThree();
  const look = useMemo(() => new Vector3(), []);

  useFrame(({ clock }, rawDt) => {
    const dt = Math.min(rawDt, 1 / 30);
    const s = storyRef.current;
    const st = sim.current;
    const t = clock.elapsedTime;

    // Damp displayed progress toward the scroll target so jumps animate, never break.
    st.p = MathUtils.damp(st.p, s.progress, 4, dt);
    shown.current = st.p;
    const balance = smooth(0.05, 0.72, st.p);

    // Beam: damped spring toward imbalance + cursor dip.
    const cursor = s.hovering ? -s.px * PARAMS.cursorTilt : 0;
    const target = PARAMS.startTilt * (1 - balance) + cursor * (0.4 + 0.6 * balance);
    st.vel += (target - st.angle) * PARAMS.spring.stiffness * dt;
    st.vel *= Math.exp(-PARAMS.spring.damping * dt);
    st.angle += st.vel * dt;
    if (beam.current) beam.current.rotation.z = st.angle;
    // Pans hang plumb.
    if (leftPan.current) leftPan.current.rotation.z = -st.angle;
    if (rightPan.current) rightPan.current.rotation.z = -st.angle;
    if (needle.current) needle.current.rotation.z = st.angle;

    // Tie-out pulse once the beam locks level.
    if (!st.fired && st.p > 0.74) {
      st.fired = true;
      st.pulse = 0;
    }
    if (st.p < 0.6) st.fired = false;
    st.pulse = Math.min(1, st.pulse + dt / 1.3);
    if (inlay.current) inlay.current.emissiveIntensity = PARAMS.teal.base + Math.sin(Math.PI * st.pulse) * PARAMS.teal.pulse;

    // Drag yaw with ease-back.
    st.yaw = MathUtils.damp(st.yaw, s.yaw, 5, dt);
    if (root.current) root.current.rotation.y = st.yaw + Math.sin(t * 0.18) * 0.06;

    // Slow light sweep across the gold.
    if (sweep.current) sweep.current.position.set(Math.sin(t * 0.35) * 4.5, 3.4, 2.4 + Math.cos(t * 0.35));

    // Camera: drift + parallax + push-in toward the needle.
    const push = smooth(0.74, 1, st.p);
    const [cx, cy, cz] = PARAMS.camera.pos;
    const tx = cx + Math.sin(t * 0.12) * 0.18 + s.px * 0.25;
    const ty = cy + Math.cos(t * 0.1) * 0.08 - s.py * 0.2 + push * 0.7;
    const tz = cz - push * PARAMS.camera.pushIn;
    camera.position.x = MathUtils.damp(camera.position.x, tx, 3, dt);
    camera.position.y = MathUtils.damp(camera.position.y, ty, 3, dt);
    camera.position.z = MathUtils.damp(camera.position.z, tz, 3, dt);
    look.set(0, 1.45 + push * 1.05, 0);
    camera.lookAt(look);

    if (st.frames < 4 && ++st.frames === 4) onReady();
  });

  const H = PARAMS.beamHalf;
  return (
    <group ref={root}>
      {/* Plinth */}
      <RoundedBox args={[1.9, 0.16, 1.05]} radius={0.04} smoothness={4} position={[0, 0.08, 0]} castShadow>
        <Obsidian />
      </RoundedBox>
      <mesh position={[0, 0.165, 0]}>
        <boxGeometry args={[1.86, 0.008, 1.01]} />
        <Gold />
      </mesh>
      <RoundedBox args={[1.2, 0.12, 0.7]} radius={0.03} smoothness={4} position={[0, 0.23, 0]}>
        <Obsidian />
      </RoundedBox>
      {/* Column */}
      <mesh position={[0, 1.4, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.085, 2.25, 48]} />
        <Obsidian />
      </mesh>
      {[0.5, 2.35].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <torusGeometry args={[0.075, 0.012, 12, 48]} />
          <Gold />
        </mesh>
      ))}
      {/* Dial arc behind the needle */}
      <mesh position={[0, PARAMS.pivotY + 0.02, -0.06]} rotation={[0, 0, Math.PI * 0.25]}>
        <torusGeometry args={[0.36, 0.006, 8, 64, Math.PI * 0.5]} />
        <Gold />
      </mesh>
      {/* Beam */}
      <group ref={beam} position={[0, PARAMS.pivotY, 0]}>
        <RoundedBox args={[H * 2, 0.07, 0.11]} radius={0.03} smoothness={4} castShadow>
          <Obsidian />
        </RoundedBox>
        <mesh position={[0, 0, 0.057]}>
          <boxGeometry args={[H * 1.86, 0.012, 0.004]} />
          <meshPhysicalMaterial ref={inlay} color={PARAMS.teal.color} emissive={PARAMS.teal.emissive} emissiveIntensity={PARAMS.teal.base} toneMapped={false} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.16, 48]} />
          <Gold />
        </mesh>
        {[-H, H].map((x) => (
          <mesh key={x} position={[x, 0, 0]}>
            <sphereGeometry args={[0.045, 32, 16]} />
            <Gold />
          </mesh>
        ))}
        <group ref={leftPan} position={[-H, 0, 0]}>
          <Hangers />
          <Pan />
          <CashStack />
        </group>
        <group ref={rightPan} position={[H, 0, 0]}>
          <Hangers />
          <Pan />
          <Ledger story={shown} shown={1} />
        </group>
      </group>
      {/* Needle — rides the beam, reads true at level */}
      <group ref={needle} position={[0, PARAMS.pivotY, 0.075]}>
        <mesh position={[0, 0.2, 0]}>
          <coneGeometry args={[0.018, 0.4, 12]} />
          <Gold />
        </mesh>
      </group>
      <pointLight ref={sweep} intensity={9} distance={12} color="#ffd9a0" />
    </group>
  );
};

/** Pauses rendering while the canvas is offscreen. */
const OffscreenPause = ({ target }: { target: MutableRefObject<HTMLDivElement | null> }) => {
  const setFrameloop = useThree((s) => s.setFrameloop);
  useEffect(() => {
    const el = target.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setFrameloop(e.isIntersecting ? "always" : "never"));
    io.observe(el);
    return () => io.disconnect();
  }, [setFrameloop, target]);
  return null;
};

export default function HeroScale3D({
  storyRef,
  onReady,
  post,
  mobile,
}: {
  storyRef: MutableRefObject<StoryState>;
  onReady: () => void;
  post: boolean;
  mobile: boolean;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const [fx, setFx] = useState(post);
  const maxDpr = mobile ? 1.5 : 2;

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        dpr={[1, maxDpr]}
        camera={{ position: PARAMS.camera.pos, fov: PARAMS.camera.fov }}
        gl={{ antialias: !fx, alpha: false, powerPreference: "high-performance", toneMapping: ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
        shadows
        onCreated={({ gl }) => gl.setClearColor(PARAMS.bg, 1)}
        style={{ touchAction: "pan-y" }}
      >
        <OffscreenPause target={wrap} />
        <PerformanceMonitor onDecline={() => setFx(false)} />
        <AdaptiveDpr />
        <ambientLight intensity={0.15} />
        <directionalLight position={[3, 6, 4]} intensity={1.2} castShadow shadow-mapSize={[1024, 1024]} />
        <Suspense fallback={null}>
          <Environment resolution={256} frames={1}>
            <Lightformer form="rect" intensity={4} color="#eef6ff" position={[0, 5, 1]} rotation-x={Math.PI / 2} scale={[10, 0.6, 1]} />
            <Lightformer form="rect" intensity={2.6} color="#f3c27a" position={[-5, 2, 1]} rotation-y={Math.PI / 2} scale={[3, 4, 1]} />
            <Lightformer form="rect" intensity={1.4} color="#2ee6c5" position={[5, 2, -3]} rotation-y={-Math.PI / 2} scale={[2, 5, 1]} />
            <Lightformer form="ring" intensity={0.8} color="#ffffff" position={[0, 2, 6]} scale={3} />
          </Environment>
          <Scale storyRef={storyRef} onReady={onReady} />
          <ContactShadows position={[0, 0.001, 0]} opacity={0.55} scale={6} blur={2.6} far={3} frames={mobile ? 1 : Infinity} />
          {fx && (
            <EffectComposer multisampling={0}>
              <SMAA />
              <Bloom intensity={0.35} luminanceThreshold={0.85} luminanceSmoothing={0.15} mipmapBlur />
              <Vignette offset={0.3} darkness={0.55} />
              <Noise opacity={0.025} premultiply />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
