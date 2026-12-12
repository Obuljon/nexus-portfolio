import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageIntro } from "@/components/page-intro";
import { SiteFrame } from "@/components/site-frame";
import { getText, isLocale, languages, profile, skills, experience } from "@/lib/content";
import { sectionMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const t = await getTranslations({ locale: rawLocale, namespace: "pages.about" });
  return sectionMetadata(rawLocale, "about", t("title"), t("intro"));
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return null;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);
  const tPage = await getTranslations({ locale, namespace: "pages.about" });
  const tAbout = await getTranslations({ locale, namespace: "about" });
  const tResume = await getTranslations({ locale, namespace: "resume" });
  const tStack = await getTranslations({ locale, namespace: "stack" });
  const tFooter = await getTranslations({ locale, namespace: "footer" });
  const learningGroups = skills.filter((group) => group.items.some((item) => item.status === "learning"));
  return <SiteFrame closing={tFooter("closing")} rights={tFooter("rights")}><main id="main-content" className="page-shell"><PageIntro index="01" title={tPage("title")} intro={tPage("intro")} /><section className="section-shell editorial-grid"><div><p className="display-note">{tAbout("principle")}</p><p className="muted">{getText(profile.role, locale)} · {getText(profile.location, locale)}</p></div><div className="long-copy"><h2>{tResume("summary")}</h2><p>{getText(profile.bio, locale)}</p><h2>{tStack("learning")}</h2>{learningGroups.map((group) => <div className="learning-block" key={group.id}><h3>{getText(group.title, locale)}</h3><p>{group.items.map((item) => item.name).join(" · ")}</p></div>)}</div></section><section className="section-shell content-strip"><div><h2>{tResume("experience")}</h2>{experience.map((item) => <p key={`${item.company}-${item.period}`}><strong>{item.company}</strong><br />{getText(item.role, locale)} · {item.period}</p>)}</div><div><h2>{tResume("languages")}</h2>{languages.map((item) => <p key={item.name.en}><strong>{getText(item.name, locale)}</strong><br />{getText(item.level, locale)}</p>)}</div></section></main></SiteFrame>;
}
