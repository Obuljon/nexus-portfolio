import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageIntro } from "@/components/page-intro";
import { SiteFrame } from "@/components/site-frame";
import { experience, getText, isLocale } from "@/lib/content";
import { sectionMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const t = await getTranslations({ locale: rawLocale, namespace: "pages.experience" });
  return sectionMetadata(rawLocale, "experience", t("title"), t("intro"));
}

export default async function ExperiencePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return null;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);
  const tPage = await getTranslations({ locale, namespace: "pages.experience" });
  const tFooter = await getTranslations({ locale, namespace: "footer" });
  return <SiteFrame closing={tFooter("closing")} rights={tFooter("rights")}><main id="main-content" className="page-shell"><PageIntro index="04" title={tPage("title")} intro={tPage("intro")} /><section className="section-shell timeline timeline--page">{experience.map((item) => <article className="timeline-item" key={`${item.company}-${item.period}`}><div className="timeline-meta"><span>{item.period}</span><strong>{item.company}</strong></div><div><h2>{getText(item.role, locale)}</h2><p>{getText(item.description, locale)}</p></div></article>)}</section></main></SiteFrame>;
}
