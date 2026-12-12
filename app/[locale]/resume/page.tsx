import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PrintButton } from "@/components/print-button";
import { ResumeLink } from "@/components/resume-link";
import { PageIntro } from "@/components/page-intro";
import { SiteFrame } from "@/components/site-frame";
import { education, experience, getContactItems, getSelectedProjects, getText, isLocale, languages, profile, skills } from "@/lib/content";
import { sectionMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const t = await getTranslations({ locale: rawLocale, namespace: "pages.resume" });
  return sectionMetadata(rawLocale, "resume", t("title"), t("intro"));
}

export default async function ResumePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return null;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);
  const tPage = await getTranslations({ locale, namespace: "pages.resume" });
  const tResume = await getTranslations({ locale, namespace: "resume" });
  const tSocial = await getTranslations({ locale, namespace: "social" });
  const tActions = await getTranslations({ locale, namespace: "actions" });
  const tFooter = await getTranslations({ locale, namespace: "footer" });
  const contactItems = getContactItems();
  return <SiteFrame closing={tFooter("closing")} rights={tFooter("rights")}><main id="main-content" className="page-shell resume-page"><PageIntro index="07" title={tPage("title")} intro={tPage("intro")} /><div className="section-shell resume-toolbar"><ResumeLink className="button button--primary" label={tActions("downloadResume")} /><PrintButton label={tActions("print")} /><span className="muted">{tResume("printHint")}</span></div><article className="section-shell resume-sheet"><header className="resume-header"><div><p className="eyebrow">{getText(profile.role, locale)}</p><h1>{profile.name}</h1><p>{getText(profile.location, locale)}</p></div><div className="resume-links">{contactItems.map((item) => <a href={item.href} key={item.type}>{tSocial(item.type)}</a>)}</div></header><section><h2>{tResume("summary")}</h2><p>{getText(profile.bio, locale)}</p></section><section><h2>{tResume("skills")}</h2><div className="resume-skill-list">{skills.flatMap((group) => group.items.map((item) => item.name)).map((item) => <span key={item}>{item}</span>)}</div></section><section><h2>{tResume("experience")}</h2>{experience.map((item) => <div className="resume-entry" key={`${item.company}-${item.period}`}><div><strong>{item.company}</strong><span>{item.period}</span></div><h3>{getText(item.role, locale)}</h3><p>{getText(item.description, locale)}</p></div>)}</section><section><h2>{tResume("education")}</h2>{education.map((item) => <div className="resume-entry" key={`${item.institution}-${item.period}`}><div><strong>{item.institution}</strong><span>{item.period}</span></div><p>{getText(item.title, locale)}</p></div>)}</section><section><h2>{tResume("projects")}</h2>{getSelectedProjects().map((project) => <div className="resume-entry" key={project.slug}><div><strong>{getText(project.title, locale)}</strong><span>{project.technologies.slice(0, 4).join(" · ")}</span></div><p>{getText(project.description, locale)}</p></div>)}</section><section><h2>{tResume("languages")}</h2>{languages.map((item) => <p key={item.name.en}><strong>{getText(item.name, locale)}</strong> · {getText(item.level, locale)}</p>)}</section></article></main></SiteFrame>;
}
