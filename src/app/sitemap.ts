import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  return [
    { url: `${base}/`, lastModified: "2026-12-27", changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/adjacency-overbuilding`, lastModified: "2026-12-27", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/civ-unlock-paths`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.95 },
    { url: `${base}/leader-civ-synergies`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/overbuilding-guide`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/age-transitions`, lastModified: "2026-12-25", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/victory-conditions`, lastModified: "2026-12-25", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/towns-vs-cities`, lastModified: "2026-12-25", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/mementos-factory-resources`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/settlement-limit-happiness`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.95 },
    { url: `${base}/crises-independent-powers`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/patch-notes-dlc`, lastModified: "2026-12-27", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/commanders-treasure-fleets`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/wonders-ui-mods`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/culture-artifacts-espionage`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/pc-crash-fixes`, lastModified: "2026-12-25", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/about`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/privacy`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/contact`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.3 },
  ];
}
