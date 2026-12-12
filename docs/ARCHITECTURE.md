# NEXUS Architecture

## Runtime shape

The portfolio uses the Next.js App Router with a server-first composition. `app/[locale]` owns the localized document, metadata, landing page, About, Skills, Projects, Experience, Education, Creative Lab, Resume, Contact, project case studies, and localized 404. The root page redirects to English unless the `nexus-locale` preference cookie is present. `next-intl` supplies request-scoped messages and navigation, while `next-themes` owns persistent dark, light, and system selection through the `nexus-theme` key.

## Boundaries

- `src/data/*.json` is the owner-editable initial content source.
- `lib/validation.ts` parses that source at startup with Zod.
- `lib/content.ts` is the data-access boundary; presentation components consume typed records rather than importing JSON directly. A future CMS/database adapter can replace this module without rewriting page composition.
- Server components render content, metadata, SEO, and contact-link data.
- Client components are limited to navigation state, theme selection, contact form state, cursor behavior, and WebGL.
- `app/api/contact/route.ts` is the only mail boundary. It validates, rate-limits, escapes, and sends through the mockable `lib/mail.ts` Nodemailer/Gmail SMTP boundary on the server.

## Visual and motion boundaries

CSS tokens implement the visual system and theme art direction. The R3F canvas is decorative and has a CSS fallback; essential copy, navigation, and conversion remain HTML. The current motion system is deliberately minimal and uses native transitions plus R3F idle/pointer motion. GSAP/ScrollTrigger remains an approved extension point for future measured choreography, not a reason to add motion to every section.

## Data flow

```text
owner JSON -> Zod schemas -> lib/content accessors -> server page -> typed UI
                                                \-> metadata / sitemap
form client -> /api/contact -> Zod + limits + honeypot -> SMTP -> fixed recipient
```

## Security posture

Only the route handler reads SMTP variables. The recipient is server-controlled, the sender is the bot account, Reply-To is the validated visitor address, HTML is escaped, and failures return generic responses. Missing configuration returns `503`; the UI must never claim delivery in that state.

## Extension rules

Keep presentation independent from storage. Add schemas and adapter functions before introducing a database or CMS. Do not expose private environment variables through `NEXT_PUBLIC_*`, JSON, metadata, client bundles, or logs.
