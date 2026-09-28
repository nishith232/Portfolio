/**
 * Core identity. Edit here — every section, the resume page, SEO metadata and
 * the terminal all read from this file.
 */
export const site = {
  /** Production URL used for canonical links, sitemap and OG tags.
   *  Set NEXT_PUBLIC_SITE_URL in your hosting provider to override. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nishith.dev",
  brand: "Nishith.dev",
  title: "Adapa Nishith Reddy | Upcoming Engineer | Electronics, Software, AI & Automation",
  description:
    "Adapa Nishith Reddy is an ECE student at KL University, Hyderabad (CGPA 9.52), building across electronics, software, AI/ML, IoT, VLSI and ServiceNow enterprise automation.",
  /** Show "[ADD DETAILS]"-style placeholders. Set to false before sharing
   *  widely to hide every unfinished field automatically. */
  showPlaceholders: true,
  /** Show the phone number in the Contact section (it always appears on the résumé). */
  showPhone: false,
  resumePdf: "/Adapa-Nishith-Reddy-Resume.pdf",
  signature: "Engineering the next thing.",
};

export const profile = {
  name: "Adapa Nishith Reddy",
  firstName: "Nishith",
  initials: "ANR",
  identity: "Upcoming Engineer",
  headline: "Engineering across the stack — from signal to system.",
  statement: "Building across Electronics, Software, AI & Automation.",
  rotatingRoles: [
    "Electronics Engineer",
    "Software Developer",
    "AI/ML Enthusiast",
    "ServiceNow Developer",
    "Automation Builder",
    "Problem Solver",
    "IoT Explorer",
    "Digital Design Enthusiast",
  ],
  intro:
    "I study Electronics and Communication Engineering at KL University, Hyderabad. Most of what I build sits where hardware meets software: embedded and IoT systems, digital design, machine learning, and enterprise automation on ServiceNow.",
  location: "Hyderabad, Telangana, India",
  email: "2320040016ece@gmail.com",
  phone: "+91 8106343110",
  availability: "Open to internships & engineering roles · Graduating 2027",
  about: [
    "I'm a third-year Electronics and Communication Engineering student at KL University, Hyderabad. ECE is a good place to be curious. One week I'm writing Verilog for a FIFO, the next I'm cleaning a census dataset or wiring sensors to an ESP32.",
    "I stopped treating those as separate worlds. My ECE background gives me a feel for how hardware actually behaves, including signals, timing and constraints. Computer science gives me the tools to turn that understanding into software that people use.",
    "Right now that means machine learning projects, full-stack applications, IoT prototypes, RTL design and, most recently, enterprise automation on ServiceNow, where I'm building an insurance-claims platform that uses generative AI to help people decide, not to decide for them.",
    "I care about building things that work, understanding why they work, and explaining them clearly.",
  ],
  interests: [
    "Software Development",
    "AI / ML",
    "ServiceNow",
    "Enterprise Automation",
    "Data",
    "IoT",
    "Embedded Systems",
    "VLSI",
    "Digital Design",
    "Cloud",
    "Networking",
  ],
  /** Short verified facts for the hero strip — no invented metrics. */
  facts: [
    { value: "9.52", label: "CGPA · B.Tech ECE" },
    { value: "450+", label: "DSA problems solved" },
    { value: "CSA · CAD", label: "ServiceNow certified" },
    { value: "2nd", label: "Dev Rush · GDG KLH" },
  ],
};
