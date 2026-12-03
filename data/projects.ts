import type { Project, ProjectCategory } from "./types";

/**
 * Projects. Truthfulness rule: nothing here states a metric, result or detail
 * that was not provided. Unknown values use "[ADD …]" placeholders, which the
 * UI renders as pending chips (or hides when site.showPlaceholders = false).
 */

const PENDING = "[ADD DETAILS]";

export const categoryLabels: Record<ProjectCategory | "all", string> = {
  all: "All",
  software: "Software",
  "ai-ml": "AI / ML",
  servicenow: "ServiceNow",
  electronics: "Electronics",
  iot: "IoT",
  vlsi: "VLSI",
  data: "Data",
  hackathons: "Hackathons",
};

export const projects: Project[] = [
  {
    title: "Kavach — Multilingual Scam Shield",
    slug: "kavach-multilingual-scam-shield",
    code: "PRJ-08",
    categories: ["ai-ml", "software", "data", "iot"],
    domain: "bridge",
    featured: true,
    tagline: "An AI-powered scam detector that understands Indian languages and speaks the warning back.",
    description:
      "Kavach is a multilingual scam detection system that checks suspicious text, voice recordings, notifications and call recordings, then explains whether a message is likely fraudulent and what the user should do.",
    problem:
      "Fake digital-arrest calls, KYC-expiry messages, electricity-disconnection threats and investment scams reach millions of Indians every day. Victims are often elderly or not comfortable with English, while a phone call can leave no text for an existing detector to analyse.",
    solution:
      "A two-layer FastAPI system combines multilingual keyword safety rules with LLM reasoning over Indian scam playbooks. Gnani Prisma transcribes speech and separates speakers, while Gnani Timbre provides text or voice responses in the user's language.",
    approach: [
      "Accept text, voice notes, uploaded recordings or Android notification messages.",
      "Use a deterministic multilingual keyword scan to set a risk floor.",
      "Transcribe and diarize call audio with Gnani Prisma.",
      "Use LLM reasoning over verified Indian scam playbooks to produce a structured verdict.",
      "Quote exact red-flag words, explain the facts and recommend next actions.",
      "Deliver the answer as text, voice or both in the chosen language.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Gnani Prisma",
      "Gnani Timbre",
      "LLM / OpenAI-compatible API",
      "Groq",
      "Kotlin",
      "Jetpack Compose",
      "Android",
      "NotificationListenerService",
      "Render",
      "Playwright",
      "Pytest",
    ],
    status: "completed",
    statusNote: "Includes a live web application and an Android notification-shield app.",
    role: "Developer [ADD YOUR SPECIFIC CONTRIBUTIONS]",
    duration: "[ADD DATES]",
    github: "https://github.com/nishith232/Kavach",
    liveDemo: "https://kavach-yqti.onrender.com",
    architecture: {
      title: "Scam detection pipeline",
      caption: "Text or voice enters one of the interfaces and passes through transcription, risk analysis and response generation.",
      stages: [
        [
          { id: "text", label: "Text / SMS", detail: "Suspicious text or message content." },
          { id: "voice", label: "Voice / Recording", detail: "Mic input, voice notes or uploaded call recordings." },
          { id: "android", label: "Android Notifications", detail: "SMS, WhatsApp, Telegram and email notifications scanned by the shield app." },
        ],
        [{ id: "prisma", label: "Gnani Prisma", tone: "ai", detail: "Transcribes audio and supports speaker-aware long-call processing." }],
        [{ id: "keyword", label: "Multilingual Risk Scan", detail: "A deterministic keyword and safety layer sets a minimum risk floor." }],
        [{ id: "llm", label: "LLM Verdict", tone: "accent", detail: "Reasons over Indian scam playbooks and produces structured verdict data." }],
        [
          { id: "textout", label: "Text Response", detail: "Verdict, evidence, explanation and actions." },
          { id: "timbre", label: "Gnani Timbre", tone: "ai", detail: "Spoken warning or explanation in the user's language." },
        ],
      ],
    },
    features: [
      "Detection across text, call recordings and voice notes",
      "Support for 11 Indian languages and Hinglish",
      "Verbatim red-flag evidence and counter-facts",
      "Text, voice or combined responses",
      "Speaker-aware transcription for call recordings",
      "Automatic Android notification scanning",
      "On-device keyword screening with server-side AI analysis",
      "Spoken scam warnings with a one-tap call to 1930",
      "Message history with fraud, suspicious and genuine filters",
      "Voice assistant for querying saved scan history",
      "Follow-up questions with conversation memory",
    ],
    implementation: [
      "FastAPI backend exposed through a REST message endpoint.",
      "Prisma REST and Batch STT integration for short and long audio.",
      "Timbre TTS integration with long-text chunking and audio joining.",
      "Deterministic keyword layer designed to avoid false alarms on genuine messages.",
      "Kotlin/Jetpack Compose Android app with NotificationListenerService.",
      "Android-side history, risk filtering and voice-assistant interactions.",
      "Automated tests and a 56-case scam benchmark.",
    ],
    challenges: [
      "Handling regional-language and code-mixed text without relying only on English keywords.",
      "Avoiding false alarms on genuine OTP, bank and delivery messages.",
      "Combining deterministic safeguards with probabilistic LLM reasoning.",
      "Making call, notification and web interactions work across different audio and language formats.",
    ],
    results: [
      "The README reports 74 automated tests and a 56-case scam benchmark.",
      "Includes a live web demo and a downloadable Android application.",
    ],
    learnings: [
      "A deterministic safety layer can keep a probabilistic model from underestimating obvious scams.",
      "Regional-language output and voice access are essential for users who are not English-first.",
      "A scam detector is most useful when it explains evidence and immediate next actions, not only a score.",
    ],
    futureScope: [
      "Move additional reasoning to Gnani's Evon model.",
      "Add live call-audio checks.",
      "Add more regional-language scam playbooks.",
      PENDING,
    ],
  },
  {
    title: "Insurance Claim Processing Hub",
    slug: "insurance-claim-processing-hub",
    code: "PRJ-01",
    categories: ["servicenow", "ai-ml", "hackathons"],
    domain: "bridge",
    featured: true,
    tagline: "Motor-insurance claims on ServiceNow: AI assists, humans decide.",
    description:
      "An insurance claim processing application built on ServiceNow to streamline motor insurance claims while keeping final decisions under human control.",
    problem:
      "A motor insurance claim depends on several documents that must agree with each other and with the policy. Checking them by hand is slow and inconsistent, and document requirements hardcoded into scripts become brittle when a claim type changes.",
    solution:
      "A ServiceNow application with a four-table data model. It validates the policy first, derives required documents from configurable claim-type rules, scores fraud risk with seven rules, and uses Now Assist to extract and cross-check document data. Low-risk claims can be fast-tracked. Everything else goes to the least-busy human adjuster.",
    approach: [
      "Policy-first: no claim proceeds without a valid policy behind it.",
      "Rules are data, not code: Claim Type → Document Rules → Required Documents → Validation.",
      "Score risk transparently with seven fraud/risk rules and map the score to a risk band.",
      "Use generative AI only for assistance (extraction and consistency checks), never for the decision.",
      "Route work fairly: auto-assign to the least-busy adjuster.",
    ],
    technologies: [
      "ServiceNow App Engine",
      "App Engine Studio",
      "Now Assist",
      "Generative AI",
      "Flow Designer",
      "Custom Tables",
      "Data Modeling",
      "Business Rules",
      "Client Scripts",
      "Script Includes",
      "UI Policies",
      "GlideRecord",
      "REST Integrations",
    ],
    status: "ongoing",
    statusNote: "Ongoing team hackathon project — LTM Hackathon in collaboration with ServiceNow.",
    role: "Team member [ADD YOUR SPECIFIC CONTRIBUTIONS]",
    duration: "2026 — ongoing [CONFIRM DATES]",
    architecture: {
      title: "Claim lifecycle",
      caption: "Select any stage to see what it does.",
      stages: [
        [
          { id: "policy", label: "Policy", detail: "Table 1: the policy a claim is made against. Validated first." },
          { id: "claim", label: "Claim", detail: "Table 2: the motor insurance claim, linked to a policy and claim type." },
          { id: "document", label: "Document", detail: "Table 3: submitted documents attached to a claim." },
          { id: "rules", label: "Claim Type Rules", detail: "Table 4: which documents each claim type requires. Configurable, not hardcoded." },
        ],
        [{ id: "validation", label: "Validation", detail: "Policy-first validation, then required-document checks derived from the rules table." }],
        [{ id: "flow", label: "Flow Designer", detail: "Orchestrates the claim through each stage." }],
        [{ id: "risk", label: "Risk Engine", detail: "Seven fraud/risk rules contribute to a risk score." }],
        [{ id: "nowassist", label: "Now Assist", tone: "ai", detail: "Generative AI extracts key fields (name, amount, date) from documents." }],
        [{ id: "consistency", label: "Consistency Checks", tone: "ai", detail: "Cross-document comparison of name, amount and date. Mismatches are flagged." }],
        [{ id: "band", label: "Risk Band", detail: "The score is mapped to a risk band." }],
        [
          { id: "fast", label: "Fast Track", tone: "ok", detail: "Low-risk claims can be fast-tracked." },
          { id: "human", label: "Human Review", tone: "human", detail: "Higher-risk or flagged claims require a human adjuster." },
        ],
        [{ id: "assign", label: "Adjuster Assignment", tone: "human", detail: "Auto-assigned to the least-busy adjuster. The final decision is always human." }],
      ],
    },
    features: [
      "Policy-first validation",
      "Rule-driven document requirements (no hardcoded rules)",
      "Fraud risk scoring with seven rules",
      "Risk bands",
      "Auto fast-track for low-risk claims",
      "Least-busy adjuster auto-assignment",
      "Human-in-the-loop decision making",
      "AI-assisted document extraction (Now Assist)",
      "Cross-document consistency checks: date, amount, name",
    ],
    implementation: [
      "Four custom tables: Policy, Claim, Document and Claim Type Document Rules.",
      "Business Rules and Script Includes (GlideRecord) for validation, rule lookup and risk scoring.",
      "Client Scripts and UI Policies for a guided claim form.",
      "Flow Designer orchestrating validation → scoring → routing.",
      "Now Assist for document extraction feeding consistency checks.",
      "REST integrations for external data exchange.",
    ],
    challenges: [
      "Keeping document requirements fully data-driven so a new claim type needs configuration, not code.",
      "Drawing a clear line between AI assistance and human decision-making.",
      PENDING,
    ],
    results: ["Project in progress. Results will be added once the hackathon concludes."],
    learnings: [
      "Designing a relational data model before building UI.",
      "Treating generative AI as an assistant inside a governed workflow.",
      "[ADD MORE AS THE PROJECT PROGRESSES]",
    ],
    futureScope: [
      "Richer extraction across more document types.",
      "Adjuster dashboards and workload analytics.",
      "[ADD DETAILS]",
    ],
  },
  {
    title: "PayGrade AI — Income Prediction",
    slug: "paygrade-ai",
    code: "PRJ-02",
    categories: ["ai-ml", "data", "software"],
    domain: "logic",
    tagline: "Income classification on census data, served through Streamlit.",
    description: "A machine learning system that classifies income using census datasets.",
    problem:
      "Given census attributes about a person, predict which income class they fall into, and make that prediction usable by someone who doesn't write Python.",
    solution:
      "A supervised classification pipeline (preprocessing, feature engineering, training, validation) wrapped in an interactive Streamlit interface for predictions.",
    approach: [
      "Dataset: census income data. [ADD DATASET SOURCE & SIZE]",
      "Preprocessing: cleaning, encoding categorical attributes, handling missing values.",
      "Feature engineering to strengthen predictive signals.",
      "Model: [ADD ALGORITHM(S) USED]",
      "Evaluation: model testing, validation and prediction reliability analysis.",
      "Deployment: interactive Streamlit app.",
    ],
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Streamlit", "Machine Learning"],
    status: "completed",
    role: "Developer",
    duration: "[ADD DATES]",
    github: "https://github.com/nishith232/Employee_Salary_prediction",
    architecture: {
      stages: [
        [{ id: "data", label: "Census Data", detail: "Raw census records." }],
        [{ id: "prep", label: "Preprocessing", detail: "Cleaning, encoding, missing values." }],
        [{ id: "fe", label: "Feature Engineering", detail: "Building stronger input features." }],
        [{ id: "model", label: "Model Training", detail: "Scikit-learn classifier. [ADD ALGORITHM]" }],
        [{ id: "eval", label: "Validation", detail: "Testing, validation, reliability analysis." }],
        [{ id: "app", label: "Streamlit App", tone: "accent", detail: "Interactive predictions." }],
      ],
    },
    features: [
      "Machine learning based income classification",
      "Data preprocessing",
      "Feature engineering",
      "Model testing and validation",
      "Prediction reliability analysis",
      "Interactive Streamlit interface",
    ],
    challenges: [PENDING],
    results: ["[ADD EVALUATION RESULTS — only real, measured numbers]"],
    learnings: [
      "Most of the work in ML is in the data, not the model.",
      "A model is only useful once someone else can use it.",
    ],
    futureScope: [PENDING],
  },
];

// Featured project for the homepage
export const featuredProject: Project =
  projects.find(
    (project) => project.slug === "insurance-claim-processing-hub"
  ) ?? projects[0]!;

// Get a project using its slug
export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

