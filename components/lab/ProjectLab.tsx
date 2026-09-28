"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { categoryLabels, projects } from "@/data/projects";
import type { ProjectCategory } from "@/data/types";
import { cn, isPending } from "@/lib/utils";
import { DomainDot, StatusBadge } from "../ui/Badges";
import { OpenProject } from "./OpenProject";

type Filter = ProjectCategory | "all";
const filters = Object.keys(categoryLabels) as Filter[];

export function ProjectLab() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <div>
      <div role="toolbar" aria-label="Filter projects" className="-mx-4 mb-8 flex gap-1.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {filters.map((f) => {
          const count = f === "all" ? projects.length : projects.filter((p) => p.categories.includes(f)).length;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 font-mono text-[11.5px] uppercase tracking-wider transition",
                filter === f ? "border-fg bg-fg text-bg" : "border-line text-muted hover:border-line-strong hover:text-fg",
              )}
            >
              {categoryLabels[f]} <span className="opacity-50">{count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} projects
      </p>

      <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => {
            const steps = p.architecture?.stages.map((s) => s.map((n) => n.label).join(" · ")) ?? [];
            return (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0"
              >
                <OpenProject
                  slug={p.slug}
                  label={`${p.title} — open case study`}
                  className="card spotlight group flex h-full flex-col p-5 transition-colors hover:border-line-strong"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="mono-label flex items-center gap-2">
                      <DomainDot domain={p.domain} />
                      {p.code} · {categoryLabels[p.categories[0]]}
                    </span>
                    <StatusBadge status={p.status} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.tagline}</p>

                  {steps.length > 1 && (
                    <p className="mt-5 flex min-w-0 items-center gap-2 font-mono text-[10.5px] text-faint" aria-hidden>
                      <span className="truncate rounded border border-line px-1.5 py-0.5">{steps[0]}</span>
                      <span className="flex shrink-0 items-center gap-1">
                        <span className="h-px w-3 bg-line-strong" />
                        {steps.length - 2 > 0 && <span>{steps.length - 2} stages</span>}
                        <span className="h-px w-3 bg-line-strong" />
                      </span>
                      <span className="truncate rounded border border-line px-1.5 py-0.5">{steps[steps.length - 1]}</span>
                    </p>
                  )}

                  <div className="mt-auto flex items-end justify-between gap-3 pt-6">
                    <p className="line-clamp-1 font-mono text-[11px] text-faint">{p.technologies.filter((t) => !isPending(t)).map((t) => t.replace(/\s*\[[^\]]+\]/g, "")).slice(0, 4).join(" · ") || "—"}</p>
                    <ArrowUpRight size={16} className="shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden />
                  </div>
                </OpenProject>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
