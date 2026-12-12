import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { ThemeProvider } from "@/components/theme-provider";
import { LocaleDocument } from "@/components/locale-document";
import { routing } from "@/i18n/routing";
import { getLocalePaths, isLocale } from "@/lib/content";
import { siteMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export function generateStaticParams() { return getLocalePaths(); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  return siteMetadata(isLocale(rawLocale) ? rawLocale : routing.defaultLocale);
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  setRequestLocale(locale);
  const messages = (await import(`@/src/locales/${locale}.json`)).default;
  return <ThemeProvider><NextIntlClientProvider locale={locale} messages={messages}><LocaleDocument locale={locale} />{children}</NextIntlClientProvider></ThemeProvider>;
}
