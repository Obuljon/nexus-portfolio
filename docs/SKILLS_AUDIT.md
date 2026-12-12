# NEXUS — Agent Skills Quality Audit

**Audit date:** 2026-11-30  
**Scope:** All ten project-scoped skills in `.agents/skills/`  
**Status:** Audit complete; proposed skill changes intentionally not applied

## Executive summary

The ten skills form a credible specialist foundation for the NEXUS portfolio. Every skill has valid YAML frontmatter, a discriminating trigger description, specialized instructions, implementation rules, common mistakes, and a quality checklist. The custom skills also contain useful handoffs between design, UX, React, Next.js, 3D, animation, performance, accessibility, and server security.

The system is **conditionally ready for implementation**, but it is not yet a complete project operating contract. The main gaps are project-specific rather than basic technical quality:

- The project requires Dark, Light, and System themes, while the visual and accessibility skills consistently specify only Dark and Light.
- Localized SEO metadata is mentioned by the Next.js skill but is not defined as a JSON-driven schema or a verification responsibility.
- Telegram, Phone, GitHub, LinkedIn, and MAX contact links are not represented in any skill’s content model or UX checklist.
- The WALL-E email bot has no architecture, trust boundary, privacy, failure, or observability contract.
- Future database/admin-panel extensibility is implied but not explicitly protected by a content/data-source boundary.
- The official Playwright skill is generic and its documented `CODEX_HOME/skills/playwright` path does not match this project-scoped installation at `.agents/skills/playwright`.
- There is no NEXUS-specific browser verification matrix covering locales, all theme modes, responsive states, reduced motion, WebGL fallback, contact flows, and visual quality.

No application source, dependency manifest, or official Playwright skill was modified. No credentials were accessed. The only new artifact from this audit is this report.

## Audit method and evidence

The following files were read completely:

- `.agents/skills/frontend-design/SKILL.md`
- `.agents/skills/ui-ux-pro-max/SKILL.md`
- `.agents/skills/threejs-expert/SKILL.md`
- `.agents/skills/gsap-animation/SKILL.md`
- `.agents/skills/nextjs-best-practices/SKILL.md`
- `.agents/skills/react-best-practices/SKILL.md`
- `.agents/skills/web-performance/SKILL.md`
- `.agents/skills/web-accessibility/SKILL.md`
- `.agents/skills/backend-security/SKILL.md`
- `.agents/skills/playwright/SKILL.md`

Additional read-only checks found:

- All ten files passed `/home/obul/.codex/skills/.system/skill-creator/scripts/quick_validate.py`.
- The installed Next.js package is `16.4.6`, React is `19.3.0`, and `node_modules/next/dist/docs/` is present as required by `AGENTS.md`.
- The repository manifest currently contains Next.js, React, Tailwind, TypeScript, and ESLint, but does not yet contain Three.js, React Three Fiber, GSAP, ScrollTrigger, or a project dependency for Playwright. This is an implementation-state observation, not a dependency-install request.
- The official Playwright wrapper was previously smoke-tested in this session: it reported help, opened `https://example.com`, produced a snapshot, and closed the browser successfully. That verifies tool availability, not NEXUS UI quality.
- No portfolio runtime, visual regression, accessibility audit, or contact-flow test was run because the portfolio has not been implemented.

## Individual skill quality assessment

### `frontend-design`

**Assessment: Strong, with a theme-model gap.**

It clearly owns original visual direction, semantic design tokens, responsive composition, visual states, image handling, and visual handoffs. It correctly avoids owning WebGL implementation, GSAP orchestration, or SMTP behavior.

**Findings:**

- It says “both theme modes” and its checklist names only Dark and Light. The required System mode is absent.
- It covers localization resilience but not a shared JSON content schema or localized SEO content.
- It mentions focus and contrast, but the detailed accessibility contract correctly belongs to `web-accessibility`.
- Its trigger is appropriately scoped to visual language and page composition.

### `ui-ux-pro-max`

**Assessment: Strong UX foundation, incomplete contact and theme coverage.**

It owns user paths, information hierarchy, project exploration, responsive interaction, localized UX, error states, and motion intent. Its handoff to `gsap-animation` is appropriate.

**Findings:**

- It does not define the required Telegram, Phone, GitHub, LinkedIn, or MAX contact actions.
- It does not explicitly define System theme behavior or theme switching persistence/fallback expectations.
- It treats contact submission feedback well, but does not distinguish form delivery from a future WALL-E bot workflow.
- JSON-driven content is required, but the skill does not identify which content is owner-managed versus runtime-generated.

### `nextjs-best-practices`

**Assessment: Strong framework boundary, partial SEO and extensibility coverage.**

It correctly prioritizes App Router, server-first rendering, minimal client boundaries, typed locale resolution, JSON content, metadata, route states, and server-only secrets. Its requirement to read the installed Next.js documentation is aligned with the repository’s `AGENTS.md` and the installed Next.js package.

**Findings:**

- Localized metadata is mentioned, but there is no explicit contract for JSON-driven SEO fields, canonical URLs, alternate locale links, localized Open Graph data, or metadata validation.
- It does not specify an abstraction between manually managed JSON content and future database/admin-panel content. Without one, future work may couple UI components directly to the current storage format.
- It says Server Components are used “for ... metadata.” The practical rule is directionally correct because metadata APIs are server-only, but the wording is imprecise and could be clarified.
- It does not define where the contact link model or WALL-E server integration belongs beyond the general route-handler boundary.

### `react-best-practices`

**Assessment: Strong component architecture, missing provider contracts.**

It gives good guidance on composition, state ownership, effects, refs, keys, reducers, and serializable boundaries. It appropriately defers routing to Next.js and page-level budgets to performance.

**Findings:**

- It does not define the ownership boundary for Theme, Locale, Motion preference, and contact-submission providers.
- It mentions three locales and theme changes but not System theme resolution or hydration-safe initial theme selection.
- It does not define typed interfaces for the project’s JSON content, SEO metadata, social/contact links, or WALL-E status.
- Its trigger is specific enough for component-level work.

### `threejs-expert`

**Assessment: Strong 3D safety and fallback guidance.**

It correctly isolates browser-only code, separates scene concerns, limits per-frame work, caps renderer cost, and requires a static fallback and reduced-motion mode. Keeping essential content in the DOM is an important compatibility decision.

**Findings:**

- It does not define browser-verifiable acceptance criteria for WebGL unavailable, loading, error, static fallback, and reduced-motion states.
- It mentions theme-responsive lighting but does not define the System theme handoff or how theme changes reach the scene without unnecessary recreation.
- It references GSAP ownership of ScrollTrigger lifecycles, but the public interface between a scene ref and an animation timeline remains unspecified.
- It does not define how a future project detail route consumes 3D assets from JSON content.

### `gsap-animation`

**Assessment: Strong motion lifecycle guidance.**

It correctly owns timeline orchestration, ScrollTrigger lifecycle, responsive timelines, reduced motion, initial styles, and cleanup. `gsap.context()` and `gsap.matchMedia()` are appropriate patterns for this responsibility.

**Findings:**

- The relationship with `threejs-expert` is conceptually correct but needs a more explicit contract for ref ownership, update frequency, and teardown order.
- It does not define a shared motion token vocabulary or acceptance thresholds for cinematic quality versus frame-time cost.
- It does not specify how System theme changes affect theme-dependent animation properties.
- Its trigger description is appropriately narrow.

### `web-performance`

**Assessment: Strong measurement principles, insufficient project gates.**

It covers budgets, production-like measurement, route splitting, media, WebGL cost, GSAP cost, input responsiveness, layout shift, and evidence-led optimization.

**Findings:**

- It names categories of budgets but does not establish NEXUS defaults, owners, or a required evidence format.
- It defers reduced-motion semantics to other skills, which is correct, but the release gate should explicitly require that reduced-motion mode also reduces runtime work.
- It does not define a Playwright-assisted performance capture workflow or where traces/screenshots/metrics should be stored for review.
- Its trigger is precise and not overly broad.

### `web-accessibility`

**Assessment: Strong accessibility baseline, incomplete theme and contact-link requirements.**

It correctly owns semantics, keyboard behavior, focus, contrast, motion preferences, DOM fallbacks, forms, localization metadata, and manual testing. The separation between native semantics and ARIA is sound.

**Findings:**

- It checks Dark and Light theme contrast but does not explicitly include System mode as a resolved theme state.
- It does not specify accessible names, protocol semantics, or keyboard behavior for Telegram, Phone, GitHub, LinkedIn, and MAX links.
- It covers contact form accessibility but not WALL-E bot status or asynchronous delivery announcements.
- It mentions automated checks but does not name a browser verification owner or a NEXUS-specific test matrix.

### `backend-security`

**Assessment: Strong SMTP trust-boundary guidance, missing WALL-E and extension contracts.**

It covers server-only secrets, validation, fixed recipients and headers, body limits, abuse controls, safe errors, privacy, timeouts, and safe logging. It correctly prevents arbitrary recipients and header injection.

**Findings:**

- Gmail SMTP is covered, but the WALL-E email bot is not defined: no role, execution boundary, allowed inputs, delivery semantics, failure policy, or privacy requirements.
- Rate limiting is required conceptually but no concrete ownership, storage abstraction, or deployment-neutral policy is defined.
- Future databases/admin panels are not prohibited, but there is no explicit boundary that keeps the contact service and content model extensible.
- The skill does not define whether social/contact links are static JSON, server-provided, or environment-backed. That should remain a content/configuration concern, not a secret concern.

### `playwright`

**Assessment: Valid official generic skill, not yet a NEXUS verification contract.**

It correctly uses CLI-first browser automation, requires a snapshot before element references, documents navigation/form/tab/trace workflows, and includes useful guardrails. Its wrapper was available and successfully launched a real browser in the prior smoke test.

**Findings:**

- The installed skill is project-scoped at `.agents/skills/playwright`, but its documented setup exports `$CODEX_HOME/skills/playwright/scripts/playwright_cli.sh`. That path is correct for a user-scoped install, not this project-scoped install. Users must currently set `PWCLI` to the project path manually.
- The wrapper resolves `@playwright/cli` through `npx --yes --package ...`, which is convenient but unpinned and network-dependent. This is a reproducibility and approval-policy concern for CI or restricted environments.
- It does not define a NEXUS matrix for all locales, Dark/Light/System themes, responsive viewports, reduced motion, WebGL fallback, accessibility, contact links, SMTP failure UX, or localized SEO.
- It does not define visual acceptance criteria, screenshot naming, baseline ownership, or a route-by-route smoke-test inventory.
- The official skill must not be modified for this project; the integration gap should be addressed by project-level instructions or a companion skill after approval.

## Skill responsibility matrix

| Concern | Primary owner | Supporting skills | Explicit boundary |
|---|---|---|---|
| Visual direction and design tokens | `frontend-design` | `ui-ux-pro-max`, `web-accessibility`, `threejs-expert` | Does not own UX flow logic, WebGL implementation, or server behavior |
| UX decisions and user journeys | `ui-ux-pro-max` | `frontend-design`, `web-accessibility`, `gsap-animation` | Does not own CSS token implementation or animation lifecycle code |
| App Router, TypeScript, routes, server/client boundaries | `nextjs-best-practices` | `react-best-practices`, `backend-security` | Does not replace component, security, or visual ownership |
| React component architecture and state | `react-best-practices` | `nextjs-best-practices`, `ui-ux-pro-max` | Does not own route conventions or page-level budgets |
| 3D rendering and WebGL fallback | `threejs-expert` | `web-performance`, `web-accessibility`, `gsap-animation` | Does not own DOM meaning or ScrollTrigger lifecycle |
| Animation orchestration | `gsap-animation` | `threejs-expert`, `web-performance`, `web-accessibility` | Does not construct scenes or decide accessibility policy |
| Performance budgets and evidence | `web-performance` | `threejs-expert`, `gsap-animation`, `playwright` | Does not trade away semantics or visual intent without UX/design input |
| Accessibility and inclusive interaction | `web-accessibility` | `ui-ux-pro-max`, `frontend-design`, `threejs-expert`, `gsap-animation` | Does not own server validation or animation implementation |
| Gmail SMTP, WALL-E server boundary, secrets, abuse controls | `backend-security` | `nextjs-best-practices`, `web-accessibility` | Does not own client validation, copy, or contact-link presentation |
| Browser and visual verification | `playwright` | All skills, especially performance/accessibility | Official skill supplies mechanics; project-level policy must supply the NEXUS test matrix |

## Conflicts and duplicated responsibilities

### Concrete conflicts or operational risks

1. **Playwright path mismatch.** The official skill documents a user-scoped `$CODEX_HOME/skills/playwright` path while the requested installation is project-scoped. This can produce a “skill is installed but wrapper not found” failure if the documented setup is copied literally.
2. **Unpinned runtime installation.** The Playwright wrapper uses `npx --yes --package @playwright/cli`. That can fetch a moving version at execution time. It conflicts with reproducible CI expectations and with a conservative “review dependencies before use” project policy, although it does not modify `package.json`.
3. **Theme model under-specification.** Multiple skills coordinate on only Dark and Light, while the project requirement includes System. This can lead to conflicting assumptions between CSS, theme state, 3D lighting, contrast audits, and browser tests.

### Overlap that is currently useful but should be clarified

- `frontend-design` and `ui-ux-pro-max` both discuss responsive behavior, localization, and visual states. The intended boundary is visual composition versus user flow, but the handoff should be explicit.
- `frontend-design` and `web-accessibility` both discuss contrast and focus. The intended boundary is design tokens versus accessibility acceptance criteria.
- `threejs-expert` and `web-performance` both discuss DPR, postprocessing, fallbacks, and mobile cost. The intended boundary is implementation choices versus measurement and budgets.
- `threejs-expert` and `gsap-animation` both mention lifecycle and responsive behavior. The current text assigns ScrollTrigger lifecycle to GSAP, but does not define the ref/event contract.
- `nextjs-best-practices` and `backend-security` both discuss validation, route handlers, and server-only secrets. This is appropriate, but Next.js should own framework placement while backend security owns the threat model and policy.
- `ui-ux-pro-max` and `web-accessibility` both discuss form errors and recovery. UX should own clarity and flow; accessibility should own semantics, focus, and announcement behavior.

## Requirements coverage

| Project requirement | Coverage | Finding |
|---|---|---|
| Next.js App Router | Strong | Explicitly owned by `nextjs-best-practices`; local Next docs requirement is aligned with `AGENTS.md`. |
| TypeScript | Strong | Mentioned across Next.js, React, and Three.js skills. |
| Tailwind CSS | Partial | `frontend-design` references Tailwind tokens, but no shared token ownership or verification contract is defined. |
| Original premium futuristic 3D design | Partial | Original art direction and 3D enhancement are covered; “futuristic” is intentionally not over-prescribed, so acceptance remains subjective. |
| Three.js and React Three Fiber | Strong | `threejs-expert` owns implementation and fallbacks. |
| GSAP and ScrollTrigger | Strong | `gsap-animation` owns orchestration and cleanup; 3D handoff needs a sharper interface. |
| Cinematic animations | Strong | Purpose, sequencing, reduced motion, and responsive behavior are covered. |
| Dark, Light, and System themes | Incomplete | Dark/Light are covered; System is missing from design, React, accessibility, and verification contracts. |
| Uzbek, Russian, English localization | Strong | Locale set is repeated and JSON-driven rendering is required; SEO and contact-link localization need detail. |
| Manually managed JSON content | Partial | JSON is named, but schema, validation, ownership, and future source abstraction are not defined. |
| Localized SEO metadata | Partial | Next.js mentions metadata and Open Graph but lacks a concrete localized metadata model and test gate. |
| Telegram, Phone, GitHub, LinkedIn, MAX links | Missing | No skill names this required contact-link set or its data/accessibility semantics. |
| Gmail SMTP contact form | Strong | `backend-security` covers the core trust boundary and failure modes. |
| WALL-E email bot | Missing | No architecture or security contract exists. |
| Secure server-side environment variables | Strong | Explicitly covered by `nextjs-best-practices` and `backend-security`. |
| Future databases/admin panels | Partial | No restriction exists, but no storage/source abstraction protects future extension. |
| Responsive design | Strong | Covered by design, UX, 3D, animation, and performance skills. |
| Accessibility | Strong | Semantics, keyboard, focus, contrast, motion, forms, and fallbacks are covered. |
| Performance optimization | Strong | Budgets and measurement are covered, but project thresholds are not set. |
| Playwright browser verification | Partial | Official CLI mechanics are covered and available; NEXUS-specific coverage and project path handling are missing. |

## Recommended improvements

### Priority 0 — resolve before portfolio implementation

1. Define a single theme contract with `dark`, `light`, and `system` modes, including persistence, hydration-safe initial rendering, OS preference changes, CSS tokens, 3D lighting, contrast testing, and Playwright coverage.
2. Define a typed JSON content model for localized identity, projects, navigation, social/contact links, SEO metadata, and optional 3D asset references. Keep the UI dependent on a content interface rather than directly on JSON file layout so a database or admin panel can be introduced later.
3. Define the contact surface as two separate concerns: static contact links and the Gmail SMTP form. Add Telegram, Phone, GitHub, LinkedIn, and MAX to the content and accessibility model.
4. Define WALL-E as a server-side email-processing capability with explicit input limits, allowed operations, secrets, privacy, delivery/retry behavior, observability, and a safe user-facing status model.
5. Add a project-level browser verification contract without modifying the official Playwright skill. It should set the project-local `PWCLI` path and cover route smoke tests, all locales, all theme modes, responsive viewports, reduced motion, WebGL fallback, keyboard access, contact errors/success, and localized metadata.

### Priority 1 — strengthen quality gates

1. Add explicit owners and evidence formats for performance budgets, accessibility checks, visual screenshots, traces, and browser artifacts.
2. Document the GSAP/R3F interface: who owns refs, who owns the clock/update loop, how theme and reduced-motion changes propagate, and teardown order.
3. Add a small cross-skill implementation sequence: content/schema → Next route/data boundary → React composition → visual system → 3D/animation enhancement → security integration → browser/performance/accessibility verification.
4. Add project defaults for performance budgets rather than only naming budget categories.

### Priority 2 — improve discoverability and maintainability

1. Clarify trigger descriptions so each skill names both the positive activation signal and its strongest exclusion.
2. Add links between custom skills to the exact contract sections once those contracts exist, while leaving the official Playwright package untouched.
3. Decide whether the project will allow a moving `npx` Playwright CLI or require a pinned, reviewed version in CI. Do not silently change this policy during implementation.

## Proposed changes — not applied

The following changes are recommended for approval before editing any custom skill:

- `frontend-design`: replace the two-theme language with a three-mode theme contract and add System-mode checklist items.
- `ui-ux-pro-max`: add the five required social/contact link types, their priority/order, and System-mode UX behavior.
- `nextjs-best-practices`: define the typed content and SEO metadata boundary, localized canonical/alternate metadata responsibilities, and a future data-source adapter boundary.
- `react-best-practices`: define Theme, Locale, Motion, and contact-submission state ownership and hydration-safe provider boundaries.
- `threejs-expert`: define a stable scene adapter contract and browser-verifiable fallback acceptance states.
- `gsap-animation`: define the R3F handoff, theme/motion propagation, and a shared motion-token contract.
- `web-performance`: add project-level budgets and required evidence, including mobile 3D and animation measurements.
- `web-accessibility`: add System theme, required contact links, and asynchronous WALL-E/contact status semantics.
- `backend-security`: add the WALL-E boundary, a deployment-neutral rate-limit policy, and content/data-source separation.
- Official `playwright`: do not modify it. Add project-level instructions or a companion skill to resolve the project-local wrapper path, pin/review the CLI policy, and define the NEXUS browser matrix.

## Remaining blockers

- Approval is required before any custom skill changes are made.
- The portfolio itself has not been implemented, so no NEXUS visual, accessibility, performance, SEO, contact, or WebGL acceptance test can yet pass.
- The theme, content schema, localized SEO schema, contact-link model, and WALL-E contract have not been agreed as project interfaces.
- The Playwright skill is available, but project-local wrapper path handling and the NEXUS test matrix are not yet codified.
- The repository does not yet contain the future Three.js, React Three Fiber, GSAP, or ScrollTrigger application dependencies; this audit intentionally did not install them.

## Final readiness assessment

**Readiness: Conditional — suitable as a reviewed foundation, not complete as the NEXUS implementation contract.**

The skills are structurally valid and mostly complementary. Their strongest qualities are explicit specialist ownership, server-side security awareness, WebGL fallbacks, reduced-motion support, and measurement-oriented performance guidance. Before implementation begins, the project should approve and apply the Priority 0 coordination changes, especially the three-mode theme model, typed JSON/SEO/contact contracts, WALL-E security boundary, and project-specific Playwright verification matrix.

This report intentionally stops at findings and proposals. No skill changes were applied.
