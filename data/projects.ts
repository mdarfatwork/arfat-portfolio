export type ProjectGroup = "featured" | "secondary" | "other";

export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  group?: ProjectGroup;
  live?: boolean;
  initials?: string;
  image?: string;
  details: string;
  features: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  context?: string;
};

export const PROJECTS_PAGE_SIZE = 4;

export const projects: Project[] = [
  {
    id: "dentassist-ai",
    title: "DentAssist AI",
    group: "featured",
    description:
      "AI-powered dental receptionist that answers clinic-specific questions and helps patients schedule appointments through Google Calendar.",
    tags: ["Personal Project", "AI", "Full Stack", "SaaS"],
    live: true,
    liveUrl: "https://dentassist-care.vercel.app/",
    image: "/assets/projects/dentassist-care.webp",
    initials: "DA",
    context: "Personal Project",
    details:
      "DentAssist AI is a multi-tenant SaaS application designed to help dental practices automate routine patient enquiries and appointment scheduling. It combines a clinic-specific knowledge base, retrieval-augmented generation (RAG), and Google Calendar integration. Each practice can configure its clinic information, services, practitioners, and working hours. The application is deployed publicly, but validation with real dental clinics is still pending.",
    features: [
      "Clinic-specific AI chatbot with RAG",
      "Knowledge base with document uploads",
      "Google Calendar appointment scheduling",
      "Multi-tenant architecture with clinic data isolation",
      "Practice, practitioner, service, and working-hours configuration",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "PostgreSQL",
      "Prisma",
      "Better Auth",
      "Pinecone",
      "Google Calendar API",
    ],
  },

  {
    id: "welzo-ai",
    title: "Welzo AI",
    group: "featured",
    description:
      "Health and wellness platform with AI chatbot integrations and automated workflows.",
    tags: ["Noorisys", "Client Work", "AI"],
    live: true,
    liveUrl: "https://welzo.ai/",
    image: "/assets/projects/welzo-ai.webp",
    initials: "WA",
    context: "Noorisys Technologies",
    details:
      "Contributed to Welzo AI while working at Noorisys Technologies, focusing on frontend implementation, chatbot integrations, and n8n automation workflows. My work involved connecting application interfaces with AI-powered interactions and supporting the platform's automation capabilities.",
    features: [
      "AI chatbot integrations",
      "Health & wellness conversational workflows",
      "n8n automation pipelines",
      "Frontend implementation",
    ],
    technologies: ["Next.js", "TypeScript", "React", "n8n", "AI Integrations"],
  },

  {
    id: "ab-sidy",
    title: "AB Sidy",
    group: "featured",
    description:
      "Automotive management platform supporting vehicle auctions, vehicle exchange workflows, and invoice handling.",
    tags: ["Noorisys", "Client Work"],
    live: true,
    liveUrl: "https://ab-sidy.com/",
    image: "/assets/projects/ab-sidy.webp",
    initials: "AB",
    context: "Noorisys Technologies",
    details:
      "Contributed to the AB Sidy automotive management platform at Noorisys Technologies. My work included implementing vehicle exchange and invoice workflows, developing frontend modules, and integrating application features with backend APIs.",
    features: [
      "Vehicle auction workflows",
      "Vehicle exchange management",
      "Invoice handling system",
      "Frontend modules and API integration",
    ],
    technologies: ["Next.js", "TypeScript", "React", "REST APIs"],
  },

  {
    id: "e-officine",
    title: "E-Officine",
    group: "featured",
    description:
      "Healthcare recruitment platform with responsive interfaces and recruitment-focused application workflows.",
    tags: ["Noorisys", "Client Work", "Frontend"],
    live: true,
    liveUrl: "https://e-officine.com/",
    image: "/assets/projects/e-officine.webp",
    initials: "EO",
    context: "Noorisys Technologies",
    details:
      "Contributed to E-Officine at Noorisys Technologies, working on frontend development, responsive UI improvements, and application features for a healthcare recruitment platform.",
    features: [
      "Healthcare recruitment workflows",
      "Responsive UI improvements",
      "Frontend development",
      "Recruitment application features",
    ],
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
  },

  {
    id: "coopay",
    title: "Coopay",
    group: "secondary",
    description:
      "Expense-sharing SaaS for managing shared expenses, recurring payments, debt settlement, and transaction tracking.",
    tags: ["Client Work", "Full Stack", "Private Project"],
    initials: "CP",
    context: "Freelance (Luis)",
    details:
      "Developed features for a shared-expense management SaaS application during freelance work, including custom expense-splitting logic, recurring expenses, debt settlement, file uploads, and AI-assisted transaction extraction.",
    features: [
      "Expense sharing system",
      "Debt settlement workflows",
      "Recurring expenses",
      "AI transaction extraction",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Drizzle",
      "PostgreSQL",
      "BetterAuth",
      "UploadThing",
      "Gemini",
    ],
  },

  {
    id: "noorisys",
    title: "Noorisys",
    group: "secondary",
    description:
      "Corporate website for a SaaS engineering company showcasing services, capabilities, and case studies.",
    tags: ["Noorisys", "Frontend"],
    live: true,
    liveUrl: "https://noorisys.com/",
    image: "/assets/projects/noorisys.webp",
    initials: "NS",
    context: "Noorisys Technologies",
    details:
      "Contributed to the frontend development of the redesigned Noorisys corporate website, implementing responsive marketing pages, UI animations, and case study layouts.",
    features: [
      "Corporate website implementation",
      "Responsive marketing pages",
      "Interactive UI animations",
      "Case study layouts",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Framer Motion",
    ],
  },

  {
    id: "quickfolio",
    title: "QuickFolio",
    group: "other",
    description:
      "Portfolio builder that helps developers create personal websites through a streamlined workflow built with Next.js.",
    tags: ["Personal Project", "Next.js", "Full Stack"],
    live: true,
    liveUrl: "https://quickfolio-arfat.vercel.app/",
    githubUrl: "https://github.com/mdarfatwork/QuickFolio",
    image: "/assets/projects/quickfolio.webp",
    details:
      "QuickFolio is a portfolio builder built for developers with Next.js, providing a streamlined workflow and responsive interface for creating personal websites.",
    features: [
      "Portfolio generation workflow",
      "Next.js App Router architecture",
      "Responsive interface",
      "Streamlined setup flow",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
  },

  {
    id: "dm-genie",
    title: "DM Genie",
    group: "other",
    description:
      "AI-powered LinkedIn outreach assistant that generates personalized messages using resume and job context.",
    tags: ["Personal Project", "AI", "Next.js"],
    live: true,
    liveUrl: "https://dmgenie-arfat.vercel.app/",
    githubUrl: "https://github.com/mdarfatwork/dmgenie",
    image: "/assets/projects/dm-genie.webp",
    details:
      "DM Genie is an AI SaaS application that helps users create personalized LinkedIn outreach messages. It analyzes resume and job descriptions to generate relevant connection messages using AI workflows.",
    features: [
      "AI message generation",
      "Resume and job description analysis",
      "Personalized outreach workflow",
      "Authentication and database system",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Clerk",
      "Neon",
      "Drizzle",
      "Gemini",
    ],
  },

  {
    id: "lettergenie",
    title: "LetterGenie",
    group: "other",
    description:
      "AI-powered cover letter generator that creates tailored cover letters from user background and role details.",
    tags: ["Personal Project", "AI", "SaaS"],
    live: true,
    liveUrl: "https://lettergenie.vercel.app/",
    githubUrl: "https://github.com/mdarfatwork/lettergenie",
    image: "/assets/projects/lettergenie.webp",
    details:
      "LetterGenie is an AI cover letter generator built with Next.js, authentication, database storage, and Gemini integration to produce tailored cover letters from user inputs.",
    features: [
      "AI cover letter generation",
      "Tailored document creation",
      "User authentication",
      "Database-backed SaaS workflow",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Clerk",
      "PostgreSQL",
      "Gemini",
    ],
  },
];
