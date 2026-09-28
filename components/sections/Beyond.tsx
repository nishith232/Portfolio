import * as Icons from "lucide-react";
import { HelpCircle, Hammer, Lightbulb, Telescope } from "lucide-react";
import { hobbies } from "@/data/hobbies";
import { exploringNow, interests, personality, thoughts } from "@/data/interests";
import { site } from "@/data/profile";
import { isPending } from "@/lib/utils";
import { PendingChip, Txt } from "../ui/Pending";
import { Reveal } from "../ui/Reveal";
import { Section, Serif } from "../ui/Section";

const thoughtIcon = { idea: Lightbulb, question: HelpCircle, build: Hammer } as const;

export function Beyond() {
  const shownInterests = interests.filter((i) => site.showPlaceholders || !isPending(i.title));
  const shownHobbies = hobbies.filter((h) => site.showPlaceholders || !isPending(h.title));
  const confirmed = personality.filter((p) => p.confirmed);

  return (
    <Section
      id="beyond"
      index="10"
      eyebrow="Beyond the resume"
      title={
        <>
          What I&apos;m <Serif>thinking about</Serif> right now.
        </>
      }
      intro="The part of the lab that keeps changing: what I'm learning, the questions I keep coming back to, and the person behind the projects."
    >
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <div className="card h-full p-5 sm:p-7">
            <p className="mono-label flex items-center gap-2 text-fg">
              <Telescope size={13} aria-hidden /> Exploring now
            </p>
            <ul className="mt-5 divide-y divide-line">
              {exploringNow.map((e) => (
                <li key={e.topic} className="grid gap-1 py-3 sm:grid-cols-[220px_1fr] sm:gap-6">
                  <span className="text-sm font-medium">{e.topic}</span>
                  <span className="text-sm text-muted">{e.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="card h-full p-5 sm:p-7">
            <p className="mono-label text-fg">Notebook</p>
            <ul className="mt-5 space-y-3">
              {thoughts
                .filter((t) => site.showPlaceholders || !isPending(t.text))
                .map((t, i) => {
                  const Icon = thoughtIcon[t.kind];
                  return (
                    <li key={i} className="flex gap-3 rounded-xl border border-line p-4 text-sm">
                      <Icon size={15} className="mt-0.5 shrink-0 text-muted" aria-hidden />
                      <span>
                        <span className="mono-label mr-2">{t.kind}</span>
                        <Txt>{t.text}</Txt>
                      </span>
                    </li>
                  );
                })}
            </ul>
          </div>
        </Reveal>
      </div>

      {(shownInterests.length > 0 || shownHobbies.length > 0) && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {shownInterests.length > 0 && (
            <Reveal>
              <div className="card h-full p-5 sm:p-7">
                <p className="mono-label text-fg">Interests</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                  {shownInterests.map((it, i) => (
                    <li key={i} className="rounded-xl border border-dashed border-line p-4 text-sm">
                      <Txt className="font-medium">{it.title}</Txt>
                      <p className="mt-2 text-muted">
                        <Txt>{it.note}</Txt>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}
          {shownHobbies.length > 0 && (
            <Reveal delay={0.08}>
              <div className="card h-full p-5 sm:p-7">
                <p className="mono-label text-fg">Hobbies</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                  {shownHobbies.map((h, i) => {
                    const Icon = ((Icons as unknown as Record<string, Icons.LucideIcon>)[h.icon] ?? Icons.Sparkles);
                    return (
                      <li key={i} className="group rounded-xl border border-dashed border-line p-4 text-sm transition hover:border-line-strong">
                        <Icon size={16} className="text-muted transition group-hover:-rotate-6 group-hover:text-fg" aria-hidden />
                        <p className="mt-3">
                          <Txt className="font-medium">{h.title}</Txt>
                        </p>
                        <p className="mt-2 text-muted">
                          <Txt>{h.story}</Txt>
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          )}
        </div>
      )}

      {(confirmed.length > 0 || site.showPlaceholders) && (
        <Reveal>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="mono-label mr-2">Personality</span>
            {(confirmed.length ? confirmed : personality).map((p) => (
              <span key={p.trait} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                {p.trait}
              </span>
            ))}
            {confirmed.length === 0 && <PendingChip>[CONFIRM TRAITS IN data/interests.ts]</PendingChip>}
          </div>
        </Reveal>
      )}
    </Section>
  );
}
