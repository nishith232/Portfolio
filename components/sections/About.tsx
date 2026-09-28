import { profile } from "@/data/profile";
import { tracks } from "@/data/skills";
import { DomainDot } from "../ui/Badges";
import { Reveal } from "../ui/Reveal";
import { Section, Serif } from "../ui/Section";

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title={
        <>
          Two disciplines, <Serif>one way of thinking.</Serif>
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <Reveal>
          <div className="space-y-5 text-[17px] leading-[1.75] text-muted">
            {profile.about.map((p, i) => (
              <p key={i} className={i === 0 ? "text-fg" : undefined}>
                {p}
              </p>
            ))}
          </div>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Areas of interest">
            {profile.interests.map((t) => (
              <li key={t} className="rounded-full border border-line px-3 py-1 text-[13px] text-muted">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card spotlight p-5 sm:p-7">
            <p className="mono-label">Map · how my fields relate</p>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-8">
              <Track domain="signal" title={tracks.signal.title} steps={tracks.signal.steps} />
              <Track domain="logic" title={tracks.logic.title} steps={tracks.logic.steps} />
            </div>
            <div className="relative mt-6 rounded-xl border border-bridge/30 bg-bridge/[0.04] p-4 sm:p-5">
              <p className="mono-label flex items-center gap-2 text-fg">
                <DomainDot domain="bridge" /> Where they overlap
              </p>
              <ul className="mt-3 space-y-3">
                {tracks.overlap.map((o) => (
                  <li key={o.title} className="text-sm">
                    <span className="font-medium">{o.title}</span>
                    <span className="text-muted"> — {o.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function Track({ domain, title, steps }: { domain: "signal" | "logic"; title: string; steps: string[] }) {
  const color = domain === "signal" ? "var(--signal)" : "var(--logic)";
  return (
    <div className="min-w-0">
      <p className="mono-label flex items-center gap-2">
        <DomainDot domain={domain} /> {title}
      </p>
      <ol className="relative mt-4 space-y-3 pl-4">
        <span aria-hidden className="absolute bottom-2 left-[3px] top-2 w-px" style={{ background: `linear-gradient(${color}, transparent)` }} />
        {steps.map((s) => (
          <li key={s} className="relative text-[13px] sm:text-sm">
            <span aria-hidden className="absolute -left-4 top-[0.55em] size-[7px] rounded-full border bg-surface" style={{ borderColor: color }} />
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}
