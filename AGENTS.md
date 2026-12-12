<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# NEXUS project instructions

NEXUS is a premium, original, immersive 3D full-stack developer portfolio. The portfolio itself must demonstrate creative development and engineering quality through memorable visual identity, cinematic storytelling, usability, accessibility, and performance. Avoid generic portfolio templates and decorative effects without a clear purpose.

## Core technical constraints

- Use the Next.js App Router, strict TypeScript, and Tailwind CSS.
- Prefer Server Components; isolate browser-only behavior in the smallest Client Components.
- Use Three.js, React Three Fiber, React Three Drei, procedural 3D graphics, GSAP, and ScrollTrigger only where they materially support the experience.
- Support Dark, Light, and System themes. Persist explicit user selection, resolve System from the OS preference, initialize hydration-safely, and pass resolved theme tokens to WebGL materials, lighting, shadows, particles, and fallbacks.
- Treat desktop, tablet, and mobile as deliberate responsive experiences. Mobile must remain usable when 3D or cinematic motion is reduced or unavailable.
- Add dependencies only when justified, reviewed, and compatible with the existing project. Do not install dependencies for a documentation-only task.

## Content, localization, and SEO

- All editable public content, translations, contact values, SEO fields, UI strings, and feature settings must be stored in owner-managed JSON files.
- Support exactly `uz`, `ru`, and `en` through typed schemas and a narrow data-access layer. Do not hardcode user-facing text, personal information, achievements, project details, or professional experience in React components.
- Keep presentation independent from the JSON file layout so a future database, CMS, or admin panel can implement the same data interface without rewriting components. Do not add that future storage now.
- Support localized titles, descriptions, Open Graph metadata, canonical URLs, hreflang/alternate links, sitemap entries, and HTML `lang` attributes.
- Use clearly identified empty or placeholder values when information is not supplied. Hide empty optional sections and disabled/empty contact entries.

The content model must be able to represent Profile, Projects, Skills, Experience, Education, Certificates, Contact links, SEO metadata, UI translations, and feature settings.

## Contact and security boundaries

- Support Telegram, Phone, GitHub, LinkedIn, MAX, and a main contact form through a typed, JSON-driven, owner-editable contact model. Use correct link protocols and localized accessible labels.
- Submit the form through a secure Next.js Route Handler. Use the reviewed Nodemailer/Gmail SMTP integration and WALL-E as a controlled server-side email bot/formatter.
- Read the fixed recipient from `MAIN_GMAIL_ACCOUNT`. Keep `BOT_GMAIL_ACCOUNT`, `BOT_GMAIL_APP_PASSWORD`, `SMTP_HOST`, `SMTP_PORT`, and `SMTP_SECURE` server-only and validated. Never store credentials in JSON, client code, browser responses, or logs.
- Require server-side validation, input length limits, HTML escaping, validated `Reply-To`, fixed server-controlled recipient/sender policy, rate limiting, anti-spam controls, bounded SMTP timeouts, and safe localized errors.
- Report success only after confirmed mail delivery. Never fabricate delivery results, expose provider details, log sensitive content, or send real emails during automated testing. Browser tests must mock email delivery.

## Design and implementation quality

- Create original visual compositions with a recognizable signature 3D experience, consistent typography, spacing, colors, and motion. Avoid generic card-heavy layouts and excessive gradients.
- Keep DOM content complete and understandable without WebGL. Provide loading, failure, static fallback, and reduced-motion alternatives for 3D.
- Keep presentation, JSON data access, animation, WebGL, and server security as separate concerns. Clean up GSAP timelines, ScrollTriggers, listeners, and GPU resources.
- Respect keyboard access, focus visibility, WCAG contrast, semantic HTML, localized errors, touch interaction, and `prefers-reduced-motion`. Never sacrifice usability for animation.
- Preserve existing user changes. Do not fabricate implementation or test results.

## Skill orchestration

Consult only the relevant skills for the task; load multiple skills when a change crosses their boundaries. Do not duplicate complete skill instructions here.

| Task | Primary skill | Consult with |
|---|---|---|
| Visual identity, design tokens, themes, responsive composition | `frontend-design` | `ui-ux-pro-max`, `web-accessibility`, `threejs-expert` |
| Interaction design, flows, states, contact UX | `ui-ux-pro-max` | `frontend-design`, `web-accessibility`, `gsap-animation` |
| App Router, routes, metadata, server/client boundaries | `nextjs-best-practices` | `react-best-practices`, `backend-security` |
| Components, hooks, providers, state, typed props | `react-best-practices` | `nextjs-best-practices`, `ui-ux-pro-max` |
| WebGL, procedural 3D, R3F/Drei, fallbacks | `threejs-expert` | `web-performance`, `web-accessibility`, `gsap-animation` |
| GSAP timelines and ScrollTrigger orchestration | `gsap-animation` | `threejs-expert`, `web-performance`, `web-accessibility` |
| Loading, runtime, bundle, and Core Web Vitals optimization | `web-performance` | `threejs-expert`, `gsap-animation`, `playwright` |
| Accessibility and inclusive interaction | `web-accessibility` | `ui-ux-pro-max`, `frontend-design`, `threejs-expert`, `gsap-animation` |
| Route Handler, SMTP, WALL-E, secrets, abuse controls | `backend-security` | `nextjs-best-practices`, `web-accessibility` |
| Real-browser, visual, responsive, and regression verification | `playwright` | `docs/BROWSER_TESTING.md`, relevant implementation skills |

Use `docs/BROWSER_TESTING.md` for the project-specific Playwright path and matrix. Do not modify the official Playwright skill.

## Development workflow

For every implementation task:

1. Inspect relevant files, existing user changes, `AGENTS.md`, and applicable project docs.
2. Read and consult only the skills relevant to the change.
3. Define acceptance criteria and the smallest complete solution.
4. Implement with strict types, validated JSON boundaries, and clear ownership.
5. Run applicable lint, TypeScript, unit/integration tests, and production build checks.
6. Use real-browser verification from `docs/BROWSER_TESTING.md` for layout, themes, locales, routes, WebGL/fallbacks, motion, accessibility, contact UX, and localized metadata.
7. Inspect screenshots, traces, and errors; fix discovered issues before reporting.
8. Report actual commands/results and remaining limitations. A successful build is not proof of visual quality.

## Project documentation

When present, keep implementation consistent with:

- `docs/DESIGN.md`
- `docs/ARCHITECTURE.md`
- `docs/CONTENT_SCHEMA.md`
- `docs/PLANS.md`
- `docs/PROJECT_STATUS.md`
- `docs/BROWSER_TESTING.md`
- `docs/SKILLS_AUDIT.md`

Do not claim a document exists before it is created. This task does not authorize creating planning documents.

## Permissions and stopping rules

Do not access private credentials unnecessarily, expose secrets, execute unreviewed third-party scripts, delete unrelated files, overwrite existing user changes, commit/push/deploy without approval, send real emails without explicit approval, modify the official Playwright skill, or implement portfolio features when the task is documentation-only.
