---
name: backend-security
description: Secure the NEXUS server-side contact flow and WALL-E Gmail SMTP email bot with Next.js Route Handlers, Nodemailer, validation, abuse resistance, secrets, safe errors, and privacy-safe logging. Use for route handlers, mail integration, environment configuration, or security reviews; defer UI, animation, and WebGL concerns to specialist skills.
metadata:
  short-description: Secure contact delivery and server boundaries
---

# Backend Security

Own the trust boundary behind the portfolio. The Gmail SMTP contact integration and WALL-E email bot must deliver useful messages without becoming an open relay, credential leak, spam target, false-success source, or source of sensitive logs.

## Specialized instructions

- Use a narrow Next.js Route Handler as the public boundary and Nodemailer as the server-side transport to Gmail SMTP. Keep request parsing, validation, anti-spam checks, mail construction, transport, and response mapping in explicit server-only layers without adding a database or unnecessary abstraction.
- Validate these server-only environment variables: `MAIN_GMAIL_ACCOUNT`, `BOT_GMAIL_ACCOUNT`, `BOT_GMAIL_APP_PASSWORD`, `SMTP_HOST`, `SMTP_PORT`, and `SMTP_SECURE`. `MAIN_GMAIL_ACCOUNT` is the fixed recipient; `BOT_GMAIL_ACCOUNT` is the controlled sender/authenticated account; SMTP host, numeric port, and secure mode are validated configuration. Never put any of them in JSON, `NEXT_PUBLIC_*`, client code, browser responses, or logs.
- Parse the request once, enforce a body-size limit, validate and normalize every field, reject unknown or suspicious input where appropriate, and apply explicit input length restrictions for name, email, subject, and message.
- Validate email syntax conservatively, normalize line endings, and prevent header injection. Use fixed server-controlled sender and recipient values; use a validated user email only as `Reply-To`. Do not accept arbitrary recipients, sender addresses, SMTP options, or raw user-controlled mail headers.
- Escape user content for any HTML representation and maintain a safe plain-text body. Prefer a fixed or tightly controlled subject format so user input cannot become an unsafe header.
- Add layered abuse resistance appropriate to the deployment: origin/CSRF checks where cookies are involved, honeypot or timing signals, per-IP or per-route rate limiting, bounded SMTP connect/command timeouts, and anti-spam heuristics. Client checks are never the security control.
- Treat WALL-E as a controlled server-side email bot/formatter, not an open-ended forwarder. It may transform a validated contact submission into a fixed-format message for the fixed recipient; it must not select recipients, expose credentials, execute user instructions, or send arbitrary content to arbitrary addresses.
- Return generic, actionable client errors with stable status codes. Log only a correlation ID and safe operational details; never log raw message content, credentials, app passwords, full personal data, provider responses, or stack traces.
- Report delivery success only after Nodemailer resolves a successful `sendMail` operation. A timeout, exception, rejected transport, or unknown outcome is not success; do not fabricate a sent result from client optimism or a queued UI state.
- Make retry and duplicate-send behavior explicit. Distinguish validation failure, throttling, temporary SMTP failure, and server failure without exposing provider internals.
- Keep privacy minimal: collect only what contact requires, document retention expectations in the UI or policy, and do not add analytics or tracking to the form without clear scope.

## Implementation rules

- Use the project’s existing Next.js server facilities, the reviewed Nodemailer dependency, and no unreviewed third-party scripts or mail clients.
- Validate environment variables and configuration with a schema. Fail closed when any required SMTP configuration is missing or malformed; do not provide credential fallbacks in JSON or client code.
- Escape or encode content for the chosen mail format. Set a safe plain-text baseline; if HTML mail is needed, generate it from controlled templates and never inject raw HTML from the user.
- Set security headers and transport behavior at the appropriate server boundary, and ensure production secrets are supplied through the deployment secret manager. `SMTP_SECURE` must agree with the chosen transport mode and `SMTP_PORT` must be bounded and numeric.
- Keep rate limiting behind a small deployment-neutral interface so a future shared store can replace the initial mechanism without rewriting the Route Handler. Do not pretend an in-memory limiter is a distributed production guarantee.
- Keep the mail service boundary independent from the content source. JSON content, a future database, CMS, or admin panel may provide editable presentation data, but none may provide SMTP credentials or override the fixed recipient policy.
- Keep error responses localized at the UI layer while server logs remain structured and language-neutral.
- Coordinate field labels and recovery UX with `web-accessibility` and route boundaries with `nextjs-best-practices`; do not duplicate frontend validation as a security control.

## Common mistakes

- Putting an SMTP password in `NEXT_PUBLIC_*`, a client component, a JSON file, or a browser network response.
- Accepting a user-controlled `to`, `from`, or arbitrary mail header.
- Trusting client-side validation, hidden fields, or a honeypot as the only abuse control.
- Treating `MAIN_GMAIL_ACCOUNT` or the bot account as client-editable content, or storing any SMTP variable in JSON.
- Logging the entire request body, email address, SMTP error, or stack trace in a public platform log.
- Returning “email sent” before Nodemailer confirms delivery, or treating every failure as a successful 200 response.
- Adding a mail dependency or script without reviewing its maintenance, permissions, and bundle/server impact.

## Quality verification checklist

- [ ] `MAIN_GMAIL_ACCOUNT`, `BOT_GMAIL_ACCOUNT`, `BOT_GMAIL_APP_PASSWORD`, `SMTP_HOST`, `SMTP_PORT`, and `SMTP_SECURE` are validated, server-only, and absent from client output, JSON, and logs.
- [ ] A Next.js Route Handler and Nodemailer transport validate method, content type, size, fields, lengths, and unknown input server-side.
- [ ] Fixed recipient/sender policy, validated Reply-To, HTML escaping, and header-injection protections are enforced.
- [ ] WALL-E cannot select recipients, expose secrets, execute user instructions, or forward arbitrary content.
- [ ] Rate limiting, anti-spam controls, timeouts, and retry behavior are defined behind deployment-neutral boundaries.
- [ ] Errors are stable and safe; logs use correlation IDs and exclude sensitive content.
- [ ] Missing configuration fails closed and does not expose provider details.
- [ ] Success is returned only after confirmed Nodemailer delivery; unknown or failed outcomes are never reported as sent.
- [ ] Security tests cover malformed/oversized input, injection attempts, throttling, anti-spam signals, missing configuration, and SMTP failure.
