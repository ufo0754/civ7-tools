import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { WarSupportCalcClient } from "@/components/WarSupportCalcClient";

export const metadata = pageMetadata("/settlement-limit-happiness", {
  title: "Civ 7 Settlement Limit, Happiness & War Support Calculator",
  description:
    "Check Civilization VII War Support balance, Surprise War (-3) penalties, Influence swings, and how to recover when expanding past your Settlement Limit hurts Happiness.",
});

const FAQS = [
  { q: "What happens if I go over the Settlement Limit in Civ 7?", a: "Exceeding your cap applies growing Happiness penalties across settlements. If a settlement's local Happiness drops below zero, all of its other yields suffer debuffs." },
  { q: "How do I raise my Settlement Limit quickly?", a: "Research early techs/civics such as Irrigation, invest in Expansionist and Militarist attribute nodes, and build Happiness structures (like Temples) before conquering wide." },
];

export default function SettlementLimitPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        Civ 7 Settlement Limit, Happiness &amp; War Support
      </h1>
      <WarSupportCalcClient />
      <GuideContext path="/settlement-limit-happiness" />
      <GuideFaq items={FAQS} />
    </div>
  );
}
