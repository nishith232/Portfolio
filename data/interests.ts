/**
 * "Beyond the Resume" content. Everything marked [ADD …] is waiting for you —
 * nothing here has been invented on your behalf.
 */

/** Update freely — this is the "What I'm exploring now" list. */
export const exploringNow: { topic: string; note: string }[] = [
  { topic: "Advanced ServiceNow development", note: "Scoped apps, cleaner Script Includes, better Flow Designer patterns." },
  { topic: "Now Assist & generative AI", note: "Where GenAI helps inside a workflow, and where it shouldn't decide." },
  { topic: "Enterprise automation", note: "Designing processes that stay auditable when automated." },
  { topic: "AI / ML", note: "Going beyond model.fit(): validation, reliability, deployment." },
  { topic: "Full-stack development", note: "React + Node services with proper auth and data modelling." },
  { topic: "Cloud", note: "Building on the AWS Cloud Practitioner foundation." },
  { topic: "System design", note: "Thinking about systems before writing code." },
  { topic: "Digital design & VLSI", note: "RTL, verification and the path from Verilog to silicon." },
  { topic: "Embedded systems", note: "More capable ESP32 builds; sensors to dashboards." },
];

/** Ideas and questions — edit to reflect what you're actually thinking about. */
export const thoughts: { kind: "idea" | "question" | "build"; text: string }[] = [
  { kind: "question", text: "How much of a workflow should AI touch before a human must step in?" },
  { kind: "question", text: "What does 'hardware-aware software' look like for an IoT product?" },
  { kind: "build", text: "[ADD A PROJECT YOU WANT TO BUILD NEXT]" },
  { kind: "idea", text: "[ADD A TECHNICAL IDEA YOU'RE EXPLORING]" },
];

/** Personal interests — provide the real ones. */
export const interests: { title: string; note: string }[] = [
  { title: "[ADD INTEREST]", note: "[ADD A LINE ABOUT IT]" },
  { title: "[ADD INTEREST]", note: "[ADD A LINE ABOUT IT]" },
  { title: "[ADD INTEREST]", note: "[ADD A LINE ABOUT IT]" },
];

/** Traits shown only when `confirmed: true`. Edit or confirm them. */
export const personality: { trait: string; confirmed: boolean }[] = [
  { trait: "Builder", confirmed: false },
  { trait: "Learner", confirmed: false },
  { trait: "Explorer", confirmed: false },
  { trait: "Problem Solver", confirmed: false },
  { trait: "Engineer", confirmed: false },
  { trait: "Team Player", confirmed: false },
];
