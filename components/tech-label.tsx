import type { CSSProperties } from "react";
import { getTechIcon } from "@/lib/content";

/** Technology name with its monochrome logo (tinted by the current theme via CSS mask). */
export function TechLabel({ name }: { name: string }) {
  const icon = getTechIcon(name);
  return <span className="tech-label">
    <i className={icon ? "tech-icon" : "tech-icon tech-icon--none"} aria-hidden="true" style={icon ? { "--icon": `url("${icon}")` } as CSSProperties : undefined} />
    {name}
  </span>;
}
