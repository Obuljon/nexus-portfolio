---
name: gsap-animation
description: Design and implement cinematic GSAP and ScrollTrigger motion for the portfolio, including entrance choreography, scroll-linked sequences, 3D handoffs, responsive behavior, cleanup, and reduced-motion alternatives. Use when changing animation timing or orchestration; defer scene construction, UX goals, and performance budgets to specialist skills.
metadata:
  short-description: Cinematic GSAP and ScrollTrigger motion
---

# GSAP Animation

Own motion orchestration. Motion should clarify hierarchy, create continuity between sections, and make the portfolio feel authored without delaying reading, hijacking scroll, or turning every element into a spectacle.

## Specialized instructions

- Describe each sequence as trigger, target, property, duration, ease, overlap, exit behavior, and purpose before implementing it.
- Keep timelines local to the component or feature that owns them. Use `gsap.context()` or an equivalent cleanup boundary and revert on unmount.
- Create ScrollTriggers after the relevant DOM/3D targets exist, refresh after meaningful layout or font changes, and kill/revert all triggers on teardown.
- Use refs and stable selectors instead of broad global selectors. Avoid animating React state for values GSAP can mutate directly.
- Animate compositor-friendly properties where possible (`transform`, `opacity`, clip paths with care); use CSS variables for coordinated visual effects.
- Coordinate 3D camera/object progress through the explicit scene adapter owned by `threejs-expert`; do not reach into private scene internals, create Three.js resources, or compete with the render loop.
- Use a shared motion-token vocabulary for duration, ease, stagger, distance, and opacity. Theme-dependent colors or glows must come from theme tokens, not timeline-local literals.
- Respect `prefers-reduced-motion` and the product’s motion setting. Replace scroll-linked spectacle with short fades, instant state changes, or no-op transitions.
- Make responsive timelines intentional. Use `gsap.matchMedia()` or equivalent conditions and do not assume desktop trigger distances work on mobile.
- Ensure animation never blocks content, form submission, keyboard focus, or route changes.

## Implementation rules

- Keep GSAP client-only and import it only where needed. Register plugins in one predictable place and avoid repeated registration.
- Prefer a small number of master timelines per section over dozens of competing triggers.
- Use labels and relative positions to express choreography; avoid fragile millisecond chains that break when content length changes.
- Separate initial state setup from animation so no-JavaScript or reduced-motion presentation remains coherent.
- Avoid layout-thrashing reads/writes inside callbacks. Batch refreshes and measure only when the layout actually changes.
- When reduced motion is active, disable unnecessary ticker work, ScrollTrigger pinning, and 3D choreography in addition to removing visible movement.
- When the theme changes, update animated token targets without replaying an entrance sequence or hiding content.
- Let `web-performance` verify runtime cost and `web-accessibility` verify motion safety; do not duplicate their audit criteria.

## Common mistakes

- Leaving `will-change` on large sections permanently or animating `top`, `left`, `width`, and `height` for decorative motion.
- Creating triggers on every render, causing duplicate callbacks, memory leaks, and jumpy refreshes.
- Pinning large mobile sections or nesting pins in ways that make touch scrolling feel broken.
- Hiding content until a timeline completes, so slow devices and assistive technology see an empty page.
- Using a single desktop timeline for all breakpoints and translations.
- Replaying entrance choreography on a theme change or system-preference update.
- Mutating private R3F objects from GSAP or allowing a GSAP timeline and `useFrame` to fight over the same property.
- Equating more simultaneous motion with more premium quality.

## Quality verification checklist

- [ ] Every sequence has a stated purpose and a stable owner.
- [ ] Timelines, listeners, and ScrollTriggers are reverted on unmount and breakpoint changes.
- [ ] Reduced-motion mode removes scroll-linked and non-essential movement.
- [ ] Reduced-motion mode also removes unnecessary ticker, pinning, and 3D animation work.
- [ ] Theme changes update token-driven visuals without replaying or hiding content.
- [ ] Mobile and translated content do not cause pinning, overlap, or timing failures.
- [ ] Initial styles preserve readable content before JavaScript runs.
- [ ] Focus, navigation, form submission, and route changes are never blocked by motion.
- [ ] R3F animation uses the documented scene adapter and never mutates private scene internals.
- [ ] Runtime cost and visual smoothness have been checked on a constrained device profile.
