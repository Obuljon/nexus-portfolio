import type { Metadata } from "next";
import { getContactItems, getText, profile, seo } from "@/lib/content";
import { locales, type Locale, type SeoPageKey } from "@/lib/types";

const OG_LOCALES: Record<Locale, string> = { en: "en_US", ru: "ru_RU", uz: "uz_UZ" };

export const siteName = profile.name;

/** Absolute URL for a site path, or null while no public siteUrl is configured. */
export function absoluteUrl(path: string): string | null {
  return seo.siteUrl ? `${seo.siteUrl}${path}` : null;
}

/** Path of a localized page; `path` is the locale-independent part ("" for home, "/about", …). */
export function localizedPath(locale: Locale, path = ""): string {
  return `/${locale}${path}`;
}

/** hreflang map for one page across every locale, plus x-default (the default locale). */
export function languageAlternates(path = ""): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((locale) => [locale, localizedPath(locale, path)])),
    "x-default": localizedPath("en", path),
  };
}

type PageMetadataInput = {
  locale: Locale;
  /** Locale-independent path, e.g. "/about" or "/projects/chat-backend"; "" for home. */
  path: string;
  /** Page title without the site name; the layout template appends it. Omit for the home page. */
  title?: string;
  description: string;
  type?: "website" | "article" | "profile";
};

/** Canonical, hreflang, Open Graph and Twitter metadata for one localized page. */
export function pageMetadata({ locale, path, title, description, type = "website" }: PageMetadataInput): Metadata {
  const fullTitle = title ? `${title} · ${siteName}` : getText(seo.title, locale);
  const url = localizedPath(locale, path);
  // Child pages that set openGraph replace the parent's, so the generated card is listed explicitly.
  const image = { url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: `${profile.name} — ${getText(profile.role, locale)}` };
  return {
    ...(title ? { title } : { title: { absolute: fullTitle } }),
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName,
      type,
      locale: OG_LOCALES[locale],
      alternateLocale: locales.filter((item) => item !== locale).map((item) => OG_LOCALES[item]),
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
  };
}

/** Metadata for a static section page, using its owner-written SEO description when present. */
export function sectionMetadata(locale: Locale, page: SeoPageKey, title: string, fallbackDescription: string): Metadata {
  const description = seo.pages[page] ? getText(seo.pages[page], locale) : fallbackDescription;
  return pageMetadata({ locale, path: `/${page}`, title, description, type: page === "about" || page === "resume" ? "profile" : "website" });
}

/** Site-wide metadata shared by every localized page (set in the [locale] layout). */
export function siteMetadata(locale: Locale): Metadata {
  return {
    ...pageMetadata({ locale, path: "", description: getText(seo.description, locale), type: "profile" }),
    metadataBase: seo.siteUrl ? new URL(seo.siteUrl) : undefined,
    title: { default: getText(seo.title, locale), template: `%s · ${siteName}` },
    description: getText(seo.description, locale),
    applicationName: siteName,
    authors: [{ name: profile.name, url: seo.siteUrl ?? undefined }],
    creator: profile.name,
    keywords: seo.keywords,
    formatDetection: { telephone: false, email: false, address: false },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    verification: {
      google: seo.verification.google ?? undefined,
      yandex: seo.verification.yandex ?? undefined,
    },
  };
}

/** schema.org Person + WebSite graph describing the owner, built only from JSON content. */
export function personJsonLd(locale: Locale, knowsAbout: string[], alumniOf: string[]) {
  const url = absoluteUrl(localizedPath(locale));
  const sameAs = getContactItems().filter((item) => item.type === "github" || item.type === "linkedin").map((item) => item.href);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": seo.siteUrl ? `${seo.siteUrl}/#person` : undefined,
        name: profile.name,
        alternateName: seo.alternateNames,
        jobTitle: getText(profile.role, locale),
        description: getText(profile.bio, locale),
        url: url ?? undefined,
        sameAs,
        knowsAbout,
        alumniOf: alumniOf.map((name) => ({ "@type": "EducationalOrganization", name })),
        homeLocation: { "@type": "Place", name: getText(profile.location, locale) },
      },
      {
        "@type": "WebSite",
        "@id": seo.siteUrl ? `${seo.siteUrl}/#website` : undefined,
        name: siteName,
        url: seo.siteUrl ?? undefined,
        inLanguage: locales,
        publisher: seo.siteUrl ? { "@id": `${seo.siteUrl}/#person` } : undefined,
      },
    ],
  };
}
