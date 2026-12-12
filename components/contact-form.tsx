"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { contactFormSchema, type ContactFormValues } from "@/lib/validation";

export function ContactForm() {
  const t = useTranslations("form");
  const actions = useTranslations("actions");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "rate">("idle");
  const { register, handleSubmit, reset, getValues, formState: { errors } } = useForm<ContactFormValues>({ resolver: zodResolver(contactFormSchema), defaultValues: { name: "", email: "", subject: "", message: "", website: "" } });
  async function submit(values: ContactFormValues) {
    setStatus("sending");
    // Clear the form as soon as a valid message is submitted; restore it if delivery fails
    // so the visitor can retry without retyping.
    reset();
    const restore = (next: "error" | "rate") => { reset(values); setStatus(next); };
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(values) });
      if (response.status === 429) { restore("rate"); return; }
      if (!response.ok) { restore("error"); return; }
      setStatus("success");
    } catch { restore("error"); }
  }
  // Zod 4 issue codes, surfaced by the resolver as `errors[field].type`.
  const errorText = (code: string | undefined, field: keyof ContactFormValues, empty: boolean) => {
    if (empty) return t("required");
    if (code === "too_big") return t("tooLong");
    if (field === "email") return t("invalidEmail");
    if (code === "too_small" && field === "message") return t("shortMessage");
    return code === "too_small" ? t("required") : t("validationError");
  };
  return <form className="contact-form" onSubmit={handleSubmit(submit)} noValidate>
    <div className="form-grid">
      <label>{t("name")}<input {...register("name")} placeholder={t("namePlaceholder")} autoComplete="name" aria-invalid={Boolean(errors.name)} />{errors.name && <span className="field-error">{errorText(errors.name.type, "name", !getValues("name")?.trim())}</span>}</label>
      <label>{t("email")}<input {...register("email")} type="email" placeholder={t("emailPlaceholder")} autoComplete="email" aria-invalid={Boolean(errors.email)} />{errors.email && <span className="field-error">{errorText(errors.email.type, "email", !getValues("email")?.trim())}</span>}</label>
    </div>
    <label>{t("subject")}<input {...register("subject")} placeholder={t("subjectPlaceholder")} aria-invalid={Boolean(errors.subject)} />{errors.subject && <span className="field-error">{errorText(errors.subject.type, "subject", !getValues("subject")?.trim())}</span>}</label>
    <label>{t("message")}<textarea {...register("message")} placeholder={t("messagePlaceholder")} rows={6} aria-invalid={Boolean(errors.message)} />{errors.message && <span className="field-error">{errorText(errors.message.type, "message", !getValues("message")?.trim())}</span>}</label>
    <label className="honeypot" aria-hidden="true">Website<input {...register("website")} tabIndex={-1} autoComplete="off" /></label>
    <div className="form-actions"><button className="button button--primary" type="submit" disabled={status === "sending"}>{status === "sending" ? t("sending") : actions("send")}</button><span className="form-privacy">{t("privacy")}</span></div>
    <p className={`form-status form-status--${status}`} role="status" aria-live="polite">{status === "success" ? t("success") : status === "rate" ? t("rateLimited") : status === "error" ? t("serverError") : status === "sending" ? t("sending") : ""}</p>
  </form>;
}
