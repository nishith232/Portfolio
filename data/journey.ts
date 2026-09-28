import type { Domain } from "./types";

/** Learning journey — shows how interests expanded rather than jumped. */
export const journey: { title: string; note: string; domain: Domain }[] = [
  { title: "ECE Foundation", note: "Circuits, signals and systems: how hardware behaves.", domain: "signal" },
  { title: "Programming", note: "Java, Python, C and C++: turning ideas into instructions.", domain: "logic" },
  { title: "Data Structures & Algorithms", note: "450+ problems. Learning to think in efficient steps.", domain: "logic" },
  { title: "AI / ML", note: "From census data to a deployed Streamlit predictor.", domain: "logic" },
  { title: "Software Development", note: "Full-stack apps with auth, APIs and real data models.", domain: "logic" },
  { title: "Cloud", note: "AWS Cloud Practitioner: where software actually runs.", domain: "bridge" },
  { title: "VLSI / Digital Design", note: "Verilog RTL, verification, Cadence Virtuoso, Vivado.", domain: "signal" },
  { title: "Embedded & IoT", note: "ESP32 and sensors: hardware and software together.", domain: "signal" },
  { title: "ServiceNow", note: "CSA and CAD certified; building on App Engine.", domain: "bridge" },
  { title: "Enterprise Automation", note: "Flows, rules and data models that run a business process.", domain: "bridge" },
  { title: "AI + ServiceNow", note: "Now Assist inside workflows, with humans kept in control.", domain: "bridge" },
  { title: "What's next", note: "Wherever hardware, software and AI meet.", domain: "bridge" },
];

export const buildProcess: { title: string; detail: string }[] = [
  { title: "Understand the problem", detail: "Who is it for, what hurts, and what does 'done' look like?" },
  { title: "Break it into components", detail: "Tables, modules, signals, services: smaller parts I can reason about." },
  { title: "Design the solution", detail: "Data model and flow first; the architecture on paper before code." },
  { title: "Build a working prototype", detail: "Something real that runs end-to-end, even if rough." },
  { title: "Test and validate", detail: "Edge cases, wrong inputs, and whether it actually solves the problem." },
  { title: "Improve", detail: "Refactor, harden and simplify based on what testing showed." },
  { title: "Document and communicate", detail: "If I can't explain it clearly, it isn't finished." },
];
