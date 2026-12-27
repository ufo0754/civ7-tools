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
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--ap-accent)" }}>3-Age Planner · Adjacency · Overbuilding</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>Civilization VII Three-Age Civ Planner</h1>
        <p className="max-w-2xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>Map your Leader × Antiquity × Exploration × Modern progression and lock in unlock milestones before ending each Age.</p>
        <div className="flex flex-wrap gap-2.5 pt-1">
          <Link href="/adjacency-overbuilding" className="rounded-lg px-4 py-2 text-xs font-semibold text-white" style={{ backgroundColor: "var(--ap-accent)" }}>Adjacency Calculator</Link>
          <Link href="/civ-unlock-paths" className="rounded-lg border px-4 py-2 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>Unlock Conditions</Link>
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
