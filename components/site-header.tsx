"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile, settings } from "@/lib/content";
import { locales, type Locale } from "@/lib/types";

const navItems = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "skills", href: "/skills" },
  { key: "projects", href: "/projects" },
  { key: "experience", href: "/experience" },
  { key: "education", href: "/education" },
  { key: "lab", href: "/lab" },
  { key: "resume", href: "/resume" },
  { key: "contact", href: "/contact" },
] as const;

export function SiteHeader() {
  const t = useTranslations("nav");
  const localeT = useTranslations("locale");
  const actionsT = useTranslations("actions");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKeyDown); };
  }, [open]);
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">{t("skip")}</a>
      <div className="site-header__inner">
        <Link className="wordmark" href="/" aria-label={profile.name}>{profile.name}</Link>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen((value) => !value)}>
          <span className="sr-only">{open ? t("close") : t("menu")}</span><span aria-hidden="true">{open ? "×" : "＝"}</span>
        </button>
        <nav id="site-navigation" className={`site-nav${open ? " is-open" : ""}`} aria-label={t("menu")}>
          {navItems.filter((item) => item.key !== "lab" || settings.features.creativeLab).map((item) => <Link key={item.key} className={pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href)) ? "is-active" : ""} href={item.href} onClick={() => setOpen(false)}>{t(item.key)}</Link>)}
          <label className="control-label">
            <span className="sr-only">{localeT("label")}</span>
            <select aria-label={localeT("label")} value={locale} onChange={(event) => { const nextLocale = event.target.value as Locale; document.cookie = `nexus-locale=${nextLocale}; max-age=31536000; path=/; samesite=lax`; router.push(pathname, { locale: nextLocale }); }}>
              {locales.map((item) => <option key={item} value={item}>{item.toUpperCase()}</option>)}
            </select>
          </label>
          {profile.resumeFile && <a className="header-resume" href={profile.resumeFile} download type="application/pdf" aria-label={`${actionsT("downloadResume")} (PDF)`}>PDF <span aria-hidden="true">↓</span></a>}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
