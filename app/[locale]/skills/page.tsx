import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageIntro } from "@/components/page-intro";
import { SiteFrame } from "@/components/site-frame";
import { TechLabel } from "@/components/tech-label";
import { getText, isLocale, skills } from "@/lib/content";
import { sectionMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const t = await getTranslations({ locale: rawLocale, namespace: "pages.skills" });
  return sectionMetadata(rawLocale, "skills", t("title"), t("intro"));
}

export default async function SkillsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return null;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);
  const tPage = await getTranslations({ locale, namespace: "pages.skills" });
  const tStatus = await getTranslations({ locale, namespace: "proficiency" });
  const tFooter = await getTranslations({ locale, namespace: "footer" });
  return <SiteFrame closing={tFooter("closing")} rights={tFooter("rights")}><main id="main-content" className="page-shell"><PageIntro index="02" title={tPage("title")} intro={tPage("intro")} /><section className="section-shell skills-layout"><div className="skill-orbit" aria-hidden="true"><span /><span /><span /><span /></div><div className="skill-groups" aria-label={tPage("intro")}>{skills.map((group) => <article className="skill-group" key={group.id}><div className="skill-group__heading"><span className="eyebrow">{group.id}</span><h2>{getText(group.title, locale)}</h2></div><ul>{group.items.map((item) => <li key={item.name}><TechLabel name={item.name} /><small>{item.status === "learning" ? tStatus("learning") : tStatus("unspecified")}</small></li>)}</ul></article>)}</div></section></main></SiteFrame>;
}
