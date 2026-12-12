# NEXUS Implementation Plan

## Completed foundation

- Approved visual direction and content contract documented.
- Dependencies installed from the approved stack; no credentials or application scripts added.
- Typed JSON access layer and locale catalogs created.
- Localized App Router, SEO metadata, sitemap/robots, theme provider, responsive shell, sections, project routes, R3F hero, and contact route implemented.
- Dedicated localized About, Skills, Projects/filter, Experience, Education, Creative Lab, Resume/print, and Contact routes implemented.
- Content validation command and mockable mail transport boundary added.

## Verification sequence

1. Typecheck and lint.
2. Production build.
3. Start the production server with no SMTP credentials and verify the page remains usable.
4. Run project Playwright workflows across locales, themes, breakpoints, WebGL fallback, reduced motion, links, form validation, and mocked email.
5. Review screenshots and fix only evidence-backed visual defects.

## Future extensions

- Add owner-approved certificate and Creative Lab records; empty optional sections stay hidden.
- Add measured GSAP/ScrollTrigger choreography if performance budgets remain green.
- Add an adapter-backed CMS/database only when needed; presentation APIs stay stable.
