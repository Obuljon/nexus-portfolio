---
name: web-performance
description: Measure and optimize portfolio loading, runtime smoothness, bundle cost, media delivery, 3D rendering, GSAP orchestration, and Core Web Vitals. Use for performance investigations or budget decisions; defer visual choices, accessibility policy, and server security to specialist skills.
metadata:
  short-description: Performance budgets and evidence-led optimization
---

# Web Performance

Own measurable speed and smoothness. Preserve the premium experience by spending compute on the few moments that communicate the portfolio’s value, while keeping the readable page fast on mobile and constrained hardware.

## Specialized instructions

- Establish budgets before tuning: initial JavaScript, route chunk size, hero media bytes, font count/weight, LCP target, CLS tolerance, INP responsiveness, and a frame-time target for 3D sections.
- Use these NEXUS starting gates unless measured evidence and an approved design decision justify a change: LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms on a production-like mobile run; initial route JavaScript ≤ 200 KB compressed; and no sustained 3D/animation frame time above 20 ms on a mid-range desktop profile. These are targets, not claims about the current unimplemented app.
- Measure production-like builds on a representative slow mobile profile and a mid-range desktop. Use browser traces, Lighthouse or equivalent, bundle analysis, and real network conditions; do not trust a fast development server.
- Keep the initial route lean: server-render static content, defer non-essential client islands, lazy-load 3D and below-fold effects, and avoid eagerly importing every project asset or animation plugin.
- Optimize media with responsive formats, correct intrinsic dimensions, intentional priority, compressed textures/models, and placeholders that prevent layout shift.
- For R3F, cap DPR, limit geometry/material/postprocessing/shadow cost, reuse resources, and provide a static fallback. For GSAP, reduce trigger count, avoid layout reads in loops, and keep offscreen choreography dormant.
- Protect input responsiveness: do not run heavy parsing, rendering, or animation work on the main thread during typing, navigation, or contact submission.
- Treat font loading, locale selection, theme bootstrapping, and dynamic content as CLS and flash-of-unstyled-content risks.
- Treat all editable `uz`, `ru`, and `en` content, contact entries, and SEO strings as JSON/data-access inputs; verify longer translations and empty/disabled contact entries do not create layout shifts.
- Reduced-motion mode is a performance mode as well as an accessibility mode: disable unnecessary tickers, ScrollTriggers, particle updates, postprocessing, and WebGL choreography when motion is reduced.

## Implementation rules

- Optimize after profiling and record the before/after metric plus the device/network condition.
- Prefer removing work, deferring work, or reducing fidelity before adding caches or abstractions that obscure the bottleneck.
- Use route-level code splitting and asset preloading only when the trace shows the resource is critical; avoid blanket preloads.
- Keep responsive images and 3D assets bounded by the viewport and intended display size.
- Use CSS containment or `content-visibility` only when it preserves accessibility, focus, and expected scroll behavior.
- Use `docs/BROWSER_TESTING.md` as the browser evidence contract. Store only scoped screenshots, traces, snapshots, and metric notes under `output/playwright/<run>/<case>/`; record device, viewport, locale, theme, motion setting, build mode, and before/after metric when optimizing.
- Coordinate semantic fallbacks with `threejs-expert`, motion reduction with `gsap-animation`, and readable loading states with `ui-ux-pro-max`.

## Common mistakes

- Calling a page fast because the local dev server feels instant.
- Loading a full 3D stack, all fonts, all project images, and all GSAP plugins on the first paint.
- Using unbounded `devicePixelRatio`, huge transparent canvases, or full-screen blur/postprocessing on phones.
- Fixing a lighthouse score with hidden content, delayed interaction, or preloading everything.
- Claiming a budget passed without recording the build, device, network, viewport, locale, theme, and measurement source.
- Ignoring translated copy, font swaps, or theme initialization when diagnosing layout shift.
- Measuring only LCP while scroll jank, long tasks, input delay, or memory growth make the page feel slow.

## Quality verification checklist

- [ ] Budgets and test conditions are written down and measured against a production build.
- [ ] NEXUS starting gates are recorded as targets, and any exception has evidence and an owner.
- [ ] Critical HTML/content arrives without waiting for WebGL or non-essential animation.
- [ ] LCP media, fonts, and layout dimensions are intentional and stable.
- [ ] Initial JavaScript and route chunks exclude deferred features where possible.
- [ ] Mobile 3D and animation maintain acceptable frame time and memory behavior.
- [ ] Reduced-motion mode removes unnecessary animation work, not only visible movement.
- [ ] Keyboard input, form submission, and navigation stay responsive under load.
- [ ] Each optimization is tied to a measured bottleneck and has no accessibility regression.
