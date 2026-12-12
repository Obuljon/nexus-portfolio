import { SectionHeading } from "@/components/section-heading";

export function PageIntro({ index, title, intro }: { index: string; title: string; intro: string }) {
  return <div className="page-intro section-shell"><SectionHeading index={index} title={title} intro={intro} /></div>;
}
