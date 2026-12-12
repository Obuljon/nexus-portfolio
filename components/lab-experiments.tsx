"use client";

import { HeroSceneLoader } from "@/components/hero-scene-loader";
import type { CSSProperties } from "react";

export function LabExperiments({ liquid, particles, magnetic }: { liquid: string; particles: string; magnetic: string }) {
  return <div className="lab-grid"><article className="lab-card lab-card--scene"><div className="lab-card__label">{liquid}</div><HeroSceneLoader /></article><article className="lab-card lab-card--particles"><div className="lab-card__label">{particles}</div><div className="particle-field" aria-hidden="true">{Array.from({ length: 18 }, (_, index) => <i key={index} style={{ "--i": index } as CSSProperties} />)}</div></article><article className="lab-card lab-card--magnetic"><div className="lab-card__label">{magnetic}</div><div className="magnetic-demo" aria-hidden="true"><span /><span /><span /></div></article></div>;
}
