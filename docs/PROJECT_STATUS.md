# NEXUS Project Status

Updated: 2026-12-12

## Current milestone

Final visual polish and adaptive 3D performance pass complete through production-browser verification.

## 2026-12-12: Scroll-driven 3D journey and resume sync

- Homepage now uses one fixed, decorative WebGL scene (`components/scene/`) driven by scroll through GSAP ScrollTrigger. Sections opt in with `data-scene-stage`, and the camera travels from the liquid core (hero/about) through the skills constellation, a rising experience helix, per-project procedural artifacts, education strata, and the contact portal.
- Each project declares its 3D form in `src/data/projects.json` → `artwork` (`core`, `lattice`, `rings`, `crystal`, `helix`) and optional localized `highlights` shown on case-study pages.
- Content in `src/data/` was synchronized with the resume. Earlier projects are kept with `visible: false`.
- Resume PDF moved to `public/resume/obiljon-rakhimov-resume.pdf` and referenced from `profile.json` → `resumeFile`; download links appear in the header, hero, contact section, and resume page.
- Verification: `tsc`, `lint`, `validate:content`, and `build` passed. Playwright screenshots were taken at 1440×900 (dark/en and light/uz) and 390×844 (dark/ru) for every stage under `output/playwright/journey/`. WebGL-disabled fallback, reduced motion, case-study highlights, PDF download (200, application/pdf), and the absence of horizontal overflow were also checked. Tablet 768×1024 and physical-GPU FPS were not measured.

## Working

- Next App Router and TypeScript shell
- JSON-driven owner content with Zod parsing
- Canonical owner data in `src/data/` and UI dictionaries in `src/locales/`
- AI/LLM and AI-agent skills rendered from JSON with `learning` status labels
- English, Russian, and Uzbek routes and message catalogs
- Dark, light, and system theme persistence with hydration-safe provider
- Responsive editorial layout and accessible HTML landmarks/focus states
- Procedural R3F liquid-metal hero with pointer/idle motion, reduced-motion behavior, and CSS fallback
- Adaptive WebGL quality presets: Low, Medium, and High selected from coarse device capability signals, not headless FPS
- Explicit WebGL capability probe, viewport-aware pausing, hidden-document visibility subscription, and demand rendering for reduced motion
- Theme-aware light/dark sculpture materials and differentiated project artwork treatments
- Project case-study routes and localized metadata
- Dedicated localized routes for About, Skills, Projects/filtering, Experience, Education, Creative Lab, Resume/print, and Contact
- Creative Lab experiments are controlled by `src/data/settings.json` → `features.creativeLab`
- Locale preference cookie for root-route language resolution
- Server-only Nodemailer/Gmail route with validation, limits, honeypot, escaping, fixed recipient, safe errors, and no credentials in source
- Official Playwright skill preserved unchanged; project workflow documented in `docs/BROWSER_TESTING.md`

## Verification

- `npx tsc --noEmit`: passed
- `npm run lint`: passed
- `npm run validate:content`: passed; 10 data files and 3 locale dictionaries
- `npm run build` (webpack builder): passed; the final build compiled, typechecked, collected page data, and completed route generation with request-scoped localized routes
- Playwright browser smoke checks: passed for English/Russian/Uzbek routes, localized `<html lang>`, theme persistence, mobile width, no horizontal overflow, WebGL canvas presence, project routing, localized 404, and empty-form validation
- Route screenshots captured for homepage, About, Skills, Projects, case study, Experience, Education, Creative Lab, Resume, Contact, and mobile navigation
- Screenshot artifacts: `output/playwright/smoke/en-desktop.png`, `output/playwright/smoke/en-final-desktop.png`, `output/playwright/smoke/ru-mobile-dark.png`
- Contact API checks: invalid payload `400`; valid payload without SMTP configuration `503`; no email was attempted
- Email delivery: intentionally not attempted; SMTP environment is not configured in this workspace

## Final visual polish and performance audit

### Implemented

- Corrected the light-theme sculpture from a dark blue material to a warm liquid-metal material while preserving the dark-theme indigo/blue lighting language.
- Added four restrained project artwork treatments so the project index is not visually repetitive.
- Deferred the WebGL scene behind a client-only loader and added a static fallback that is shown when WebGL context creation is unavailable.
- Added internal quality presets in `components/hero-scene.tsx`:
  - Low: detail 3, 14 particles, DPR 1; selected for compact/coarse-pointer devices or 4-or-fewer cores/4-or-fewer GB.
  - Medium: detail 4, 28 particles, DPR 1; selected for the audit runner’s 8-core/8-GB desktop signal.
  - High: detail 5, 42 particles, DPR 1.25; reserved for 12-or-more cores and 12-or-more GB.
- Rendering uses `frameloop="never"` outside the viewport or when the document is hidden, `frameloop="demand"` for reduced motion, and continuous rendering only for the active idle-motion scene.
- Reduced the mobile hero minimum height to 760px without changing content or route behavior.

### Final browser evidence

- Production server: `next start` on local port 3001; Playwright CLI; no credentials or external email delivery.
- Final screenshot artifacts:
  - `output/playwright/final/homepage-desktop-dark.png`
  - `output/playwright/final/homepage-desktop-light.png`
  - `output/playwright/final/homepage-mobile-dark.png`
  - `output/playwright/final/homepage-mobile-light.png`
- Before screenshots used for comparison: `output/playwright/complete/homepage.png` and `output/playwright/complete/mobile-home.png`.
- Route matrix covered English page routes, a project case study, Russian, and Uzbek; all rendered a main landmark with no horizontal overflow. English homepage/lab WebGL was observed in the normal-load checks; localized route canvas checks were not used as a pass criterion because rapid navigation can precede the dynamic scene mount.
- Desktop condition: 1440×900, Dark theme, normal motion, one browser tab, final production build, WebGL enabled. The final adaptive result was Medium quality with one canvas, no horizontal overflow, and an observed browser RAF sample of 15 FPS over 1.001 seconds. The earlier fixed-quality result under the same nominal condition was 14 FPS over 1.066 seconds. This is an environment measurement, not a Lighthouse score; the headless/software renderer is not representative of a capable physical GPU.
- Mobile condition: 390×844, Dark and Light themes; the scene reported Low quality and the final screenshots were visually inspected. No horizontal overflow was observed.
- Out-of-viewport check: after scrolling the hero scene to `top: -4848px`, `data-webgl-active` changed to `false`.
- Reduced-motion check: `prefers-reduced-motion: reduce` was active, the custom cursor count was `0`, the scene remained layout-stable, and no horizontal overflow was observed.
- WebGL fallback check: a browser-only WebGL-disabled simulation produced `fallback: 1`, `canvas: 0`, `scene: 1`, and `overflow: false`.
- Mobile navigation check: open state set `aria-expanded="true"` and `body { overflow: hidden }`; Escape restored `aria-expanded="false"` and visible body overflow.
- Contact checks: empty form marked `name`, `email`, `subject`, and `message` invalid; invalid API JSON returned `400 {"ok":false}`; valid-shape submission with missing SMTP returned `503 {"ok":false}`. No real email was sent.
- JSON validation: 10 data files and 3 locale dictionaries passed `npm run validate:content`.

### Timing and measurement limitations

- Browser Performance API at 1440×900 Dark reported `CLS: 0`, `TBT: 0`, `DOMContentLoaded: 477.2ms`, and `load: 482.9ms` for the final exact-build sample. `largest-contentful-paint` returned no entry in this runner, so no LCP value is claimed.
- Lighthouse was not available: there is no `lighthouse` executable or installed `lighthouse` package in this workspace. No Lighthouse scores are claimed.
- Playwright console warnings included the upstream `THREE.Clock` deprecation notice and GPU `ReadPixels` stalls during screenshot/WebGL-disabled experiments. The API 400/503 checks also create expected browser “failed to load resource” entries. No unrelated runtime error was observed on normal page loads.
- Playwright’s headless tab model reported background tabs as `visible`; the hidden-document pause path is implemented through `visibilitychange` but could not be directly observed as `hidden` in this environment.

### Final validation

- `npm run validate:content`: passed
- `npx tsc --noEmit`: passed
- `npm run lint`: passed
- `npm run build`: passed; 58 routes generated

## Known content gaps

- Certificates and direct Telegram/phone/MAX entries are empty/disabled in owner JSON, so those optional UI entries are correctly hidden.
- `siteUrl` is null, so canonical and sitemap URLs use safe local fallbacks until the owner supplies a public URL.
