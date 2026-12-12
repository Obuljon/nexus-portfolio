"use client";

import dynamic from "next/dynamic";
import { ScrollDirector } from "@/components/scene/scroll-director";
import type { SceneContent } from "@/components/scene/scene-state";

const DynamicJourneyScene = dynamic(() => import("@/components/scene/journey-scene").then((module) => module.JourneyScene), {
  ssr: false,
  loading: () => <div className="journey-scene__fallback"><span /></div>,
});

/**
 * Fixed, decorative WebGL backdrop for the homepage journey. All content stays in
 * the DOM; the scene only illustrates the section currently being read.
 */
export function JourneyStage({ content }: { content: SceneContent }) {
  return <>
    <ScrollDirector />
    <div className="journey-scene" aria-hidden="true">
      <DynamicJourneyScene content={content} />
    </div>
  </>;
}
