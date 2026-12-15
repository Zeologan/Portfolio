export const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Python & Django",
    detail: "Started my development career building backend logic and APIs with Python and Django.",
  },
  {
    step: "02",
    title: "Frontend Engineering",
    detail: "Transitioned into frontend development, shipping 50+ responsive screens in React and Angular.",
  },
  {
    step: "03",
    title: "Applied GenAI at Work",
    detail: "Built an LLM-powered ATS Resume Score Checker (7,000+ students) and an internal policy chatbot prototype.",
  },
  {
    step: "04",
    title: "Next: Full-Time GenAI",
    detail: "Focusing on production LLM, RAG, and agentic systems paired with my React and Python background.",
  },
];

export const SKILL_GROUPS = [
  {
    index: "01",
    id: "genai",
    title: "Generative AI & RAG",
    summary: "Designing retrieval pipelines, prompt workflows, and structured LLM outputs for real products.",
    skills: [
      "LLM APIs (Groq, OpenAI)",
      "RAG (Retrieval-Augmented Generation)",
      "LangChain",
      "ChromaDB & Vector DBs",
      "Prompt Engineering",
      "Structured Outputs (JSON)",
      "AI Agents & Tool Calling",
    ],
  },
  {
    index: "02",
    id: "frontend",
    title: "Frontend Engineering",
    summary: "Building accessible, responsive interfaces and conversational AI UIs in React and Angular.",
    skills: [
      "React",
      "Angular",
      "TypeScript",
      "JavaScript",
      "HTML5 & CSS3",
      "Tailwind CSS",
      "Responsive UI Architecture",
    ],
  },
  {
    index: "03",
    id: "backend",
    title: "Backend & Data",
    summary: "Developing RESTful APIs, authentication workflows, and relational + caching layers.",
    skills: [
      "Python",
      "Django",
      "FastAPI",
      "RESTful APIs",
      "JWT Authentication",
      "MySQL",
      "PostgreSQL (Basic)",
      "Redis",
      "SQL",
    ],
  },
  {
    index: "04",
    id: "tools",
    title: "AI Coding & Dev Tools",
    summary: "Accelerating multi-file iteration, API testing, and version-controlled delivery.",
    skills: [
      "Cursor",
      "Google Antigravity",
      "Codex (IDE)",
      "Git & GitHub",
      "Postman",
      "VS Code",
    ],
  },
];

export const PROJECTS = [
  {
    id: "ats-resume-checker",
    title: "AI-Powered ATS Resume Score Checker",
    category: "Work Case Study · ITVedant",
    status: "Shipped",
    statusTone: "emerald",
    metric: "7,000+ Active Students",
    shortDesc:
      "Automated resume validation, ATS scoring, and LLM-guided improvement suggestions on the student portal.",
    stack: ["React", "LLM APIs", "Python Django", "MySQL", "Redis"],
    problem:
      "Trainers had to manually review thousands of student resumes before sharing them with the placement department, creating bottlenecks and inconsistent formatting.",
    role:
      "Designed and built the frontend upload, validation, and scoring experience in React and integrated the automated LLM scoring and placement-ready formatting workflow.",
    flowSteps: [
      {
        label: "01. Upload & Validate",
        detail: "Students upload their resume on the portal; the system validates structure and parses content against target job roles.",
      },
      {
        label: "02. Score >= 80 (Auto-Eligible)",
        detail: "Resumes scoring 80 or above automatically unlock job applications and transition in placement-ready format.",
      },
      {
        label: "03. Score < 80 (LLM Fixes)",
        detail: "An LLM generates specific, actionable edits so students can fix gaps and re-submit without manual trainer review.",
      },
    ],
    impact:
      "Delivered to 7,000+ active students, eliminating manual trainer review and streamlining placement-ready resume handoffs.",
    improveNext:
      "Add role-specific skill gap heatmaps and track before/after score deltas across re-submissions.",
    links: {
      github: null,
      demo: null,
      note: "Internal company feature — source code and internal URLs are private.",
    },
  },
  {
    id: "employee-policy-chatbot",
    title: "Internal Policy Chatbot for Employees",
    category: "Work Case Study · ITVedant",
    status: "In Progress / Prototype",
    statusTone: "amber",
    metric: "Prototype Stage",
    shortDesc:
      "Internal RAG assistant enabling employees to query company policies and rules in plain English.",
    stack: ["RAG", "LLM", "Vector DB", "React", "FastAPI"],
    problem:
      "Company policies and operational rules are spread across internal documents, making quick self-service lookups slow for employees.",
    role:
      "Building the prototype RAG pipeline and React chat interface to retrieve relevant policy sections and generate grounded answers.",
    flowSteps: [
      {
        label: "01. Policy Chunking",
        detail: "Internal policy documents are indexed into a vector database (kept strictly internal and excluded from public repos).",
      },
      {
        label: "02. Semantic Retrieval",
        detail: "Employee queries retrieve the most relevant policy passages via FastAPI.",
      },
      {
        label: "03. Grounded Response",
        detail: "The LLM answers strictly from retrieved policy chunks in the React chat UI.",
      },
    ],
    impact:
      "Currently in active prototype stage — not yet completed or released to production.",
    improveNext:
      "Add role-based document access controls, citation previews, and an internal evaluation set before pilot rollout.",
    links: {
      github: null,
      demo: null,
      note: "In progress internal prototype — policy content and internal data are not shared publicly.",
    },
  },
];

export const EXPERIENCE_BULLETS = [
  "Built an AI-powered ATS Resume Score Checker on the student portal for 7,000+ active students, automating resume screening and approval to eliminate manual trainer review.",
  "Building an internal policy chatbot (prototype stage) enabling employees to query company policies using RAG, FastAPI, and React.",
  "Designed and delivered 50+ responsive UI screens in Angular and React, including conversational interfaces for AI features.",
  "Integrated REST APIs and secure authentication workflows with backend teams, supporting a platform used by 10k+ students.",
  "Accelerated feature delivery and multi-file refactoring using Cursor, Google Antigravity, and Codex IDE.",
];

export const RECRUITER_FAQ = [
  {
    q: "What is your notice period?",
    a: "15 days — and I can join immediately if required.",
  },
  {
    q: "What roles and work modes are you open to?",
    a: "Looking for GenAI development roles (LLM & RAG applications) leveraging my React, Angular, and Python experience. Open to remote, hybrid, or onsite.",
  },
  {
    q: "Where are you based, and are you open to relocation?",
    a: "Based in Nerul, Maharashtra. Available to work from any area in Mumbai, and open to relocating to Pune.",
  },
  {
    q: "What are you learning and focusing on right now?",
    a: "Deepening my hands-on work in RAG systems, vector databases, evaluation pipelines, and production LLM applications.",
  },
];

export const AWARDS = [
  {
    id: "knowledge-architect-2025",
    title: "Knowledge Architect",
    type: "Annual Award",
    period: "2025",
    summary: "Recognized at the ITVedant Annual Awards for technical ownership and delivery.",
    image: "/images/award-2025.jpg",
  },
  {
    id: "star-performer-aug-2025",
    title: "Star Performer",
    type: "Monthly Award",
    period: "August 2025",
    summary: "Recognized as Star Performer of the Month for an exceptional demo of skill.",
    image: "/images/award-star-performer.jpg",
  },
  {
    id: "knowledge-architect-2026",
    title: "Knowledge Architect",
    type: "Annual Award",
    period: "2026",
    summary: "Consecutive Annual Award recognition at ITVedant for sustained engineering impact.",
    image: "/images/award-2026.jpg",
  },
];
