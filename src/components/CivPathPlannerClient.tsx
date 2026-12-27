"use client";

import { useEffect, useState } from "react";
import { Check, Save } from "lucide-react";
import { ANTIQUITY_CIVS, EXPLORATION_CIVS, LEADERS, MODERN_CIVS } from "@/lib/civ7-data";
import { trackGoal } from "@/components/AnalyticsEvents";

const STORAGE_KEY = "civ7_path_v1";

export function CivPathPlannerClient() {
  const [leaderId, setLeaderId] = useState<string>(LEADERS[1].id);
  const [antiquityId, setAntiquityId] = useState<string>(ANTIQUITY_CIVS[2].id);
  const [explorationId, setExplorationId] = useState<string>(EXPLORATION_CIVS[0].id);
  const [modernId, setModernId] = useState<string>(MODERN_CIVS[1].id);
  const [victory, setVictory] = useState<"Science" | "Culture" | "Economic" | "Military">("Science");
  const [saved, setSaved] = useState(false);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      const plan = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!plan) return;
      if (LEADERS.some(l => l.id === plan.leaderId)) setLeaderId(plan.leaderId);
      if (ANTIQUITY_CIVS.some(c => c.id === plan.antiquityId)) setAntiquityId(plan.antiquityId);
      if (EXPLORATION_CIVS.some(c => c.id === plan.explorationId)) setExplorationId(plan.explorationId);
      if (MODERN_CIVS.some(c => c.id === plan.modernId)) setModernId(plan.modernId);
      if (["Science", "Culture", "Economic", "Military"].includes(plan.victory)) setVictory(plan.victory);
    } catch {
      setStorageError(true);
    }
  }, []);

  const leader = LEADERS.find((l) => l.id === leaderId) ?? LEADERS[0];
  const ant = ANTIQUITY_CIVS.find((c) => c.id === antiquityId) ?? ANTIQUITY_CIVS[0];
  const exp = EXPLORATION_CIVS.find((c) => c.id === explorationId) ?? EXPLORATION_CIVS[0];
  const mod = MODERN_CIVS.find((c) => c.id === modernId) ?? MODERN_CIVS[0];

  const savePath = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ leaderId, antiquityId, explorationId, modernId, victory }));
    } catch {
      setStorageError(true);
      return;
    }
    setStorageError(false);
    setSaved(true);
    trackGoal("civ_path_saved");
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <section onChange={() => setSaved(false)} className="space-y-5 rounded-2xl border p-4 sm:p-6" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
      <div className="setup grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>Leader</span>
          <select data-track="civ_leader" value={leaderId} onChange={(e) => setLeaderId(e.target.value)} className="h-10 w-full rounded-lg border px-2 text-sm" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
            {LEADERS.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
          </select>
        </label>
        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>Antiquity Age</span>
          <select data-track="civ_antiquity" value={antiquityId} onChange={(e) => setAntiquityId(e.target.value)} className="h-10 w-full rounded-lg border px-2 text-sm" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
            {ANTIQUITY_CIVS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>Exploration Age</span>
          <select data-track="civ_exploration" value={explorationId} onChange={(e) => setExplorationId(e.target.value)} className="h-10 w-full rounded-lg border px-2 text-sm" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
            {EXPLORATION_CIVS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>Modern Age</span>
          <select data-track="civ_modern" value={modernId} onChange={(e) => setModernId(e.target.value)} className="h-10 w-full rounded-lg border px-2 text-sm" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
            {MODERN_CIVS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label className="space-y-1 text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
          <span>Target Victory</span>
          <select data-track="civ_victory" value={victory} onChange={(e) => setVictory(e.target.value as typeof victory)} className="h-10 w-full rounded-lg border px-2 text-sm" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}>
            <option value="Science">Science</option>
            <option value="Culture">Culture</option>
            <option value="Economic">Economic</option>
            <option value="Military">Military</option>
          </select>
        </label>
      </div>

      <div className="ages grid gap-5 md:grid-cols-3" aria-live="polite">
        <div className="rounded-xl border p-4 space-y-1" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
          <p className="text-xs uppercase tracking-wider" style={{ color: "var(--ap-accent)" }}>Ⅰ   · Antiquity</p>
          <p className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>{leader.name} × {ant.name}</p>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Focus: {ant.focus} (Leader: {leader.focus})</p>
        </div>
        <div className="rounded-xl border p-4 space-y-1" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
          <p className="text-xs uppercase tracking-wider" style={{ color: "var(--ap-accent)" }}>Ⅱ   · Exploration</p>
          <p className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>{exp.name}</p>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Unlock target: {exp.unlock}</p>
        </div>
        <div className="rounded-xl border p-4 space-y-1" style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}>
          <p className="text-xs uppercase tracking-wider" style={{ color: "var(--ap-accent)" }}>Ⅲ   · Modern</p>
          <p className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>{mod.name} ({victory})</p>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>Focus: {mod.focus}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span role="status" className="text-xs" style={{ color: "var(--ap-muted)" }}>
          {storageError ? "Browser storage unavailable. Changes may be lost." : saved ? "Saved on this device." : "Reopen this page to resume your last saved setup."}
        </span>
        <button type="button" data-track="save_civ_path" onClick={savePath} className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90" style={{ backgroundColor: "var(--ap-accent)" }}>
          {saved ? <Check className="h-3.5 w-3.5" /> : <Save className="h-3.5 w-3.5" />}
          {saved ? "Path Saved" : "Save 3-Age Path"}
        </button>
      </div>
    </section>
  );
}
