import { profile } from "@/lib/content";

/** Owner initials (e.g. "OR") from the JSON profile name, for generated icons. */
export const initials = profile.name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("");

export function Monogram({ size }: { size: number }) {
  return <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "radial-gradient(circle at 30% 28%, #b39cff, #8b5cf6 45%, #241a4a 100%)", color: "#ffffff", fontSize: size * 0.44, fontWeight: 700, letterSpacing: -size * 0.02, borderRadius: size * 0.22, fontFamily: "sans-serif" }}>{initials}</div>;
}
