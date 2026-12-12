import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LabExperiments } from "@/components/lab-experiments";
import { PageIntro } from "@/components/page-intro";
import { SiteFrame } from "@/components/site-frame";
import { isLocale, settings } from "@/lib/content";
import { sectionMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const t = await getTranslations({ locale: rawLocale, namespace: "pages.lab" });
  return sectionMetadata(rawLocale, "lab", t("title"), t("intro"));
}

export default async function LabPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return null;
  if (!settings.features.creativeLab) notFound();
  const locale = rawLocale as Locale;
  setRequestLocale(locale);
  const tPage = await getTranslations({ locale, namespace: "pages.lab" });
  const tLab = await getTranslations({ locale, namespace: "lab" });
  const tFooter = await getTranslations({ locale, namespace: "footer" });
  return <SiteFrame closing={tFooter("closing")} rights={tFooter("rights")}><main id="main-content" className="page-shell"><PageIntro index="06" title={tPage("title")} intro={tPage("intro")} /><section className="section-shell"><LabExperiments liquid={tLab("liquid")} particles={tLab("particles")} magnetic={tLab("magnetic")} /><p className="lab-note">{tLab("note")}</p></section></main></SiteFrame>;
}
