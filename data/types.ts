/**
 * Shared content types. Every piece of portfolio content lives in /data and is
 * typed here so the UI never has to hardcode facts.
 *
 * Placeholder convention: any string that starts with "[" and ends with "]"
 * (e.g. "[ADD DETAILS]") is treated as a *pending* value. It renders as a
 * dashed chip, and it is hidden entirely when `site.showPlaceholders` is false.
 */

export type Domain = "signal" | "logic" | "bridge";

export type ProjectCategory =
  | "software"
  | "ai-ml"
  | "servicenow"
  | "electronics"
  | "iot"
  | "vlsi"
  | "data"
  | "hackathons";

export type ProjectStatus = "ongoing" | "completed" | "details-pending";

export interface FlowNode {
  id: string;
  label: string;
  /** Short explanation revealed on hover / focus / tap. */
  detail?: string;
  /** Visual emphasis for key nodes (e.g. "Human Review"). */
  tone?: "default" | "accent" | "human" | "ai" | "ok" | "warn";
}

/** A left-to-right (or top-to-bottom on mobile) pipeline. Each stage may hold
 *  several parallel nodes, e.g. the four tables of a data model or a branch. */
export interface Architecture {
  title?: string;
  caption?: string;
  stages: FlowNode[][];
}

export interface Project {
  title: string;
  slug: string;
  /** Short code shown in spec headers, e.g. "PRJ-01". */
  code: string;
  categories: ProjectCategory[];
  domain: Domain;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  approach?: string[];
  technologies: string[];
  status: ProjectStatus;
  statusNote?: string;
  role: string;
  duration: string;
  github?: string;
  liveDemo?: string;
  images?: { src: string; alt: string }[];
  architecture?: Architecture;
  features: string[];
  implementation?: string[];
  challenges: string[];
  results: string[];
  learnings: string[];
  futureScope: string[];
  featured?: boolean;
}

export interface Experience {
  role: string;
  label: string;
  organization: string;
  start: string;
  end: string;
  location?: string;
  summary: string;
  points: string[];
  technologies: string[];
  context?: string;
}

export interface EducationItem {
  institution: string;
  qualification: string;
  period: string;
  score: string;
  scoreLabel: string;
  location?: string;
  current?: boolean;
}

export interface SkillCluster {
  id: string;
  title: string;
  domain: Domain;
  blurb: string;
  skills: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  area: "servicenow" | "cloud" | "ai" | "programming" | "networking";
  date: string;
  credentialId: string;
  verifyUrl: string;
}

export interface Achievement {
  title: string;
  detail: string;
  kind: "milestone" | "award" | "participation" | "ongoing";
}

export type HackathonStatus = "WINNER" | "RUNNER-UP" | "PARTICIPANT" | "ONGOING";

export interface Hackathon {
  name: string;
  organization: string;
  status: HackathonStatus;
  problem: string;
  role: string;
  solution: string;
  technologies: string[];
  result: string;
  learned: string;
  projectSlug?: string;
}
