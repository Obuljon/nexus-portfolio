---
name: ui-ux-pro-max
description: Shape high-quality portfolio UX across discovery, project exploration, contact conversion, responsive behavior, localization, and interaction states. Use when improving flows, information hierarchy, usability, or responsive interaction; defer visual tokens, WebGL implementation, and server security to specialist skills.
metadata:
  short-description: Product UX and interaction design for the portfolio
---

# UI/UX Pro Max

Own the experience as a usable product, not a sequence of visual tricks. The portfolio should make the person’s capabilities, proof of work, contact links, and contact-form path understandable within seconds while rewarding deeper exploration.

## Specialized instructions

- Define the primary user paths: orient in the hero, understand the value proposition, inspect selected work, learn the process or stack, and send a contact request.
- Give each section one clear job and one dominant action. Keep navigation stable, expose the current location, and make the next useful action obvious.
- Design progressive disclosure for project details: overview first, then outcomes, role, technology, and deeper evidence. Preserve a direct path back to the project list.
- Define a localized theme control with `dark`, `light`, and `system` choices. Persist an explicit choice, let `system` follow the OS preference, label every choice in the active locale, and avoid changing the user’s content position when the theme changes.
- Treat hover as enhancement only. Every important action must work with touch, keyboard, and coarse pointers; use press and focus states where hover is unavailable.
- Specify interaction contracts for loading, empty, error, success, retry, and disabled states. Make contact submission feedback clear without exposing implementation details.
- Plan localization as a UX concern: language switching should preserve the current route/context when practical, and date, punctuation, labels, and reading length must not assume English.
- Model contact actions as owner-editable JSON entries for Telegram, Phone, GitHub, LinkedIn, MAX, and the contact form. Define their labels, URLs or protocol values, order, enabled state, and accessible names; do not render empty or disabled entries.
- Treat the contact form and WALL-E delivery as distinct states. Show success only after the server reports the actual accepted delivery result; show validation, throttling, temporary failure, and permanent failure as different recoverable states.
- Use motion to establish continuity and hierarchy. Every animation should have a trigger, purpose, duration range, interruption behavior, and reduced-motion alternative; hand timeline implementation to `gsap-animation`.
- Make mobile a deliberate task flow: reachable navigation, readable project cards, comfortable tap targets, and a contact form that does not require precision scrolling.

## Implementation rules

- Keep all editable content, labels, translations, contact values, and form messages in typed JSON files so the same UX model renders in `uz`, `ru`, and `en` without hardcoded user-facing text in React components.
- Use semantic landmarks and predictable focus order; coordinate the technical audit with `web-accessibility`.
- Prefer one strong navigation model over hidden gesture-only controls. If a 3D scene carries context, provide an equivalent text/image route.
- Define breakpoints from content failure points, not device names alone. Test long titles, translated labels, and narrow inputs.
- Provide clear error recovery for the contact form: preserve entered values where safe, identify invalid fields, and offer a retry path.
- Keep social/contact links as ordinary semantic links with correct `tel:`, HTTPS, and service-specific URL behavior; do not hide essential contact paths behind the canvas or hover.
- Avoid dark patterns, surprise audio, forced full-screen transitions, and scroll hijacking that prevents normal browsing.

## Common mistakes

- Optimizing for a dramatic first viewport while burying work samples and contact details.
- Making a project card clickable in several ambiguous ways with no visible affordance.
- Replacing navigation or content with a canvas interaction that fails on mobile or assistive technology.
- Showing a spinner without telling the user whether data, email delivery, or an animation is loading.
- Treating language selection as a cosmetic toggle that resets the user’s place.
- Showing a contact icon for an empty, disabled, or malformed JSON entry.
- Announcing a contact submission as sent before the server has confirmed actual delivery.
- Using animation to mask slow content or to delay access to primary information.

## Quality verification checklist

- [ ] A first-time visitor can identify the person, specialty, proof, and contact action quickly.
- [ ] Primary flows work with keyboard, touch, reduced motion, and a narrow viewport.
- [ ] Dark, light, and system theme choices are localized, persistent, and understandable.
- [ ] Every interactive state has a visible and understandable response.
- [ ] Project exploration has clear hierarchy, context, and return paths.
- [ ] Uzbek, Russian, and English content comes from JSON and preserves intent, route context, and layout under longer strings.
- [ ] Telegram, Phone, GitHub, LinkedIn, MAX, and contact-form entries render only when enabled and non-empty.
- [ ] Contact errors are actionable and successful submission is unambiguous.
- [ ] WALL-E/contact status never claims delivery without a server-confirmed result.
- [ ] Motion has documented purpose and an explicit handoff to the animation specialist.
