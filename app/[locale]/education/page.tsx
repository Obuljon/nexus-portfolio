import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageIntro } from "@/components/page-intro";
import { SiteFrame } from "@/components/site-frame";
import { certificates, education, getText, isLocale } from "@/lib/content";
import { sectionMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const t = await getTranslations({ locale: rawLocale, namespace: "pages.education" });
  return sectionMetadata(rawLocale, "education", t("title"), t("intro"));
}

export default async function EducationPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return null;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);
  const tPage = await getTranslations({ locale, namespace: "pages.education" });
  const tSections = await getTranslations({ locale, namespace: "sections" });
  const tCertificates = await getTranslations({ locale, namespace: "certificates" });
  const tFooter = await getTranslations({ locale, namespace: "footer" });
  return <SiteFrame closing={tFooter("closing")} rights={tFooter("rights")}><main id="main-content" className="page-shell"><PageIntro index="05" title={tPage("title")} intro={tPage("intro")} /><section className="section-shell education-list education-list--page">{education.map((item) => <article className="education-item" key={`${item.institution}-${item.period}`}><span className="eyebrow">{item.period}</span><div><h2>{item.institution}</h2><p>{getText(item.title, locale)}</p>{item.status && <small>{getText(item.status, locale)}</small>}</div></article>)}</section>{certificates.length > 0 && <section className="section-shell section-block"><PageIntro index="06" title={tSections("certificates")} intro={tCertificates("intro")} /></section>}</main></SiteFrame>;
}
