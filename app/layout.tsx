import type { Metadata } from "next";
import { headers } from "next/headers";
import { isLocale, seo } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  title: seo.title.en,
  description: seo.description.en,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Set by proxy.ts from the URL; falls back to the default locale for non-localized routes.
  const requested = (await headers()).get("x-nexus-locale") ?? "";
  const locale = isLocale(requested) ? requested : "en";
  return (
    <html lang={locale} suppressHydrationWarning data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
