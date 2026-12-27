import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/age-transitions", { title: "Civ 7 Age Transitions: What Resets vs Persists", description: "Quick checklist of what carries over from Antiquity to Exploration and Modernity in Civilization VII." });
const FAQS = [{ q: "Do Wonders carry over between Ages?", a: "Yes. Wonders, Ageless buildings, Warehouses, Unique Districts, and earned Legacy bonuses persist across every Age transition." }];
export default function Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>Civ 7 Age Transitions Guide</h1>
      <GuideContext path="/age-transitions" />
      <section className="space-y-2 rounded-2xl border p-6 text-sm" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <p><strong style={{ color: "var(--ap-text)" }}>Persists:</strong> Wonders, Ageless structures, Warehouses, Unique Districts, Leaders, and Legacy bonuses.</p>
        <p><strong style={{ color: "var(--ap-text)" }}>Drops / Resets:</strong> Standard previous-age building adjacencies fall off until overbuilt with current-age structures.</p>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
