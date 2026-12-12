import { ImageResponse } from "next/og";
import { profile, seo, skills } from "@/lib/content";

// Latin-only text: the default next/og font may not cover Cyrillic, so the card uses English copy from JSON.
export const alt = `${profile.name} — ${profile.role.en}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  // The lead technology of each non-learning skill group gives a cross-section of the stack.
  const stack = skills.filter((group) => group.items.every((item) => item.status !== "learning")).map((group) => group.items[0]?.name).filter((name): name is string => Boolean(name) && /^[\x20-\x7e]+$/.test(name as string)).slice(0, 7);
  const domain = seo.siteUrl?.replace(/^https?:\/\//, "") ?? "";
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#08090d", color: "#f5f5f5", padding: "72px 80px", position: "relative", fontFamily: "sans-serif" }}>
      <div style={{ position: "absolute", right: -170, top: 90, width: 500, height: 500, borderRadius: 9999, background: "radial-gradient(circle at 32% 30%, #e6dcff 0%, #8b5cf6 38%, #1a1530 72%, #08090d 100%)", display: "flex" }} />
      <div style={{ position: "absolute", right: 0, top: 340, width: 420, height: 2, background: "linear-gradient(90deg, transparent, #00e5ff)", display: "flex" }} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 760 }}>
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, color: "#b39cff", textTransform: "uppercase" }}>{`${profile.role.en} · ${profile.location.en}`}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 600, letterSpacing: -3, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 36 }}>
            {stack.map((item) => <div key={item} style={{ display: "flex", fontSize: 24, padding: "8px 18px", border: "1px solid rgba(245,245,245,.28)", borderRadius: 999, color: "#d8d6e0" }}>{item}</div>)}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#a9a8b2" }}>{domain}</div>
      </div>
    </div>,
    size,
  );
}
