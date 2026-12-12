import type { ProjectArtwork } from "@/lib/types";

/** Scroll stages of the homepage journey, in document order. */
export const sceneStages = ["hero", "about", "stack", "experience", "projects", "education", "contact"] as const;
export type SceneStage = (typeof sceneStages)[number];

/**
 * Mutable scroll state shared between the DOM scroll director and the WebGL scene.
 * Written by ScrollTrigger callbacks and read inside useFrame, so scrolling never
 * triggers React re-renders.
 */
export const sceneState = {
  /** Fractional stage position: 0 = hero, 1 = about, … sceneStages.length - 1 = contact. */
  journey: 0,
  /** Index of the project row currently in focus, or -1. */
  activeProject: -1,
};

const listeners = new Set<() => void>();

/** Lets demand-rendered (reduced-motion) scenes request a frame when scroll state changes. */
export function subscribeToScene(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function updateScene(next: Partial<typeof sceneState>): void {
  let changed = false;
  for (const key of Object.keys(next) as Array<keyof typeof sceneState>) {
    const value = next[key];
    if (value !== undefined && sceneState[key] !== value) {
      sceneState[key] = value;
      changed = true;
    }
  }
  if (changed) listeners.forEach((listener) => listener());
}

export type SceneContent = {
  /** Item count per skill group, used to build the constellation. */
  skillGroups: number[];
  experienceCount: number;
  educationCount: number;
  projectArtworks: ProjectArtwork[];
};
