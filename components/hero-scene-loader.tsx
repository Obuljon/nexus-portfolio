"use client";

import dynamic from "next/dynamic";

const DynamicHeroScene = dynamic(() => import("@/components/hero-scene").then((module) => module.HeroScene), {
  ssr: false,
  loading: () => <div className="scene-fallback" aria-hidden="true"><span /></div>,
});

export function HeroSceneLoader() {
  return <div className="hero-scene-loader"><DynamicHeroScene /></div>;
}
