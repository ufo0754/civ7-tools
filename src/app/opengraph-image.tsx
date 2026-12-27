import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/site";

export const alt = "Civ 7 Tools — Three-Age Civ Planner & Adjacency Calculator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: 76, color: "#f7f3e8", backgroundColor: "#110f0a", justifyContent: "space-between", borderLeft: "22px solid #ca8a04" }}>
      <div style={{ display: "flex", color: "#ca8a04", fontSize: 28, letterSpacing: 4, fontWeight: 700 }}>STRATEGY PLANNER · STEAM APP 1295660</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3 }}>{SITE_CONFIG.name}</div>
        <div style={{ color: "#e5dcc5", fontSize: 36 }}>3-Age Civ Unlocks · Adjacency &amp; Overbuilding Calculator</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 28, color: "#b8ae95" }}>civ7tools.com</div>
    </div>,
    size
  );
}
