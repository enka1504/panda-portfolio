export type Project = {
  slug: string;
  title: string;
  company: string;
  period: string;
  description: string;
  outcomes: string[];
  stack: string[];
  image: string;
  accent: string;
  architecture: string[];
  detail: string;
  referenceHref: string;
  referenceLabel: string;
  heroBlurb: string;
};

export const profile = {
  name: "Ryan Joseph Smith",
  initials: "RS",
  role: "Senior Software Engineer specializing in AI systems, backend architecture, and modern TypeScript products.",
  tagline:
    "Building intelligent platforms where LLM workflows, real-time data, and polished product experiences move together.",
  summary:
    "10+ years delivering production-grade AI, backend, and full-stack systems across customer automation, analytics, SaaS platforms, and cloud-native architecture.",
  location: "Philadelphia, PA",
  email: "nglallsop25356@gmail.com",
  phone: "+1 (334) 390-8925",
  primaryCta: "mailto:nglallsop25356@gmail.com",
  secondaryCta: "tel:+13343908925",
  github: "https://github.com/saintOne",
  linkedin: "https://linkedin.com/in/ryanjosephsmith",
};

export const heroMetrics = [
  { label: "Years building software", value: "10+" },
  { label: "Daily events processed", value: "10M+" },
  { label: "Support workload reduced", value: "40%" },
  { label: "API performance gain", value: "35%" },
];

export const expertiseCards = [
  {
    title: "AI Platforms",
    text: "LLM orchestration, RAG, embeddings, semantic search, and production context pipelines.",
  },
  {
    title: "Backend Systems",
    text: "Node.js, NestJS, Python, Express, ASP.NET Core, GraphQL, WebSockets, and distributed APIs.",
  },
  {
    title: "Frontend Delivery",
    text: "React, Next.js, TypeScript, state management, and fast user interfaces built for scale.",
  },
  {
    title: "Cloud & Data",
    text: "AWS, Docker, CI/CD, PostgreSQL, MongoDB, Redis, and event-driven architectures.",
  },
];

export const skills = [
  "TypeScript",
  "JavaScript",
  "Python",
  "C#",
  "React",
  "Next.js",
  "Node.js",
  "NestJS",
  "Express",
  "ASP.NET Core",
  "GraphQL",
  "WebSockets",
  "LLMs",
  "RAG",
  "LangChain",
  "Embeddings",
  "Semantic Search",
  "NLP",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "AWS",
  "Docker",
  "CI/CD",
  "Distributed Systems",
  "Microservices",
  "Event-Driven Systems",
  "Real-Time Systems",
];

export const focusAreas = [
  {
    title: "Hybrid Retrieval Systems",
    text: "Designing keyword + vector retrieval flows that keep LLM responses grounded, fast, and relevant in production.",
  },
  {
    title: "Real-Time Data Pipelines",
    text: "Building event-driven services that process high-volume traffic with low-latency APIs and resilient architecture.",
  },
  {
    title: "Context-Aware Interfaces",
    text: "Connecting backend intelligence to usable product experiences across search, recommendations, and automation.",
  },
];

export const projects: Project[] = [
  {
    slug: "ai-support-automation",
    title: "AI Support Automation Platform",
    company: "Accenture",
    period: "2023 — 2026",
    description:
      "An LLM-driven support platform combining intent classification, RAG pipelines, and service orchestration to reduce manual operations and improve customer response quality.",
    outcomes: [
      "~40% less manual workload",
      "Hybrid retrieval across structured + unstructured data",
      "Lower inference cost with context optimization",
    ],
    stack: [
      "TypeScript",
      "Node.js",
      "Python",
      "AWS",
      "RAG",
      "LLM orchestration",
    ],
    image: "/projects/generated/ai-support-automation.png",
    accent: "cyan",
    architecture: [
      "Separated inference, retrieval, and API services for scale and reliability.",
      "Used hybrid retrieval to answer natural-language questions over mixed datasets.",
      "Added batching, caching, and context trimming to reduce latency and cost.",
    ],
    detail:
      "This case study reflects the AI-powered support automation work described in the resume: intent classification, retrieval-augmented generation, and performance tuning applied to a production backend environment.",
    referenceHref: "https://www.accenture.com/us-en/services/supply-chain",
    referenceLabel: "Live Demo",
    heroBlurb:
      "Support workflows, retrieval, and orchestration brought together in one production surface.",
  },
  {
    slug: "real-time-analytics-engine",
    title: "Real-Time Analytics Engine",
    company: "StratusGrid",
    period: "2021 — 2023",
    description:
      "A real-time analytics and optimization platform built to process high-volume event streams, delivering actionable SEO and advertising intelligence across hundreds of client accounts.",
    outcomes: [
      "10M+ events processed daily",
      "500+ client environments supported",
      "Traffic +22% and engagement +18%",
    ],
    stack: [
      "Node.js",
      "NestJS",
      "Python",
      "Microservices",
      "Redis",
      "Analytics",
    ],
    image: "/projects/generated/real-time-analytics-engine.png",
    accent: "indigo",
    architecture: [
      "Designed event-driven services for ingestion, scoring, and downstream reporting.",
      "Connected ML-backed optimization logic to production workflows with monitoring and fallbacks.",
      "Balanced throughput and latency for both batch and near-real-time analytics paths.",
    ],
    detail:
      "This work is based on the resume experience around AI-driven optimization systems and the event-driven architecture processing more than ten million daily events.",
    referenceHref: "https://stratusgrid.com/",
    referenceLabel: "Live Demo",
    heroBlurb:
      "Live telemetry, optimization feedback loops, and high-volume event processing.",
  },
  {
    slug: "search-recommendation-platform",
    title: "Search & Recommendation Platform",
    company: "Bluecore",
    period: "2019 — 2021",
    description:
      "A scalable SaaS experience blending recommendation ranking, search relevance, and real-time client updates across a modern TypeScript frontend and modular backend.",
    outcomes: [
      "Real-time workflows over distributed clients",
      "Faster product discovery and ranking quality",
      "Improved frontend rendering and state performance",
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "WebSockets",
      "NLP ranking",
      "Microservices",
    ],
    image: "/projects/generated/search-recommendation-platform.png",
    accent: "violet",
    architecture: [
      "Built frontend experiences in React and Next.js with strong state and rendering performance.",
      "Implemented recommendation and ranking features powered by NLP-based scoring.",
      "Used WebSockets to keep client state consistent in real time.",
    ],
    detail:
      "This project page reflects the SaaS platform, recommendation features, and modern frontend work summarized under the Bluecore role in the resume.",
    referenceHref: "https://alby.com/",
    referenceLabel: "Live Demo",
    heroBlurb:
      "Recommendation quality, relevance, and frontend speed working as one system.",
  },
  {
    slug: "microservices-ai-architecture",
    title: "Microservices AI Architecture",
    company: "Accenture",
    period: "2023 — 2026",
    description:
      "A robust production architecture pattern designed to decouple inference, retrieval, APIs, and processing layers, allowing AI features to scale efficiently and operate reliably across enterprise-grade systems.",
    outcomes: [
      "Improved reliability under load",
      "Cleaner service boundaries",
      "Enhanced observability and release velocity",
    ],
    stack: [
      "AWS",
      "Docker",
      "Node.js",
      "Python",
      "Observability",
      "Distributed systems",
      "Microservices",
    ],
    image: "/projects/generated/microservices-ai-architecture.png",
    accent: "sky",
    architecture: [
      "Split model execution, retrieval, orchestration, and API surfaces into focused services.",
      "Introduced caching and query optimization to improve overall API performance by about 35%.",
      "Kept the platform extensible for new AI workflows without destabilizing existing products.",
    ],
    detail:
      "This case study is grounded in the microservices architecture and backend tuning outcomes from the Accenture experience in the resume.",
    referenceHref: "https://www.accenture.com/us-en/services/cloud",
    referenceLabel: "Live Demo",
    heroBlurb:
      "Decoupled service architecture enabling resilient, scalable, and fault-tolerant AI delivery in enterprise environments.",
  },
];

export const timeline = [
  {
    company: "Accenture",
    role: "Senior Software Engineer (Backend & AI Systems)",
    period: "Mar 2023 — Feb 2026",
    bullets: [
      "Built an AI-powered support platform with LLM-based intent classification and RAG pipelines.",
      "Architected microservices for inference, retrieval, and APIs to improve scalability and reliability.",
      "Improved API performance by about 35% using caching and backend optimization.",
    ],
  },
  {
    company: "StratusGrid",
    role: "Senior Backend Engineer (Data & Platform Systems)",
    period: "Apr 2021 — Feb 2023",
    bullets: [
      "Created AI-driven optimization systems for SEO and advertising platforms serving 500+ clients.",
      "Designed event-driven microservices processing 10M+ daily events for real-time analytics.",
      "Integrated ML-backed recommendation workflows into production data systems.",
    ],
  },
  {
    company: "Bluecore",
    role: "Senior Software Engineer (Platform & SaaS Systems)",
    period: "Feb 2019 — Mar 2021",
    bullets: [
      "Led scalable SaaS platform development with microservices and real-time data workflows.",
      "Built React, Next.js, and TypeScript applications with strong rendering performance.",
      "Implemented search and recommendation features using NLP-based ranking systems.",
    ],
  },
  {
    company: "Microsoft",
    role: "Software Engineer",
    period: "Jul 2018 — Jan 2019",
    bullets: [
      "Developed backend services in C# and ASP.NET Core inside enterprise distributed systems.",
      "Optimized APIs and database access for lower latency under high load.",
      "Contributed to TypeScript and React frontend systems aligned with design standards.",
    ],
  },
  {
    company: "Elm Street Technology",
    role: "Full Stack Developer",
    period: "Jun 2016 — Jun 2018",
    bullets: [
      "Built SaaS applications with React, Vue.js, Angular, and Node.js across client platforms.",
      "Improved performance, reliability, and reusable UI components across complex workflows.",
    ],
  },
];

export const education = {
  school: "Temple University",
  degree: "Bachelor of Computer Science",
  period: "2012 — 2016",
  location: "Philadelphia, PA",
};
