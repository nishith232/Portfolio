import { GraduationCap } from "lucide-react";
import { education } from "@/data/education";
import { journey } from "@/data/journey";
import { domainColor } from "../ui/Badges";
import { Reveal } from "../ui/Reveal";
import { Section, Serif } from "../ui/Section";
import { TraceLine } from "../lab/TraceLine";

export function Journey() {
  return (
    <Section
      id="journey"
      index="07"
      eyebrow="Journey & education"
      title={
        <>
          Interests that <Serif>expanded</Serif>, not jumped.
        </>
      }
      intro="Each step built on the one before it: circuits led to code, code led to data, and data led to automation."
    >
      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <ol className="relative pl-8">
          <TraceLine />
          {journey.map((j, i) => (
            <Reveal as="li" key={j.title} delay={Math.min(i * 0.03, 0.2)} className="relative pb-7 last:pb-0">
              <span
                aria-hidden
                className="absolute -left-8 top-1 grid size-[15px] place-items-center rounded-full border bg-bg"
                style={{ borderColor: domainColor[j.domain] }}
              >
                <span className="size-[5px] rounded-full" style={{ background: domainColor[j.domain] }} />
              </span>
              <p className="font-mono text-[11px] text-faint">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-0.5 font-medium">{j.title}</h3>
              <p className="mt-1 text-sm text-muted">{j.note}</p>
            </Reveal>
          ))}
        </ol>

        <div>
          <p className="mono-label mb-4 flex items-center gap-2">
            <GraduationCap size={14} aria-hidden /> Education
          </p>
          <ol className="space-y-3">
            {education.map((e, i) => (
              <Reveal as="li" key={e.institution} delay={i * 0.06}>
                <article className={`card p-5 ${e.current ? "border-bridge/40" : ""}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="mono-label">{e.period}</p>
                      <h3 className="mt-2 font-medium leading-snug">{e.institution}</h3>
                      <p className="mt-1 text-sm text-muted">{e.qualification}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-2xl font-semibold tracking-tight">{e.score}</p>
                      <p className="mono-label">{e.scoreLabel}</p>
                    </div>
                  </div>
                  {e.current && <p className="mt-4 font-mono text-[11px] text-bridge">● In progress · 3rd year</p>}
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
