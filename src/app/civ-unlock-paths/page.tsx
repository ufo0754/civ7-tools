import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { EXPLORATION_CIVS } from "@/lib/civ7-data";

export const metadata = pageMetadata("/civ-unlock-paths", { title: "Civ 7 Civilization Unlock Paths Guide", description: "How to unlock Exploration and Modern civilizations in Civilization VII through map milestones." });
const FAQS = [{ q: "Can I unlock Exploration civs unrelated to my Antiquity starter?", a: "Yes. Map milestones like improving Camel resources or settling coastal/island tiles unlock alternate civs regardless of your starting nation." }];
export default function Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>Civ 7 Civilization Unlock Paths</h1>
      <GuideContext path="/civ-unlock-paths" />
      <div className="grid gap-3 sm:grid-cols-2">
        {EXPLORATION_CIVS.map((c) => (
          <section key={c.id} className="rounded-2xl border p-4 space-y-1" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>{c.name}</h2>
            <p className="text-xs" style={{ color: "var(--ap-accent)" }}>{c.focus}</p>
            <p className="text-xs" style={{ color: "var(--ap-muted)" }}>{c.unlock}</p>
          </section>
        ))}
      </div>
      <GuideFaq items={FAQS} />
    </div>
  );
}
