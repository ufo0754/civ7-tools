import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/wonders-ui-mods", {
  title: "Civ 7 Antiquity Wonders Tier List & Best Steam Workshop UI Mods",
  description:
    "Rank Civilization VII Antiquity Wonders (S-Tier Gate of All Nations, Colossus, Nalanda, Pyramid of the Sun) plus the 5 must-have Steam Workshop UI mods.",
});

const MODS = [
  { name: "Mav's UI Overhaul", desc: "Comprehensive customizable UI redesign surfacing hidden empire data with fewer clicks." },
  { name: "Detailed Map Tacks", desc: "Drop planning pins that dynamically preview adjacency yields for upcoming districts and quarters." },
  { name: "Zatygold's Town Focus Info", desc: "Displays exact projected real yields for every Town Specialization before committing." },
  { name: "Leonardfactory's Policy Yield Previews", desc: "Adds live yield estimates directly onto Social Policy and Crisis Policy cards." },
  { name: "Drongo's UI Suite", desc: "Streamlines production queue cards, leader ribbons, and wonder tracking screens." },
] as const;

const FAQS = [
  { q: "Why is Gate of All Nations considered S-Tier in Civ 7?", a: "It grants free baseline War Support, which shuts down aggressive Deity AI surprise wars and synergizes massively with defensive leaders like Harriet Tubman." },
];

export default function WondersUiModsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        Civ 7 Antiquity Wonders &amp; Top UI Mods
      </h1>
      <GuideContext path="/wonders-ui-mods" />
      <section className="rounded-2xl border p-5 space-y-2 text-sm leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>Antiquity Wonder Tier List</h2>
        <p><strong style={{ color: "var(--ap-accent)" }}>S-Tier:</strong> Gate of All Nations, Colossus, Nalanda, Pyramid of the Sun</p>
        <p><strong style={{ color: "var(--ap-text)" }}>A-Tier:</strong> Colosseum, Monk&apos;s Mound, Oracle, Terracotta Army, Weiyang Palace</p>
        <p><strong style={{ color: "var(--ap-text)" }}>B-Tier:</strong> Angkor Wat, Dur-Sharrukin, Hanging Gardens, Mausoleum of Theodoric, Petra, Pyramids</p>
        <p><strong style={{ color: "var(--ap-muted)" }}>C-Tier:</strong> Emile Bell, Great Stele, Ha&apos;amonga &apos;a Maui, Mundo Perdido, Sanchi Stupa</p>
      </section>
      <div className="grid gap-3 sm:grid-cols-2">
        {MODS.map((m) => (
          <section key={m.name} className="rounded-2xl border p-4 space-y-1 text-xs" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
            <h2 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>{m.name}</h2>
            <p>{m.desc}</p>
            <a href={`https://steamcommunity.com/workshop/browse/?appid=1295660&searchtext=${encodeURIComponent(m.name)}`} target="_blank" rel="noopener noreferrer" className="inline-block pt-1 underline" style={{ color: "var(--ap-accent)" }}>
              Search on Steam Workshop
            </a>
          </section>
        ))}
      </div>
      <GuideFaq items={FAQS} />
    </div>
  );
}
