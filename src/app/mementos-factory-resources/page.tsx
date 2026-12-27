import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/mementos-factory-resources", {
  title: "Civ 7 Mementos, Factory Resource Stacking & 7 Town Specializations",
  description:
    "Master three overlooked Civilization VII mechanics: switching Mementos between Ages, stacking identical Factory Resources in one city, and ranking all 7 Town Specializations.",
});

const TOWN_SPECS = [
  { name: "Farming / Fishing Town", tier: "S-Tier", use: "Most essential core specialization—funnels steady Food directly into your high-adjacency Cities." },
  { name: "Hub Town", tier: "A-Tier", use: "Excels in Exploration and Modernity; coastal/connected hubs print high Influence per turn." },
  { name: "Resort Town", tier: "A-Tier (Culture)", use: "Look for a Natural Wonder or 7+ breathtaking tiles to spike late-game Culture and Tourism." },
  { name: "Factory / Industrial Town", tier: "B-Tier", use: "Supports late-game production logistics but needs Gold and rail station setup first." },
  { name: "Mining Town", tier: "B-Tier", use: "Solid fallback when surrounding land lacks strong Farming or Fishing tiles." },
  { name: "Urban Center", tier: "C-Tier", use: "Useful for captured enemy settlements you do not want to micromanage as full Cities." },
  { name: "Fortress Town", tier: "Situational", use: "Strictly for exposed border chokepoints during active wars." },
] as const;

const FAQS = [
  {
    q: "Can you stack multiple copies of the same Factory Resource in one Civ 7 city?",
    a: "Yes. You can slot multiples of the same Factory Resource into a single city to compound its bonus rather than spreading copies thinly across your empire.",
  },
  {
    q: "Can you change Mementos during a Civilization VII campaign?",
    a: "Yes. You can swap Mementos at each Age transition on the civilization selection screen to match your next Age's goals.",
  },
];

export default function MementosFactoryPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
          Civ 7 Mementos, Factory Resources &amp; Town Specializations
        </h1>
        <p className="max-w-2xl text-sm" style={{ color: "var(--ap-muted)" }}>
          Three high-impact community mechanics most first-campaign players miss across Antiquity, Exploration, and Modernity.
        </p>
      </div>

      <GuideContext path="/mementos-factory-resources" />

      <div className="grid gap-4 md:grid-cols-2">
        <section
          className="space-y-2 rounded-2xl border p-5 text-sm leading-relaxed"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}
        >
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>Mementos Strategy</h2>
          <p>Slotted before launch and <strong style={{ color: "var(--ap-text)" }}>swappable at each Age transition</strong>. Popular meta choices prioritize extra Social Policy slots, early expansion/settler tempo, or flexible Gold-scaling perks.</p>
        </section>

        <section
          className="space-y-2 rounded-2xl border p-5 text-sm leading-relaxed"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}
        >
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>Factory Resource Stacking</h2>
          <p>Instead of spreading late-game resources evenly, you can <strong style={{ color: "var(--ap-text)" }}>assign multiple identical Factory Resources to the same city</strong> once rail/factory infrastructure is built, multiplying economic or production output.</p>
        </section>
      </div>

      <div
        className="overflow-x-auto rounded-xl border"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
      >
        <table className="w-full min-w-[560px] text-left text-xs">
          <thead style={{ backgroundColor: "var(--ap-recessed)" }}>
            <tr>
              <th className="px-4 py-2.5 font-semibold">Town Specialization</th>
              <th className="px-4 py-2.5 font-semibold">Community Rating</th>
              <th className="px-4 py-2.5 font-semibold">Best Use Case</th>
            </tr>
          </thead>
          <tbody>
            {TOWN_SPECS.map((t) => (
              <tr key={t.name} className="border-t" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{t.name}</td>
                <td className="px-4 py-2 font-semibold" style={{ color: "var(--ap-accent)" }}>{t.tier}</td>
                <td className="px-4 py-2" style={{ color: "var(--ap-muted)" }}>{t.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/" className="rounded-lg px-4 py-2 text-xs font-semibold text-white" style={{ backgroundColor: "var(--ap-accent)" }}>
          Open 3-Age Civ Planner
        </Link>
        <Link href="/towns-vs-cities" className="rounded-lg border px-4 py-2 text-xs font-semibold" style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
          Towns vs Cities Guide
        </Link>
      </div>

      <GuideFaq items={FAQS} />
    </div>
  );
}
