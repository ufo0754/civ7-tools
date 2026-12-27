import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";
export const metadata = pageMetadata("/about", { title: "About", description: `About ${SITE_CONFIG.name}.` });
export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
      <h1 className="text-3xl font-bold" style={{ color: "var(--ap-text)" }}>About {SITE_CONFIG.name}</h1>
      <p>{SITE_CONFIG.name} provides lightweight three-age planning tools and adjacency calculators for Sid Meier&apos;s Civilization VII.</p>
      <p>Not affiliated with 2K Games or Firaxis Games.</p>
    </div>
  );
}
