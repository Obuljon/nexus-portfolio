"use client";

import { useMemo, useState } from "react";
import { Link } from "@/i18n/navigation";
import type { Locale, Project } from "@/lib/types";

export function ProjectFilter({ projects, locale, allLabel, filterLabel, caseStudy, empty }: { projects: Project[]; locale: Locale; allLabel: string; filterLabel: string; caseStudy: string; empty: string }) {
  const [filter, setFilter] = useState("all");
  const technologies = useMemo(() => Array.from(new Set(projects.flatMap((project) => project.technologies))).sort(), [projects]);
  const visible = filter === "all" ? projects : projects.filter((project) => project.technologies.includes(filter));
  return <div className="project-index"><div className="project-filter"><label htmlFor="project-filter">{filterLabel}</label><select id="project-filter" value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">{allLabel}</option>{technologies.map((technology) => <option key={technology} value={technology}>{technology}</option>)}</select></div><div className="projects-grid">{visible.length ? visible.map((project) => <article className={`project-card project-card--${((project.order - 1) % 4) + 1}`} key={project.slug}><div className="project-card__visual" aria-hidden="true"><span>{String(project.order).padStart(2, "0")}</span></div><div className="project-card__body"><span className="eyebrow">{project.technologies.slice(0, 3).join(" · ")}</span><h2>{project.title[locale] || project.title.en}</h2><p>{project.description[locale] || project.description.en}</p><Link className="text-link" href={`/projects/${project.slug}`}>{caseStudy}<span aria-hidden="true"> ↗</span></Link></div></article>) : <p className="empty-state">{empty}</p>}</div></div>;
}
