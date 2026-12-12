import type { ReactNode } from "react";

export function SectionHeading({ index, title, intro, children }: { index: string; title: string; intro?: string; children?: ReactNode }) {
  return <div className="section-heading" data-reveal><span className="eyebrow">{index}</span><div><h2>{title}</h2>{intro && <p className="section-intro">{intro}</p>}{children}</div></div>;
}
