import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { categoryLabels } from "@/data/projects";
import { site } from "@/data/profile";
import type { Project } from "@/data/types";
import { isPending, isUrl, visible } from "@/lib/utils";
import { StatusBadge, Tag, DomainDot, domainLabel } from "../ui/Badges";
import { GitHubIcon } from "../ui/Icons";
import { PendingChip, Txt } from "../ui/Pending";
import { FlowDiagram } from "./FlowDiagram";

/** Ten-part case study used by both the full-screen dialog and /projects/[slug]. */
export function CaseStudy({ project: p, titleId }: { project: Project; titleId?: string }) {
  const list = (items: string[] | undefined) => {
    const v = visible(items ?? []);
    if (v.length === 0) return site.showPlaceholders ? <PendingChip>[Details coming soon]</PendingChip> : null;
    return (
      <ul className="space-y-2">
        {v.map((x, i) => (
          <li key={i} className="flex gap-3 text-muted">
            <span className="mt-2.5 h-px w-3 shrink-0 bg-line-strong" aria-hidden />
            <Txt>{x}</Txt>
          </li>
        ))}
      </ul>
    );
  };
  const para = (t: string) =>
    isPending(t) && !site.showPlaceholders ? null : (
      <p className="leading-relaxed text-muted">
        <Txt>{t}</Txt>
      </p>
    );

  const sections: [string, ReactNode][] = [
    [
      "Overview",
      <div key="o" className="space-y-4">
        {para(p.description)}
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ["Role", p.role],
            ["Timeline", p.duration],
            ["Domain", domainLabel[p.domain]],
            ["Status", p.statusNote ?? p.status],
          ].map(([k, v]) => (
            <div key={k} className="min-w-0">
              <dt className="mono-label">{k}</dt>
              <dd className="mt-1 text-sm">
                <Txt>{v}</Txt>
              </dd>
            </div>
          ))}
        </dl>
      </div>,
    ],
    ["Problem", para(p.problem)],
    ["Approach", p.approach ? list(p.approach) : para(p.solution)],
    [
      "Architecture",
      p.architecture ? (
        <FlowDiagram arch={p.architecture} />
      ) : site.showPlaceholders ? (
        <PendingChip>[Diagram coming soon]</PendingChip>
      ) : null,
    ],
    [
      "Technologies",
      <div key="t" className="flex flex-wrap gap-2">
        {visible(p.technologies).map((t) => (
          <Tag key={t}>
            <Txt>{t}</Txt>
          </Tag>
        ))}
      </div>,
    ],
    ["Implementation", list(p.implementation ?? p.features)],
    ["Challenges", list(p.challenges)],
    ["Results", list(p.results)],
    ["Learnings", list(p.learnings)],
    ["Future Scope", list(p.futureScope)],
  ];

  return (
    <article className="mx-auto max-w-3xl">
      <header className="border-b border-line pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mono-label flex items-center gap-2">
            <DomainDot domain={p.domain} /> {p.code}
          </span>
          <StatusBadge status={p.status} />
          {p.categories.map((c) => (
            <Tag key={c}>{categoryLabels[c]}</Tag>
          ))}
        </div>
        <h1 id={titleId} className="mt-5 text-balance text-[clamp(1.9rem,5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
          {p.title}
        </h1>
        <p className="mt-3 text-lg text-muted">{p.tagline}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {isUrl(p.github) && (
            <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:border-line-strong">
              <GitHubIcon /> Source <ArrowUpRight size={14} />
            </a>
          )}
          {isUrl(p.liveDemo) && (
            <a href={p.liveDemo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:border-line-strong">
              Live demo <ArrowUpRight size={14} />
            </a>
          )}
          {!isUrl(p.github) && p.github && site.showPlaceholders && <PendingChip>{p.github}</PendingChip>}
        </div>
      </header>

      <div className="divide-y divide-line">
        {sections.map(([title, body], i) =>
          body ? (
            <section key={title} className="grid gap-3 py-8 sm:grid-cols-[180px_1fr] sm:gap-8">
              <h2 className="mono-label pt-1">
                <span className="text-fg">{String(i + 1).padStart(2, "0")}</span> — {title}
              </h2>
              <div className="min-w-0">{body}</div>
            </section>
          ) : null,
        )}
      </div>
    </article>
  );
}
