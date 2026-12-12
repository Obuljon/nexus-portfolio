---
name: threejs-expert
description: Build and review performant Three.js and React Three Fiber scenes for the portfolio, including lighting, materials, camera choreography hooks, responsive sizing, fallbacks, and client-only boundaries. Use when a request changes WebGL or 3D behavior; defer timeline orchestration to gsap-animation and broad budgets to web-performance.
metadata:
  short-description: React Three Fiber and Three.js scene expertise
---

# Three.js Expert

Own the 3D layer as an enhancement to the portfolio’s message. The scene must remain art-directed, responsive, recoverable, and optional: the page is still complete if WebGL is unavailable, disabled, or replaced by reduced motion.

## Specialized instructions

- Keep browser-only scene code behind an explicit client boundary. Do not make the root layout or static content depend on WebGL initialization.
- Separate scene concerns into small units: canvas shell, camera, lighting, materials, geometry, controls, effects, and fallback. Pass typed, minimal props.
- Choose a camera and scale model that behaves predictably across aspect ratios. Recalculate from container size, not only `window.innerWidth`.
- Prefer a small number of purposeful meshes and materials. Reuse geometries and materials, instance repeated elements, and dispose resources when ownership ends.
- Accept a resolved `dark` or `light` theme from the theme boundary; `system` must be resolved before scene styling is applied. Update materials, lighting, shadow tint/intensity, emissive values, particle colors, and static fallbacks through a typed theme palette without rebuilding the entire scene unnecessarily.
- Expose a small scene adapter for GSAP: stable refs or semantic commands for camera/object progress, explicit ownership of mutable values, and a teardown hook. `gsap-animation` owns timelines and ScrollTrigger; this skill owns scene resources and frame updates.
- Keep text, navigation, project data, and contact information in the DOM, not inside a texture or mesh. Read 3D asset references from the typed JSON/data-access layer rather than hardcoding route-specific asset paths in presentational components.
- Build a fallback contract: poster/gradient/DOM composition while loading, a static visual when WebGL fails, and a low-cost mode for reduced motion or constrained devices.
- Keep interactions discoverable and non-essential. Pointer parallax, orbit, or drag must not trap scroll or make content inaccessible.

## Implementation rules

- Use React Three Fiber idioms and TypeScript types; do not mutate React state every frame for continuous values.
- Use `useFrame` only for frame-local work and avoid allocations, object creation, React state updates, or expensive raycasts inside it.
- Tune renderer pixel ratio to device constraints; avoid unbounded DPR, postprocessing, shadow maps, and transparent overdraw.
- Load models/textures through the project’s approved asset path and show progress/error states. Do not add remote scripts or unreviewed model sources.
- Respect resolved theme, viewport, pointer, and reduced-motion changes without leaking listeners or recreating the entire scene on every render. Reduced motion must reduce both visual movement and unnecessary frame work.
- Keep camera and object coordinates meaningful in code, and document any non-obvious shader or blending choice.
- Expose testable states or stable selectors for loading, WebGL-ready, WebGL-error, static fallback, theme-resolved, and reduced-motion presentations so browser verification can observe them without relying on private scene internals.

## Common mistakes

- Importing Three.js or browser APIs into server-rendered modules and causing hydration or build failures.
- Treating `window` dimensions as the canvas size, producing clipped or unstable scenes in containers.
- Allocating vectors, colors, textures, or arrays in `useFrame`.
- Using a giant high-poly hero asset, uncontrolled DPR, or multiple full-screen postprocessing passes on mobile.
- Putting essential words, navigation, or project data only inside the WebGL scene.
- Creating ScrollTriggers or event listeners in render paths without cleanup.
- Recreating materials, lights, shadows, or particle buffers on every theme or system-preference event instead of updating owned resources.

## Quality verification checklist

- [ ] Server rendering/build remains safe because browser-only code is isolated.
- [ ] The scene has loading, WebGL failure, static fallback, and reduced-motion behavior that can be observed in browser verification.
- [ ] `dark`, `light`, and system-resolved theme changes update materials, lighting, shadows, particles, and fallbacks without a flash or full scene rebuild.
- [ ] Camera, lighting, and composition remain usable across supported aspect ratios.
- [ ] Geometry/material/texture ownership and disposal are clear.
- [ ] Per-frame work has no avoidable allocations or React state churn.
- [ ] DOM content provides the complete meaning without requiring WebGL.
- [ ] Typed JSON asset references and a small scene adapter keep presentation independent of storage and animation internals.
- [ ] Animation handoffs expose stable targets without owning global scroll logic.
