// src/data/profile.ts

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail";
}

export interface RoleProject {
  name: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  domain: string;
  summary: string;
  projects?: RoleProject[];
  highlights?: string[];
  tech: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

export interface SkillCategory {
  id: string;
  label: string;
  skills: {
    name: string;
    level: "Core" | "Advanced" | "Proficient";
  }[];
}

export const PROFILE = {
  name: "Prem Kumar",
  role: "Senior Frontend Engineer | Frontend Technical Lead",
  tagline:
    "Senior Frontend Engineer with 10 years of experience architecting micro-frontends, monorepos, reusable Storybook design systems, and accessible, high-performance enterprise web applications.",
  location: "Bengaluru, India",
  availability: "Open to Senior & Staff Frontend / Technical Lead Roles",
  experienceYears: "10",
  email: "contactme.premk@gmail.com",
  phone: "+91 9776261912",
  avatarUrl: "/prem-photo.jpg",
  resumeUrl: "/Prem_Kumar_Resume.pdf",
  resumeFileName: "Prem_Kumar_Frontend.pdf",
  socials: [
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/prem-kumar-5a8438126",
      icon: "linkedin",
    },
    {
      label: "GitHub",
      href: "https://github.com/premdas92",
      icon: "github",
    },
    {
      label: "Email",
      href: "mailto:contactme.premk@gmail.com",
      icon: "mail",
    },
  ] as SocialLink[],
  highlights: [
    { label: "Years Experience", value: "10 Yrs" },
    { label: "Lighthouse Boost", value: "62 → 84" },
    { label: "Enterprise Scale", value: "50K+ Daily" },
  ],
  education: {
    degree: "B.Tech in Information Technology",
    institution: "Orissa Engineering College, Bhubaneswar",
    period: "2012 – 2016",
  },
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "nagarro",
    role: "Associate Staff Engineer",
    company: "Nagarro",
    location: "Bengaluru",
    period: "May 2023 – Nov 2026",
    domain: "Automotive Retail & Facility Management",
    summary:
      "Architected micro-frontends, monorepo workspaces, and AI-assisted developer workflows across two flagship enterprise platforms.",
    projects: [
      {
        name: "Project: Automotive Dealer Management Platform (Global Automotive Retail Enterprise)",
        highlights: [
          "Built and scaled React modules for dealer operations and retail workflows in a monorepo shared by 6+ squads, structuring each module as an independent project with shared libraries and clear module boundaries that reduced cross-team merge conflicts.",
          "Developed advanced search workflows with dynamic filters and real-time data integration, plus a reusable dashboard widget library built from shared components.",
          "Integrated the frontend with a Backend-for-Frontend (BFF) layer that aggregates 5+ upstream services, consuming a single API surface and simplifying data handling across features.",
          "Set up AI-assisted workflows with MCP servers connected to GitHub and Jira, enabling AI agents to create Jira tickets, open pull requests, and run first-pass code reviews from developer prompts; used SKILL.md-based skills to scaffold new projects with team conventions.",
        ],
      },
      {
        name: "Project: Facility Management Platform",
        highlights: [
          "Built core React modules for Service Requests, Work Orders, and Technician Scheduling, used by 10,000+ daily active users.",
          "Developed the modules as micro-frontends using Webpack Module Federation, loaded at runtime by a host shell so each module could be built and deployed independently.",
          "Raised the Lighthouse performance score from 62 to 84 through route-based lazy loading, code splitting, and refactoring of render-heavy components, noticeably reducing initial page load time.",
          "Led internationalization (i18n), designing reusable component structures that support right-to-left (Arabic) layouts across 4 MENA markets.",
          "Containerized frontend builds with Docker for consistent dev, staging, and production environments.",
        ],
      },
    ],
    tech: [
      "React.js",
      "TypeScript",
      "Webpack Module Federation",
      "Monorepo",
      "BFF Integration",
      "MCP & AI Workflows",
      "i18n (RTL)",
      "Docker",
    ],
  },
  {
    id: "optym",
    role: "Senior Software Engineer",
    company: "Optym",
    location: "Bengaluru",
    period: "Jan 2022 – Apr 2023",
    domain: "Logistics & Transportation Management (TMS)",
    summary:
      "Led frontend development and internal design system adoption for a high-throughput trucking Transportation Management System.",
    highlights: [
      "Led frontend development for a trucking Transportation Management System (TMS) handling 50,000+ daily shipment records, building route planning, driver dispatch, and load assignment modules in React.",
      "Built an internal UI component library with Storybook and Material UI, adopted by an 8+ engineer team to standardize components and eliminate duplicated code.",
      "Developed Electronic Logging Device (ELD) features in the frontend to meet U.S. DOT data requirements.",
    ],
    tech: ["React.js", "TypeScript", "Storybook", "Material UI", "Redux Toolkit", "REST APIs"],
  },
  {
    id: "koch",
    role: "Software Engineer",
    company: "Koch Industries",
    location: "Bengaluru",
    period: "Dec 2020 – Jan 2022",
    domain: "Energy Management",
    summary:
      "Built data-intensive visualization dashboards and enforced frontend static analysis standards for internal enterprise operations.",
    highlights: [
      "Developed an energy management dashboard for 500+ internal stakeholders, combining data from 8+ REST APIs into a single responsive visualization layer.",
      "Worked with backend teams to define API contracts early, reducing rework during frontend-backend integration.",
      "Enforced code-quality gates with SonarQube static analysis, significantly reducing critical code smells.",
    ],
    tech: ["React.js", "JavaScript (ES6+)", "REST APIs", "SonarQube", "Responsive UI"],
  },
  {
    id: "mindtree",
    role: "Software Engineer",
    company: "Mindtree",
    location: "Bengaluru",
    period: "Jan 2017 – Dec 2020",
    domain: "Hospitality, Investment & Consumer Web",
    summary:
      "Engineered consumer-facing interfaces and multi-language localization architecture for a US-based diversified holding company serving millions of monthly visitors.",
    projects: [
      {
        name: "Project: Corporate Web Platform (US-based Diversified Holding Company)",
        highlights: [
          "Built consumer-facing web interfaces for the group's hotel booking, investment, and food delivery businesses, serving millions of monthly visitors.",
          "Developed the corporate website from scratch, hand-building all responsive layout components in HTML, CSS, and jQuery.",
          "Built a client-side localization architecture serving content dynamically in 23 languages.",
          "Built search interfaces with filters and result views, integrated with backend microservices and Apache Solr.",
          "Received the Mindtree Crest Award as a top performer for contributions to the year's highest revenue-generating portfolio.",
        ],
      },
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "jQuery", "23-Language i18n", "Apache Solr"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "rag-research-assistant",
    title: "Research Paper Q&A Assistant",
    subtitle: "Local-First RAG Chat Application",
    summary:
      "Interactive conversational assistant that answers technical questions across a library of research-paper PDFs using locally hosted LLMs.",
    highlights: [
      "Built the ingestion pipeline: PDF parsing, chunking, embedding generation, and vector storage in ChromaDB for semantic retrieval.",
      "Designed retrieval-augmented prompts with attention to tokenization, context-window limits, and conversation memory across turns.",
    ],
    tech: ["React", "Node.js", "Ollama", "ChromaDB", "RAG", "Prompt Engineering"],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend & UI Systems",
    skills: [
      { name: "React.js", level: "Core" },
      { name: "TypeScript", level: "Core" },
      { name: "JavaScript (ES6+)", level: "Core" },
      { name: "HTML5 & CSS3 / SCSS", level: "Core" },
      { name: "Web Accessibility (WCAG)", level: "Core" },
      { name: "Material UI & Tailwind CSS", level: "Core" },
      { name: "Styled Components", level: "Advanced" },
      { name: "Next.js (SSR/SSG/ISR)", level: "Proficient" },
    ],
  },
  {
    id: "architecture",
    label: "Architecture & State",
    skills: [
      { name: "Micro-Frontends", level: "Core" },
      { name: "Module Federation", level: "Core" },
      { name: "Monorepo Architecture", level: "Core" },
      { name: "Design Systems & Storybook", level: "Core" },
      { name: "Redux & RTK", level: "Core" },
      { name: "TanStack Query", level: "Core" },
      { name: "BFF & REST API Integration", level: "Core" },
      { name: "BFF Integration", level: "Core" },
      { name: "i18n & RTL Localization", level: "Advanced" },
    ],
  },
  {
    id: "quality-devops",
    label: "Quality & DevOps",
    skills: [
      { name: "Performance Optimization", level: "Core" },
      { name: "Lighthouse & profile", level: "Core" },
      { name: "Jest", level: "Advanced" },
       { name: "React Testing Library", level: "Advanced" },
      { name: "SonarQube Static Analysis", level: "Advanced" },
      { name: "Webpack & Vite", level: "Core" },
      { name: "GitHub Actions & CI/CD Pipelines", level: "Advanced" },
      { name: "Docker (Containerization)", level: "Proficient" },
    ],
  },
  {
    id: "ai",
    label: "AI",
    skills: [
      { name: "MCP (Model Context Protocol)", level: "Core" },
      { name: "Prompt Engineering", level: "Core" },
      { name: "AI Agents & Workflow Automation (GitHub / Jira)", level: "Core" },
      { name: "RAG & Vector Retrieval (ChromaDB / Ollama)", level: "Advanced" },
      { name: "GitHub Copilot & Claude", level: "Core" },
      { name: "SKILL.md", level: "Core" },
    ],
  },
];