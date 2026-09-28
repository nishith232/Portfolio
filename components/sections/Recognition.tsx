import { Award, ChevronDown, Cloud, Code2, Network, ShieldCheck, Sparkles, Trophy, Workflow } from "lucide-react";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";
import { hackathons } from "@/data/hackathons";
import type { Certification } from "@/data/types";
import { clean, isUrl } from "@/lib/utils";
import { OpenProject } from "../lab/OpenProject";
import { StatusBadge, Tag } from "../ui/Badges";
import { Txt } from "../ui/Pending";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";

const kindLabel = { milestone: "Milestone", award: "Award", participation: "Participation", ongoing: "Ongoing" } as const;

export function Achievements() {
  return (
    <Section
      id="achievements"
      index="08"
      eyebrow="Achievements & hackathons"
      title="Reported accurately."
      intro="Taking part is labelled as taking part. Results are shown only where they happened."
    >
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a, i) => (
          <Reveal as="li" key={a.title} delay={i * 0.05}>
            <div className="card spotlight flex h-full flex-col p-5">
              <span className="mono-label flex items-center gap-2">
                {a.kind === "award" ? <Trophy size={13} className="text-bridge" /> : <Award size={13} />}
                {kindLabel[a.kind]}
              </span>
              <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight">{a.title}</h3>
              <p className="mt-2 text-sm text-muted">
                <Txt>{a.detail}</Txt>
              </p>
            </div>
          </Reveal>
        ))}
      </ul>

      <h3 id="hackathons" className="mono-label mb-4 mt-14 text-fg">
        Hackathons · {hackathons.length}
      </h3>
      <ul className="space-y-2">
        {hackathons.map((h) => (
          <Reveal as="li" key={h.name}>
            <details className="card group overflow-hidden [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-4 gap-y-2 p-4 sm:p-5">
                <StatusBadge status={h.status} />
                <span className="min-w-0 flex-1">
                  <span className="font-medium">{h.name}</span>
                  <span className="text-muted"> · {h.organization}</span>
                </span>
                <span className="font-mono text-xs text-muted">{h.result}</span>
                <ChevronDown size={16} className="text-muted transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <dl className="grid gap-x-8 gap-y-4 border-t border-line p-4 text-sm sm:grid-cols-2 sm:p-5">
                {(
                  [
                    ["Problem", h.problem],
                    ["Role", h.role],
                    ["Solution", h.solution],
                    ["What I learned", h.learned],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k} className="min-w-0">
                    <dt className="mono-label">{k}</dt>
                    <dd className="mt-1 text-muted">
                      <Txt>{v}</Txt>
                    </dd>
                  </div>
                ))}
                {h.technologies.length > 0 && (
                  <div className="sm:col-span-2">
                    <dt className="mono-label">Technologies</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {h.technologies.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </dd>
                  </div>
                )}
                {h.projectSlug && (
                  <div className="sm:col-span-2">
                    <OpenProject slug={h.projectSlug} className="text-sm text-bridge underline-offset-4 hover:underline">
                      Open the project case study →
                    </OpenProject>
                  </div>
                )}
              </dl>
            </details>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

const areaIcon: Record<Certification["area"], typeof Cloud> = {
  servicenow: Workflow,
  cloud: Cloud,
  ai: Sparkles,
  programming: Code2,
  networking: Network,
};

export function Certifications() {
  return (
    <Section id="certifications" index="09" eyebrow="Certifications" title="Verified foundations.">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => {
          const Icon = areaIcon[c.area];
          return (
            <Reveal as="li" key={c.title} delay={i * 0.04}>
              <article className="card spotlight flex h-full flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-line text-muted" aria-hidden>
                    <Icon size={17} />
                  </span>
                  <ShieldCheck size={16} className="text-ok" aria-label="Certified" />
                </div>
                <p className="mono-label mt-5">{c.issuer}</p>
                <h3 className="mt-1.5 font-medium leading-snug">
                  <Txt>{c.title}</Txt>
                </h3>
                <div className="mt-auto space-y-1 pt-5 text-xs text-muted">
                  <p>
                    <Txt>{c.date}</Txt>
                  </p>
                  <p>
                    <Txt>{c.credentialId}</Txt>
                  </p>
                  {isUrl(c.verifyUrl) ? (
                    <a href={c.verifyUrl} target="_blank" rel="noreferrer" className="text-bridge hover:underline">
                      Verify credential ↗
                    </a>
                  ) : (
                    <p>
                      <Txt>{clean(c.verifyUrl)}</Txt>
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
