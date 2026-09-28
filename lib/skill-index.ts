import { projects } from "@/data/projects";
import { experience } from "@/data/experience";

export interface SkillUse {
  label: string;
  kind: "project" | "experience";
  slug?: string;
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/\[[^\]]*\]/g, "")
    .replace(/\.js\b/, "")
    .replace(/[^a-z0-9+#]/g, "");

/** Aliases so a skill name matches the way a project lists it. */
const aliases: Record<string, string[]> = {
  appenginestudio: ["servicenowappengine"],
  itsm: ["itsmfundamentals"],
  restapis: ["restintegrations"],
  restintegrations: ["restapis"],
  github: ["git"],
};

export function usesOf(skill: string): SkillUse[] {
  const key = norm(skill);
  const keys = new Set([key, ...(aliases[key] ?? [])]);
  const out: SkillUse[] = [];
  for (const e of experience) {
    if (e.technologies.some((t) => keys.has(norm(t))))
      out.push({ label: `${e.label} · ${e.organization}`, kind: "experience" });
  }
  for (const p of projects) {
    if (p.technologies.some((t) => keys.has(norm(t)))) out.push({ label: p.title, kind: "project", slug: p.slug });
  }
  return out;
}
