import type { MetadataRoute } from "next";
import { getVisibleProjects, seo, settings } from "@/lib/content";
import { languageAlternates } from "@/lib/seo";
import { locales } from "@/lib/types";

/** One entry per localized page, each listing its hreflang alternates. Empty until siteUrl is set. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = seo.siteUrl;
  if (!base) return [];
  const pages: Array<{ path: string; priority: number }> = [
    { path: "", priority: 1 },
    { path: "/projects", priority: 0.9 },
    ...["about", "skills", "experience", "resume", "contact", "education"].map((page) => ({ path: `/${page}`, priority: 0.7 })),
    ...(settings.features.creativeLab ? [{ path: "/lab", priority: 0.4 }] : []),
    ...getVisibleProjects().map((project) => ({ path: `/projects/${project.slug}`, priority: 0.8 })),
  ];
  const absolute = (alternates: Record<string, string>) => Object.fromEntries(Object.entries(alternates).filter(([key]) => key !== "x-default").map(([key, value]) => [key, `${base}${value}`]));
  return pages.flatMap(({ path, priority }) => locales.map((locale) => ({
    url: `${base}/${locale}${path}`,
    changeFrequency: "monthly" as const,
    priority,
    alternates: { languages: absolute(languageAlternates(path)) },
  })));
}
