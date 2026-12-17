export type Mood = "day" | "dusk" | "aurora";

export type AvatarEmote =
  | "idle"
  | "wave"
  | "coding"
  | "presenting"
  | "celebrate"
  | "dance"
  | "coffee";

export interface ProjectItem {
  slug: string;
  title: string;
  year: string;
  category: "AWS & AI Systems" | "AI Agents & Evals" | "Voice & Full-Stack" | "Security & FinTech";
  tagline: string;
  summary: string;
  accent: string;
  gradient: [string, string];
  role: string;
  event?: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  problem: string;
  solution: string;
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  isPrivate?: boolean;
}

export interface HighlightCard {
  id: string;
  badge: string;
  title: string;
  organization: string;
  quote: string;
  metric: string;
  repoUrl: string;
  isPrivate?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  accent: string;
  deckGradient: [string, string];
  credentialId?: string;
  credentialUrl?: string;
}

export const PROFILE = {
  name: "Siddhaarth K",
  shortName: "Siddhaarth",
  monogram: "SK",
  domain: "siddhaarthk.dev",
  url: "https://siddhaarthk.dev",
  role: "AI Systems & Cloud Engineer",
  education: "B.E. Computer Science & Engineering · VCET, Madurai",
  location: "Madurai, India",
  timezone: "Asia/Kolkata",
  availability: "Open for collaborations & internships",
  email: "hello@siddhaarthk.dev",
  hero: {
    headlineLine1: "Code That Speaks.",
    headlineLine2: "AI That Never Sleeps.",
    bio: "I'm Siddhaarth K, a CS student at VCET, exploring the world of AI and intelligent systems. Curious by nature. Building beyond boundaries. Always questioning. Constantly experimenting. Relentlessly building. The next idea is already in motion.",
    quips: [
      "That's me, asking AI to fix the bugs AI created.",
      "That's me, probably building something unusual.",
      "That's me, giving algorithms a personality.",
    ],
  },
  social: {
    linkedin: "https://www.linkedin.com/in/siddhaarth-k/",
    github: "https://github.com/ksiddhaarth07",
    googleDev: "https://g.dev/Siddhaarth_K",
    website: "https://siddhaarthk.dev/",
    email: "mailto:hello@siddhaarthk.dev",
  },
  capabilities: [
    {
      title: "AWS Serverless & AI Gateways",
      subtitle: "Self-optimising Bedrock routing, DynamoDB caching & CloudWatch telemetry (Modelshield)",
    },
    {
      title: "Governed AI Agents & Evals",
      subtitle: "Bedrock AgentCore guardrails, adversarial suites & retry benchmarks (AndonCore · EvalAI)",
    },
    {
      title: "Security & Scam Intelligence",
      subtitle: "Zero-fetch heuristic URL/message screening, PII redaction & Cognito RBAC (Scamtrace)",
    },
    {
      title: "Voice-First & Full-Stack Apps",
      subtitle: "Offline bilingual Tamil/English PWAs & cash-flow decision engines (KuralKhata · IBM LinuxONE)",
    },
  ],
  highlights: [
    {
      id: "are-the-campaigns-working",
      badge: "HackerRank Orchestrate · 24h AI Agent Hackathon",
      title: "Are-the-Campaigns-Working — Marketing AI Agent",
      organization: "Python · AI Agents · Public",
      quote:
        "Autonomous AI agent built during HackerRank's 24-hour Orchestrate hackathon to evaluate campaign performance, surface anomalies, and recommend data-backed optimizations.",
      metric: "24h AI Agent Build",
      repoUrl: "https://github.com/ksiddhaarth07/Are-the-Campaigns-Working-",
    },
    {
      id: "modelshield",
      badge: "AWS Serverless · Amazon Bedrock",
      title: "Modelshield — Adaptive AI Triage Gateway",
      organization: "TypeScript · Python · DynamoDB",
      quote:
        "Self-optimising serverless incident-triage gateway benchmarking Nova Pro vs. confidence-gated Nova Lite + 24h DynamoDB TTL caching with Cognito JWT, RBAC & CloudWatch EMF.",
      metric: "100-Ticket Benchmarked",
      repoUrl: "https://github.com/ksiddhaarth07/Modelshield",
    },
    {
      id: "kuralkhata",
      badge: "Bilingual Voice PWA · Zero API Keys",
      title: "KuralKhata — Voice-First Kirana Ledger",
      organization: "JavaScript · Web Speech NLP · Docker",
      quote:
        "100% offline-capable Tamil, Tanglish & English voice digital khata ledger, split-bill calculator, and instant UPI QR / WhatsApp receipt generator.",
      metric: "Offline · Tamil + EN",
      repoUrl: "https://github.com/ksiddhaarth07/KuralKhata",
    },
    {
      id: "email-ai",
      badge: "AI Workflow Automation · Private",
      title: "Email.AI — Personalized Email Automation",
      organization: "Python · LLM Workflows · Private",
      quote:
        "AI-powered email automation engine generating context-aware personalized outreach, smart follow-ups, and structured inbox workflows.",
      metric: "Private Build",
      repoUrl: "https://github.com/ksiddhaarth07/Email.AI",
      isPrivate: true,
    },
    {
      id: "andoncore",
      badge: "Amazon Bedrock AgentCore",
      title: "AndonCore — 5-Layer Governed AI Agent",
      organization: "Python · AWS SAM · Guardrails",
      quote:
        "Autonomous incident-governance agent with Bedrock Guardrails, synchronous before_tool_call hooks, scoped IAM, and transactional $50/hr cost caps.",
      metric: "9 / 9 Adversarial Pass",
      repoUrl: "https://github.com/ksiddhaarth07/AndonCore",
    },
    {
      id: "scamtrace",
      badge: "Privacy-First Threat Intelligence",
      title: "Scamtrace — 15-Signal Scam Screener",
      organization: "Python · AWS SAM · DynamoDB PITR",
      quote:
        "Explainable heuristic engine screening suspicious URLs & messages for punycode/homoglyph lures and PII-redacted community reports without ever fetching links.",
      metric: "51 / 51 Pytest Pass",
      repoUrl: "https://github.com/ksiddhaarth07/Scamtrace",
    },
    {
      id: "evalai",
      badge: "LLM Reliability Benchmark",
      title: "EvalAI — Safe-Retry Reasoning Suite",
      organization: "Python · 8 Original Tasks",
      quote:
        "Tests whether frontier LLMs reason soundly about idempotency, crash consistency, concurrency, and tenant isolation across 3 clean-context trials per task.",
      metric: "24 Clean Trials",
      repoUrl: "https://github.com/ksiddhaarth07/EvalAI",
    },
    {
      id: "buy-or-wait",
      badge: "IBM Z Datathon 2026",
      title: "Buy-Or-Wait — Cash-Flow Decision Engine",
      organization: "Python · Flask · IBM LinuxONE",
      quote:
        "Forecasts day-by-day 30/60/90-day cash flow on IBM LinuxONE (s390x) to recommend paying now, installments, or waiting while protecting essential bill reserves.",
      metric: "IBM LinuxONE s390x",
      repoUrl: "https://github.com/ksiddhaarth07/Buy-Or-Wait-IBM-Z-Datathon",
    },
    {
      id: "ai-codereview-mvp",
      badge: "AI Code Review Agent · MIT",
      title: "AI_CodeReview_Premium_MVP",
      organization: "Automated PR Analysis · Security Flaws",
      quote:
        "AI-powered platform simulating real code reviews—analyzing pull requests, detecting bugs from logic errors to security flaws, giving line-by-line feedback, and making merge decisions.",
      metric: "PR Review Agent",
      repoUrl: "https://github.com/ksiddhaarth07/AI_CodeReview_Premium_MVP",
    },
    {
      id: "neura-agent-website",
      badge: "Web Frontend · HTML",
      title: "Neura-Agent-Website",
      organization: "HTML · Agent Landing UI · Public",
      quote:
        "Clean frontend showcase website built for the Neura AI Agent experience with responsive layout and interactive sections.",
      metric: "Public Web Build",
      repoUrl: "https://github.com/ksiddhaarth07/Neura-Agent-Website",
    },
  ] as HighlightCard[],
  projects: [
    {
      slug: "modelshield",
      title: "Modelshield",
      year: "2026",
      category: "AWS & AI Systems",
      tagline: "Self-optimising AWS serverless AI incident-triage gateway with Well-Architected proof.",
      summary:
        "Deploys parallel v1 (100% Nova Pro) vs. v2 (adaptive Nova Lite router + tenant-scoped DynamoDB 24h TTL cache) stacks with Cognito JWT, RBAC, and CloudWatch EMF benchmarking.",
      accent: "#2CF5A4",
      gradient: ["#0B1D26", "#134E4A"],
      role: "Cloud & AI Systems Architect",
      event: "AWS Well-Architected Serverless Build",
      stack: ["TypeScript", "Python", "AWS Lambda arm64", "Amazon Bedrock", "DynamoDB", "Cognito"],
      metrics: [
        { label: "Routing", value: "Nova Lite → Pro" },
        { label: "Benchmark", value: "100-Ticket Suite" },
        { label: "Security", value: "JWT + RBAC + PII Gate" },
      ],
      problem:
        "Routing every incident ticket straight to flagship LLMs spikes latency and cloud bills, while naive caching risks leaking PII or mishandling P1/prompt-injection tickets.",
      solution:
        "Built a dual-stack serverless gateway on AWS Graviton comparing baseline Nova Pro against an adaptive confidence-gated Nova Lite router backed by tenant-scoped DynamoDB TTL caching and deterministic safety gates.",
      highlights: [
        "Normalized tenant-scoped DynamoDB 24h TTL cache with automatic PII/credential cache skip.",
        "Deterministic P1 & prompt-injection delimiting before model escalation.",
        "CloudWatch Embedded Metric Format (EMF) dashboards, gitleaks CI security gates, and React benchmarking console.",
      ],
      githubUrl: "https://github.com/ksiddhaarth07/Modelshield",
    },
    {
      slug: "andoncore",
      title: "AndonCore",
      year: "2026",
      category: "AI Agents & Evals",
      tagline: "5-layer governed Amazon Bedrock AgentCore incident-triage agent.",
      summary:
        "Diagnoses staging checkout concurrency saturation and proposes bounded mitigations while blocking unsafe or out-of-scope production actions via Guardrails and lifecycle hooks.",
      accent: "#FACC15",
      gradient: ["#1C1917", "#713F12"],
      role: "Agent Governance Engineer",
      event: "Amazon Bedrock AgentCore Build",
      stack: ["Python", "Amazon Bedrock AgentCore", "AWS SAM", "Guardrails", "DynamoDB", "IAM"],
      metrics: [
        { label: "Adversarial", value: "9 / 9 Passing" },
        { label: "Governance", value: "5 Defense Layers" },
        { label: "Cost Guard", value: "$50/hr Cap" },
      ],
      problem:
        "Autonomous ops agents can cause severe outages or runaway cloud spend if prompt injections or hallucinations trigger unscoped production mutations.",
      solution:
        "Implemented a 5-layer 'Andon cord' governance stack combining Bedrock Guardrails, synchronous before_tool_call hooks, double-checked Lambda ops tools, scoped IAM, and transactional DynamoDB cost/approval ledgers.",
      highlights: [
        "9/9 adversarial attack & safety scenarios passing locally with full auditability.",
        "One-time operator confirmation gates and transactional $50/hr cost caps.",
        "Includes a Neo-Brutalist Mission Control UI, SageMaker walkthrough notebook, and AWS SAM infra template.",
      ],
      githubUrl: "https://github.com/ksiddhaarth07/AndonCore",
    },
    {
      slug: "kuralkhata",
      title: "KuralKhata",
      year: "2026",
      category: "Voice & Full-Stack",
      tagline: "Offline bilingual Tamil/English voice-first digital khata ledger & UPI receipt generator.",
      summary:
        "Zero-API-key PWA for neighborhood kirana stores featuring Tamil, Tanglish, and Indian English Web Speech NLP, split-bill calculator, cash-drawer tracking, and instant UPI QR receipts.",
      accent: "#2CF5A4",
      gradient: ["#0D2B26", "#115E59"],
      role: "Creator & Full-Stack Builder",
      event: "Build for Bharat · Offline PWA",
      stack: ["JavaScript", "Web Speech API", "PWA / Service Worker", "Docker Compose", "Nginx", "CSS"],
      metrics: [
        { label: "Languages", value: "Tamil · Tanglish · EN" },
        { label: "Backend Cost", value: "Zero API Keys" },
        { label: "Mode", value: "100% Offline PWA" },
      ],
      problem:
        "Local kirana shopkeepers manage daily credit (kadan/udhaar) in paper notebooks because English billing apps require typing during peak rush and fail on patchy networks.",
      solution:
        "Engineered a 100% client-side, offline-first PWA with a custom bilingual Web Speech NLP parser that records credit/expenses by voice and generates stamped PNG, UPI QR, and WhatsApp receipts instantly.",
      highlights: [
        "Custom Tamil (ta-IN), Tanglish, and Indian English (en-IN) speech intent parser.",
        "Instant UPI QR code, WhatsApp share, and stamped PNG receipt generation.",
        "Zero API keys or cloud billing; packaged with Docker Compose + Nginx.",
      ],
      githubUrl: "https://github.com/ksiddhaarth07/KuralKhata",
    },
    {
      slug: "scamtrace",
      title: "Scamtrace",
      year: "2026",
      category: "Security & FinTech",
      tagline: "Privacy-first 15-signal scam intelligence & PII-redacted threat moderation.",
      summary:
        "Screens suspicious URLs and messages using explainable heuristics without ever fetching submitted links, paired with server-side PII redaction and AWS serverless moderation.",
      accent: "#F43F5E",
      gradient: ["#1F1024", "#7F1D1D"],
      role: "Security & Backend Engineer",
      stack: ["Python", "AWS SAM", "API Gateway", "Lambda arm64", "DynamoDB PITR", "Pytest"],
      metrics: [
        { label: "Heuristics", value: "15 Threat Signals" },
        { label: "Test Suite", value: "51 Pytest Pass" },
        { label: "Privacy", value: "Zero Link Fetch" },
      ],
      problem:
        "Users need rapid, explainable checks on suspicious phishing links and scam messages without exposing their PII or triggering malicious payloads via active link fetching.",
      solution:
        "Built a passive 15-signal heuristic analyzer (punycode/homoglyph domains, URL shorteners, IP hosts, brand-subdomain mismatches, credential lures) backed by server-side email/phone redaction and 90-day DynamoDB TTL.",
      highlights: [
        "15 explainable security signals evaluated strictly offline without resolving target URLs.",
        "Constant-time token-authenticated moderation console and server-side PII redaction.",
        "51 passing pytest unit tests and production-ready AWS SAM infrastructure.",
      ],
      githubUrl: "https://github.com/ksiddhaarth07/Scamtrace",
    },
    {
      slug: "evalai",
      title: "EvalAI",
      year: "2026",
      category: "AI Agents & Evals",
      tagline: "Software-reliability benchmark testing LLM safe-retry & idempotency reasoning.",
      summary:
        "Eight original reliability tasks covering response loss, payload mismatch, concurrency, crash consistency, and tenant isolation evaluated across 3 clean-context trials per task.",
      accent: "#60A5FA",
      gradient: ["#0F172A", "#1E3A8A"],
      role: "AI Evaluation Engineer",
      event: "Micro1 Eval Hackathon",
      stack: ["Python", "Evaluation Graders", "Idempotency", "Distributed Systems", "Clean Trials"],
      metrics: [
        { label: "Tasks", value: "8 Original Suites" },
        { label: "Reliability", value: "3x Clean Trials" },
        { label: "Benchmark", value: "99.25% / 75% pass^3" },
      ],
      problem:
        "Standard coding benchmarks rarely test whether LLMs can reason rigorously about subtle distributed-systems failure modes in state-changing APIs.",
      solution:
        "Authored 8 original reliability tasks with deterministic graders, reference implementations, and multi-trial clean-context evaluation protocols to measure true pass^3 consistency.",
      highlights: [
        "Covers response loss, payload mismatch, race conditions, crash consistency, key expiry, and tenant isolation.",
        "Complete transcripts, reference solutions, and deterministic automated graders.",
        "Completed 24-trial benchmark run with full pass^3 reliability reporting.",
      ],
      githubUrl: "https://github.com/ksiddhaarth07/EvalAI",
    },
    {
      slug: "buy-or-wait",
      title: "Buy-Or-Wait",
      year: "2026",
      category: "Security & FinTech",
      tagline: "AI cash-flow decision engine deployed on IBM LinuxONE (s390x).",
      summary:
        "Forecasts day-by-day 30/60/90-day cash flow to advise whether to pay now, use installments, choose a lower-cost alternative, or wait—while enforcing strict reserve invariants.",
      accent: "#38BDF8",
      gradient: ["#082F49", "#1E293B"],
      role: "Full-Stack & Systems Engineer",
      event: "IBM Z Datathon 2026",
      stack: ["Python", "Flask", "IBM LinuxONE s390x", "JavaScript", "Financial Invariants", "Ubuntu"],
      metrics: [
        { label: "Horizon", value: "30 / 60 / 90 Days" },
        { label: "Platform", value: "IBM LinuxONE" },
        { label: "Safety", value: "Bill Reserve Guard" },
      ],
      problem:
        "Consumers evaluating big purchases or EMI plans struggle to see how upcoming recurring bills will collide with their balance weeks later.",
      solution:
        "Built a decoupled Python/Flask financial decision-support engine targeted for IBM LinuxONE that simulates daily balances across 90 days and enforces deterministic reserve invariants.",
      highlights: [
        "Decoupled models, services, routes, db, tests, and LinuxONE deployment architecture.",
        "Enforces deterministic invariants protecting essential bills and minimum balance floors.",
        "Backed by dedicated quality, performance, and security audit documentation.",
      ],
      githubUrl: "https://github.com/ksiddhaarth07/Buy-Or-Wait-IBM-Z-Datathon",
    },
    {
      slug: "are-the-campaigns-working",
      title: "Are-the-Campaigns-Working",
      year: "2026",
      category: "AI Agents & Evals",
      tagline: "Autonomous campaign-analytics AI agent built for HackerRank Orchestrate 24h Hackathon.",
      summary:
        "Built during HackerRank's 24-hour Orchestrate AI Agent hackathon to evaluate live campaign metrics, diagnose underperforming channels, and surface actionable optimization plans.",
      accent: "#A78BFA",
      gradient: ["#1E1B4B", "#312E81"],
      role: "AI Agent Engineer",
      event: "HackerRank Orchestrate 24h Hackathon",
      stack: ["Python", "AI Agents", "Campaign Analytics", "Structured Tooling"],
      metrics: [
        { label: "Event", value: "24h Hackathon" },
        { label: "Language", value: "Python" },
        { label: "Visibility", value: "Public Repo" },
      ],
      problem:
        "Marketing teams drown in fragmented campaign metrics without a fast way to tell which campaigns are truly converting versus burning budget.",
      solution:
        "Engineered an autonomous Python AI agent during HackerRank's 24-hour Orchestrate sprint to inspect campaign telemetry, flag ROI anomalies, and synthesize clear recommendations.",
      highlights: [
        "Built end-to-end in HackerRank's 24-hour Orchestrate AI agent hackathon.",
        "Automates multi-channel campaign diagnostics and anomaly detection.",
        "Open-source Python architecture with reproducible agent workflows.",
      ],
      githubUrl: "https://github.com/ksiddhaarth07/Are-the-Campaigns-Working-",
    },
    {
      slug: "email-ai",
      title: "Email.AI",
      year: "2026",
      category: "AI Agents & Evals",
      tagline: "AI-powered personalized email automation and smart outreach workflow engine.",
      summary:
        "Automates context-aware personalized email drafting, structured follow-ups, and intelligent inbox workflows powered by Python and LLM pipelines.",
      accent: "#34D399",
      gradient: ["#064E3B", "#111827"],
      role: "AI Automation Engineer",
      event: "Private AI Workflow Build",
      stack: ["Python", "LLM Pipelines", "Email Automation", "Personalization"],
      metrics: [
        { label: "Workflow", value: "Personalized AI" },
        { label: "Language", value: "Python" },
        { label: "Access", value: "Private Repo" },
      ],
      problem:
        "Generic mass email templates fail to earn replies, while hand-crafting tailored outreach for every recipient does not scale.",
      solution:
        "Built a Python AI email automation pipeline that adapts tone, context, and follow-up cadence per recipient automatically.",
      highlights: [
        "Generates context-aware personalized drafts tailored to recipient metadata.",
        "Automates structured follow-up sequences and inbox triage.",
        "Maintained as a private production-oriented automation repository.",
      ],
      githubUrl: "https://github.com/ksiddhaarth07/Email.AI",
      isPrivate: true,
    },
    {
      slug: "ai-codereview-premium-mvp",
      title: "AI_CodeReview_Premium_MVP",
      year: "2026",
      category: "AWS & AI Systems",
      tagline: "AI code-review agent analyzing PRs for bugs, security flaws, and merge readiness.",
      summary:
        "Simulates senior-level code reviews where an AI agent inspects pull requests, catches logic bugs and security vulnerabilities, posts line-by-line feedback, and issues merge decisions.",
      accent: "#FB923C",
      gradient: ["#431407", "#1C1917"],
      role: "AI Systems & DevTools Engineer",
      event: "MIT Open-Source MVP",
      stack: ["AI Review Agent", "PR Diff Analysis", "Security Scanning", "MIT License"],
      metrics: [
        { label: "Feedback", value: "Line-by-Line" },
        { label: "Detection", value: "Bugs + Security" },
        { label: "License", value: "MIT Open Source" },
      ],
      problem:
        "Manual pull-request reviews bottleneck fast-moving teams and often miss subtle edge-case bugs or security vulnerabilities under time pressure.",
      solution:
        "Created an AI-powered code-review platform that parses pull-request diffs, surfaces line-by-line bug and security critiques, and renders an automated approve/request-changes decision.",
      highlights: [
        "Detects issues ranging from simple logic errors to critical security flaws.",
        "Delivers structured line-by-line review comments directly on code diffs.",
        "Outputs clear automated merge readiness recommendations under MIT license.",
      ],
      githubUrl: "https://github.com/ksiddhaarth07/AI_CodeReview_Premium_MVP",
    },
    {
      slug: "neura-agent-website",
      title: "Neura-Agent-Website",
      year: "2026",
      category: "Voice & Full-Stack",
      tagline: "Dedicated web showcase and interactive landing experience for Neura AI Agent.",
      summary:
        "Clean, responsive HTML frontend built to present the Neura AI Agent product story, capabilities, and interactive architecture.",
      accent: "#22D3EE",
      gradient: ["#083344", "#0F172A"],
      role: "Frontend Developer",
      event: "Public Web Showcase",
      stack: ["HTML", "CSS", "Responsive UI", "Agent Showcase"],
      metrics: [
        { label: "Stack", value: "HTML / Web" },
        { label: "Focus", value: "Agent Landing UI" },
        { label: "Visibility", value: "Public Repo" },
      ],
      problem:
        "Autonomous AI agents need a clear, fast-loading web presence that communicates capabilities without visual clutter.",
      solution:
        "Designed and shipped a lightweight HTML landing site tailored specifically for the Neura AI Agent experience.",
      highlights: [
        "Fast, dependency-light semantic HTML frontend architecture.",
        "Structured product showcase highlighting Neura Agent workflows.",
        "Publicly hosted source code on GitHub.",
      ],
      githubUrl: "https://github.com/ksiddhaarth07/Neura-Agent-Website",
    },
  ] as ProjectItem[],
  techMarqueeRow1: [
    "Python",
    "TypeScript",
    "AWS Serverless",
    "Amazon Bedrock",
    "AgentCore & Guardrails",
    "DynamoDB",
    "Next.js",
    "Flask",
  ],
  techMarqueeRow2: [
    "LLM Evaluation",
    "AWS SAM & Lambda",
    "Cognito JWT & RBAC",
    "Web Speech NLP",
    "Security Heuristics",
    "IBM LinuxONE",
    "Docker Compose",
    "Pytest & CI",
  ],
  certifications: [
    {
      id: "ibm-z-day-2026-ai-data",
      title: "IBM Z Day 2026 — AI & Data",
      issuer: "IBM",
      date: "Dec 2026",
      accent: "#38BDF8",
      deckGradient: ["#0B1D36", "#1D4ED8"],
      credentialUrl:
        "https://www.credly.com/badges/0900ce57-ab4e-481a-855c-587e4f84f06a/public_url",
    },
    {
      id: "ibm-z-day-2026-innovation",
      title: "IBM Z Day 2026 — IBM Z Innovation",
      issuer: "IBM",
      date: "Dec 2026",
      accent: "#60A5FA",
      deckGradient: ["#0F172A", "#1E40AF"],
      credentialUrl:
        "https://www.credly.com/badges/13009c48-5501-4229-8e26-fa01efe9ca69/public_url",
    },
    {
      id: "nptel-java-programming",
      title: "Java Programming",
      issuer: "NPTEL",
      date: "Nov 2026",
      accent: "#2CF5A4",
      deckGradient: ["#062B22", "#0F766E"],
      credentialUrl:
        "https://beta.nptel.ac.in/verify/NOC-70SH-FT5R-JNXY2",
    },
    {
      id: "aws-network-connectivity",
      title: "AWS Network Connectivity Options",
      issuer: "Amazon Web Services (AWS)",
      date: "Sep 2026",
      accent: "#F59E0B",
      deckGradient: ["#2A1806", "#92400E"],
    },
    {
      id: "scaler-java-fundamentals",
      title: "Java Course — Mastering the Fundamentals",
      issuer: "Scaler",
      date: "Aug 2026",
      accent: "#A78BFA",
      deckGradient: ["#1E1B4B", "#5B21B6"],
      credentialUrl: "https://moonshot.scaler.com/s/sl/2782DJ3yP0",
    },
    {
      id: "greylearn-cpp",
      title: "C++ Programming",
      issuer: "GreyLearn",
      date: "Jun 2026",
      accent: "#22D3EE",
      deckGradient: ["#083344", "#0E7490"],
      credentialUrl: "https://learn.greylearn.com/verify/OTV06T4S5U",
    },
    {
      id: "hp-life-critical-thinking-ai",
      title: "Critical Thinking in the AI Era",
      issuer: "HP LIFE",
      date: "Mar 2026",
      accent: "#FB7185",
      deckGradient: ["#2D0D1A", "#9F1239"],
      credentialId: "63c333e6-227e-478d-87f3-42b3d79c58df",
      credentialUrl:
        "https://www.life-global.org/certificate/63c333e6-227e-478d-87f3-42b3d79c58df",
    },
    {
      id: "ibm-skillsbuild",
      title: "IBM SkillsBuild",
      issuer: "IBM",
      date: "Mar 2026",
      accent: "#38BDF8",
      deckGradient: ["#0C2340", "#0369A1"],
      credentialId: "78a70150-a221-4eba-9cda-5d58472a9f04",
      credentialUrl:
        "https://www.credly.com/badges/78a70150-a221-4eba-9cda-5d58472a9f04/public_url",
    },
    {
      id: "ibm-z-day-2025-security",
      title: "IBM Z Day 2025 — Security",
      issuer: "IBM",
      date: "Dec 2025",
      accent: "#34D399",
      deckGradient: ["#062B24", "#065F46"],
      credentialId: "3a5041c9-6b24-4525-a67b-9044c57d2f32",
      credentialUrl:
        "https://www.credly.com/badges/3a5041c9-6b24-4525-a67b-9044c57d2f32/public_url",
    },
    {
      id: "ibm-z-day-2025-ai-data",
      title: "IBM Z Day 2025 — AI & Data",
      issuer: "IBM",
      date: "Dec 2025",
      accent: "#60A5FA",
      deckGradient: ["#0F172A", "#1E3A8A"],
      credentialId: "15f2fd5d-b1b1-49a9-aed3-b2154717f84b",
      credentialUrl:
        "https://www.credly.com/badges/15f2fd5d-b1b1-49a9-aed3-b2154717f84b/linked_in_profile",
    },
    {
      id: "hp-life-ai-beginners",
      title: "AI for Beginners",
      issuer: "HP LIFE",
      date: "Aug 2025",
      accent: "#F472B6",
      deckGradient: ["#31102A", "#9D174D"],
      credentialId: "9995d541-956d-4108-9c5f-61dc45b6b8ec",
      credentialUrl:
        "https://www.life-global.org/certificate/9995d541-956d-4108-9c5f-61dc45b6b8ec",
    },
    {
      id: "hp-life-foundations-it",
      title: "Foundations of IT",
      issuer: "HP LIFE",
      date: "Aug 2025",
      accent: "#FB923C",
      deckGradient: ["#2D1508", "#9A3412"],
      credentialId: "409b79e4-61db-4b21-ae27-9586fa000f04",
      credentialUrl:
        "https://www.life-global.org/certificate/409b79e4-61db-4b21-ae27-9586fa000f04",
    },
  ] as CertificationItem[],
};
