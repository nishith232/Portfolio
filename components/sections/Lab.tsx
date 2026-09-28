import { buildProcess } from "@/data/journey";
import { ProjectLab } from "../lab/ProjectLab";
import { SkillEcosystem } from "../lab/SkillEcosystem";
import { Reveal } from "../ui/Reveal";
import { Section, Serif } from "../ui/Section";

export function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Project lab"
      title={
        <>
          Things I&apos;ve built, <Serif>from silicon to software.</Serif>
        </>
      }
      intro="Filter by domain. Every project opens as a full case study with its problem, architecture, implementation and what I learned. Unfinished details are marked as such rather than guessed."
    >
      <ProjectLab />
    </Section>
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      index="05"
      eyebrow="Skill ecosystem"
      title="Skills, linked to where they were used."
      intro="No percentage bars. Pick any skill to see the projects and experience behind it."
    >
      <SkillEcosystem />
    </Section>
  );
}

export function Process() {
  return (
    <Section
      id="process"
      index="06"
      eyebrow="How I build"
      title={
        <>
          A repeatable way <Serif>to get to working.</Serif>
        </>
      }
    >
      <ol className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        {buildProcess.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.04} className="min-w-0">
            <div className="card spotlight relative flex h-full flex-col p-5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-bridge">{String(i + 1).padStart(2, "0")}</span>
                <span className="h-px flex-1 bg-gradient-to-r from-line-strong to-transparent" aria-hidden />
                {i === 6 && <span className="mono-label">↺ loop</span>}
              </div>
              <h3 className="mt-6 text-[15px] font-medium leading-snug">{s.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{s.detail}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
