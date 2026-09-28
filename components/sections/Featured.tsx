import { ArrowUpRight, Scale, ShieldCheck, UserCheck, Zap } from "lucide-react";
import { featuredProject as p } from "@/data/projects";
import { aiLayer, platformLayer, riskRules, servicenowSkills } from "@/data/servicenow";
import { visible } from "@/lib/utils";
import { ConsistencyDemo } from "../lab/ConsistencyDemo";
import { FlowDiagram } from "../lab/FlowDiagram";
import { OpenProject } from "../lab/OpenProject";
import { StatusBadge, Tag } from "../ui/Badges";
import { Txt } from "../ui/Pending";
import { Reveal } from "../ui/Reveal";
import { Section, Serif } from "../ui/Section";

export function Featured() {
  return (
    <Section
      id="featured"
      index="02"
      eyebrow="Featured build · ServiceNow × Generative AI"
      title={
        <>
          {p.title}. <Serif>AI assists, humans decide.</Serif>
        </>
      }
      intro={p.description}
    >
      {/* Overview + lifecycle */}
      <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr]">
        <Reveal>
          <div className="card flex h-full flex-col p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mono-label">{p.code}</span>
              <StatusBadge status={p.status} />
              <Tag>Team hackathon</Tag>
            </div>
            <p className="mt-4 text-sm text-muted">
              <Txt>{p.statusNote ?? ""}</Txt>
            </p>

            <h3 className="mono-label mt-8">Design principle</h3>
            <p className="mt-2 text-lg font-medium leading-snug tracking-tight">
              No hardcoded document rules. Requirements are data.
            </p>
            <ol className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[12px] text-muted">
              {["Claim Type", "Document Rules", "Required Documents", "Validation"].map((s, i) => (
                <li key={s} className="flex items-center gap-2">
                  {i > 0 && <span className="text-faint" aria-hidden>→</span>}
                  <span className="rounded-md border border-line px-2 py-1">{s}</span>
                </li>
              ))}
            </ol>

            <h3 className="mono-label mt-8">Capabilities</h3>
            <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-muted">
                  <span className="mt-[0.6em] size-1 shrink-0 rounded-full bg-bridge" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap gap-2 pt-8">
              <OpenProject
                slug={p.slug}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-fg px-4 text-sm font-medium text-bg hover:opacity-90"
              >
                Read the case study <ArrowUpRight size={15} />
              </OpenProject>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="card h-full p-5 sm:p-7">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="mono-label text-fg">Architecture · claim lifecycle</h3>
              <span className="mono-label hidden sm:inline">4-table model</span>
            </div>
            <div className="mt-5">{p.architecture && <FlowDiagram arch={p.architecture} compact />}</div>
          </div>
        </Reveal>
      </div>

      {/* Now Assist + risk */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <ConsistencyDemo />
        </Reveal>
        <Reveal delay={0.08}>
          <div className="card h-full p-5 sm:p-6">
            <p className="mono-label text-fg">Risk engine · decision routing</p>
            <div className="mt-5 grid grid-cols-7 gap-1.5" aria-label="Seven fraud and risk rules">
              {visible(riskRules).length > 0
                ? riskRules.map((r, i) => (
                    <div key={i} className="flex aspect-square flex-col items-center justify-center rounded-lg border border-line bg-bg/40 font-mono text-[11px] text-muted" title={r}>
                      R{i + 1}
                    </div>
                  ))
                : null}
            </div>
            <p className="mt-2 text-xs text-muted">
              Seven fraud/risk rules → one transparent risk score → a risk band.{" "}
              <Txt>[ADD RULE NAMES & BAND THRESHOLDS]</Txt>
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Route icon={<Zap size={16} />} tone="var(--ok)" title="Low risk" body="Eligible for auto fast-track." />
              <Route icon={<Scale size={16} />} tone="var(--warn)" title="Higher risk / flagged" body="Requires human adjuster review." />
            </div>
            <div className="mt-3 flex items-start gap-3 rounded-xl border border-line p-4 text-sm">
              <UserCheck size={16} className="mt-0.5 shrink-0 text-signal" aria-hidden />
              <p className="text-muted">
                <span className="text-fg">Least-busy adjuster auto-assignment</span> spreads review work evenly.
              </p>
            </div>
            <div className="mt-3 flex items-start gap-3 rounded-xl border border-bridge/30 bg-bridge/[0.05] p-4 text-sm">
              <ShieldCheck size={16} className="mt-0.5 shrink-0 text-bridge" aria-hidden />
              <p>
                <span className="font-medium">Human in the loop, always.</span>{" "}
                <span className="text-muted">AI extracts and cross-checks. It never makes the final insurance decision.</span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ServiceNow skills + platform architecture */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="card h-full p-5 sm:p-7">
            <p className="mono-label text-fg">ServiceNow toolkit</p>
            <p className="mt-2 text-sm text-muted">Certified System Administrator and Certified Application Developer.</p>
            {(
              [
                ["Development", servicenowSkills.development],
                ["Platform", servicenowSkills.platform],
              ] as const
            ).map(([k, list]) => (
              <div key={k} className="mt-6">
                <h3 className="mono-label">{k}</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {list.map((s) => (
                    <li key={s}>
                      <Tag>{s}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="card h-full p-5 sm:p-7">
            <p className="mono-label text-fg">How a ServiceNow app is layered</p>
            <div className="mt-5 grid gap-8 sm:grid-cols-2">
              {[platformLayer, aiLayer].map((a) => (
                <div key={a.title} className="min-w-0">
                  <h3 className="mono-label mb-3">{a.title}</h3>
                  <FlowDiagram arch={a} compact />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function Route({ icon, tone, title, body }: { icon: React.ReactNode; tone: string; title: string; body: string }) {
  return (
    <div className="rounded-xl border p-4" style={{ borderColor: `color-mix(in oklab, ${tone} 35%, transparent)` }}>
      <p className="flex items-center gap-2 text-sm font-medium" style={{ color: tone }}>
        {icon} {title}
      </p>
      <p className="mt-1 text-sm text-muted">{body}</p>
    </div>
  );
}
