import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/crises-independent-powers", {
  title: "Civ 7 End-of-Age Crises, Independent Powers & Unique Quarters",
  description:
    "Survive Civilization VII Invasion, Plague, and Loyalty Crises to unlock next-Age Legacy Cards, manage Independent Powers via Influence, and optimize Unique Quarters.",
});

const FAQS = [
  { q: "What happens to Independent Powers when a new Age starts in Civ 7?", a: "Independent Powers reset or change at Age transitions, so plan to absorb/integrate key Suzerain city-states before the current Age ends if you want to keep them." },
  { q: "Why should I not ignore end-of-Age Crises?", a: "Managing Invasion, Plague, or Loyalty Crises lets you earn crisis points to unlock powerful Legacy Cards entering the next Age." },
];

export default function CrisesIndependentPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        Civ 7 Crises, Independent Powers &amp; Unique Quarters
      </h1>
      <GuideContext path="/crises-independent-powers" />
      <div className="grid gap-4 md:grid-cols-3">
        <section className="rounded-2xl border p-5 space-y-2 text-xs leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>3 End-of-Age Crises</h2>
          <p><strong style={{ color: "var(--ap-text)" }}>Invasion, Plague &amp; Loyalty</strong> test military defense, local Happiness, and border pressure. Surviving them unlocks next-Age Legacy Cards.</p>
        </section>
        <section className="rounded-2xl border p-5 space-y-2 text-xs leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>Independent Powers</h2>
          <p>Spend <strong style={{ color: "var(--ap-text)" }}>Influence</strong> to become Suzerain for Culture/Science/Military/Gold perks. Absorb key partners before the Age resets them.</p>
        </section>
        <section className="rounded-2xl border p-5 space-y-2 text-xs leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
          <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>Unique Quarters</h2>
          <p>Group your civ&apos;s paired unique buildings into completed Quarters—adjacent completed Quarters also boost your Capital&apos;s Palace yields.</p>
        </section>
      </div>
      <GuideFaq items={FAQS} />
    </div>
  );
}
