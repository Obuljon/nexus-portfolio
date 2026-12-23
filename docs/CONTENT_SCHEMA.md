# NEXUS Content Schema

The owner edits JSON only. Every locale-bearing field contains complete `en`, `ru`, and `uz` values. React components must not contain translated user-facing copy.

## Files

- `src/data/profile.json`: `name`, localized `role`, `location`, and `bio`.
- `src/data/projects.json`: `slug`, localized `title`/`description`, technologies, optional repository/media, visibility, featured flag, and order.
- `src/data/skills.json`: groups with localized titles and items; `status: "learning"` is optional.
- `src/data/experience.json`: company, period, localized role and description.
- `src/data/education.json`: institution, period, localized title and optional status.
- `src/data/certificates.json`: optional owner-managed records; empty means the section is hidden.
- `src/data/languages.json`: localized language names and levels.
- `src/data/socials.json`: typed `telegram | phone | github | linkedin | max`, nullable URL, and `enabled`.
- `src/data/seo.json`: localized title/description and optional canonical `siteUrl`, and `alternateNames` (other spellings of the name for structured data).
- `src/data/settings.json`: default locale, supported locales, theme modes, motion mode, cursor flag, sound flag, and owner-editable feature flags such as `features.creativeLab`.

## Contact contract

`getContactItems()` filters out disabled entries and empty URLs. This guarantees that unavailable direct channels are not rendered. The contact form is not stored in JSON; its fixed field contract is validated at the server boundary and its labels/messages live in the locale catalogs.

## Localization contract

Supported locales are exactly `en`, `ru`, and `uz`; English is the default. UI messages live in `src/locales/{locale}.json`. Metadata, Open Graph descriptions, canonical/hreflang alternates, sitemap paths, and `<html lang>` are locale-aware. If a future field is added, add all three locale values and its Zod schema together.

## Technology logos

`src/data/tech-icons.json` maps a technology name, written exactly as in `skills.json` items or `projects.json` → `technologies`, to an SVG file name in `public/icons/tech/`, for example `"React 19": "react"`. Names without an entry render with a neutral dot. `npm run validate:content` checks that every mapped file exists.

The SVGs come from Simple Icons v16.40.0 (CC0-1.0). The marks themselves remain trademarks of their owners. Simple Icons has no OpenAI mark, so OpenAI products intentionally have no logo. To add a logo, copy the brand's single-colour SVG into `public/icons/tech/` and add a mapping. Icons are rendered as CSS masks, so the SVG colour is ignored and the logo follows the active theme.
