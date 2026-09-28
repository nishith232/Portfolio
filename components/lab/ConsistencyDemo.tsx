"use client";

import { AnimatePresence, motion } from "motion/react";
import { CircleCheck, FileText, Sparkles, TriangleAlert, UserCheck } from "lucide-react";
import { useState } from "react";
import { consistencyBase, consistencyScenarios, type Field } from "@/data/servicenow";
import { cn } from "@/lib/utils";

const fields: { key: Field; label: string }[] = [
  { key: "name", label: "Name" },
  { key: "amount", label: "Amount" },
  { key: "date", label: "Date" },
];

/** Illustrates Now Assist extraction + cross-document consistency checks. */
export function ConsistencyDemo() {
  const [sid, setSid] = useState(consistencyScenarios[0].id);
  const scenario = consistencyScenarios.find((s) => s.id === sid)!;
  const claim = { ...consistencyBase, ...scenario.claim };
  const mismatches = fields.filter((f) => claim[f.key] !== consistencyBase[f.key]);
  const ok = mismatches.length === 0;

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <p className="mono-label flex items-center gap-2 text-fg">
          <Sparkles size={13} className="text-logic" aria-hidden /> Now Assist · consistency check
        </p>
        <span className="mono-label">Illustrative example</span>
      </div>

      <div role="radiogroup" aria-label="Scenario" className="flex flex-wrap gap-1.5 border-b border-line px-4 py-3 sm:px-5">
        {consistencyScenarios.map((s) => (
          <button
            key={s.id}
            role="radio"
            aria-checked={s.id === sid}
            onClick={() => setSid(s.id)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs transition",
              s.id === sid ? "border-line-strong bg-elev text-fg" : "border-line text-muted hover:text-fg",
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 p-4 sm:grid-cols-2 sm:p-5">
        <Doc title="Policy document" values={consistencyBase} />
        <Doc title="Claim document" values={claim} flagged={mismatches.map((m) => m.key)} />
      </div>

      <div className="px-4 pb-4 sm:px-5 sm:pb-5">
        <ul className="grid grid-cols-3 gap-2" aria-label="Field checks">
          {fields.map((f) => {
            const match = claim[f.key] === consistencyBase[f.key];
            return (
              <li
                key={f.key}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 font-mono text-[11px]",
                  match ? "border-ok/30 text-ok" : "border-risk/40 text-risk",
                )}
              >
                {match ? <CircleCheck size={12} aria-hidden /> : <TriangleAlert size={12} aria-hidden />}
                {f.label} {match ? "match" : "mismatch"}
              </li>
            );
          })}
        </ul>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={ok ? "ok" : "flag"}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            aria-live="polite"
            className={cn(
              "mt-3 flex items-start gap-3 rounded-xl border p-4 text-sm",
              ok ? "border-ok/30 bg-ok/[0.06]" : "border-warn/40 bg-warn/[0.06]",
            )}
          >
            {ok ? <CircleCheck size={18} className="mt-0.5 shrink-0 text-ok" /> : <UserCheck size={18} className="mt-0.5 shrink-0 text-warn" />}
            <div>
              <p className="font-medium">{ok ? "Consistency confirmed" : `Flagged for human review · ${mismatches.map((m) => m.label.toLowerCase()).join(", ")} mismatch`}</p>
              <p className="mt-0.5 text-muted">
                {ok
                  ? "The claim continues to risk scoring. Approval still depends on the risk band and, where required, an adjuster."
                  : "The AI does not reject the claim. It raises the conflict so an adjuster can look at it."}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Doc({ title, values, flagged = [] }: { title: string; values: Record<Field, string>; flagged?: Field[] }) {
  return (
    <div className="rounded-xl border border-line bg-bg/40 p-4">
      <p className="flex items-center gap-2 text-sm font-medium">
        <FileText size={14} className="text-muted" aria-hidden /> {title}
      </p>
      <dl className="mt-3 space-y-2 font-mono text-[12.5px]">
        {fields.map((f) => (
          <div key={f.key} className="flex items-center justify-between gap-3">
            <dt className="text-faint">{f.label}</dt>
            <dd className={cn("truncate rounded px-1.5 transition-colors", flagged.includes(f.key) ? "bg-risk/15 text-risk" : "text-fg")}>
              {values[f.key]}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
