import { Link } from "@/i18n/navigation";
import type { Locale, Project } from "@/lib/types";
import { getText } from "@/lib/content";

export function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  return <article className={`project-card project-card--${((project.order - 1) % 4) + 1}`}><div className="project-card__visual" aria-hidden="true"><span>{String(project.order).padStart(2, "0")}</span></div><div className="project-card__body"><span className="eyebrow">{project.technologies.slice(0, 3).join(" · ")}</span><h3>{getText(project.title, locale)}</h3><p>{getText(project.description, locale)}</p><Link className="text-link" href={`/projects/${project.slug}`}>{"→"}<span className="sr-only"> {getText(project.title, locale)}</span></Link></div></article>;
}
