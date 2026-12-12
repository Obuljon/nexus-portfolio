---
name: frontend-design
description: Design and implement the premium visual system for this Next.js portfolio, including original art direction, layout, typography, color, theming, and responsive composition. Use when a request changes the interface’s visual language or page composition; defer interaction mechanics, WebGL, and security to the specialist skills.
metadata:
  short-description: Premium visual direction for the portfolio
---

# Frontend Design

Own the portfolio’s visual direction. Aim for a distinctive cinematic developer identity rather than a generic dashboard, template, or copied award-site effect. Treat every visual choice as part of one coherent system that works in dark, light, and system-resolved themes and remains legible in Uzbek, Russian, and English.

## Specialized instructions

- Establish a small design language before styling: semantic colors, surface elevations, border treatment, type scale, spacing rhythm, radii, focus treatment, and motion tone.
- Define visual contracts for `dark`, `light`, and `system`. An explicit user choice is persistent; `system` resolves from the operating-system preference and updates when that preference changes. Visual initialization must avoid a theme flash or hydration mismatch.
- Use CSS custom properties or Tailwind theme tokens for semantic values such as `--background`, `--foreground`, `--muted`, `--accent`, and `--ring`; do not scatter raw hex values through components.
- Include theme tokens for the 3D handoff: scene background, material colors, emissive/glow values, light intensity, shadow tint, particle color, and contrast-safe fallback colors. `threejs-expert` owns the WebGL implementation.
- Prefer original compositions: editorial typography, controlled negative space, asymmetric grids, restrained texture, and a clear focal point. Borrow principles, not recognizable layouts or brand assets.
- Design all three theme modes as intentional art direction. Check contrast, image treatment, shadows, borders, and 3D scene lighting in dark, light, and both possible system resolutions instead of simply inverting colors.
- Treat JSON locale files as the only source for editable user-facing copy and translations. React components must render translation/content keys, not hardcoded headings, labels, placeholders, button text, or contact text.
- Make content resilient to translation. Avoid fixed-height text containers, assume 30–40% label expansion, and let headlines wrap without destroying the composition.
- Use a typed, JSON-driven contact model for Telegram, Phone, GitHub, LinkedIn, MAX, and the contact form. Contact entries are owner-editable; empty or disabled entries have no visual footprint and are not rendered.
- Define responsive states at meaningful composition breakpoints: phone, tablet, laptop, and wide desktop. Recompose hierarchy instead of merely shrinking desktop geometry.
- Provide visual states for loading, empty, error, success, hover, focus, pressed, disabled, and reduced-motion modes. Coordinate behavior details with `ui-ux-pro-max` and `web-accessibility`.

## Implementation rules

- Use Next.js App Router and TypeScript-compatible component boundaries already present in the repository.
- Prefer Tailwind utilities backed by shared tokens; use local CSS only for effects that utilities cannot express cleanly.
- Keep theme selection and persistence in the client boundary that owns theme state, while keeping the initial server-rendered visual stable and hydration-safe.
- Keep decorative effects behind readable content and preserve a stable layout while fonts, images, or 3D assets load.
- Use `next/image` for raster content, explicit aspect ratios for media, and meaningful alt decisions; do not use images as a substitute for text.
- Keep all localized content, SEO copy, contact values, and project labels in typed JSON data; never add user-facing fallback strings directly in JSX.
- Keep the 3D canvas, GSAP choreography, and SMTP endpoint behind their specialist boundaries. Specify visual intent and acceptance criteria, not duplicate implementation logic.
- Do not introduce external brand kits, unreviewed scripts, or unlicensed assets.

## Common mistakes

- Making every section neon, blurred, glassy, or animated until hierarchy disappears.
- Treating light mode or system-resolved mode as an afterthought, or relying on opacity to create contrast.
- Persisting a theme before the user has selected one, or allowing the first render and hydrated render to disagree.
- Hard-coding English copy into layout assumptions or truncating translated content.
- Rendering contact icons or empty links from a partially configured JSON entry.
- Using arbitrary one-off spacing and colors that make the page feel assembled rather than designed.
- Placing text over a canvas or decorative image without a dependable contrast fallback.
- Designing only the hero viewport and leaving project cards, contact, footer, and error states visually unfinished.

## Quality verification checklist

- [ ] The page has a recognizable original visual concept and a consistent token system.
- [ ] Dark, light, and system-resolved themes have intentional contrast, depth, and media treatment.
- [ ] Theme selection persists, initializes without a flash, and updates correctly when `system` follows an OS preference change.
- [ ] Theme tokens define the handoff for WebGL materials, lighting, shadows, particles, and static fallbacks.
- [ ] All major compositions survive phone, tablet, laptop, and wide layouts.
- [ ] Uzbek, Russian, and English strings can expand without clipping or overlap.
- [ ] All editable copy, translations, project labels, SEO copy, and contact values come from typed JSON rather than React literals.
- [ ] Telegram, Phone, GitHub, LinkedIn, MAX, and form contact entries render only when enabled and non-empty.
- [ ] Visual states and focus treatment are designed, not left to browser defaults accidentally.
- [ ] Decorative layers never obscure content or become the only way to understand information.
- [ ] The final pass names clear handoffs to UX, 3D, animation, performance, and accessibility work.
