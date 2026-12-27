"use client";

import { useMemo, useState } from "react";

function boundedCount(value: number) {
  return Math.min(10, Math.max(0, Math.trunc(value)));
}

export function WarSupportCalcClient() {
  const [overCap, setOverCap] = useState(1);
  const [surpriseWar, setSurpriseWar] = useState(true);
  const [gateWonder, setGateWonder] = useState(false);
  const [myInfluencePushes, setMyInfluencePushes] = useState(1);
  const [enemyPushes, setEnemyPushes] = useState(0);

  const calc = useMemo(() => {
    const warSupport = (surpriseWar ? -3 : 0) + (gateWonder ? 1 : 0) + myInfluencePushes - enemyPushes;
    const riskLevel = overCap >= 3 || warSupport <= -3 ? "High" : overCap >= 1 || warSupport < 0 ? "Moderate" : "Safe";
    return { warSupport, riskLevel };
  }, [overCap, surpriseWar, gateWonder, myInfluencePushes, enemyPushes]);

  return (
    <section className="space-y-4 rounded-2xl border p-4 sm:p-6" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
      <p className="text-xs" style={{ color: "var(--ap-muted)" }}>This calculator accepts whole counts from 0 to 10. Values outside the range are adjusted automatically.</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
          <span>Settlements Over Cap</span>
          <input data-track="civ_over_cap" type="number" min={0} max={10} value={overCap} onChange={(e) => setOverCap(boundedCount(Number(e.target.value)))} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
        </label>
        <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
          <span>Your Influence Pushes (+)</span>
          <input data-track="civ_my_inf" type="number" min={0} max={10} value={myInfluencePushes} onChange={(e) => setMyInfluencePushes(boundedCount(Number(e.target.value)))} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
        </label>
        <label className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
          <span>Enemy Influence Pushes (-)</span>
          <input data-track="civ_enemy_inf" type="number" min={0} max={10} value={enemyPushes} onChange={(e) => setEnemyPushes(boundedCount(Number(e.target.value)))} className="h-10 w-full rounded-lg border px-2.5 text-sm font-mono" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }} />
        </label>
        <div className="flex flex-col justify-center gap-2 text-xs" style={{ color: "var(--ap-text)" }}>
          <label className="flex items-center gap-2">
            <input data-track="civ_surprise" type="checkbox" checked={surpriseWar} onChange={(e) => setSurpriseWar(e.target.checked)} className="h-4 w-4 accent-amber-500" />
            <span>Surprise War (-3)</span>
          </label>
          <label className="flex items-center gap-2">
            <input data-track="civ_gate" type="checkbox" checked={gateWonder} onChange={(e) => setGateWonder(e.target.checked)} className="h-4 w-4 accent-amber-500" />
            <span>Gate of All Nations (+1)</span>
          </label>
        </div>
      </div>

      <div aria-live="polite" className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Net War Support Balance</p>
          <p className="mt-1 text-2xl font-bold font-mono" style={{ color: calc.warSupport < 0 ? "#ef4444" : "#10b981" }}>
            {calc.warSupport >= 0 ? `+${calc.warSupport}` : calc.warSupport}
          </p>
        </div>
        <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Happiness / Yield Debuff Risk</p>
          <p className="mt-1 text-2xl font-bold" style={{ color: calc.riskLevel === "High" ? "#ef4444" : calc.riskLevel === "Moderate" ? "var(--ap-accent)" : "#10b981" }}>
            {calc.riskLevel}
          </p>
        </div>
      </div>

      <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
        Note: Negative War Support imposes combat debuffs and heavy Happiness penalties. Avoid Surprise Wars unless you have surplus Happiness and Influence ready.
      </p>
    </section>
  );
}
