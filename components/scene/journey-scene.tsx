"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshDistortMaterial } from "@react-three/drei";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { sceneState, subscribeToScene, type SceneContent } from "@/components/scene/scene-state";
import { canUseWebGL, QUALITY_PRESETS, useDeviceQuality, useDocumentVisible, useReducedMotion, type QualityPreset } from "@/components/scene/webgl-support";
import type { ProjectArtwork } from "@/lib/types";

type Palette = {
  background: string;
  core: string;
  accent: string;
  secondary: string;
  line: string;
  dust: string;
  dark: boolean;
};

const PALETTES: Record<"dark" | "light", Palette> = {
  dark: { background: "#08090d", core: "#aaa7ba", accent: "#8b5cf6", secondary: "#00e5ff", line: "#b39cff", dust: "#bca9ff", dark: true },
  light: { background: "#f4f3ef", core: "#d6d0c1", accent: "#5845d8", secondary: "#2f8fa3", line: "#5845d8", dust: "#7f74cf", dark: false },
};

/** World anchors of each stage along the journey (negative Z is "deeper"). */
const ANCHORS = {
  hero: new THREE.Vector3(0, 0, 0),
  stack: new THREE.Vector3(0, 0.3, -16),
  experience: new THREE.Vector3(0, 0, -30),
  projects: new THREE.Vector3(0, 0, -44),
  education: new THREE.Vector3(0, 0, -58),
  contact: new THREE.Vector3(0, 0, -78),
};

/**
 * Camera waypoint per stage (same order as sceneStages). `lateral` shifts the
 * projection centre on wide screens so the focal object sits beside the copy:
 * positive = object on the right, negative = object on the left.
 */
const WAYPOINTS: Array<{ position: THREE.Vector3; target: THREE.Vector3; lateral: number }> = [
  { position: new THREE.Vector3(0, 0.2, 6.6), target: ANCHORS.hero, lateral: 0.21 },
  { position: new THREE.Vector3(4.4, 2.6, 5.2), target: ANCHORS.hero, lateral: 0.24 },
  { position: new THREE.Vector3(0, 0.8, -4.6), target: ANCHORS.stack, lateral: 0 },
  { position: new THREE.Vector3(-1.4, 0.8, -21.6), target: ANCHORS.experience, lateral: 0.25 },
  { position: new THREE.Vector3(-0.8, 0.7, -36.2), target: ANCHORS.projects, lateral: 0.26 },
  { position: new THREE.Vector3(2.6, 2.6, -49.6), target: ANCHORS.education, lateral: 0.25 },
  { position: new THREE.Vector3(0, 0.6, -65.5), target: ANCHORS.contact, lateral: 0 },
];

const DESKTOP_MIN_WIDTH = 900;

// Source shapes for edge outlines; created once per module load.
const EDGE_SOURCES = {
  icosahedron: new THREE.IcosahedronGeometry(1.45, 0),
  box: new THREE.BoxGeometry(1.6, 1.6, 1.6),
  octahedron: new THREE.OctahedronGeometry(1, 0),
  hexPrism: new THREE.CylinderGeometry(1, 1, 0.14, 6),
};

function smoothstep(value: number) {
  return value * value * (3 - 2 * value);
}

/** Deterministic pseudo-random so the procedural layout is stable across renders. */
function seeded(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function sampleWaypoint(journey: number, outPosition: THREE.Vector3, outTarget: THREE.Vector3) {
  const clamped = Math.min(WAYPOINTS.length - 1, Math.max(0, journey));
  const index = Math.min(WAYPOINTS.length - 2, Math.floor(clamped));
  const t = smoothstep(clamped - index);
  const from = WAYPOINTS[index];
  const to = WAYPOINTS[index + 1];
  outPosition.lerpVectors(from.position, to.position, t);
  outTarget.lerpVectors(from.target, to.target, t);
  return THREE.MathUtils.lerp(from.lateral, to.lateral, t);
}

/** Proximity (0–1) of the journey to a stage, used to fade stage-specific details. */
function stagePresence(stage: number, width = 0.85) {
  return Math.max(0, 1 - Math.abs(sceneState.journey - stage) / width);
}

function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  const desiredRef = useRef({ position: new THREE.Vector3(), target: new THREE.Vector3() });
  const lookAt = useRef(new THREE.Vector3().copy(WAYPOINTS[0].target));
  const lateral = useRef(WAYPOINTS[0].lateral);
  const initialised = useRef(false);

  useFrame((state, delta) => {
    const camera = state.camera as THREE.PerspectiveCamera;
    const { pointer, size } = state;
    const desired = desiredRef.current;
    const journey = reducedMotion ? Math.round(sceneState.journey) : sceneState.journey;
    const desiredLateral = sampleWaypoint(journey, desired.position, desired.target);
    if (!reducedMotion) {
      desired.position.x += pointer.x * 0.25;
      desired.position.y += pointer.y * 0.18;
    }
    const snap = reducedMotion || !initialised.current;
    const step = Math.min(delta, 0.1);
    if (snap) {
      camera.position.copy(desired.position);
      lookAt.current.copy(desired.target);
      lateral.current = desiredLateral;
      initialised.current = true;
    } else {
      camera.position.x = THREE.MathUtils.damp(camera.position.x, desired.position.x, 3.2, step);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, desired.position.y, 3.2, step);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, desired.position.z, 3.2, step);
      lookAt.current.x = THREE.MathUtils.damp(lookAt.current.x, desired.target.x, 3.6, step);
      lookAt.current.y = THREE.MathUtils.damp(lookAt.current.y, desired.target.y, 3.6, step);
      lookAt.current.z = THREE.MathUtils.damp(lookAt.current.z, desired.target.z, 3.6, step);
      lateral.current = THREE.MathUtils.damp(lateral.current, desiredLateral, 3.2, step);
    }
    camera.lookAt(lookAt.current);
    // Shift the projection centre so the focal object sits beside the copy on wide screens.
    const wide = size.width >= DESKTOP_MIN_WIDTH;
    const aspect = size.width / Math.max(size.height, 1);
    const offset = wide ? -2 * lateral.current * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * aspect * camera.getFilmWidth() : 0;
    if (Math.abs(camera.filmOffset - offset) > 1e-4) {
      camera.filmOffset = offset;
      camera.updateProjectionMatrix();
    }
  });
  return null;
}

function LiquidCore({ palette, detail, reducedMotion }: { palette: Palette; detail: number; reducedMotion: boolean }) {
  const core = useRef<THREE.Mesh>(null);
  const rings = useRef<THREE.Group>(null);
  useFrame(({ pointer }, delta) => {
    if (core.current) {
      if (!reducedMotion) core.current.rotation.y += delta * 0.18;
      core.current.rotation.x = THREE.MathUtils.damp(core.current.rotation.x, pointer.y * 0.2, 2, delta);
    }
    if (rings.current) {
      // Rings open up while the visitor reads "About" and rest quietly elsewhere.
      const spread = 1 + stagePresence(1) * 0.35;
      rings.current.scale.setScalar(THREE.MathUtils.damp(rings.current.scale.x, spread, 3, delta));
      if (!reducedMotion) rings.current.children.forEach((ring, index) => { ring.rotation.z += delta * (0.08 + index * 0.05) * (index % 2 ? -1 : 1); });
    }
  });
  return <group position={ANCHORS.hero}>
    <mesh ref={core} scale={1.25}>
      <icosahedronGeometry args={[1, detail * 6]} />
      <MeshDistortMaterial color={palette.core} metalness={palette.dark ? 0.92 : 0.7} roughness={palette.dark ? 0.34 : 0.38} distort={reducedMotion ? 0.18 : 0.32} speed={reducedMotion ? 0 : 1.4} envMapIntensity={palette.dark ? 1.1 : 0.9} />
    </mesh>
    <group ref={rings}>
      {[0, 1, 2].map((index) => <mesh key={index} rotation={[Math.PI / 2 + index * 0.55, index * 0.9, 0]}>
        <torusGeometry args={[1.85 + index * 0.28, 0.005, 8, 160]} />
        <meshBasicMaterial color={index === 1 ? palette.secondary : palette.line} transparent opacity={0.42 - index * 0.1} />
      </mesh>)}
    </group>
  </group>;
}

function Constellation({ groups, palette, reducedMotion }: { groups: number[]; palette: Palette; reducedMotion: boolean }) {
  const root = useRef<THREE.Group>(null);
  const { nodes, lines } = useMemo(() => {
    const points: Array<{ position: THREE.Vector3; hub: boolean }> = [];
    const segments: number[] = [];
    const radius = 4.2;
    groups.forEach((count, groupIndex) => {
      const angle = (groupIndex / Math.max(groups.length, 1)) * Math.PI * 2;
      const hub = new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.62, (seeded(groupIndex) - 0.5) * 2.4);
      points.push({ position: hub, hub: true });
      segments.push(0, 0, 0, hub.x, hub.y, hub.z);
      for (let item = 0; item < count; item += 1) {
        const theta = item * 2.399963 + groupIndex;
        const phi = Math.acos(1 - (2 * (item + 0.5)) / Math.max(count, 1));
        const spread = 0.75 + seeded(groupIndex * 31 + item) * 0.45;
        const leaf = new THREE.Vector3(
          hub.x + Math.sin(phi) * Math.cos(theta) * spread,
          hub.y + Math.sin(phi) * Math.sin(theta) * spread,
          hub.z + Math.cos(phi) * spread,
        );
        points.push({ position: leaf, hub: false });
        segments.push(hub.x, hub.y, hub.z, leaf.x, leaf.y, leaf.z);
      }
    });
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(segments, 3));
    return { nodes: points, lines: geometry };
  }, [groups]);
  useEffect(() => () => lines.dispose(), [lines]);
  useFrame((_, delta) => {
    if (!root.current || reducedMotion) return;
    root.current.rotation.z += delta * 0.03;
    root.current.rotation.y = Math.sin(performance.now() * 0.00012) * 0.25;
  });
  return <group ref={root} position={ANCHORS.stack}>
    <mesh><sphereGeometry args={[0.14, 24, 24]} /><meshBasicMaterial color={palette.secondary} /></mesh>
    <lineSegments geometry={lines}><lineBasicMaterial color={palette.line} transparent opacity={palette.dark ? 0.34 : 0.42} /></lineSegments>
    {nodes.map((node, index) => <mesh key={index} position={node.position}>
      <sphereGeometry args={[node.hub ? 0.1 : 0.04, node.hub ? 20 : 10, node.hub ? 20 : 10]} />
      <meshBasicMaterial color={node.hub ? palette.accent : palette.dust} />
    </mesh>)}
  </group>;
}

function Timeline({ count, palette, reducedMotion }: { count: number; palette: Palette; reducedMotion: boolean }) {
  const pulse = useRef<THREE.Mesh>(null);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(
    // A rising helix: time runs upward, the most recent role glows near the top.
    Array.from({ length: 25 }, (_, index) => {
      const t = index / 24;
      const angle = t * Math.PI * 3;
      return new THREE.Vector3(Math.cos(angle) * 0.85, -2.3 + t * 4.6, Math.sin(angle) * 0.85);
    }),
  ), []);
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 200, 0.014, 8, false), [curve]);
  useEffect(() => () => tube.dispose(), [tube]);
  // Oldest entry first along the path; "now" glows at the far end.
  const markers = useMemo(() => Array.from({ length: Math.max(count, 1) }, (_, index) => curve.getPointAt(0.25 + (index / Math.max(count, 1)) * 0.7)), [count, curve]);
  useFrame(() => {
    if (!pulse.current) return;
    const t = reducedMotion ? 0.96 : (performance.now() * 0.00008) % 1;
    pulse.current.position.copy(curve.getPointAt(t));
  });
  return <group position={ANCHORS.experience}>
    <mesh geometry={tube}><meshBasicMaterial color={palette.line} transparent opacity={0.5} /></mesh>
    {markers.map((point, index) => <group key={index} position={point}>
      <mesh><sphereGeometry args={[0.13, 24, 24]} /><meshStandardMaterial color={palette.accent} emissive={palette.accent} emissiveIntensity={0.6} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.26, 0.006, 8, 48]} /><meshBasicMaterial color={palette.secondary} /></mesh>
    </group>)}
    <mesh ref={pulse}><sphereGeometry args={[0.07, 12, 12]} /><meshBasicMaterial color={palette.secondary} /></mesh>
  </group>;
}

function ArtworkShape({ artwork, palette }: { artwork: ProjectArtwork; palette: Palette }) {
  const metal = <meshPhysicalMaterial color={palette.core} metalness={0.85} roughness={0.2} clearcoat={0.8} iridescence={palette.dark ? 0.5 : 0.2} flatShading />;
  switch (artwork) {
    case "core":
      return <group>
        <mesh><icosahedronGeometry args={[1.05, 1]} />{metal}</mesh>
        <mesh scale={1.32}><icosahedronGeometry args={[1, 1]} /><meshBasicMaterial color={palette.secondary} wireframe transparent opacity={0.45} /></mesh>
      </group>;
    case "lattice":
      return <group>
        <lineSegments><edgesGeometry args={[EDGE_SOURCES.icosahedron]} /><lineBasicMaterial color={palette.line} /></lineSegments>
        <lineSegments rotation={[0.4, 0.6, 0]} scale={0.72}><edgesGeometry args={[EDGE_SOURCES.box]} /><lineBasicMaterial color={palette.secondary} /></lineSegments>
        <mesh scale={0.42}><octahedronGeometry args={[1, 0]} />{metal}</mesh>
      </group>;
    case "rings":
      return <group>
        {[0, 1, 2].map((index) => <mesh key={index} rotation={[index * 1.05, index * 0.7, 0]}>
          <torusGeometry args={[1.05, 0.11, 24, 96]} />
          <meshPhysicalMaterial color={index === 1 ? palette.accent : palette.core} metalness={0.8} roughness={0.22} clearcoat={0.7} />
        </mesh>)}
      </group>;
    case "crystal":
      return <group>
        <mesh scale={[1, 1.45, 1]}><octahedronGeometry args={[1, 0]} />{metal}</mesh>
        <lineSegments scale={[1.12, 1.62, 1.12]}><edgesGeometry args={[EDGE_SOURCES.octahedron]} /><lineBasicMaterial color={palette.secondary} /></lineSegments>
      </group>;
    case "helix":
      return <mesh><torusKnotGeometry args={[0.9, 0.2, 180, 20, 2, 5]} /><meshPhysicalMaterial color={palette.core} metalness={0.9} roughness={0.18} clearcoat={0.9} iridescence={0.4} /></mesh>;
  }
}

function ProjectArtifacts({ artworks, palette, reducedMotion }: { artworks: ProjectArtwork[]; palette: Palette; reducedMotion: boolean }) {
  const holders = useRef<Array<THREE.Group | null>>([]);
  const halo = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    holders.current.forEach((holder, index) => {
      if (!holder) return;
      const active = sceneState.activeProject === index || (sceneState.activeProject === -1 && index === 0);
      const goal = active ? 1 : 0.001;
      const next = reducedMotion ? goal : THREE.MathUtils.damp(holder.scale.x, goal, 5, Math.min(delta, 0.1));
      holder.scale.setScalar(next);
      holder.visible = next > 0.01;
      if (!reducedMotion) holder.rotation.y += delta * 0.35;
    });
    if (halo.current && !reducedMotion) halo.current.rotation.z += delta * 0.1;
  });
  return <group position={ANCHORS.projects}>
    {artworks.map((artwork, index) => <group key={index} ref={(node) => { holders.current[index] = node; }} scale={index === 0 ? 1 : 0.001}>
      <ArtworkShape artwork={artwork} palette={palette} />
    </group>)}
    <mesh ref={halo} position={[0, -1.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[1.7, 0.012, 8, 128]} />
      <meshBasicMaterial color={palette.secondary} transparent opacity={0.7} />
    </mesh>
  </group>;
}

function Strata({ count, palette, reducedMotion }: { count: number; palette: Palette; reducedMotion: boolean }) {
  const root = useRef<THREE.Group>(null);
  useFrame((_, delta) => { if (root.current && !reducedMotion) root.current.rotation.y += delta * 0.12; });
  const layers = Math.max(count, 1);
  return <group ref={root} position={ANCHORS.education}>
    {Array.from({ length: layers }, (_, index) => {
      const y = (index - (layers - 1) / 2) * 0.5;
      const radius = 1.2 - index * 0.18;
      return <group key={index} position={[0, y, 0]} rotation={[0, index * 0.5, 0]}>
        <mesh><cylinderGeometry args={[radius, radius, 0.12, 6]} /><meshPhysicalMaterial color={index === layers - 1 ? palette.accent : palette.core} metalness={0.7} roughness={0.3} clearcoat={0.6} flatShading /></mesh>
        <lineSegments scale={[radius * 1.06, 1, radius * 1.06]}><edgesGeometry args={[EDGE_SOURCES.hexPrism]} /><lineBasicMaterial color={palette.line} transparent opacity={0.6} /></lineSegments>
      </group>;
    })}
  </group>;
}

function Portal({ palette, reducedMotion }: { palette: Palette; reducedMotion: boolean }) {
  const ring = useRef<THREE.Group>(null);
  useFrame((_, delta) => { if (ring.current && !reducedMotion) ring.current.rotation.z += delta * 0.06; });
  return <group position={ANCHORS.contact}>
    <group ref={ring}>
      <mesh><torusGeometry args={[2.1, 0.06, 24, 160]} /><meshPhysicalMaterial color={palette.core} metalness={0.92} roughness={0.15} clearcoat={0.8} /></mesh>
      <mesh><torusGeometry args={[2.45, 0.008, 8, 160]} /><meshBasicMaterial color={palette.secondary} /></mesh>
    </group>
    <mesh position={[0, 0, -0.2]}><circleGeometry args={[2, 64]} /><meshBasicMaterial color={palette.accent} transparent opacity={palette.dark ? 0.07 : 0.05} /></mesh>
    <mesh><sphereGeometry args={[0.34, 32, 32]} /><MeshDistortMaterial color={palette.core} metalness={0.9} roughness={0.15} distort={0.3} speed={reducedMotion ? 0 : 1.2} /></mesh>
  </group>;
}

function StarDust({ count, palette }: { count: number; palette: Palette }) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      positions[index * 3] = (seeded(index * 3 + 1) - 0.5) * 30;
      positions[index * 3 + 1] = (seeded(index * 3 + 2) - 0.5) * 18;
      positions[index * 3 + 2] = 8 - seeded(index * 3 + 3) * 96;
    }
    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return buffer;
  }, [count]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <points geometry={geometry}><pointsMaterial color={palette.dust} size={0.045} sizeAttenuation transparent opacity={palette.dark ? 0.8 : 0.55} depthWrite={false} /></points>;
}

/** Re-renders demand-mode scenes when the scroll state changes. */
function DemandInvalidator() {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => subscribeToScene(() => invalidate()), [invalidate]);
  return null;
}

const DUST: Record<QualityPreset, number> = { low: 420, medium: 900, high: 1500 };

export function JourneyScene({ content }: { content: SceneContent }) {
  const { resolvedTheme } = useTheme();
  const palette = PALETTES[resolvedTheme === "light" ? "light" : "dark"];
  const qualityName = useDeviceQuality();
  const quality = QUALITY_PRESETS[qualityName];
  const reducedMotion = useReducedMotion();
  const visible = useDocumentVisible();
  const webglReady = useMemo(() => canUseWebGL(), []);
  const frameloop = !visible ? "never" : reducedMotion ? "demand" : "always";

  if (!webglReady) return <div className="journey-scene__fallback" data-webgl-fallback="true"><span /></div>;

  return <div className="journey-scene__canvas" data-webgl-scene={palette.dark ? "dark" : "light"} data-webgl-quality={qualityName} data-webgl-active={visible ? "true" : "false"}>
    <Canvas frameloop={frameloop} dpr={[1, quality.dpr]} camera={{ position: WAYPOINTS[0].position.toArray(), fov: 36, near: 0.1, far: 120 }} gl={{ antialias: qualityName !== "low", powerPreference: "high-performance", alpha: true }} fallback={<div className="journey-scene__fallback"><span /></div>}>
      <fog attach="fog" args={[palette.background, 8, 24]} />
      <ambientLight intensity={palette.dark ? 0.55 : 1.1} color={palette.dark ? "#dbe4ff" : "#fffaf0"} />
      <directionalLight position={[3, 4, 4]} intensity={palette.dark ? 2.4 : 3.2} color={palette.dark ? "#dce7ff" : "#fff3da"} />
      <Environment key={palette.dark ? "dark" : "light"} resolution={64} frames={1}>
        <Lightformer form="rect" intensity={palette.dark ? 1.6 : 2.4} color="#ffffff" position={[0, 5, 3]} rotation-x={Math.PI / 2} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={palette.dark ? 2.6 : 1.6} color={palette.accent} position={[-5, -1, 1]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={palette.dark ? 1.8 : 1.2} color={palette.secondary} position={[5, 1, -1]} rotation-y={-Math.PI / 2} scale={[4, 6, 1]} />
        <Lightformer form="rect" intensity={palette.dark ? 0.8 : 1.4} color="#ffffff" position={[0, -4, 2]} rotation-x={-Math.PI / 2} scale={[10, 4, 1]} />
      </Environment>
      <CameraRig reducedMotion={reducedMotion} />
      {reducedMotion && <DemandInvalidator />}
      <LiquidCore palette={palette} detail={quality.detail} reducedMotion={reducedMotion} />
      {content.skillGroups.length > 0 && <Constellation groups={content.skillGroups} palette={palette} reducedMotion={reducedMotion} />}
      {content.experienceCount > 0 && <Timeline count={content.experienceCount} palette={palette} reducedMotion={reducedMotion} />}
      {content.projectArtworks.length > 0 && <ProjectArtifacts artworks={content.projectArtworks} palette={palette} reducedMotion={reducedMotion} />}
      {content.educationCount > 0 && <Strata count={content.educationCount} palette={palette} reducedMotion={reducedMotion} />}
      <Portal palette={palette} reducedMotion={reducedMotion} />
      <StarDust count={DUST[qualityName]} palette={palette} />
    </Canvas>
  </div>;
}
