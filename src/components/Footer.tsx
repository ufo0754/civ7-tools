import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t py-8 text-xs" style={{ backgroundColor: "var(--ap-footer-bg)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
      <div className="mx-auto max-w-5xl space-y-4 px-4 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-1">
            <p className="font-semibold" style={{ color: "var(--ap-text)" }}>{SITE_CONFIG.name} (Steam App {SITE_CONFIG.steamAppId})</p>
            <p className="leading-relaxed">Unofficial fan-made Civilization VII planner &amp; yield calculator. Not affiliated with 2K Games or Firaxis Games.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/victory-conditions" className="hover:underline">Victory</Link>
            <Link href="/towns-vs-cities" className="hover:underline">Towns &amp; Cities</Link>
            <Link href="/mementos-factory-resources" className="hover:underline">Mementos</Link>
            <Link href="/settlement-limit-happiness" className="hover:underline">War Support</Link>
            <Link href="/crises-independent-powers" className="hover:underline">Crises</Link>
            <Link href="/patch-notes-dlc" className="hover:underline">Patch 1.5.1</Link>
            <Link href="/commanders-treasure-fleets" className="hover:underline">Commanders</Link>
            <Link href="/wonders-ui-mods" className="hover:underline">Wonders &amp; Mods</Link>
            <Link href="/culture-artifacts-espionage" className="hover:underline">Culture &amp; Spies</Link>
            <Link href="/pc-crash-fixes" className="hover:underline">Crash Fix</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:underline">Terms</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
