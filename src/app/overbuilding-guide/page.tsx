import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/overbuilding-guide", { title: "Civ 7 Overbuilding Rules & Ageless Tile Tips", description: "When to overbuild outdated buildings in Civilization VII and which permanent structures must never block prime tiles." });
const FAQS = [{ q: "Which buildings cannot be overbuilt?", a: "Ageless buildings, Wonders, Warehouses, and Unique Districts persist across Ages and should be placed on lower-adjacency hexes." }];
export default function Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>Civ 7 Overbuilding Guide</h1>
      <GuideContext path="/overbuilding-guide" />
      <section className="space-y-2 rounded-2xl border p-6 text-sm leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <p>Outdated buildings pay maintenance while returning only minimal baseline yields. Replace them directly with current-age buildings on Resource, River, and Mountain tiles to reactivate full adjacency bonuses.</p>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
