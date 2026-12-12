import { NextResponse } from "next/server";
import { composeContactMail, createMailTransport, getMailConfig } from "@/lib/mail";
import { contactFormSchema } from "@/lib/validation";

type RateEntry = { count: number; resetAt: number };
const rateLimit = new Map<string, RateEntry>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

/** Locale of the page the form was sent from, for context in the email only. */
function getSiteLocale(request: Request) {
  try {
    return /^\/(en|ru|uz)(\/|$)/.exec(new URL(request.headers.get("referer") ?? "/", "http://local").pathname)?.[1];
  } catch {
    return undefined;
  }
}

function getClientKey(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

function allowed(key: string) {
  const now = Date.now();
  const current = rateLimit.get(key);
  if (!current || now > current.resetAt) { rateLimit.set(key, { count: 1, resetAt: now + WINDOW_MS }); return true; }
  if (current.count >= MAX_REQUESTS) return false;
  current.count += 1;
  return true;
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) return NextResponse.json({ ok: false }, { status: 415 });
  if (Number(request.headers.get("content-length") ?? 0) > 12000) return NextResponse.json({ ok: false }, { status: 413 });
  if (!allowed(getClientKey(request))) return NextResponse.json({ ok: false }, { status: 429 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  if (parsed.data.website) return NextResponse.json({ ok: false }, { status: 400 });

  const config = getMailConfig();
  if (!config) return NextResponse.json({ ok: false }, { status: 503 });

  const { name, email, subject, message } = parsed.data;
  const locale = getSiteLocale(request);
  const transporter = createMailTransport(config);
  try {
    const info = await transporter.sendMail(composeContactMail(config, { name, email, subject, message, locale }));
    // Success only when the SMTP server accepted the fixed recipient.
    const accepted = (info.accepted as Array<string | { address: string }>).map((value) => (typeof value === "string" ? value : value.address).toLowerCase());
    if (!accepted.includes(config.MAIN_GMAIL_ACCOUNT.toLowerCase()) || info.rejected.length > 0) return NextResponse.json({ ok: false }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    // Opt-in diagnostics: the SMTP error code only (e.g. EAUTH, ETIMEDOUT), never content or credentials.
    if (process.env.NOTIFIER_DEBUG_LOG_CODES === "true") {
      const code = error && typeof error === "object" && "code" in error ? String(error.code) : "UNKNOWN";
      console.warn(`[contact] SMTP delivery failed: ${code}`);
    }
    return NextResponse.json({ ok: false }, { status: 502 });
  } finally {
    transporter.close();
  }
}
