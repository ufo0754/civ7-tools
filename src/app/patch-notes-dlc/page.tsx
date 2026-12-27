import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/patch-notes-dlc", {
  title: "Civ 7 Update 1.5.1, 1.5.0 & Hall of History DLC Patch Notes",
  description:
    "Latest Civilization VII 2026 updates: Update 1.5.1 (Great People rework, Liberation Diplomacy, Map Search, Specialist 2/3/4), 1.5.0 TSL Earth & Hall of History DLC.",
});

const FAQS = [
  { q: "How did Update 1.5.1 change Great People in Civ 7?", a: "Great People were removed from City Production queues entirely and now unlock naturally through civ-specific milestones instead of competing with buildings." },
  { q: "Who is included in the Hall of History DLC (Update 1.5.0)?", a: "New leaders George Washington and Elizabeth I, plus new civilizations Babylon, Gauls, and England, launched alongside the free True Start Location (TSL) Earth map." },
];

export default function PatchNotesDlcPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        Civ 7 Patch Notes (1.5.1 / 1.5.0) &amp; DLC
      </h1>
      <GuideContext path="/patch-notes-dlc" />
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border p-5 space-y-2 text-sm leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>Update 1.5.1 (Nov 2026)</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li><strong style={{ color: "var(--ap-text)" }}>Liberation Diplomacy:</strong> Return conquered settlements directly to their original founders.</li>
            <li><strong style={{ color: "var(--ap-text)" }}>Great People Rework:</strong> Removed from City Production queues—now unlocked via civ milestones.</li>
            <li><strong style={{ color: "var(--ap-text)" }}>UI &amp; Maps:</strong> Added Map Search, Unit List, Random Earth, and Donut maps.</li>
            <li><strong style={{ color: "var(--ap-text)" }}>Balance:</strong> Specialist costs smoothed to 2 / 3 / 4 per Age ahead of the upcoming Fourth Age.</li>
          </ul>
        </section>
        <section className="rounded-2xl border p-5 space-y-2 text-sm leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
          <h2 className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>Update 1.5.0 &amp; Hall of History DLC (Sep 2026)</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li><strong style={{ color: "var(--ap-text)" }}>TSL Earth Map:</strong> Free True Start Location Earth map across PC and consoles.</li>
            <li><strong style={{ color: "var(--ap-text)" }}>New Leaders:</strong> George Washington &amp; Elizabeth I.</li>
            <li><strong style={{ color: "var(--ap-text)" }}>New Civs:</strong> Babylon, Gauls &amp; England.</li>
            <li><strong style={{ color: "var(--ap-text)" }}>Official Teasers:</strong> Free Fourth Age (<em>Arc of Tomorrow</em>) and upcoming paid expansion (<em>Earthrise</em>).</li>
          </ul>
        </section>
      </div>
      <section className="rounded-2xl border p-5 space-y-2 text-xs leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <h2 className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>Official Release Sources</h2>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <a className="underline underline-offset-2" style={{ color: "var(--ap-text)" }} href="https://store.steampowered.com/news/app/1295660/view/762960796751757718" target="_blank" rel="noopener noreferrer">
              This Month in Civ: December Update and News Recap (Dec 18, 2026)
            </a>
          </li>
          <li>
            <a className="underline underline-offset-2" style={{ color: "var(--ap-text)" }} href="https://store.steampowered.com/news/app/1295660/view/672886805331184405" target="_blank" rel="noopener noreferrer">
              This Month in Civ: November Update and News Recap (Nov 30, 2026)
            </a>
          </li>
          <li>
            <a className="underline underline-offset-2" style={{ color: "var(--ap-text)" }} href="https://store.steampowered.com/news/app/1295660" target="_blank" rel="noopener noreferrer">
              Official Civilization VII Steam News Hub
            </a>
          </li>
        </ul>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
