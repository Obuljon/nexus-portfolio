import { profile } from "@/lib/content";

export function SiteFooter({ closing, rights }: { closing: string; rights: string }) {
  return <footer className="site-footer"><div className="section-shell"><span>{profile.name}</span><p>{closing}</p><small>© {new Date().getFullYear()} · {rights}</small></div></footer>;
}
