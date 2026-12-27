import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/victory-conditions", { title: "Civ 7 Victory Conditions & Legacy Paths", description: "Overview of Science, Culture, Economic, and Military Legacy Paths leading to Modern Age victory." });
const FAQS = [{ q: "Do I have to win the same Legacy Path in every Age?", a: "No. Earlier Legacy Points boost your empire, and Modern Age victory projects decide the final campaign winner." }];
export default function Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>Civ 7 Victory Conditions</h1>
      <GuideContext path="/victory-conditions" />
      <section className="grid gap-3 sm:grid-cols-2">
        {["Science", "Culture", "Economic", "Military"].map((v) => (
          <div key={v} className="rounded-2xl border p-4" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
            <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>{v} Track</h2>
            <p className="mt-1 text-xs" style={{ color: "var(--ap-muted)" }}>Accumulate Legacy Path milestones in Antiquity and Exploration, then complete the Modern Age finale project.</p>
          </div>
        ))}
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
