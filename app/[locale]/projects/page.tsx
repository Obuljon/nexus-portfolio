import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageIntro } from "@/components/page-intro";
import { ProjectFilter } from "@/components/project-filter";
import { SiteFrame } from "@/components/site-frame";
import { getVisibleProjects, isLocale } from "@/lib/content";
import { sectionMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const t = await getTranslations({ locale: rawLocale, namespace: "pages.projects" });
  return sectionMetadata(rawLocale, "projects", t("title"), t("intro"));
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return null;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);
  const tPage = await getTranslations({ locale, namespace: "pages.projects" });
  const tProjects = await getTranslations({ locale, namespace: "projects" });
  const tFooter = await getTranslations({ locale, namespace: "footer" });
  return <SiteFrame closing={tFooter("closing")} rights={tFooter("rights")}><main id="main-content" className="page-shell"><PageIntro index="03" title={tPage("title")} intro={tPage("intro")} /><ProjectFilter projects={getVisibleProjects()} locale={locale} allLabel={tProjects("all")} filterLabel={tProjects("filterLabel")} caseStudy={tProjects("caseStudy")} empty={tProjects("empty")} /></main></SiteFrame>;
}
