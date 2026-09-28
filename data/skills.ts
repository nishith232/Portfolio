import type { SkillCluster } from "./types";

/** No proficiency percentages — skills link to where they were actually used
 *  (see lib/skill-index.ts). Names must match `technologies` in projects.ts /
 *  experience.ts for the link to work. */
export const skillClusters: SkillCluster[] = [
  {
    id: "programming",
    title: "Programming",
    domain: "logic",
    blurb: "Languages I write in.",
    skills: ["Java", "Python", "C", "C++", "JavaScript"],
  },
  {
    id: "cs",
    title: "Computer Science",
    domain: "logic",
    blurb: "The fundamentals underneath.",
    skills: [
      "Data Structures",
      "Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "Distributed Systems",
    ],
  },
  {
    id: "web",
    title: "Web / Software",
    domain: "logic",
    blurb: "Full-stack building blocks.",
    skills: ["React.js", "Node.js", "Express.js", "REST APIs", "JWT", "MongoDB"],
  },
  {
    id: "ai",
    title: "AI / Data",
    domain: "logic",
    blurb: "From raw data to predictions.",
    skills: ["Machine Learning", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Streamlit"],
  },
  {
    id: "servicenow",
    title: "ServiceNow",
    domain: "bridge",
    blurb: "Enterprise apps and automation.",
    skills: [
      "App Engine Studio",
      "Custom Tables",
      "Data Modeling",
      "Business Rules",
      "Client Scripts",
      "Script Includes",
      "UI Policies",
      "GlideRecord",
      "Flow Designer",
      "Now Assist",
      "ITSM",
      "Service Catalog",
      "Import Sets",
      "REST Integrations",
    ],
  },
  {
    id: "vlsi",
    title: "Electronics / VLSI",
    domain: "signal",
    blurb: "Digital design down to transistors.",
    skills: ["Verilog", "RTL Design", "Functional Verification", "Cadence Virtuoso", "MATLAB", "Vivado", "Digital Design"],
  },
  {
    id: "embedded",
    title: "Embedded / IoT",
    domain: "signal",
    blurb: "Where code meets the physical world.",
    skills: ["ESP32", "Sensors", "Embedded Systems"],
  },
  {
    id: "tools",
    title: "Tools",
    domain: "bridge",
    blurb: "Everyday workbench.",
    skills: ["Git", "GitHub", "VS Code", "ServiceNow Studio", "Streamlit"],
  },
  {
    id: "networking",
    title: "Networking",
    domain: "signal",
    blurb: "How systems talk.",
    skills: ["Cisco Packet Tracer"],
  },
];

/** The two tracks and where they meet (About section). */
export const tracks = {
  signal: {
    title: "Electronics track",
    steps: ["ECE", "Digital Design", "VLSI", "Embedded Systems", "IoT"],
  },
  logic: {
    title: "Computing track",
    steps: ["Programming", "Software", "AI / ML", "Data", "Automation", "ServiceNow"],
  },
  overlap: [
    { title: "IoT systems", note: "Sensors and ESP32 firmware feeding software you can monitor and control." },
    { title: "Hardware-aware software", note: "Knowing timing, signals and constraints makes me a better software engineer." },
    { title: "Intelligent automation", note: "Data, ML and enterprise workflows that keep humans in the loop." },
  ],
};
