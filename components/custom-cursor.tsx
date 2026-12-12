"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

export function CustomCursor({ enabled }: { enabled: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore((callback) => { const media = window.matchMedia("(prefers-reduced-motion: reduce)"); media.addEventListener("change", callback); return () => media.removeEventListener("change", callback); }, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => false);
  useEffect(() => {
    if (!enabled || reducedMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const node = ref.current;
    if (!node) return;
    const onMove = (event: PointerEvent) => { node.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`; };
    const onOver = (event: PointerEvent) => { if ((event.target as HTMLElement).closest("a,button,select,input,textarea")) node.dataset.active = "true"; };
    const onOut = () => { node.dataset.active = "false"; };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerout", onOut, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerover", onOver); window.removeEventListener("pointerout", onOut); };
  }, [enabled, reducedMotion]);
  if (!enabled || reducedMotion) return null;
  return <div ref={ref} className="custom-cursor" aria-hidden="true" />;
}
