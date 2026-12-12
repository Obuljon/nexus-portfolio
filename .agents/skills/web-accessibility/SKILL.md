---
name: web-accessibility
description: Audit and implement accessible portfolio experiences across semantic HTML, keyboard navigation, focus, contrast, motion, canvas fallbacks, forms, localization, and responsive layouts. Use for accessibility work or reviews; defer visual art direction, animation implementation, and server-side security mechanics to specialist skills.
metadata:
  short-description: WCAG-minded accessibility for the portfolio
---

# Web Accessibility

Own inclusive access to the same portfolio content and actions. Accessibility is a release requirement for the cinematic layer, not a post-processing pass after the visual design is finished.

## Specialized instructions

- Use semantic landmarks, one meaningful page heading hierarchy, native links/buttons/forms, correctly associated labels, and descriptive names for icon-only controls.
- Make every action keyboard reachable with a logical order, visible `:focus-visible` state, no keyboard trap, and no interaction that requires hover, drag, precise pointer movement, or a specific animation frame.
- Maintain WCAG AA contrast for text, controls, focus indicators, and meaningful graphics in dark, light, and system-resolved themes. Do not use color alone to communicate state.
- Treat the 3D canvas as decorative unless it has a complete accessible interaction model. Provide equivalent DOM content and a useful static fallback; announce meaningful status changes without noisy live regions.
- Honor `prefers-reduced-motion`, allow the product motion setting to reduce non-essential movement, and never flash content or force a user through a motion sequence.
- Make contact fields robust: labels, autocomplete/input modes, localized errors tied to fields, summary for multiple errors, server-error recovery, and success confirmation that assistive technology can perceive.
- Give Telegram, Phone, GitHub, LinkedIn, and MAX links accessible, localized names and correct protocol semantics (`tel:` for phone and safe HTTPS/service URLs for web links). Do not render entries that are empty or disabled.
- Keep translated content understandable: HTML language metadata changes with locale, focus is preserved when language changes where reasonable, and no localized string is truncated or hidden behind clipping. User-facing strings must come from JSON, not React literals.
- Model WALL-E/contact delivery status as perceivable asynchronous states. Announce validation, throttling, failure, and server-confirmed success without exposing SMTP details or claiming delivery that the server did not confirm.
- Use automated checks as a floor, then manually test keyboard, screen reader landmarks, zoom/reflow, contrast, reduced motion, and touch target behavior.

## Implementation rules

- Prefer semantic HTML over ARIA. Add ARIA only when native semantics cannot express the actual widget behavior.
- Do not remove outlines without replacing them with an equally visible, theme-safe focus indicator.
- Manage focus deliberately for dialogs, menus, route transitions, and form errors; return focus to a sensible trigger when an overlay closes.
- Ensure headings, links, buttons, and status messages remain understandable without animation, imagery, or hover.
- Test the resolved result of `system` theme preference as well as explicit dark and light selections; theme initialization must not remove focus or create an inaccessible flash.
- Keep error text specific and actionable, but do not expose SMTP credentials, internal stack traces, or sensitive server details.
- Coordinate motion mechanics with `gsap-animation`, DOM/canvas fallbacks with `threejs-expert`, and contrast tokens with `frontend-design`.

## Common mistakes

- Adding `role="button"` to a `div` instead of using a real button.
- Hiding all focus rings because they clash with the visual design.
- Putting the only project title, navigation cue, or form status inside WebGL or an animated layer.
- Rendering icon-only or empty contact entries without localized accessible names.
- Using `aria-label` that replaces visible, translated text with a vague label such as “click here.”
- Automatically moving focus or changing route while the user is reading.
- Announcing a WALL-E/email submission as successful before server-confirmed delivery.
- Passing automated audits while zoom, keyboard, reduced motion, or error recovery still fails.

## Quality verification checklist

- [ ] Landmarks, headings, names, labels, and reading order make sense without styling.
- [ ] Keyboard users can reach, operate, and leave every interactive feature.
- [ ] Focus indicators and contrast pass in dark, light, and system-resolved themes.
- [ ] Theme persistence and hydration-safe initialization do not cause focus loss or inaccessible flashes.
- [ ] 3D and animation have equivalent content and reduced-motion behavior.
- [ ] Telegram, Phone, GitHub, LinkedIn, and MAX links have correct semantics, localized names, and no empty/disabled renderings.
- [ ] Contact validation, server errors, throttling, server-confirmed success, and focus recovery are perceivable.
- [ ] Locale changes update HTML language semantics and do not clip translated content sourced from JSON.
- [ ] Manual checks cover keyboard, screen reader, zoom/reflow, touch, and automated rules.
