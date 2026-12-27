import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/commanders-treasure-fleets", {
  title: "Civ 7 Best Commander Promotions & Distant Lands Treasure Fleets",
  description:
    "Best Army & Fleet Commander first promotions (Initiative & Weather Gage) plus how to spawn Exploration Age Treasure Fleets from Distant Lands resources.",
});

const FAQS = [
  { q: "What is the best first promotion for an Army Commander in Civ 7?", a: "Initiative (Assault Tree) is the top pick because units unpacked from your Commander can move immediately on the same turn instead of getting stranded." },
  { q: "Which resources spawn Treasure Fleets in the Exploration Age?", a: "Distant Lands coastal settlements with a Fishing Quay working Gold, Silver, Spices, Tea, Coffee, Cocoa, or Sugar periodically spawn Treasure Fleets." },
];

export default function CommandersTreasureFleetsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        Civ 7 Commander Promotions &amp; Treasure Fleets
      </h1>
      <GuideContext path="/commanders-treasure-fleets" />
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border p-5 space-y-2 text-sm leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>Top Commander Promotions</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li><strong style={{ color: "var(--ap-text)" }}>Army — Initiative (Assault):</strong> Units act the same turn they unpack.</li>
            <li><strong style={{ color: "var(--ap-text)" }}>Fleet — Weather Gage (Engagement):</strong> Naval equivalent enabling instant post-unpack attacks.</li>
            <li><strong style={{ color: "var(--ap-text)" }}>Age Transition Tip:</strong> Pack veteran units inside Commanders before the Age flips to carry a ready force into the next era.</li>
          </ul>
        </section>
        <section className="rounded-2xl border p-5 space-y-2 text-sm leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>Distant Lands &amp; Treasure Fleets</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Research <strong style={{ color: "var(--ap-text)" }}>Cartography &amp; Shipbuilding</strong> to cross Open Ocean safely.</li>
            <li>Settle coastal towns near <strong style={{ color: "var(--ap-text)" }}>Gold, Silver, Spices, Tea, Coffee, Cocoa, or Sugar</strong> (check Continents Lens).</li>
            <li>Build a <strong style={{ color: "var(--ap-text)" }}>Fishing Quay</strong>, then escort spawned Treasure Fleets back home for huge Gold and Economic Legacy points.</li>
          </ul>
        </section>
      </div>
      <GuideFaq items={FAQS} />
    </div>
  );
}
