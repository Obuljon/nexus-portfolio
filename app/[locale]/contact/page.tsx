import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/contact-form";
import { PageIntro } from "@/components/page-intro";
import { SiteFrame } from "@/components/site-frame";
import { getContactItems, isLocale } from "@/lib/content";
import { sectionMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const t = await getTranslations({ locale: rawLocale, namespace: "pages.contact" });
  return sectionMetadata(rawLocale, "contact", t("title"), t("intro"));
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return null;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);
  const tPage = await getTranslations({ locale, namespace: "pages.contact" });
  const tContact = await getTranslations({ locale, namespace: "contact" });
  const tSocial = await getTranslations({ locale, namespace: "social" });
  const tFooter = await getTranslations({ locale, namespace: "footer" });
  return <SiteFrame closing={tFooter("closing")} rights={tFooter("rights")}><main id="main-content" className="page-shell"><PageIntro index="08" title={tPage("title")} intro={tPage("intro")} /><section className="section-shell contact-grid contact-page-grid"><div><h2>{tContact("direct")}</h2><div className="contact-links">{getContactItems().map((item) => <a className="contact-link" href={item.href} key={item.type} target={item.type === "phone" ? undefined : "_blank"} rel={item.type === "phone" ? undefined : "noreferrer"}>{tSocial(item.type)} <span aria-hidden="true">↗</span></a>)}</div><p className="muted">{tContact("response")}</p></div><div><h2>{tContact("formTitle")}</h2><ContactForm /></div></section></main></SiteFrame>;
}
