"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import * as THREE from "three";
import { canUseWebGL, QUALITY_PRESETS, useDeviceQuality, useDocumentVisible, useReducedMotion } from "@/components/scene/webgl-support";

function useInViewport(ref: React.RefObject<HTMLDivElement | null>) {
  const state = useRef(true);
  const subscribe = useCallback((callback: () => void) => {
    if (!ref.current || typeof IntersectionObserver === "undefined") return () => undefined;
    const observer = new IntersectionObserver(([entry]) => {
      const next = entry?.isIntersecting ?? true;
      if (next === state.current) return;
      state.current = next;
      callback();
    }, { threshold: 0.01 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return useSyncExternalStore(subscribe, () => state.current, () => true);
}

function Sculpture({ detail, reducedMotion }: { detail: number; reducedMotion: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme !== "light";
  const material = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: dark ? "#aaa7ba" : "#d6d0c1",
    metalness: dark ? 0.9 : 0.72,
    roughness: dark ? 0.16 : 0.25,
    clearcoat: 0.7,
    clearcoatRoughness: 0.12,
    iridescence: dark ? 0.42 : 0.18,
    reflectivity: 0.82,
  }), [dark]);
  useEffect(() => () => material.dispose(), [material]);
  useFrame(({ clock, pointer }) => {
    if (!mesh.current) return;
    const time = clock.getElapsedTime();
    mesh.current.rotation.y += reducedMotion ? 0.0005 : 0.0025;
    mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, pointer.y * 0.12, 0.03);
    mesh.current.position.y = reducedMotion ? 0 : Math.sin(time * 0.55) * 0.06;
  });
  return <mesh ref={mesh} material={material} scale={1.52}><icosahedronGeometry args={[1, detail]} /></mesh>;
}

export function HeroScene() {
  const t = useTranslations("hero");
  const sceneRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme !== "light";
  const webglReady = useMemo(() => canUseWebGL(), []);
  const visible = useDocumentVisible();
  const inViewport = useInViewport(sceneRef);
  const reducedMotion = useReducedMotion();
  const qualityName = useDeviceQuality();
  const quality = QUALITY_PRESETS[qualityName];
  const active = visible && inViewport;
  const frameLoop = active ? (reducedMotion ? "demand" : "always") : "never";
  const fallback = <div className="scene-fallback" aria-hidden="true"><span /></div>;

  return <div ref={sceneRef} className="hero-scene" role="img" aria-label={t("scene")} data-webgl-scene={dark ? "dark" : "light"} data-webgl-quality={qualityName} data-webgl-active={active ? "true" : "false"}>
    {webglReady ? <Canvas frameloop={frameLoop} dpr={quality.dpr} camera={{ position: [0, 0.2, 4.7], fov: 34 }} gl={{ antialias: false, powerPreference: "high-performance", alpha: true }} fallback={fallback}>
      <ambientLight intensity={dark ? 0.9 : 1.25} color={dark ? "#dbe4ff" : "#fffaf0"} />
      <directionalLight position={[3, 4, 4]} intensity={dark ? 3.5 : 4.2} color={dark ? "#dce7ff" : "#fff3da"} />
      <pointLight position={[-3, -1, 2]} intensity={dark ? 12 : 8} distance={8} color={dark ? "#8b5cf6" : "#5845d8"} />
      <pointLight position={[3, 1, -1]} intensity={dark ? 10 : 5} distance={8} color={dark ? "#00e5ff" : "#5aa7b5"} />
      <Float speed={reducedMotion ? 0 : 0.45} rotationIntensity={reducedMotion ? 0 : 0.12} floatIntensity={reducedMotion ? 0 : 0.14}>
        <Sculpture detail={quality.detail} reducedMotion={reducedMotion} />
      </Float>
      <Sparkles count={reducedMotion ? Math.max(6, Math.floor(quality.particles / 2)) : quality.particles} scale={5.5} size={1.2} speed={reducedMotion ? 0 : 0.18} color={dark ? "#bca9ff" : "#7f74cf"} />
    </Canvas> : fallback}
  </div>;
}
