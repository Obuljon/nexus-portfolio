# NEXUS — Final Visual Design Specification

**Status:** Approved visual direction; implementation not started
**Internal project name:** NEXUS
**Public brand:** The portfolio owner’s personal name and identity from JSON content
**Default locale:** `en`
**Supported locales:** `en`, `ru`, `uz`
**Themes:** `dark`, `light`, `system`
**Motion intensity:** Minimal premium motion
**Sound:** Disabled

This document is the visual source of truth for implementation. It defines art direction, composition, interaction, motion, content contracts, and quality gates. It does not authorize inventing personal information, installing dependencies, or implementing the website in this task.

## 1. Creative direction

### Concept

NEXUS combines **Liquid Intelligence**, **Digital Universe**, and **Digital Architecture** into a quiet-futurist personal brand experience:

- **60% Liquid Intelligence:** a fluid, reflective, intelligent-looking material; soft deformation; organic movement; tactile light response; calm but alive surfaces.
- **25% Digital Universe:** deep space, sparse particles, atmospheric depth, long-distance scale, restrained cyan/violet energy, and a sense of an open system.
- **15% Digital Architecture:** editorial grids, measurement marks, mono metadata, precise alignment, clear route logic, and engineered rhythm.

These proportions guide decisions rather than prescribe literal page area. The result should feel premium, artistic, futuristic, editorial, and technically sophisticated without becoming noisy.

### Quiet Futurism principles

1. **One memorable gesture per viewport.** Let composition and material quality create the WOW factor; do not stack effects.
2. **Calm surfaces, precise information.** Large quiet fields make the wordmark, typography, and sculpture feel intentional.
3. **Organic focal point, architectural frame.** The liquid sculpture may be soft and irregular; the surrounding layout should be exact.
4. **Depth before decoration.** Use scale, light, shadow, blur, and negative space before gradients, glass, or ornamental lines.
5. **Editorial pacing.** A page should read like a designed publication with pauses, captions, indexes, and deliberate transitions.
6. **Technology remains legible.** The interface must communicate capability without forcing visitors to understand the 3D implementation.

Avoid generic portfolio templates, repetitive card grids, excessive glassmorphism, arbitrary neon gradients, decorative noise, autoplay sound, and animation that delays or hides content. Sound effects remain disabled.

### Public brand rule

`NEXUS` is an internal project name only. Never display it as the public brand, browser-facing identity, wordmark, or hero title. The public name, role, biography, achievements, and professional information must come from the owner-managed JSON content. Empty values remain empty or use clearly marked placeholders; they are never filled with invented copy.

The wordmark is configurable:

- Primary: the owner’s full name, set from JSON.
- Optional: an owner-approved monogram, also from JSON.
- Treatment: typographic first; no hardcoded logo image is required.
- Monogram behavior: decorative on desktop, accompanied by the full accessible name, and never the only brand label.

## 2. Color system

Use semantic tokens rather than raw colors in components. Tokens are resolved by theme and shared with DOM surfaces, the 3D scene, focus states, and static fallbacks.

### Approved base palette

| Semantic role | Dark | Light | Usage |
|---|---|---|---|
| Background | `#08090D` | `#F4F3EF` | Page field and canvas surround |
| Surface | `#17171F` | `#FFFFFF` | Raised content, form controls, selective panels |
| Primary text | `#F5F5F5` | `#151515` | Headings and body copy |
| Primary accent | `#8B5CF6` | `#5845D8` | Brand emphasis, links, active states |
| Secondary/neutral accent | `#00E5FF` | `#A6A6A6` | Dark energy accent; light neutral/decorative accent |

### Semantic token contract

```text
--color-bg
--color-surface
--color-surface-raised
--color-text
--color-text-muted
--color-text-subtle
--color-accent
--color-accent-hover
--color-accent-active
--color-accent-secondary
--color-border
--color-border-strong
--color-focus
--color-error
--color-success
--color-overlay
--color-scene-background
--color-scene-metal
--color-scene-emissive
--color-scene-light-key
--color-scene-light-rim
--color-scene-shadow
--color-scene-particle
```

### Dark theme values

```text
--color-bg: #08090D
--color-surface: #17171F
--color-surface-raised: #20202A
--color-text: #F5F5F5
--color-text-muted: #A6A6A6
--color-text-subtle: #858592
--color-accent: #8B5CF6
--color-accent-hover: #A78BFA
--color-accent-active: #7C3AED
--color-accent-secondary: #00E5FF
--color-border: #2A2B35
--color-border-strong: #454656
--color-focus: #C4B5FD
--color-error: #FF6B7A
--color-success: #4ADE80
--color-overlay: rgba(8, 9, 13, 0.82)
--color-scene-background: #08090D
--color-scene-metal: #B7A6FF
--color-scene-emissive: #00E5FF
--color-scene-light-key: #8B5CF6
--color-scene-light-rim: #00E5FF
--color-scene-shadow: #050509
--color-scene-particle: #C4B5FD
```

### Light theme values

```text
--color-bg: #F4F3EF
--color-surface: #FFFFFF
--color-surface-raised: #FAF9F6
--color-text: #151515
--color-text-muted: #61616B
--color-text-subtle: #73737A
--color-accent: #5845D8
--color-accent-hover: #6D5CE7
--color-accent-active: #4436B0
--color-accent-secondary: #006B7A
--color-border: #D9D7D1
--color-border-strong: #BDBAB2
--color-focus: #5845D8
--color-error: #B42318
--color-success: #087443
--color-overlay: rgba(244, 243, 239, 0.86)
--color-scene-background: #F4F3EF
--color-scene-metal: #5C5A68
--color-scene-emissive: #006B7A
--color-scene-light-key: #FFFFFF
--color-scene-light-rim: #5845D8
--color-scene-shadow: #C7C4BC
--color-scene-particle: #5845D8
```

`#A6A6A6` remains the approved light neutral accent for borders, dividers, metadata decoration, and non-essential graphics. Its measured contrast against `#F4F3EF` is approximately **2.19:1**, so it must not be used as body text, a control label, or the only state indicator. `#61616B` is the derived light muted-text token at approximately **5.51:1**. The dark and light primary accents are text-safe on their respective backgrounds at approximately **4.70:1** and **5.81:1**; verify their actual size/weight use against WCAG AA during implementation.

### Interaction and state colors

- Links use `--color-accent`, gain underline/contrast or a controlled luminance shift on hover, and retain a visible `--color-focus` ring on keyboard focus.
- Primary controls use the primary accent as a filled surface only when text contrast remains safe; otherwise use an outlined or text treatment.
- Error states use `--color-error` plus an icon or text label; success states use `--color-success` plus text; neither relies on color alone.
- Borders remain quiet. Use `--color-border-strong` only for active controls, form errors, and structural emphasis.
- Do not use `mix-blend-mode` or translucent overlays where they reduce text/focus contrast.

## 3. Typography

Typography carries the editorial identity. It should feel engineered and contemporary without looking like a default SaaS interface.

### Font choices

Prefer locally hosted, appropriately licensed variable font files when the owner supplies them. The proposed stack is:

- **Display:** Manrope Variable, weights 600–800. Use for the wordmark, hero statement, section titles, and project titles. It has broad Latin/Cyrillic coverage and supports Uzbek Latin characters.
- **Body:** Inter Variable, weights 400–600. Use for paragraphs, navigation, form labels, and descriptions. It has reliable Latin/Cyrillic coverage and neutral reading texture.
- **Technical:** JetBrains Mono Variable, weights 400–600. Use for route labels, dates, roles, coordinates, metadata, and small technical annotations. Confirm the supplied font build includes the required Cyrillic and Uzbek glyphs.

Fallbacks:

```text
Display: Manrope, Inter, Arial, sans-serif
Body: Inter, Arial, sans-serif
Technical: "JetBrains Mono", "SFMono-Regular", Consolas, monospace
```

Use `next/font/local` only after the licensed font files are present. Do not fetch remote fonts at runtime. Validate the strings `Oʻzbekiston — Gʻalaba`, `Портфолио`, and a full English sentence before accepting a font build.

### Type scale

| Token | Desktop | Tablet | Mobile | Line height | Weight |
|---|---:|---:|---:|---:|---:|
| Display / hero | `clamp(4.5rem, 10vw, 9rem)` | `clamp(3.8rem, 10vw, 6.5rem)` | `clamp(3rem, 15vw, 5rem)` | `0.88–0.94` | 700–800 |
| H1 | `clamp(3.5rem, 7vw, 7rem)` | `clamp(3rem, 7vw, 5rem)` | `clamp(2.6rem, 13vw, 4.2rem)` | `0.92–0.98` | 700–800 |
| H2 | `clamp(2.5rem, 4.5vw, 4.5rem)` | `clamp(2.25rem, 5vw, 3.5rem)` | `clamp(2rem, 9vw, 3rem)` | `0.98–1.04` | 700 |
| H3 | `clamp(1.5rem, 2.4vw, 2.4rem)` | `clamp(1.4rem, 3vw, 2rem)` | `1.45–1.8rem` | `1.06–1.12` | 600–700 |
| Body large | `clamp(1.125rem, 1.5vw, 1.35rem)` | `1.1–1.2rem` | `1.05–1.15rem` | `1.45–1.6` | 400–500 |
| Body | `1rem–1.125rem` | `1rem–1.1rem` | `1rem–1.05rem` | `1.5–1.65` | 400–500 |
| Label / mono | `0.72–0.82rem` | same | `0.7–0.78rem` | `1.2–1.35` | 500–600 |

Use negative tracking only for large display text (`-0.04em` to `-0.06em`). Body text uses normal tracking; technical labels use `0.08em` to `0.14em` and uppercase sparingly. Use `text-wrap: balance` for headings and `text-wrap: pretty` for long paragraphs where supported. Never set fixed heights for translated text.

### Heading hierarchy

- One visible `h1` per route, usually the hero or case-study title.
- `h2` marks each major page section.
- `h3` marks projects, timeline entries, or subsections.
- Technical labels remain text, not heading substitutes.
- All user-facing strings, including labels and button text, come from the active locale JSON.

## 4. Layout system

### Grid and containers

- Page container: `min(100% - 2 * gutter, 1440px)`; center only the outer frame, not every composition.
- Desktop: 12-column grid, 24px gutters, 64px outer gutters at wide sizes.
- Tablet: 8-column grid, 20px gutters, 40px outer gutters.
- Mobile: 4-column grid, 16px gutters, 20px outer gutters.
- Default reading measure: 58–72ch; hero copy may be narrower for impact.
- Every grid child uses `min-width: 0`; long localized strings must wrap instead of causing horizontal overflow.

### Breakpoints

Use content-driven breakpoints with these starting points:

| Name | Width | Design intent |
|---|---:|---|
| compact | `< 480px` | One-column reading, compact navigation, sculpture below/behind hero copy |
| mobile | `480–767px` | Four-column editorial layout, touch-first interactions |
| tablet | `768–1023px` | Eight-column composition, stacked hero when needed |
| desktop | `1024–1279px` | Twelve-column composition and full navigation |
| wide | `≥ 1280px` | Larger negative space and full sculpture framing |

Breakpoints may change when content proves they should. Do not target device names at the expense of readable composition.

### Spacing tokens

```text
--space-1: 4px    --space-2: 8px     --space-3: 12px
--space-4: 16px   --space-5: 20px    --space-6: 24px
--space-7: 32px   --space-8: 40px    --space-9: 48px
--space-10: 64px  --space-11: 80px   --space-12: 112px
--space-13: 160px --space-14: 224px
```

Section spacing starts at 160px desktop, 112px tablet, and 80px mobile. Use smaller values when a section is intentionally dense. Avoid adding a decorative panel merely to fill a gap.

### Navigation positioning

The navigation is a quiet fixed or sticky rail within the page frame:

- Desktop: owner wordmark at the upper left; compact section index near the upper center or right; locale, theme, and contact action at the far right.
- Tablet: wordmark remains visible; section index collapses to a menu; controls stay reachable in one compact group.
- Mobile: wordmark and menu button share one 52–60px high top bar; locale/theme controls live in the opened menu; contact CTA remains visible without covering content.
- Use a solid or theme-aware opaque surface when readability requires it. Avoid permanent heavy glassmorphism.

## 5. Signature 3D experience

### Art direction

The signature is an original procedural liquid-metal sculpture: a single intelligent-looking form suspended in a quiet field. It should suggest a system thinking, not a literal object or recognizable brand symbol.

- Geometry: a medium-resolution tessellated icosphere or rounded implicit form with deterministic layered noise displacement, smooth normals, and subtle asymmetry. Keep silhouette quality high and topology stable; do not regenerate geometry every frame.
- Material: `MeshPhysicalMaterial`-class behavior with high metalness, controlled roughness, modest clearcoat, and no expensive transmission unless profiling proves it worthwhile. Reflections carry the liquid-metal impression.
- Dark theme: graphite/chrome base with violet key light and cyan rim; emissive energy remains a small accent, never a glowing ball.
- Light theme: pearl/graphite base with neutral key light, violet rim, and restrained cyan reflection; preserve volume against the warm page field.
- Environment: one compressed local prefiltered environment map or a deliberately authored procedural environment, reused by the scene. Do not depend on remote assets.
- Lighting: one large soft key, one low fill, and one rim/back light. Use soft shadows sparingly; avoid many point lights and full-screen bloom.
- Camera: 50–65mm perspective, three-quarter view, sculpture occupying roughly the right 42–50% of the desktop hero while the left copy remains clear. Keep the focal center inside the canvas safe area.

### Behavior

- Pointer interaction: subtle target rotation and light parallax, lerped with a maximum of approximately 3 degrees. It must never move the sculpture over text or steal pointer/scroll control.
- Idle: a slow, nearly imperceptible rotation or deformation cycle of 48–90 seconds, with organic surface movement longer than the entrance sequence.
- Theme changes: update palette, environment intensity, key/rim light colors, shadow tint, and particles from resolved theme tokens without a scene teardown or visible flash.
- Responsive: desktop uses a right-side hero canvas; tablet may use a balanced split or stack; mobile places the sculpture below/behind the hero copy with a controlled height and no content dependency.
- GPU discipline: cap DPR to a tested value, pause or reduce work when offscreen, reuse geometries/materials, avoid allocations in `useFrame`, and dispose textures, geometries, materials, and postprocessing resources.
- Shared canvas: prefer a shared persistent canvas only if profiling shows it reduces setup cost without complicating route ownership, accessibility, or cleanup. A single hero canvas is the default.

### Fallbacks and accessibility

- Loading: reserve the canvas aspect ratio and show a quiet static field/placeholder so layout does not shift.
- WebGL failure/unavailable: replace the canvas with a static CSS or local image composition that preserves the sculpture’s silhouette and contrast; DOM content remains complete.
- Reduced motion: disable pointer parallax, idle rotation, deformation, particles, and camera choreography. A static sculpture is acceptable.
- Accessibility: the canvas is decorative unless a complete interaction model exists. Use `aria-hidden="true"` for decorative rendering and keep the name, role, context, and controls in DOM content.
- Browser verification must observe loading, ready, failure, fallback, theme-resolved, and reduced-motion states as defined by `docs/BROWSER_TESTING.md`.

## 6. Page sections

Every section below follows the same contract: its content comes from typed locale JSON, its layout is responsive, its animation is optional, its theme treatment is intentional, and an empty/disabled optional section is not rendered. Do not invent content to fill a section.

### 6.1 Loading experience

- **Purpose:** Establish calm, protect layout stability, and communicate that the experience is preparing without creating a branded splash screen that blocks reading.
- **Visual composition:** A quiet page-color field, a small owner wordmark or monogram from JSON, and a thin architectural progress mark. No sound, fake percentages, or full-screen spectacle.
- **Content JSON:** Loading label, optional monogram, progress visibility setting, and fallback timeout message for `en`, `ru`, and `uz`.
- **Desktop:** Center the progress mark on the content axis with a faint 12-column grid trace.
- **Tablet:** Reduce the mark width and keep it inside the page gutters.
- **Mobile:** Use a compact top-aligned indicator; do not hold the viewport empty while the canvas initializes.
- **Interaction:** No interaction is required. If loading exceeds the approved threshold, reveal DOM content and show the static 3D fallback.
- **Animation:** One opacity transition and a restrained progress shimmer; no looping motion when reduced motion is active.
- **Themes:** Dark uses a near-black field with violet/cyan hairline energy; Light uses warm paper with graphite/violet marks; System follows the resolved theme before paint.
- **Accessibility:** Never hide the page from assistive technology while waiting for WebGL. Use a polite status only when loading meaningfully delays content.
- **Empty behavior:** If no loading state is needed, render the page directly without a blank intermediary.

### 6.2 Navigation

- **Purpose:** Provide orientation, access to sections, locale/theme controls, and a persistent path to contact without competing with the hero.
- **Visual composition:** Configurable personal wordmark left; compact section index; locale selector; theme selector with Dark/Light/System; contact action at the edge of the frame.
- **Content JSON:** Wordmark/monogram, section labels, locale labels, theme labels, contact CTA label, and enabled navigation items.
- **Desktop:** Quiet sticky/fixed top rail inside the max-width frame; section index may show active position with an architectural rule.
- **Tablet:** Collapse the index to a menu while keeping wordmark and primary contact action visible.
- **Mobile:** One-row bar with wordmark, menu, and one compact action; controls in the opened menu use 44px minimum targets.
- **Interaction:** Native links and buttons; active section is indicated by text/rule, not color alone. Theme selection persists; System follows OS preference.
- **Animation:** Menu opens with a short opacity/translate transition; no route-blocking page wipe and no scroll hijack.
- **Themes:** Dark uses a near-black rail; Light uses a warm opaque surface; System resolves before hydration and never flashes the opposite rail.
- **Accessibility:** Landmark `nav`, logical tab order, visible focus, localized accessible names, and focus return after menu close.
- **Empty behavior:** Disabled section links and empty optional contact actions are removed, not shown as inactive decoration.

### 6.3 Hero

- **Purpose:** Identify the owner, specialty, value proposition, and next action within one focused viewport.
- **Visual composition:** Left-aligned editorial statement and concise supporting copy; right-side liquid-metal sculpture; small mono metadata line provides technical texture without competing with the name.
- **Content JSON:** Owner name, configurable wordmark, role/title, short value proposition, primary/secondary CTA labels and targets, metadata labels, and 3D feature settings.
- **Desktop:** 7/5 or 6/6 split across the 12-column grid; copy begins around the upper third; sculpture occupies the right focal field and never overlaps reading measure.
- **Tablet:** Use a balanced split when the title remains readable; otherwise stack copy first and sculpture second.
- **Mobile:** DOM copy and CTA come first; sculpture becomes a controlled visual below/behind it with reserved height and no critical text overlay.
- **Interaction:** Primary CTA moves to work/contact; secondary CTA may open the about/process route. Pointer interaction remains subtle and optional.
- **Animation:** Copy enters with one short stagger; sculpture fades/settles once; scroll motion is limited to a small depth shift. Reduced motion reveals all content immediately.
- **Themes:** Dark emphasizes chrome, violet, and cyan reflections; Light emphasizes pearl/graphite, warm negative space, and controlled violet rim light.
- **Accessibility:** One `h1`, descriptive CTA names, complete text independent of canvas, and no auto-focus or moving target required to understand the hero.
- **Empty behavior:** Missing optional metadata or secondary CTA disappears; missing owner name remains an explicit owner placeholder, never invented copy.

### 6.4 About

- **Purpose:** Explain the owner’s approach, point of view, and working style after the first visual impression.
- **Visual composition:** Editorial two-column narrative with a large pull quote or principle, a slim mono index, and optional owner-provided portrait/media; avoid a generic biography card.
- **Content JSON:** Localized heading, paragraphs, principles, optional portrait, caption, and feature flag.
- **Desktop:** Narrative spans 6–7 columns; principles or metadata occupy the remaining columns with generous vertical offset.
- **Tablet:** Stack narrative and principles with a visible section index between them.
- **Mobile:** Single reading column; pull quote may become the section opener, followed by body copy and principles.
- **Interaction:** No required interaction; optional portrait can reveal a restrained caption on focus/hover.
- **Animation:** Section label and copy fade/translate as a group; no word-by-word animation that harms reading.
- **Themes:** Dark uses low-contrast architectural rules and cool media treatment; Light uses paper-like space and graphite rules with violet emphasis.
- **Accessibility:** Proper heading structure, readable measure, alt text from JSON for meaningful media, empty alt for decorative media, and no text embedded only in images.
- **Empty behavior:** If disabled or empty, omit the section and its navigation item; do not show a generic “About me” placeholder.

### 6.5 Technology Stack

- **Purpose:** Demonstrate technical range through a considered map of capabilities, not a logo wall.
- **Visual composition:** Typographic constellation or horizontal capability bands organized by role—interface, systems, 3D, motion, tooling—using mono labels and sparse nodes.
- **Content JSON:** Skill name, category, proficiency/context label if supplied by the owner, optional icon, order, and enabled state. No invented proficiency scores.
- **Desktop:** Use the 12-column grid for a broad constellation with one emphasized category and a readable text index.
- **Tablet:** Use two balanced bands or a scrolling editorial list; avoid dense node collisions.
- **Mobile:** Use an accessible grouped list with small visual markers; the list remains complete without hover.
- **Interaction:** Category filters are optional and must be buttons with clear selected state; hover may highlight related nodes but cannot reveal the only label.
- **Animation:** Nodes or bands reveal as one coordinated group; avoid perpetual particle motion behind readable labels.
- **Themes:** Dark uses sparse cyan/violet nodes in a deep field; Light uses graphite text with violet emphasis and neutral rules.
- **Accessibility:** Use headings and lists, not canvas-only labels; expose category/group relationships and preserve keyboard operation.
- **Empty behavior:** Hide an empty category; hide the section when no enabled skills exist.

### 6.6 Experience

- **Purpose:** Show professional progression and responsibility using evidence supplied by the owner.
- **Visual composition:** A vertical editorial timeline with dates, role/company labels, and short outcome-oriented entries; no repetitive cards.
- **Content JSON:** Organization, role, dates, location if approved, description, outcomes, technologies, order, and enabled state for each locale.
- **Desktop:** Timeline rule follows one grid column; entries alternate or offset across the remaining columns without forcing equal heights.
- **Tablet:** Keep one timeline axis and use an 8-column text span.
- **Mobile:** Single-column chronological list with dates above each entry and no horizontal timeline overflow.
- **Interaction:** Optional expand/collapse for long entries, but the summary must be complete enough without expansion.
- **Animation:** Timeline rule draws subtly once; entries fade/translate in sequence only when they enter view.
- **Themes:** Dark uses a dim structural line with accent event points; Light uses graphite rules and restrained violet markers.
- **Accessibility:** Use an ordered list or semantically grouped entries; dates are text; expansion buttons expose state and preserve focus.
- **Empty behavior:** Hide the entire section and navigation entry if no enabled experience records exist.

### 6.7 Selected Projects

- **Purpose:** Provide fast proof of capability and invite deeper case-study exploration.
- **Visual composition:** An editorial project index: one dominant feature project, one or two offset supporting projects, large media crops, short outcome labels, and generous negative space. Do not use a uniform card grid.
- **Content JSON:** Project slug, title, summary, role, year, category, outcome, technologies, cover media, theme treatment, route, enabled/featured flags, and localized SEO fields.
- **Desktop:** Feature project spans 7–8 columns; supporting projects use asymmetric 4–5 column placements with alternating media/text alignment.
- **Tablet:** Feature project remains dominant; supporting projects become a staggered two-column or single-column sequence based on content width.
- **Mobile:** Projects become a vertical editorial list with image, title, outcome, and link; every item remains a normal link.
- **Interaction:** Entire project region may be a link only when its accessible name is unambiguous; hover shifts crop/underline subtly, while focus has an explicit ring.
- **Animation:** Media reveal uses a restrained clip/opacity transition; no layout-shifting parallax or hover-only title reveal.
- **Themes:** Dark favors luminous media edges and deep surfaces; Light uses paper space, graphite text, and image frames with fewer shadows.
- **Accessibility:** Image alt text comes from JSON; project title and outcome are in DOM; use a clear link name such as title plus case-study action.
- **Empty behavior:** Hide empty/disabled projects and the whole section if no enabled projects remain; never invent featured work.

### 6.8 Individual Project Case Studies

- **Purpose:** Turn a selected project into evidence of thinking, execution, and measurable outcome.
- **Visual composition:** Case-study header with title, role, year, outcome, and media; flowing sections for challenge, approach, system, result, and reflection; optional 3D/interactive demonstration is subordinate to the story.
- **Content JSON:** Slug, localized SEO, title, summary, role, dates, client/project context if approved, challenge, process, result, metrics if supplied, media, technologies, links, related projects, and feature flags.
- **Desktop:** Wide media or hero composition followed by a 7/5 reading split; technical notes sit in a narrow mono column.
- **Tablet:** Media first, then readable narrative blocks with technical metadata between sections.
- **Mobile:** Single-column reading flow; media uses fixed aspect ratios and captions below; no horizontal gallery requirement.
- **Interaction:** Galleries and demos support keyboard/touch controls; external links open with clear labels and safe behavior.
- **Animation:** Page entrance is restrained; media may reveal on scroll; interactive 3D pauses offscreen and has a static equivalent.
- **Themes:** Theme-specific surface and media frames preserve the project’s own identity while remaining inside the portfolio token system.
- **Accessibility:** Heading hierarchy, skip-to-content path, captions, alt text, keyboard gallery controls, and DOM narrative must work without motion or WebGL.
- **Empty behavior:** A project route with missing required content shows a localized not-found or unavailable state; omit optional subsections rather than filling gaps.

### 6.9 Education

- **Purpose:** Present formal learning only when supplied and relevant to the owner’s story.
- **Visual composition:** Compact chronological ledger or timeline with institution, program, dates, and optional detail; avoid certificate-card repetition.
- **Content JSON:** Institution, program, dates, location if approved, description, link if approved, order, and enabled state.
- **Desktop:** Use a narrow date rail with entries offset into the main grid.
- **Tablet:** Stack the date rail above each entry while retaining a visible rule.
- **Mobile:** Simple chronological list with clear spacing and no horizontal alignment dependency.
- **Interaction:** Institution links are ordinary accessible links; no required expansion.
- **Animation:** Group reveal only; no animated counters or fabricated graduation metrics.
- **Themes:** Dark uses cool mono metadata and thin rules; Light uses graphite metadata and warm surface separation.
- **Accessibility:** Use an ordered list, visible dates, proper headings, and link text that names the institution.
- **Empty behavior:** Hide the section and navigation item when no enabled records exist.

### 6.10 Certificates

- **Purpose:** Provide verifiable supplementary proof without making the portfolio feel like a badge catalog.
- **Visual composition:** A sparse certificate ledger with issuer, title, date, and verification link; use small geometric marks rather than repeated glossy badges.
- **Content JSON:** Certificate title, issuer, date, credential ID if approved, verification URL, optional mark, locale values, order, and enabled state.
- **Desktop:** Use a 3/9 or 4/8 split between index and a vertically spaced ledger.
- **Tablet:** Use two compact columns only when titles remain readable; otherwise stack.
- **Mobile:** One-column list with verification action beneath each item.
- **Interaction:** Verification links are explicit and keyboard accessible; do not expose a raw credential ID as the only affordance.
- **Animation:** Stagger only the ledger rows on entry; no badge spin or perpetual shine.
- **Themes:** Dark uses subdued silver/violet marks; Light uses graphite marks on warm paper with neutral dividers.
- **Accessibility:** Titles, issuers, dates, and verification link names remain in DOM; decorative marks are hidden from assistive technology.
- **Empty behavior:** Hide the section when no enabled certificates exist.

### 6.11 Creative Lab

- **Purpose:** Show exploratory procedural work and experimental thinking without confusing experiments with client/project proof.
- **Visual composition:** One focused interactive stage with a small caption/index and a curated list of experiments; use the same quiet-futurist language as the hero.
- **Content JSON:** Experiment title, description, preview/fallback, technology, interaction mode, route or embed reference, status, and enabled state.
- **Desktop:** Stage spans 8 columns with an adjacent 4-column experiment index.
- **Tablet:** Stage and index stack with the index above or below according to reading priority.
- **Mobile:** Static preview and accessible experiment list first; interactive canvas may follow with an explicit “experiment” label.
- **Interaction:** Pointer/touch interaction is optional and bounded; keyboard can navigate the experiment list and exit any active control.
- **Animation:** Experiments may have local motion but must inherit global reduced-motion and performance settings.
- **Themes:** Dark can use deeper atmospheric space; Light uses a restrained paper/graphite lab field. Both keep controls readable.
- **Accessibility:** Provide a static preview and text description for every experiment; never make the canvas the only route to meaning.
- **Empty behavior:** Hide the entire section when no enabled experiments exist; do not show an empty playground.

### 6.12 Contact

- **Purpose:** Make every approved contact path and the main contact form easy to find, trustworthy, and usable.
- **Visual composition:** Two-part editorial layout: direct contact links as a sparse typographic list, form as a quiet high-contrast surface. Avoid a dashboard form card.
- **Content JSON:** Enabled contact entries for Telegram, Phone, GitHub, LinkedIn, and MAX; localized labels/accessibility names; form title, field labels, placeholders, validation messages, consent/privacy copy, and feature settings.
- **Desktop:** Links occupy 4–5 columns; form occupies 6–7 columns with a clear submit action and visible response region.
- **Tablet:** Use a stacked layout or 4/4 split depending on form width; keep labels above fields.
- **Mobile:** Links first, form second; fields use full width, 44px minimum controls, and no precision-only affordance.
- **Interaction:** Native links and form controls; preserve values on recoverable errors; show validating, submitting, throttled, failed, retryable, and server-confirmed success states.
- **Animation:** Field focus uses a short border/label transition; form response appears without moving focus unexpectedly. No animated success claim before the server confirms delivery.
- **Themes:** Dark uses a soft raised surface with violet focus and cyan secondary details; Light uses white controls on warm paper with graphite borders and violet focus.
- **Accessibility:** Explicit labels, autocomplete/input modes, localized field errors, error summary, focus recovery, polite status announcements, and no SMTP/provider details exposed.
- **Security handoff:** The Route Handler/WALL-E implementation reads `MAIN_GMAIL_ACCOUNT`, `BOT_GMAIL_ACCOUNT`, `BOT_GMAIL_APP_PASSWORD`, `SMTP_HOST`, `SMTP_PORT`, and `SMTP_SECURE` only from validated server-side environment variables. These values are never part of JSON content, client code, browser artifacts, or visual copy.
- **Empty behavior:** Disabled or empty links are not rendered. If the form is disabled or unavailable, show only an owner-approved localized message; never display a fake form success.

### 6.13 Footer

- **Purpose:** Close the narrative with identity, secondary navigation, contact access, locale/theme controls, and optional legal/privacy links.
- **Visual composition:** Large wordmark/name, a small closing statement from JSON, compact navigation, contact links, and a mono project/version line if supplied. Keep it spacious, not a sitemap wall.
- **Content JSON:** Owner wordmark, closing copy, enabled navigation links, contact entries, locale labels, theme labels, copyright/legal text if provided, and feature settings.
- **Desktop:** Use a broad 12-column composition with identity spanning 6–7 columns and controls distributed in the remainder.
- **Tablet:** Stack identity and controls while keeping a clear final contact action.
- **Mobile:** Single-column closing block with grouped links and generous tap spacing.
- **Interaction:** All links are ordinary links; language/theme controls use the same state model as navigation and preserve the current route.
- **Animation:** A small reveal on entry is sufficient; no endless footer effects.
- **Themes:** Dark returns to the deep field with a restrained accent line; Light returns to warm paper with graphite type and neutral rules.
- **Accessibility:** Footer landmark, descriptive link names, visible focus, correct locale metadata, and no duplicate confusing labels.
- **Empty behavior:** Omit empty optional closing copy, legal links, or contact entries; retain only the identity/navigation needed to close the page.

## 7. Motion design

Motion is minimal premium motion: precise, quiet, purposeful, and removable. The visual impression should come from composition, type, material, and timing—not the number of moving parts. Sound effects are disabled permanently unless the product decision changes explicitly.

### Motion tokens

| Token | Value | Use |
|---|---:|---|
| `--motion-instant` | `0ms` | Reduced-motion state changes and non-animated layout |
| `--motion-fast` | `160ms` | Focus, hover, small control feedback |
| `--motion-standard` | `280ms` | Menu, link, border, and small surface transitions |
| `--motion-emphasis` | `480ms` | Section entrance, media reveal, form response |
| `--motion-cinematic` | `720ms` | Hero sculpture settle or major editorial reveal, used sparingly |
| `--motion-scene` | `48–90s` | Liquid sculpture idle cycle; continuous and nearly imperceptible |
| `--ease-standard` | `power2.out` | Everyday interface motion |
| `--ease-emphasis` | `power3.out` | Editorial entrance and reveal |
| `--ease-scene` | `sine.inOut` | Low-frequency ambient scene motion |
| `--ease-linear` | `linear` | Progress and continuous technical indicators only |

Delays are structural, not decorative: use 0–80ms between hero groups, 24–48ms between list items, and no more than three visible stagger groups in one viewport. Do not animate layout dimensions, use permanent `will-change`, or create independent timelines for every element.

### Choreography

- **Initial load:** reveal DOM content first; bring the sculpture and secondary marks into place after the layout is stable.
- **Navigation:** small opacity/position response; route transitions never hide the next page until its readable content is available.
- **Section entry:** one group-level fade/translate of roughly 12–20px; skip elements already visible or revisited.
- **Project media:** controlled clip/opacity reveal with stable aspect ratio; no aggressive parallax.
- **Timeline:** a rule or marker can draw once, then entries settle as a group when entering view.
- **3D:** GSAP may drive the scene adapter’s camera/object progress; R3F owns resources and frame updates; no private scene mutation.
- **Theme:** update token-driven colors and lighting without replaying entrance choreography or hiding content.
- **Contact:** focus, validation, and response transitions are short and do not move the user’s field of view unexpectedly.

### Reduced motion

When `prefers-reduced-motion: reduce` or the product motion setting requests reduction:

- remove scroll-linked spectacle, pinning, idle rotation, pointer parallax, particles, deformation, and non-essential ticker work;
- reveal content in its final readable state or use a short opacity transition only;
- retain focus, hover/focus affordances, form feedback, and route continuity;
- keep a static sculpture/fallback if it adds context, but do not require it;
- verify the result at all three locales and theme modes through `docs/BROWSER_TESTING.md`.

## 8. Custom cursor and interaction language

The custom cursor is an optional desktop enhancement, never a control model.

- Activate only for fine pointers. Hide it on touch/coarse pointers, keyboard navigation, and when reduced motion is active.
- Base state: a small solid dot plus a thin ring, sized for calm visibility rather than a large spotlight. Use theme-safe accent tokens and never obscure text.
- Link state: ring expands slightly and gains a short label only when the label is already available from the link’s accessible name. Do not display invented labels.
- Drag/media state: use a simple state change only where dragging exists; do not imply draggable behavior elsewhere.
- Pointer movement is lerped and bounded. It must not affect layout, steal focus, or become the only hover/focus signal.
- Use `pointer-events: none` for the decorative layer and preserve native cursor behavior where it helps discoverability.
- Keyboard focus uses a visible CSS focus ring independent of the custom cursor.
- The cursor has no sound, haptic behavior, or forced animation. It is removed entirely when disabled by feature settings.

Other interaction rules:

- Use native links, buttons, inputs, and forms. Avoid click-only `div` elements.
- Keep primary actions visible without hover and reachable at 44px minimum touch size.
- Use hover to enrich, never to reveal the only title, outcome, or action.
- Do not hijack normal scroll, block browser back/forward, or force full-screen transitions.

## 9. JSON content and localization contract

### Source of truth

All editable public content must be manually managed in JSON. React components consume typed data-access results and never own user-facing copy. The initial file layout should be simple and replaceable, for example:

```text
content/
  en/
    profile.json
    projects.json
    experience.json
    education.json
    certificates.json
    contacts.json
    seo.json
    ui.json
  ru/
    ...
  uz/
    ...
  features.json
```

This is a design contract, not a request to create the files in this task. The data-access layer may later read a database, CMS, or admin-panel API through the same typed interface without changing presentation components.

### Required model coverage

The typed content contract must be able to represent:

- profile name, wordmark, monogram, role, biography, principles, and media;
- projects, case studies, technologies, media, links, outcomes, and 3D references;
- skills grouped by capability;
- experience, education, certificates, and verification links;
- contact entries for Telegram, Phone, GitHub, LinkedIn, MAX, and the main form;
- localized SEO title, description, Open Graph values/images, canonical URL, and locale alternates;
- navigation, labels, validation messages, loading/error/success states, and other UI translations;
- feature settings for 3D, cursor, motion intensity, sound (fixed `false`), optional sections, and fallback behavior.

### Contact model

Use a discriminated, JSON-serializable shape equivalent to:

```ts
type ContactKind = "telegram" | "phone" | "github" | "linkedin" | "max" | "form";

type ContactEntry = {
  kind: ContactKind;
  enabled: boolean;
  order: number;
  labelKey: string;
  accessibleLabelKey: string;
  href?: string;
  value?: string;
};

type ContactFormConfig = {
  kind: "form";
  enabled: boolean;
  fieldKeys: string[];
  submitLabelKey: string;
};
```

The exact implementation type may be refined, but it must preserve the invariants: the owner edits values in JSON, labels are localized keys, protocols are validated, `form` is separate from static links, and entries with `enabled: false` or missing/blank required values are filtered before rendering.

### Locale behavior

- `en` is the default locale; `ru` and `uz` are complete supported locales, not partial overlays.
- Locale switching preserves the current route and content context where possible.
- Locale fallback is explicit and logged as a development/content-quality issue; it must not silently render hardcoded English in production.
- Verify longer Russian and Uzbek strings, Uzbek apostrophe characters, Cyrillic glyphs, and mixed technical labels.
- The active locale sets the HTML `lang` attribute and drives all visible UI and metadata.

## 10. Theme behavior contract

The theme selector exposes three values:

1. **Dark:** explicit, persistent, deep field and cool liquid-metal reflections.
2. **Light:** explicit, persistent, warm paper field and pearl/graphite sculpture.
3. **System:** explicit selection persisted as `system`; resolved at runtime from `prefers-color-scheme`, including changes while the page is open.

Implementation must avoid a server/client theme mismatch. The initial rendered shell should use a stable token strategy, then hydrate the selected mode without a visible flash. Theme state must be shared by DOM tokens, custom cursor, 3D palette, GSAP color targets, contrast checks, and browser tests. Changing theme must not reset locale, scroll position, open project context, or motion preference.

## 11. Implementation handoff

The design maps to the project architecture as follows:

- **Server-rendered content:** locale resolution, JSON/data-access reads, project metadata, SEO metadata, and static DOM narrative.
- **Client theme island:** persistent mode selection, system preference subscription, hydration-safe resolved theme, and token updates.
- **Client 3D island:** Three.js with React Three Fiber and React Three Drei, procedural sculpture, theme palette, loading/error/fallback state, and GPU resource lifecycle.
- **Client animation island:** GSAP/ScrollTrigger timelines, section triggers, motion tokens, responsive `matchMedia`, and cleanup.
- **Client interaction islands:** navigation menu, locale/theme controls, custom cursor, project gallery, and contact-form state.
- **Server contact boundary:** Next.js Route Handler, validated payload, rate limit/anti-spam checks, WALL-E formatting, Nodemailer transport, fixed recipient, and safe result mapping.

Keep these boundaries small. Do not pass Three.js objects, GSAP timelines, functions, or secrets through JSON or Server Component props. The canvas enhances the DOM; it does not own the page’s meaning.

## 12. Performance and accessibility targets

These targets are starting gates from the project performance skill, not claims about an implemented page:

- LCP ≤ 2.5s, CLS ≤ 0.1, and INP ≤ 200ms on a production-like mobile run.
- Initial route JavaScript ≤ 200 KB compressed unless an approved measurement explains an exception.
- No sustained 3D/animation frame time above 20ms on a mid-range desktop profile; reduce fidelity or use fallback on constrained devices.
- No unnecessary ticker, particle, postprocessing, or WebGL choreography in reduced-motion mode.
- Essential DOM content is available without waiting for WebGL, fonts, or entrance choreography.
- Keyboard, focus, contrast, reflow, screen-reader structure, and touch targets pass in all locales and resolved themes.
- Browser artifacts use `output/playwright/<run-id>/<case>/` and contain no credentials, raw contact messages, or personal secrets.

## 13. Visual acceptance checklist

### Brand and composition

- [ ] Public UI uses the owner’s JSON name/identity; `NEXUS` never appears as public branding.
- [ ] Quiet Futurism reads as Liquid Intelligence first, Digital Universe second, and Digital Architecture third.
- [ ] The page is recognizable without relying on heavy gradients, glass panels, repeated cards, or animation quantity.
- [ ] Display typography, mono metadata, spacing, and grid alignment feel like one authored system.

### Theme, locale, and content

- [ ] Dark, Light, and System are persistent, hydration-safe, and visually intentional.
- [ ] WebGL materials, lights, shadows, particles, cursor, borders, and fallbacks follow the resolved theme.
- [ ] `en`, `ru`, and `uz` content is complete, JSON-driven, and safe for long strings.
- [ ] Localized title, description, Open Graph, canonical, hreflang, sitemap, and HTML `lang` are verified.
- [ ] Empty optional sections and disabled/empty contact entries are hidden.

### 3D and motion

- [ ] The liquid-metal sculpture is original, procedural, responsive, and GPU-bounded.
- [ ] Loading, WebGL failure, static fallback, and reduced-motion states preserve meaning.
- [ ] GSAP owns timelines and ScrollTrigger; R3F owns resources and frame updates; the adapter boundary is explicit.
- [ ] Cursor and motion are subtle, optional, keyboard-safe, and never required to understand content.
- [ ] Sound effects remain disabled.

### Quality and safety

- [ ] No user-facing copy or personal information is invented in components or design assets.
- [ ] Accessibility works without WebGL, hover, custom cursor, or animation.
- [ ] Contact UX uses mocked email delivery in browser testing and never exposes Gmail configuration.
- [ ] Desktop, tablet, and mobile compositions avoid horizontal overflow and preserve readable hierarchy.
- [ ] Browser verification follows `docs/BROWSER_TESTING.md`; screenshots and traces are inspected, not merely generated.

## References

Implementation must remain consistent with:

- `AGENTS.md`
- `docs/SKILLS_AUDIT.md`
- `docs/BROWSER_TESTING.md`
- `.agents/skills/frontend-design/SKILL.md`
- `.agents/skills/ui-ux-pro-max/SKILL.md`
- `.agents/skills/threejs-expert/SKILL.md`
- `.agents/skills/gsap-animation/SKILL.md`
- `.agents/skills/nextjs-best-practices/SKILL.md`
- `.agents/skills/react-best-practices/SKILL.md`
- `.agents/skills/web-accessibility/SKILL.md`
- `.agents/skills/web-performance/SKILL.md`
- `.agents/skills/backend-security/SKILL.md`
- `.agents/skills/playwright/SKILL.md`

