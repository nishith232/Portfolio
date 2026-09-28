"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Briefcase, FolderGit2 } from "lucide-react";
import { useMemo, useState } from "react";
import { skillClusters } from "@/data/skills";
import { usesOf, type SkillUse } from "@/lib/skill-index";
import { cn } from "@/lib/utils";
import { domainColor } from "../ui/Badges";
import { OpenProject } from "./OpenProject";

/** No percentages: click a skill to see where it was actually used. */
export function SkillEcosystem() {
  const [skill, setSkill] = useState<string>("Python");
  const uses = useMemo(() => usesOf(skill), [skill]);
  const cluster = skillClusters.find((c) => c.skills.includes(skill));

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
      <div className="grid gap-4 sm:grid-cols-2">
        {skillClusters.map((c) => (
          <div key={c.id} className="card p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-medium">
                <span className="size-1.5 rounded-full" style={{ background: domainColor[c.domain] }} aria-hidden />
                {c.title}
              </h3>
              <span className="font-mono text-[11px] text-faint">{c.skills.length}</span>
            </div>
            <p className="mt-1 text-xs text-muted">{c.blurb}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {c.skills.map((s) => {
                const on = s === skill;
                const linked = usesOf(s).length > 0;
                return (
                  <li key={s}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSkill(s)}
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-[12.5px] transition",
                        on ? "border-fg bg-fg text-bg" : "border-line text-muted hover:border-line-strong hover:text-fg",
                      )}
                    >
                      {s}
                      {linked && !on && <span className="ml-1 inline-block size-1 translate-y-[-2px] rounded-full bg-bridge align-middle" aria-hidden />}
                    </button>
                  </li>
                );
              })}
            </ul>
            {cluster?.id === c.id && (
              <div className="mt-4 border-t border-line pt-3 lg:hidden" aria-live="polite">
                <p className="mono-label">{skill} · used in</p>
                <UsedIn uses={uses} />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
        <div className="card p-5 sm:p-6" aria-live="polite">
          <p className="mono-label">Used in</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={skill} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
              <p className="mt-2 text-2xl font-semibold tracking-tight">{skill}</p>
              {cluster && <p className="mt-1 text-xs text-muted">{cluster.title}</p>}
              <UsedIn uses={uses} />
            </motion.div>
          </AnimatePresence>
          <p className="mt-6 flex items-center gap-2 border-t border-line pt-4 text-xs text-faint">
            <span className="inline-block size-1 rounded-full bg-bridge" aria-hidden /> marks a skill linked to projects
          </p>
        </div>
      </div>
    </div>
  );
}

function UsedIn({ uses }: { uses: SkillUse[] }) {
  if (!uses.length) return <p className="mt-3 text-sm text-muted">Coursework and practice. No published project uses it yet.</p>;
  return (
    <ul className="mt-3 space-y-1">
      {uses.map((u) => (
        <li key={u.label}>
          {u.slug ? (
            <OpenProject slug={u.slug} className="group flex items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-elev">
              <FolderGit2 size={14} className="shrink-0 text-muted" aria-hidden />
              <span className="min-w-0 flex-1">{u.label}</span>
              <ArrowUpRight size={13} className="text-faint group-hover:text-fg" aria-hidden />
            </OpenProject>
          ) : (
            <a href="#experience" className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-elev">
              <Briefcase size={14} className="shrink-0 text-muted" aria-hidden />
              <span>{u.label}</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
