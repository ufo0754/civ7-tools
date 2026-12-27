"use client";

import { useMemo, useState } from "react";
import { trackGoal } from "@/components/AnalyticsEvents";

export function AdjacencyCalcClient() {
  const [bType, setBType] = useState<"sci_prod" | "food_gold" | "cult_hap">("sci_prod");
  const [primaryTiles, setPrimaryTiles] = useState(3);
  const [wonders, setWonders] = useState(1);
  const [specialists, setSpecialists] = useState(1);
  const [overbuilding, setOverbuilding] = useState(true);

  // The simplified estimate counts distinct neighbors. Keep edits intact when counts overlap.
  const withinModel = primaryTiles + wonders <= 6;

  function recordCalculation(primary = primaryTiles, adjacentWonders = wonders) {
    if (primary + adjacentWonders <= 6) trackGoal("adjacency_calculated");
  }

  const calc = useMemo(() => {
    const adjacency = primaryTiles + wonders;
    const oldYield = 2; // Outdated prior-age baseline
    const newBase = 4;
    const specialistBonus = specialists * (2 + Math.floor(adjacency * 0.5));
    const totalNew = newBase + adjacency + specialistBonus;
    const netGain = overbuilding ? totalNew - oldYield : totalNew;
    return { adjacency, specialistBonus, totalNew, netGain, oldYield };
  }, [primaryTiles, wonders, specialists, overbuilding]);

  return (
    <section className="space-y-5 rounded-2xl border p-4 sm:p-6" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>Building Type</span>
          <select data-track="adj_type" value={bType} onChange={(e) => { setBType(e.target.value as typeof bType); recordCalculation(); }} className="h-10 w-full rounded-lg border px-2 text-sm" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
            <option value="sci_prod">Science / Production</option>
            <option value="food_gold">Food / Gold</option>
            <option value="cult_hap">Culture / Happiness</option>
          </select>
        </label>
        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>Adjacent {bType === "sci_prod" ? "Resources" : bType === "food_gold" ? "Coast & Rivers" : "Mountains"}</span>
          <input data-track="adj_primary" type="number" min={0} max={6} value={primaryTiles} onChange={(e) => {
            const next = Math.max(0, Math.min(6, Math.trunc(Number(e.target.value))));
            setPrimaryTiles(next);
            if (e.target.value !== "") recordCalculation(next, wonders);
          }} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
        </label>
        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>Adjacent Wonders</span>
          <input data-track="adj_wonders" type="number" min={0} max={6} value={wonders} onChange={(e) => {
            const next = Math.max(0, Math.min(6, Math.trunc(Number(e.target.value))));
            setWonders(next);
            if (e.target.value !== "") recordCalculation(primaryTiles, next);
          }} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
        </label>
        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>Specialists on Tile</span>
          <input data-track="adj_spec" type="number" min={0} max={4} value={specialists} onChange={(e) => {
            const next = Math.max(0, Math.min(4, Math.trunc(Number(e.target.value))));
            setSpecialists(next);
            if (e.target.value !== "") recordCalculation();
          }} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
        </label>
      </div>

      <label className="flex items-center gap-2 text-xs" style={{ color: "var(--ap-text)" }}>
        <input type="checkbox" data-track="adj_overbuild" checked={overbuilding} onChange={(e) => { setOverbuilding(e.target.checked); recordCalculation(); }} className="h-4 w-4 accent-amber-500" />
        <span>Overbuilding an outdated prior-age building (~+{calc.oldYield} baseline)</span>
      </label>

      <div aria-live="polite">
        {!withinModel ? (
          <p className="rounded-lg border p-3 text-sm" style={{ color: "var(--risk)" }}>
            This estimate counts each neighboring tile once. You entered {primaryTiles + wonders} across
            both fields. Reduce the combined count to 6 or fewer to see an estimate.
          </p>
        ) : (
          <div className="readouts grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
              <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Adjacency Bonus</p>
              <p className="mt-1 text-2xl font-bold font-mono" style={{ color: "var(--ap-accent)" }}>+{calc.adjacency}</p>
            </div>
            <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
              <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Est. Total Tile Yield</p>
              <p className="mt-1 text-2xl font-bold font-mono" style={{ color: "var(--ap-text)" }}>+{calc.totalNew}</p>
            </div>
            <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
              <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Net Gain {overbuilding ? "(vs Old)" : "(New Tile)"}</p>
              <p className="mt-1 text-2xl font-bold font-mono" style={{ color: "var(--ok)" }}>+{calc.netGain}</p>
            </div>
          </div>
        )}
      </div>

      <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
        Tip: Never drop Ageless or Warehouse buildings onto prime Resource, River, or Mountain tiles you plan to overbuild in later Ages.
      </p>
    </section>
  );
}
