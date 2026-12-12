import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/json-ld";
import { Link } from "@/i18n/navigation";
import { absoluteUrl, localizedPath, pageMetadata } from "@/lib/seo";
import { TechLabel } from "@/components/tech-label";
import { getProject, getText, getVisibleProjects, isLocale, profile } from "@/lib/content";
import type { Locale } from "@/lib/types";

export function generateStaticParams() {
  return ["en", "ru", "uz"].flatMap((locale) => getVisibleProjects().map((project) => ({ locale, slug: project.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({ locale: rawLocale, path: `/projects/${project.slug}`, title: getText(project.title, rawLocale), description: getText(project.description, rawLocale), type: "article" });
}

export default async function ProjectPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const project = getProject(slug);
  if (!project) notFound();
  const locale = rawLocale as Locale;
  setRequestLocale(locale);
  const tActions = await getTranslations({ locale, namespace: "actions" });
  const tCaseStudy = await getTranslations({ locale, namespace: "caseStudy" });
  const projects = getVisibleProjects();
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const previous = currentIndex > 0 ? projects[currentIndex - 1] : undefined;
  const next = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : undefined;
  const related = projects.filter((item) => item.slug !== project.slug).slice(0, 3);
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": project.repository ? "SoftwareSourceCode" : "CreativeWork",
    name: getText(project.title, locale),
    description: getText(project.description, locale),
    url: absoluteUrl(localizedPath(locale, `/projects/${project.slug}`)) ?? undefined,
    inLanguage: locale,
    keywords: project.technologies.join(", "),
    codeRepository: project.repository ?? undefined,
    author: { "@type": "Person", name: profile.name, url: absoluteUrl(localizedPath(locale)) ?? undefined },
  };
  return <main id="main-content" className="case-study section-shell"><JsonLd data={projectJsonLd} /><Link className="text-link" href="/projects">← {tActions("back")}</Link><div className="case-study__hero"><p className="eyebrow">{project.technologies.join(" · ")}</p><h1>{getText(project.title, locale)}</h1><p>{getText(project.description, locale)}</p></div><div className="case-study__body"><div className="case-study__visual" aria-hidden="true"><span>{String(project.order).padStart(2, "0")}</span></div><div><h2>{tCaseStudy("overview")}</h2><p>{getText(project.description, locale)}</p>{project.highlights.length > 0 && <><h2>{tCaseStudy("highlights")}</h2><ul className="highlight-list">{project.highlights.map((item) => <li key={item.en}>{getText(item, locale)}</li>)}</ul></>}<h2>{tCaseStudy("technologies")}</h2><ul className="tech-list">{project.technologies.map((technology) => <li key={technology}><TechLabel name={technology} /></li>)}</ul>{project.repository && <a className="button button--primary" href={project.repository} target="_blank" rel="noreferrer">{tActions("repository")} ↗</a>}</div></div><nav className="case-study__pager" aria-label={tCaseStudy("related")}><div>{previous && <Link className="text-link" href={`/projects/${previous.slug}`}>← {tCaseStudy("previous")}<strong>{getText(previous.title, locale)}</strong></Link>}</div><div>{next && <Link className="text-link" href={`/projects/${next.slug}`}>{tCaseStudy("next")} →<strong>{getText(next.title, locale)}</strong></Link>}</div></nav>{related.length > 0 && <section className="related-projects"><h2>{tCaseStudy("related")}</h2><div className="related-projects__list">{related.map((item) => <Link key={item.slug} href={`/projects/${item.slug}`}><span>{String(item.order).padStart(2, "0")}</span>{getText(item.title, locale)}<b aria-hidden="true">↗</b></Link>)}</div></section>}</main>;
}
