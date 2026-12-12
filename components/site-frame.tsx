import type { ReactNode } from "react";
import { CustomCursor } from "@/components/custom-cursor";
import { MotionLayer } from "@/components/motion-layer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { settings } from "@/lib/content";

export function SiteFrame({ children, closing, rights }: { children: ReactNode; closing: string; rights: string }) {
  return <><CustomCursor enabled={settings.customCursor} /><MotionLayer /><SiteHeader />{children}<SiteFooter closing={closing} rights={rights} /></>;
}
