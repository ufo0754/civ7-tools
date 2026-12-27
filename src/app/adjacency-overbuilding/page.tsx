import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { AdjacencyCalcClient } from "@/components/AdjacencyCalcClient";
import { ADJACENCY_RULES } from "@/lib/civ7-data";

export const metadata = pageMetadata("/adjacency-overbuilding", {
  title: "Civ 7 Adjacency Bonus & Overbuilding Calculator",
  description: "Calculate district adjacency bonuses and Overbuilding yield gains across Science, Production, Food, Gold, Culture, and Happiness tiles in Civilization VII.",
});

const FAQS = [{ q: "Do Wonders give adjacency to all building types?", a: "Yes. Wonders provide universal adjacency bonuses to Science, Production, Food, Gold, Culture, and Happiness yield buildings." }];

export default function AdjacencyPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>Civ 7 Adjacency &amp; Overbuilding Calculator</h1>
      <AdjacencyCalcClient />
      <GuideContext path="/adjacency-overbuilding" />
      <div className="overflow-x-auto rounded-xl border" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
        <table className="w-full min-w-[480px] text-left text-xs">
          <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
            <tr>
              <th className="px-4 py-2.5 font-semibold">Yield Category</th>
              <th className="px-4 py-2.5 font-semibold">Primary Adjacency</th>
              <th className="px-4 py-2.5 font-semibold">Universal Bonus</th>
            </tr>
          </thead>
          <tbody>
            {ADJACENCY_RULES.map((r) => (
              <tr key={r.category} className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{r.category}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{r.terrain}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{r.universal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <GuideFaq items={FAQS} />
    </div>
  );
}
