import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/contact-form";
import { CustomCursor } from "@/components/custom-cursor";
import { MotionLayer } from "@/components/motion-layer";
import { ResumeLink } from "@/components/resume-link";
import { JourneyStage } from "@/components/scene/journey-stage";
import type { SceneContent } from "@/components/scene/scene-state";
import { JsonLd } from "@/components/json-ld";
import { SectionHeading } from "@/components/section-heading";
import { SiteHeader } from "@/components/site-header";
import { TechLabel } from "@/components/tech-label";
import { Link } from "@/i18n/navigation";
import { getContactItems, getSelectedProjects, getText, getVisibleProjects, isLocale, profile, skills, experience, education, certificates, languages, settings } from "@/lib/content";
import { personJsonLd } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export default async function PortfolioPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return null;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);
  const tHero = await getTranslations({ locale, namespace: "hero" });
  const tSections = await getTranslations({ locale, namespace: "sections" });
  const tAbout = await getTranslations({ locale, namespace: "about" });
  const tStack = await getTranslations({ locale, namespace: "stack" });
  const tExperience = await getTranslations({ locale, namespace: "experience" });
  const tProjects = await getTranslations({ locale, namespace: "projects" });
  const tEducation = await getTranslations({ locale, namespace: "education" });
  const tCertificates = await getTranslations({ locale, namespace: "certificates" });
  const tContact = await getTranslations({ locale, namespace: "contact" });
  const tSocial = await getTranslations({ locale, namespace: "social" });
  const tActions = await getTranslations({ locale, namespace: "actions" });
  const tFooter = await getTranslations({ locale, namespace: "footer" });
  const tCaseStudy = await getTranslations({ locale, namespace: "caseStudy" });
  const selectedProjects = getSelectedProjects();
  const hasMoreProjects = getVisibleProjects().length > selectedProjects.length;
  const contactItems = getContactItems();
  const sceneContent: SceneContent = {
    skillGroups: skills.map((group) => group.items.length),
    experienceCount: experience.length,
    educationCount: education.length,
    projectArtworks: selectedProjects.map((project) => project.artwork),
  };

  return <>
    <JsonLd data={personJsonLd(locale, skills.filter((group) => group.items.every((item) => item.status !== "learning")).flatMap((group) => group.items.map((item) => item.name)), education.map((item) => item.institution))} />
    <CustomCursor enabled={settings.customCursor} />
    <MotionLayer />
    <JourneyStage content={sceneContent} />
    <SiteHeader />
    <main id="main-content" className="journey">
      <section className="hero section-shell" data-scene-stage="hero" aria-labelledby="hero-title">
        <div className="hero__copy"><p className="eyebrow">{tHero("eyebrow")}</p><h1 id="hero-title">{tHero("title")}</h1><p className="hero__role">{profile.name} · {getText(profile.role, locale)} · {getText(profile.location, locale)}</p><div className="hero__actions"><a className="button button--primary" href="#projects">{tActions("explore")}</a><ResumeLink className="button button--quiet" label={tActions("downloadResume")} /><a className="button button--quiet" href="#contact">{tActions("contact")}</a></div></div>
        <a className="hero__scroll" href="#about"><span aria-hidden="true">↓</span>{tHero("scroll")}</a>
      </section>

      <section id="about" className="section-shell section-block" data-scene-stage="about" aria-labelledby="about-title"><SectionHeading index="01" title={tSections("about")} intro={tAbout("intro")} /><div className="journey-copy about-stack" data-reveal><p className="display-note">{tAbout("principle")}</p><p>{getText(profile.bio, locale)}</p><div className="language-list">{languages.map((item) => <span key={item.name.en}>{getText(item.name, locale)} <small>{getText(item.level, locale)}</small></span>)}</div></div></section>

      <section id="stack" className="section-shell section-block" data-scene-stage="stack" aria-labelledby="stack-title"><SectionHeading index="02" title={tSections("stack")} intro={tStack("intro")} /><div className="stack-grid">{skills.map((group) => <article className="stack-group" key={group.id}><h3>{getText(group.title, locale)}</h3><ul>{group.items.map((item) => <li key={item.name}><TechLabel name={item.name} />{item.status === "learning" && <span>{tStack("learning")}</span>}</li>)}</ul></article>)}</div></section>

      <section id="experience" className="section-shell section-block" data-scene-stage="experience" aria-labelledby="experience-title"><SectionHeading index="03" title={tSections("experience")} intro={tExperience("intro")} /><div className="timeline journey-copy">{experience.map((item) => <article className="timeline-item" key={`${item.company}-${item.period}`} data-reveal><div className="timeline-meta"><span>{item.period}</span><strong>{item.company}</strong></div><div><h3>{getText(item.role, locale)}</h3><p>{getText(item.description, locale)}</p></div></article>)}</div></section>

      <section id="projects" className="section-shell section-block" data-scene-stage="projects" aria-labelledby="projects-title"><SectionHeading index="04" title={tSections("projects")} intro={tProjects("intro")} />{selectedProjects.length ? <ol className="project-reel journey-copy">{selectedProjects.map((project, index) => <li className="project-reel__item" key={project.slug} data-scene-project={index}><span className="project-reel__index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><ul className="tech-row" aria-label={tCaseStudy("technologies")}>{project.technologies.slice(0, 5).map((technology) => <li key={technology}><TechLabel name={technology} /></li>)}</ul><h3>{getText(project.title, locale)}</h3><p>{getText(project.description, locale)}</p><div className="project-reel__links"><Link className="text-link" href={`/projects/${project.slug}`}>{tActions("viewProject")}<span aria-hidden="true"> →</span><span className="sr-only">: {getText(project.title, locale)}</span></Link>{project.repository && <a className="text-link" href={project.repository} target="_blank" rel="noreferrer">GitHub<span aria-hidden="true"> ↗</span><span className="sr-only">: {getText(project.title, locale)}</span></a>}</div></div></li>)}</ol> : <p className="empty-state">{tProjects("empty")}</p>}{hasMoreProjects && <Link className="button button--quiet project-reel__all" href="/projects">{tActions("viewAll")}</Link>}</section>

      <section id="education" className="section-shell section-block" data-scene-stage="education" aria-labelledby="education-title"><SectionHeading index="05" title={tSections("education")} intro={tEducation("intro")} /><div className="education-list journey-copy">{education.map((item) => <article className="education-item" key={`${item.institution}-${item.period}`} data-reveal><span className="eyebrow">{item.period}</span><div><h3>{item.institution}</h3><p>{getText(item.title, locale)}</p>{item.status && <small>{getText(item.status, locale)}</small>}</div></article>)}</div></section>

      {certificates.length > 0 && <section id="certificates" className="section-shell section-block" aria-labelledby="certificates-title"><SectionHeading index="06" title={tSections("certificates")} intro={tCertificates("intro")} /></section>}

      <section id="contact" className="section-shell section-block contact-section" data-scene-stage="contact" aria-labelledby="contact-title"><SectionHeading index="07" title={tSections("contact")} intro={tContact("intro")} /><div className="contact-grid"><div><h3>{tContact("direct")}</h3><div className="contact-links">{contactItems.map((item) => <a className="contact-link" href={item.href} key={item.type} target={item.type === "phone" ? undefined : "_blank"} rel={item.type === "phone" ? undefined : "noreferrer"}>{tSocial(item.type)} <span aria-hidden="true">↗</span></a>)}<ResumeLink className="contact-link" label={tActions("downloadResume")} /></div><p className="muted">{tContact("response")}</p></div><div><h3>{tContact("formTitle")}</h3><ContactForm /></div></div></section>
    </main>
    <footer className="site-footer"><div className="section-shell"><span>{profile.name}</span><p>{tFooter("closing")}</p><small>© {new Date().getFullYear()} · {tFooter("rights")}</small></div></footer>
  </>;
}
