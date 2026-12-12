// Checks that the bot Gmail account can authenticate over SMTP. Sends NO email.
// Usage: npm run mail:verify   (reads .env.local; prints no secrets)
import nodemailer from "nodemailer";

const required = ["MAIN_GMAIL_ACCOUNT", "BOT_GMAIL_ACCOUNT", "BOT_GMAIL_APP_PASSWORD", "SMTP_HOST", "SMTP_PORT", "SMTP_SECURE"];
const missing = required.filter((key) => !process.env[key]?.trim());
if (missing.length) {
  console.error(`Missing in .env.local: ${missing.join(", ")}`);
  process.exit(1);
}
const password = process.env.BOT_GMAIL_APP_PASSWORD.replace(/\s+/g, "");
if (password.length !== 16) console.warn("Warning: a Google app password is normally 16 characters (spaces are ignored).");
const secure = process.env.SMTP_SECURE === "true";
const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure,
  requireTLS: !secure,
  auth: { user: process.env.BOT_GMAIL_ACCOUNT.trim(), pass: password },
  connectionTimeout: 10_000,
  greetingTimeout: 10_000,
  socketTimeout: 15_000,
});
try {
  await transport.verify();
  console.log("SMTP OK: the bot account authenticated successfully. No email was sent.");
} catch (error) {
  const code = error && typeof error === "object" && "code" in error ? error.code : "UNKNOWN";
  const hint = code === "EAUTH" ? " (check BOT_GMAIL_ACCOUNT and the app password; 2-Step Verification must be on)" : "";
  console.error(`SMTP failed: ${code}${hint}`);
  process.exitCode = 1;
} finally {
  transport.close();
}
