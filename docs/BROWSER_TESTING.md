# NEXUS Browser Testing

Project-specific browser verification instructions for the NEXUS portfolio. This document supplements the official Playwright skill in `.agents/skills/playwright/`; it does not modify or replace that skill.

## Purpose

Use the official `playwright-cli` wrapper to verify the rendered product in a real browser. Browser checks are required for release candidates and for changes that affect layout, themes, locales, routing, WebGL, animation, accessibility, contact UX, or metadata.

Do not use browser verification to send real email, expose credentials, or replace server-side security tests. Contact submission must be mocked at the browser boundary.

## Project-local setup

The official skill is installed project-scoped, so resolve the wrapper from the repository rather than assuming a user-scoped `$CODEX_HOME/skills` path:

```bash
PROJECT_ROOT="$(git rev-parse --show-toplevel)"
PWCLI="$PROJECT_ROOT/.agents/skills/playwright/scripts/playwright_cli.sh"
command -v npx >/dev/null 2>&1
"$PWCLI" --help
```

The wrapper may resolve `@playwright/cli` through `npx`. Do not install a global CLI or add application dependencies as part of a browser check. CI should use an approved, reviewable CLI version and a controlled network/cache policy rather than silently accepting a moving version.

Run the application in a production-like mode before testing. Record the URL, commit/build identifier, browser/CLI version, and whether the run used a production build or development server.

Use named sessions for isolated cases:

```bash
"$PWCLI" --session nexus-desktop-en open http://localhost:3000/en
"$PWCLI" --session nexus-desktop-en snapshot
"$PWCLI" --session nexus-desktop-en close
```

Always snapshot before using element references and snapshot again after navigation, route changes, modal/menu changes, or significant DOM updates. Use explicit CLI commands by default; use `eval` or `run-code` only when the current CLI documentation and the test case require it.

## Artifact protocol

Keep browser artifacts under:

```text
output/playwright/<run-id>/<case>/
```

Capture only what supports a finding: a screenshot, snapshot, trace, console/network evidence, or metric note. Each case record must include:

- build identifier and test date;
- viewport and device profile;
- locale and resolved theme;
- reduced-motion setting;
- route and case name;
- expected result, observed result, and pass/fail status;
- artifact paths for failures or visual review.

Never store SMTP credentials, app passwords, cookies, auth state, raw contact messages, or sensitive personal data in artifacts. Do not create a new top-level artifact directory.

## Required verification matrix

Run the critical cases at these baseline viewports unless a change requires an additional content-driven size:

| Profile | Viewport | Required purpose |
|---|---:|---|
| Desktop | 1440 × 900 | Full navigation, hero composition, 3D, scroll choreography, project exploration |
| Tablet | 768 × 1024 | Reflow, touch-sized controls, tablet composition, pinned/scroll behavior |
| Mobile | 390 × 844 | Narrow content, mobile navigation, contact form, fallback and reduced-motion behavior |

For each profile, verify the following dimensions where applicable:

| Area | Required checks |
|---|---|
| Themes | Explicit Dark, explicit Light, and System. For System, change the emulated OS color preference across reloads and verify the persisted `system` selection follows it without a flash or hydration mismatch. |
| Localization | `uz`, `ru`, and `en`; route/context is preserved when switching; all visible copy changes from JSON; long strings do not clip; `<html lang>` matches the active locale. |
| Navigation/routing | Header/footer links, locale routes, dedicated About/Skills/Projects/Experience/Education/Lab/Resume/Contact routes, project routes, deep links on refresh, back/forward behavior, contact links, not-found state, and focus continuity. |
| WebGL | Normal WebGL scene loads, theme-aware materials/lighting/shadows/particles update, loading state is stable, and the DOM remains complete. |
| WebGL fallback | Force or simulate an unavailable/failed WebGL capability using an approved test seam or browser capability configuration; verify static fallback, readable DOM content, no console-critical error, and recovery behavior. |
| Scroll animation | Entrance and scroll-linked choreography has purpose, no overlap or hidden content, no broken pinning on tablet/mobile, and no scroll hijack. Re-snapshot after major section changes. |
| Reduced motion | Set reduced motion to `reduce`; verify non-essential GSAP/ScrollTrigger/particle/WebGL work is disabled or simplified, content is immediately readable, and focus/navigation/form behavior remains intact. |
| Accessibility | Keyboard traversal, visible focus, semantic names, landmarks, form labels/errors, target sizes, contrast in each resolved theme, and no keyboard trap. Use automated checks as a floor, not as the only evidence. |
| Contact links | Telegram, Phone, GitHub, LinkedIn, and MAX render only when their JSON entries are enabled and non-empty; links have correct protocols, localized accessible names, and usable keyboard/touch behavior. |
| Contact form | Client validation, localized errors, length limits, loading, throttling, mocked success, mocked temporary failure, mocked permanent failure, retry, and no fabricated success. Never connect the test browser to real Gmail SMTP. |
| Localized SEO | Per-locale title, description, Open Graph values, canonical URL, hreflang/alternate links, sitemap coverage, and HTML language attribute. Inspect the generated document/metadata, not only the visible page. |
| Performance evidence | Production-like load, layout stability, input responsiveness, 3D frame behavior, and reduced-motion work. Record the conditions and measurements; do not claim a budget passed from a local dev run alone. |

## Recommended case order

Use this order to isolate failures efficiently:

1. Open the target route and snapshot the initial DOM.
2. Check console/network errors and confirm the page is not waiting on the 3D scene for core content.
3. Verify locale and theme selection before measuring visual layout.
4. Verify navigation and project deep links.
5. Verify normal WebGL, then fallback behavior.
6. Exercise scroll animation at desktop, tablet, and mobile sizes.
7. Repeat the relevant route with reduced motion enabled.
8. Run keyboard/accessibility checks and contact-link checks.
9. Mock contact responses and verify every UI state.
10. Capture localized metadata and performance evidence.
11. Close the named browser session and review artifacts for secrets or personal data.

## Mocked email submission contract

Browser tests must intercept the contact request or use an explicitly approved test seam. Cover at least:

- invalid or missing fields: localized field errors, no request success state;
- oversized or suspicious input: safe validation response;
- throttled request: actionable localized retry state;
- mocked successful server response: success only when the response represents confirmed server delivery;
- mocked timeout/temporary SMTP failure: no “sent” claim, retry remains possible;
- mocked permanent failure: safe error, no provider details, entered values preserved where safe.

The browser test must not provide or inspect `MAIN_GMAIL_ACCOUNT`, `BOT_GMAIL_ACCOUNT`, `BOT_GMAIL_APP_PASSWORD`, `SMTP_HOST`, `SMTP_PORT`, or `SMTP_SECURE`.

## Visual quality gate

A case is not visually acceptable merely because it navigates. Fail the case when any of the following occurs:

- a theme or locale change flashes the wrong content, loses the route, or causes hydration-visible mismatch;
- translated text clips, overlaps, or creates unusable control sizes;
- WebGL is required to understand content, or its failure leaves an empty region;
- motion hides content, traps scroll, breaks focus, or ignores reduced motion;
- contact links render empty/disabled entries or use ambiguous accessible names;
- the form claims delivery without a confirmed mocked server result;
- screenshots show avoidable layout shift, severe jank, unreadable contrast, or inconsistent composition across profiles.

## Release evidence

The release candidate is browser-verified only when the required matrix has a recorded result for each changed area, failures have artifacts, and no test used real credentials or real email delivery. Browser verification complements—not replaces—TypeScript, lint, production build, security, accessibility, and performance checks.
