export const SITE_CONFIG = {
  name: "Civ 7 Tools",
  gameName: "Sid Meier's Civilization VII",
  fullName: "Civ 7 Tools — Three-Age Civ Planner, Adjacency & Overbuilding Calculator",
  url: "https://www.civ7tools.com",
  description:
    "Plan three-age Civilization VII leader × civilization unlock paths across Antiquity, Exploration, and Modernity, and calculate district adjacency bonuses and Overbuilding gains.",
  email: "hello@civ7tools.com",
  themeKey: "civ7_theme",
  clarityProjectId: process.env.NEXT_PUBLIC_CLARITY_ID || "zzjyf5c7j7",
  sameAs: (process.env.NEXT_PUBLIC_SAME_AS ?? "").split(",").map((u) => u.trim()).filter(Boolean) as readonly string[],
  steamAppId: "1295660",
  indexNowKey: "f2c9a4e81b6d3705c8a2e1f9b4d60382",
} as const;
