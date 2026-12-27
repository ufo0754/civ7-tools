import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";

export const metadata = pageMetadata("/pc-crash-fixes", { title: "Civ 7 PC & Console Crash Fixes", description: "Quick troubleshooting steps for Civilization VII DX12/Vulkan crashes and post-patch UI mod conflicts." });
const FAQS = [{ q: "What causes Civ 7 crashes right after a patch?", a: "Outdated UI mods and stale shader caches are the most common triggers; verify files and test launching without mods first." }];
export default function Page() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>Civ 7 Crash Fixes</h1>
      <GuideContext path="/pc-crash-fixes" />
      <section className="rounded-2xl border p-6 text-sm leading-relaxed" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Verify game files via Steam or your console store.</li>
          <li>Switch between DirectX 12 and Vulkan on PC.</li>
          <li>Temporarily disable community UI mods after major updates.</li>
        </ol>
      </section>
      <GuideFaq items={FAQS} />
    </div>
  );
}
