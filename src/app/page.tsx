import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { CivPathPlannerClient } from "@/components/CivPathPlannerClient";
import { EXPLORATION_CIVS } from "@/lib/civ7-data";

export const metadata = pageMetadata("/", {
  title: "Civ 7 Three-Age Planner, Unlock Paths & Adjacency Tool",
  description:
    "Plan Civilization VII leader × civilization paths across Antiquity, Exploration, and Modernity, view unlock milestones, and calculate district adjacency & Overbuilding gains.",
});

const FAQS = [
  { q: "Do I have to stay on my historical civ path in Civ 7?", a: "No. You can unlock alternate Exploration and Modern civilizations by completing specific gameplay milestones (such as improving Camel resources or settling coastal/island sites)." },
  { q: "Why are my Antiquity buildings weaker after entering the Exploration Age?", a: "Prior-age non-Ageless buildings lose their adjacency bonuses and drop to minimal base yields. Overbuild them with current-age buildings to reclaim those high-adjacency tiles." },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <div className="panorama">
        <p>Civilization VII   /   Strategy atlas</p>
        <h1>Civilization VII <span className="whitespace-nowrap">Three-Age</span> Civ Planner</h1>
        <p>Choose a leader and chart your next three civilizations. See what to unlock before changing Ages.</p>
        <div>
          <Link href="/adjacency-overbuilding">Adjacency Calculator ↗</Link>
          <Link href="/civ-unlock-paths">Unlock Conditions ↗</Link>
        </div>
      </div>

      <CivPathPlannerClient />
      <GuideContext path="/" />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>Exploration Age Unlock Quick Reference</h2>
        <div className="overflow-x-auto rounded-xl border" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[520px] text-left text-xs">
            <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
              <tr>
                <th className="px-4 py-2.5 font-semibold">Exploration Civ</th>
                <th className="px-4 py-2.5 font-semibold">Focus</th>
                <th className="px-4 py-2.5 font-semibold">Antiquity Unlock Milestone</th>
              </tr>
            </thead>
            <tbody>
              {EXPLORATION_CIVS.map((c) => (
                <tr key={c.id} className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{c.name}</td>
                  <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{c.focus}</td>
                  <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{c.unlock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideFaq items={FAQS} />
    </div>
  );
}
