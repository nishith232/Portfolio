import { Briefcase } from "lucide-react";
import { experience } from "@/data/experience";
import { Tag } from "../ui/Badges";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";

export function Experience() {
  return (
    <Section id="experience" index="03" eyebrow="Experience" title="Where I've applied it.">
      <ol className="space-y-6">
        {experience.map((e) => (
          <Reveal as="li" key={e.organization + e.start}>
            <article className="card spotlight grid gap-6 p-5 sm:p-8 md:grid-cols-[220px_1fr] md:gap-10">
              <div>
                <span className="grid size-10 place-items-center rounded-xl border border-line text-muted" aria-hidden>
                  <Briefcase size={17} />
                </span>
                <p className="mono-label mt-5">
                  {e.start} — {e.end}
                </p>
                <p className="mt-2 inline-flex rounded-full border border-bridge/40 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-bridge">
                  {e.label}
                </p>
              </div>
              <div className="min-w-0">
                <h3 className="text-2xl font-semibold tracking-tight">
                  {e.role} <span className="text-muted">· {e.organization}</span>
                </h3>
                <p className="mt-2 text-muted">{e.summary}</p>
                <ul className="mt-5 space-y-2.5">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[15px]">
                      <span className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" aria-hidden />
                      {pt}
                    </li>
                  ))}
                </ul>
                {e.context && <p className="mt-5 text-sm text-muted">{e.context}</p>}
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {e.technologies.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
