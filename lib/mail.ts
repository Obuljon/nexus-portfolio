import nodemailer from "nodemailer";
import { z } from "zod";

const mailEnvSchema = z.object({
  MAIN_GMAIL_ACCOUNT: z.string().trim().email(),
  BOT_GMAIL_ACCOUNT: z.string().trim().email(),
  // Google shows app passwords in groups ("abcd efgh ijkl mnop"); SMTP needs them without spaces.
  BOT_GMAIL_APP_PASSWORD: z.string().transform((value) => value.replace(/\s+/g, "")).pipe(z.string().min(16)),
  SMTP_HOST: z.string().trim().min(1),
  SMTP_PORT: z.coerce.number().int().min(1).max(65535),
  SMTP_SECURE: z.enum(["true", "false"]),
});

export type MailConfig = z.infer<typeof mailEnvSchema> & { secure: boolean };

/** Server-only mail settings; returns null (never throws or logs values) when incomplete. */
export function getMailConfig(env: NodeJS.ProcessEnv = process.env): MailConfig | null {
  const parsed = mailEnvSchema.safeParse(env);
  if (!parsed.success) return null;
  return { ...parsed.data, secure: parsed.data.SMTP_SECURE === "true" };
}

export function createMailTransport(config: MailConfig) {
  return nodemailer.createTransport({
    host: config.SMTP_HOST,
    port: config.SMTP_PORT,
    secure: config.secure,
    requireTLS: !config.secure,
    auth: { user: config.BOT_GMAIL_ACCOUNT, pass: config.BOT_GMAIL_APP_PASSWORD },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

export type ContactMessage = { name: string; email: string; subject: string; message: string; locale?: string };

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character] ?? character);
}

/**
 * WALL-E: formats a validated contact submission into the email sent from the bot
 * account to the fixed owner inbox. Sender and recipient come only from server config;
 * the visitor's address is used solely as Reply-To.
 */
export function composeContactMail(config: MailConfig, input: ContactMessage, receivedAt = new Date()) {
  const received = receivedAt.toISOString().replace("T", " ").slice(0, 16) + " UTC";
  const rows: Array<[string, string]> = [["Name", input.name], ["Email", input.email], ["Subject", input.subject], ["Received", received]];
  if (input.locale) rows.push(["Site language", input.locale]);
  const text = [
    "WALL-E · new message from your portfolio",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    input.message,
    "",
    "— Reply to this email to answer the sender directly.",
  ].join("\n");
  const html = `<div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;color:#151515">
<p style="font:12px monospace;letter-spacing:.1em;color:#5845d8;text-transform:uppercase;margin:0 0 12px">WALL-E · portfolio contact</p>
<h2 style="margin:0 0 16px;font-weight:500">${escapeHtml(input.subject)}</h2>
<table style="border-collapse:collapse;width:100%;font-size:14px;margin-bottom:20px">${rows.map(([label, value]) => `<tr><td style="padding:6px 12px 6px 0;color:#5f5c62;white-space:nowrap;vertical-align:top">${label}</td><td style="padding:6px 0">${escapeHtml(value)}</td></tr>`).join("")}</table>
<div style="padding:16px;border-left:3px solid #5845d8;background:#f4f3ef;white-space:pre-wrap;font-size:15px;line-height:1.55">${escapeHtml(input.message)}</div>
<p style="font-size:12px;color:#5f5c62;margin-top:20px">Reply to this email to answer the sender directly.</p>
</div>`;
  return {
    from: { name: "WALL-E · Portfolio", address: config.BOT_GMAIL_ACCOUNT },
    to: config.MAIN_GMAIL_ACCOUNT,
    replyTo: { name: input.name, address: input.email },
    subject: "Portfolio contact form",
    text,
    html,
  };
}
