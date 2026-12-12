"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sceneStages, updateScene } from "@/components/scene/scene-state";

/** Share of a section's height the camera dwells at its stage before travelling to the next one. */
const DWELL = 0.55;

/**
 * Maps document scroll to the 3D journey. Sections opt in with `data-scene-stage`,
 * project rows with `data-scene-project`. Renders nothing.
 */
export function ScrollDirector() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const stages = sceneStages
      .map((stage, index) => ({ index, element: document.querySelector<HTMLElement>(`[data-scene-stage="${stage}"]`) }))
      .filter((item): item is { index: number; element: HTMLElement } => item.element !== null);

    const computeJourney = () => {
      const focus = window.innerHeight * 0.5;
      let journey = 0;
      for (const { index, element } of stages) {
        const rect = element.getBoundingClientRect();
        if (rect.top > focus) break;
        const progress = Math.min(1, Math.max(0, (focus - rect.top) / Math.max(rect.height, 1)));
        const travel = Math.min(1, Math.max(0, (progress - DWELL) / (1 - DWELL)));
        journey = index + (index < sceneStages.length - 1 ? travel : 0);
      }
      updateScene({ journey });
    };

    const context = gsap.context(() => {
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: computeJourney, onRefresh: computeJourney });
      const rows = gsap.utils.toArray<HTMLElement>("[data-scene-project]");
      rows.forEach((row) => {
        const index = Number(row.dataset.sceneProject);
        ScrollTrigger.create({
          trigger: row,
          start: "top 62%",
          end: "bottom 38%",
          toggleClass: "is-active",
          onToggle: (self) => {
            if (self.isActive) updateScene({ activeProject: index });
          },
        });
      });
      const projects = document.querySelector<HTMLElement>('[data-scene-stage="projects"]');
      if (projects) {
        ScrollTrigger.create({
          trigger: projects,
          start: "top 62%",
          end: "bottom 38%",
          onToggle: (self) => {
            if (!self.isActive) updateScene({ activeProject: -1 });
            else if (rows.length && !rows.some((row) => row.classList.contains("is-active"))) updateScene({ activeProject: 0 });
          },
        });
      }
    });
    computeJourney();
    return () => {
      context.revert();
      updateScene({ journey: 0, activeProject: -1 });
    };
  }, []);
  return null;
}
