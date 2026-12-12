import { profile } from "@/lib/content";

/** Download link for the owner-supplied resume PDF; renders nothing when none is configured. */
export function ResumeLink({ label, className }: { label: string; className?: string }) {
  if (!profile.resumeFile) return null;
  return <a className={className} href={profile.resumeFile} download type="application/pdf">{label} <span aria-hidden="true">↓</span><span className="sr-only"> (PDF)</span></a>;
}
