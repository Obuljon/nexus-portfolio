---
name: react-best-practices
description: Design and review maintainable React component architecture for the portfolio, including composition, hooks, state ownership, memoization, effects, and typed interfaces. Use for component-level changes; defer App Router conventions, visual art direction, WebGL, and cross-site performance budgets to specialist skills.
metadata:
  short-description: React component and state architecture
---

# React Best Practices

Own component correctness and composability. Build a small set of purposeful primitives and feature components that can support persistent dark/light/system themes, three locales, typed JSON content, 3D enhancement, and cinematic motion without prop sprawl or hidden coupling.

## Specialized instructions

- Keep components focused on one responsibility and compose behavior through children, slots, context, or well-typed feature props instead of boolean-prop explosions.
- Keep state at the lowest common owner. Separate durable UI state (theme, locale, open panel) from transient frame/animation state and derived values.
- Define explicit provider ownership: a Theme provider owns `dark | light | system`, persistence, hydration-safe initialization, and OS preference changes; a Locale provider owns `uz | ru | en`; a motion preference boundary owns reduced-motion state. Avoid duplicating these concerns in page components.
- Prefer pure rendering from typed props and JSON content. Keep formatting, locale selection, and validation in explicit utilities rather than scattered inline conditionals.
- Treat typed JSON content and contact models as props from the data-access layer, not as file reads inside presentational components. Never hardcode user-facing headings, labels, placeholders, SEO copy, translations, or contact values in React components.
- Model contacts as a discriminated, owner-editable set for Telegram, Phone, GitHub, LinkedIn, MAX, and the contact form. Filter entries that are empty or disabled before mapping them to UI.
- Use effects only to synchronize with an external system: DOM APIs, media queries, GSAP, WebGL, or subscriptions. Every effect needs an ownership and cleanup story.
- Stabilize callbacks and memoize values only when identity affects a child, subscription, or expensive computation; do not add memoization by reflex.
- Use controlled components for form fields when validation, localization, and error recovery require the current values to be explicit.
- Keep animation refs, Three.js refs, and DOM refs out of serializable content/state models. Coordinate them through narrow client adapters.
- Design components for translated copy and theme changes without relying on mount-time-only measurements or stale closures.
- Keep contact submission state explicit: idle, validating, submitting, sent, throttled, failed, and retryable are distinct states. Render `sent` only from a server-confirmed result, never from a client timeout or optimistic assumption.

## Implementation rules

- Use TypeScript types that describe real invariants; avoid `any`, type assertions used to silence uncertainty, and optional props that create ambiguous states.
- Prefer stable keys from content identity. Never use array indexes for reorderable project lists or localized collections.
- Do not mutate props, context values, JSON data, or shared arrays. Create new values at the boundary that owns the change.
- Keep event handlers semantic and close to the interactive element. Preserve native button, link, input, and form behavior.
- Use `useReducer` or a small state machine when a feature has multiple related states such as contact submission; do not encode a state machine as unrelated booleans.
- Do not initialize the theme from `window` during render. Use a hydration-safe server/client handoff, then subscribe to system preference changes only when the selected mode is `system`.
- Let `nextjs-best-practices` own server/client architecture and `web-performance` own page-level budgets; report cross-boundary concerns instead of duplicating their rules.

## Common mistakes

- One mega-component that owns layout, locale, theme, animation, WebGL, and form submission.
- Boolean combinations that permit impossible states such as `isLoading && isSuccess`.
- Effects that mirror props into state, run on every render, or omit cleanup for listeners and animations.
- Stale closures in event handlers, timers, subscriptions, or locale/theme callbacks.
- Reading theme or locale from browser storage during the first server render and producing a hydration mismatch or theme flash.
- Passing large content objects and unstable inline callbacks through every component level.
- Treating an empty contact entry as a renderable link or claiming a form was sent before the server acknowledged delivery.
- Replacing native controls with clickable `div`s and then reconstructing keyboard behavior incompletely.

## Quality verification checklist

- [ ] Component boundaries match responsibilities and feature ownership is obvious.
- [ ] State has one clear owner and impossible states are prevented by types or a reducer.
- [ ] Theme, locale, and motion providers support persistent `dark`, `light`, `system`, `uz`, `ru`, and `en` states without hydration warnings.
- [ ] Effects synchronize with external systems and clean up correctly.
- [ ] Props, keys, refs, content models, SEO models, and contact models are typed without avoidable escape hatches.
- [ ] All editable copy and translations come from JSON/data-access props, not component literals.
- [ ] Empty or disabled Telegram, Phone, GitHub, LinkedIn, MAX, and form entries are not rendered.
- [ ] Contact submission state cannot show a fabricated delivery success.
- [ ] Theme and locale changes do not create stale or mount-only assumptions.
- [ ] Native interactive semantics are preserved.
- [ ] Memoization and rerender choices are justified by identity or measurable cost.
