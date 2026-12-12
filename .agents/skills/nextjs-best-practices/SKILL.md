---
name: nextjs-best-practices
description: Implement and review this portfolio’s Next.js App Router and TypeScript architecture, including server/client boundaries, layouts, metadata, JSON content, route behavior, and build-safe patterns. Use for framework-level changes; defer component ergonomics, visual design, WebGL, and security policy to their specialist skills.
metadata:
  short-description: App Router and TypeScript architecture
---

# Next.js Best Practices

Own framework architecture. Before writing or changing Next.js code, read the relevant version-specific guidance in `node_modules/next/dist/docs/` resolved from this repository, and follow the current package behavior rather than relying on historical Next.js conventions.

## Specialized instructions

- Keep the App Router server-first. Use Server Components for static content and JSON-driven rendering; keep metadata generation in the server-only metadata APIs; add `"use client"` only at the smallest interactive boundary.
- Treat browser APIs, GSAP, React Three Fiber, and event-heavy interactions as client concerns. Do not pull them into layouts, route handlers, or otherwise static modules.
- Keep localization explicit and typed. Resolve only `uz`, `ru`, and `en` from a supported locale model. Store every editable string and translation in owner-managed JSON files, define a predictable missing-key policy, and never hardcode user-facing text in React components.
- Put a small typed data-access layer between presentation and content storage. JSON is the initial source; expose typed reads for localized content, projects, contact entries, 3D asset references, and SEO metadata so a future database, CMS, or admin panel can implement the same interface without rewriting presentation components. Do not add a database or abstraction layers that are not needed now.
- Keep the canonical contact contract typed and JSON-serializable. It should represent `telegram`, `phone`, `github`, `linkedin`, `max`, and `form` entries with an explicit kind, owner-editable value/href or form configuration, localized label key, enabled flag, and stable order; trim and filter disabled/empty entries before rendering. Keep the contact form configuration separate from static contact links.
- Keep localized SEO content typed and JSON-driven: locale-specific title, description, Open Graph values, canonical URL, and alternate/hreflang targets. Validate that required locales are complete before metadata generation.
- Keep localized metadata consistent with the active route and locale: title, description, Open Graph title/description/images, canonical URL, hreflang/alternate URLs, sitemap entries, and the HTML `lang` attribute. Use the installed Next.js metadata APIs and version-specific docs for exact syntax.
- Prefer stable route and layout composition over client-side page shells that reimplement routing. Preserve deep links and refresh behavior for project and contact flows.
- Keep the typed contact model JSON-driven for Telegram, Phone, GitHub, LinkedIn, MAX, and the contact form. Empty or disabled entries must be filtered before rendering.
- Validate all boundary data: route params, search params, JSON content, form payloads, environment variables, and external service responses. Coordinate security-specific policy with `backend-security`.
- Keep secrets and SMTP access in server-only code. Client modules may submit to a controlled endpoint but must never receive credentials or server environment values.
- Use the repository’s TypeScript and lint configuration. Avoid disabling checks or adding compatibility shims without a documented reason.

## Implementation rules

- Inspect the installed Next.js docs and package version before using an API, config key, caching option, or convention that may have changed.
- Prefer typed props and serializable Server-to-Client boundaries; do not pass functions, class instances, or non-serializable Three.js objects across them.
- Keep data fetching and content loading close to the route/layout that owns it, and route it through a narrow content/data-access interface rather than importing JSON files throughout presentation components.
- Treat JSON as manually managed project content: validate its schema at the boundary, preserve locale completeness, and keep future storage adapters behind the same typed interface.
- Make loading, error, and not-found UI intentional and localized. Do not hide build or runtime failures behind an empty shell.
- Generate localized SEO metadata from validated content and verify canonical, alternate/hreflang, Open Graph, sitemap, and HTML language output for each locale.
- Keep route handlers narrow, parse input before side effects, and return explicit status/error shapes.
- Do not modify application files when a task is only asking for skill authoring or validation.

## Common mistakes

- Copying APIs from an older Next.js version without reading the installed local guide.
- Marking an entire page or layout as client-side to support one animated child.
- Reading `window`, `document`, or environment secrets in a Server Component.
- Treating JSON content as untyped arbitrary objects and discovering malformed translations at runtime.
- Hardcoding visible copy, contact values, or SEO strings in a React component instead of owner-managed JSON.
- Coupling project cards or pages directly to a JSON file path so a future CMS/database requires presentation rewrites.
- Adding a client fetch for data already available during server rendering.
- Returning a generic 200 response for invalid contact input or leaking internal errors in route responses.

## Quality verification checklist

- [ ] Relevant installed Next.js documentation was consulted before framework changes.
- [ ] Server/client boundaries are minimal, intentional, and hydration-safe.
- [ ] App Router routes, layouts, loading, error, and not-found states are coherent.
- [ ] Typed JSON content covers `uz`, `ru`, and `en`, and all editable user-facing text is external to React components.
- [ ] Presentation consumes a narrow data-access interface that can later be backed by a CMS/database/admin panel without a rewrite.
- [ ] Localized titles, descriptions, Open Graph, canonical URLs, hreflang/alternates, sitemap entries, and HTML `lang` attributes are generated and verified.
- [ ] Metadata and deep links work for localized and project-specific routes.
- [ ] Telegram, Phone, GitHub, LinkedIn, MAX, and contact-form entries are filtered when empty or disabled.
- [ ] Secrets remain server-only and route inputs are validated before effects.
- [ ] TypeScript, lint, and production build checks pass without suppressed errors.
