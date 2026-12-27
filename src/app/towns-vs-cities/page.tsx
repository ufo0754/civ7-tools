import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/towns-vs-cities", { title: "Civ 7 Towns vs Cities Guide", description: "How many settlements to upgrade into Cities vs keeping as specialized Towns feeding Gold and Food." });
const FAQS = [{ q: "Should I turn every Town into a City?", a: "No. Keeping most settlements as specialized Towns funnels Gold and Food efficiently into a focused core of high-adjacency Cities." }];
export default function Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>Civ 7 Towns vs Cities Guide</h1>
      <GuideContext path="/towns-vs-cities" />
      <section className="rounded-2xl border p-6 text-sm leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <p>Promote settlements with multiple Resource, River, or Mountain tiles into full Cities for high-yield districts; leave outer settlements as specialized Towns to feed Food and Gold back to your core.</p>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
