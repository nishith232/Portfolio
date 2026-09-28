import type { Architecture } from "./types";

export const servicenowSkills = {
  development: [
    "App Engine Studio",
    "Custom Tables",
    "Data Modeling",
    "Business Rules",
    "Client Scripts",
    "Script Includes",
    "UI Policies",
    "GlideRecord",
    "Flow Designer",
  ],
  platform: ["Now Assist", "Generative AI", "ITSM Fundamentals", "Service Catalog", "Import Sets", "REST Integrations"],
};

export const platformLayer: Architecture = {
  title: "Platform layer",
  stages: [
    [{ id: "user", label: "User", tone: "human" }],
    [{ id: "catalog", label: "Service Catalog / App", detail: "Where a request or claim enters the platform." }],
    [{ id: "flow", label: "Flow Designer", detail: "Orchestrates approvals, tasks and automation." }],
    [{ id: "br", label: "Business Rules", detail: "Server-side logic on insert/update: validation and derived fields." }],
    [{ id: "si", label: "Script Includes", detail: "Reusable server logic, e.g. risk scoring and rule lookup." }],
    [{ id: "tables", label: "Tables", detail: "Custom data model queried via GlideRecord." }],
    [{ id: "rest", label: "REST / Integrations", detail: "Inbound and outbound APIs." }],
    [{ id: "ext", label: "External Systems" }],
  ],
};

export const aiLayer: Architecture = {
  title: "AI layer",
  stages: [
    [{ id: "docs", label: "Documents" }],
    [{ id: "na", label: "Now Assist", tone: "ai", detail: "Generative AI on the platform." }],
    [{ id: "ex", label: "Extraction", tone: "ai", detail: "Pulls name, amount and date from each document." }],
    [{ id: "cc", label: "Consistency Checks", tone: "ai", detail: "Compares extracted fields across documents." }],
    [{ id: "ra", label: "Risk Analysis", detail: "Seven rules produce a score and a risk band." }],
    [{ id: "hr", label: "Human Review", tone: "human", detail: "The adjuster makes the final decision." }],
  ],
};

/** Illustrative data for the Now Assist consistency demo (not real claims). */
export type Field = "name" | "amount" | "date";
export const consistencyBase: Record<Field, string> = {
  name: "Rahul",
  amount: "₹50,000",
  date: "12 Mar 2026",
};
export const consistencyScenarios: { id: string; label: string; claim: Partial<Record<Field, string>> }[] = [
  { id: "ok", label: "All consistent", claim: {} },
  { id: "name", label: "Name mismatch", claim: { name: "Rahul K." } },
  { id: "amount", label: "Amount mismatch", claim: { amount: "₹85,000" } },
  { id: "date", label: "Date mismatch", claim: { date: "02 Apr 2026" } },
];

/** Names of the seven fraud/risk rules are not published yet —
 *  fill these in and the UI updates automatically. */
export const riskRules: string[] = [
  "[ADD RULE 1]",
  "[ADD RULE 2]",
  "[ADD RULE 3]",
  "[ADD RULE 4]",
  "[ADD RULE 5]",
  "[ADD RULE 6]",
  "[ADD RULE 7]",
];
