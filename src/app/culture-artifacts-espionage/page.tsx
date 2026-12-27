import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/culture-artifacts-espionage", {
  title: "Civ 7 Culture Victory (Artifacts & Relics), Espionage & Sanctions Guide",
  description:
    "Win Civilization VII's Modern Age Culture Victory via Explorers, 15 Artifacts, and World's Fair—plus use Influence-powered Sanctions and counter-spies to slow rivals.",
});

const FAQS = [
  { q: "How do you trigger a Culture Victory in Civ 7?", a: "Research Natural History in the Modern Age, train Explorers to research and excavate Artifacts (plus Hegemony for Antiquity ruins), display 15 Artifacts, and build the World's Fair project." },
  { q: "How do Sanctions help stop a rival from winning?", a: "Spend Influence to impose targeted output sanctions (hindering production, food, or culture) against leading rivals while keeping your own victory project ahead." },
];

export default function CultureArtifactsEspionagePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        Civ 7 Culture Victory, Artifacts &amp; Sanctions
      </h1>
      <GuideContext path="/culture-artifacts-espionage" />
      <div className="grid gap-4 md:grid-cols-2 text-sm leading-relaxed">
        <section className="rounded-2xl border p-5 space-y-2" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>Modern Age Culture Victory Flow</h2>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Bank Wonders in Antiquity and Relics in Exploration for Legacy boosts.</li>
            <li>Research <strong style={{ color: "var(--ap-text)" }}>Natural History</strong> and build multiple <strong style={{ color: "var(--ap-text)" }}>Explorers</strong>.</li>
            <li>Send Explorers to Universities/Museums to Research Artifacts and reveal dig sites.</li>
            <li>Unlock <strong style={{ color: "var(--ap-text)" }}>Hegemony</strong> to excavate Antiquity sites and hit 15 displayed Artifacts.</li>
            <li>Complete the <strong style={{ color: "var(--ap-text)" }}>World&apos;s Fair</strong> project to seal victory.</li>
          </ol>
        </section>
        <section className="rounded-2xl border p-5 space-y-2" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>Espionage &amp; Sanctions</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Spend <strong style={{ color: "var(--ap-text)" }}>Influence</strong> on targeted Sanctions to cut a rival&apos;s culture, production, or growth when they race ahead.</li>
            <li>Focus counter-spies selectively on your capital or highest-yield victory city instead of trying to cover every town.</li>
          </ul>
        </section>
      </div>
      <GuideFaq items={FAQS} />
    </div>
  );
}
