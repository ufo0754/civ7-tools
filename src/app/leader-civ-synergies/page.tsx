import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/leader-civ-synergies", { title: "Civ 7 Best Leader × Civ Synergies", description: "Strong cross-age leader and civilization pairings for Science, Culture, Economic, and Military victories." });
const FAQS = [{ q: "Should I pick a leader for Antiquity only?", a: "No. Your leader stays with you across all three Ages, so pick abilities that scale well with your overall victory track." }];
export default function Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>Civ 7 Leader × Civ Synergies</h1>
      <GuideContext path="/leader-civ-synergies" />
      <section className="space-y-2 rounded-2xl border p-6 text-sm" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <p><strong style={{ color: "var(--ap-text)" }}>Science Snowball:</strong> Confucius / Benjamin Franklin → Han → Abbasid → Meiji Japan</p>
        <p><strong style={{ color: "var(--ap-text)" }}>Culture &amp; Wonders:</strong> Hatshepsut → Egypt → Hawai&apos;i → French Empire</p>
        <p><strong style={{ color: "var(--ap-text)" }}>Trade &amp; Gold:</strong> Ibn Battuta → Persia → Chola → Qing / America</p>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
