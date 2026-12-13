export type SkillLogoKey =
  | "nextjs"
  | "react"
  | "typescript"
  | "javascript"
  | "tailwindcss"
  | "shadcnui"
  | "framermotion"
  | "nodejs"
  | "express"
  | "rest-api"
  | "postgresql"
  | "mongodb"
  | "supabase"
  | "drizzle"
  | "prisma"
  | "auth"
  | "llm"
  | "rag"
  | "vector-db"
  | "tool-calling"
  | "chatbots"
  | "prompt-engineering"
  | "gemini"
  | "openai"
  | "huggingface"
  | "n8n"
  | "python"
  | "git"
  | "github"
  | "postman"
  | "vercel"
  | "linux"
  | "pm2"
  | "docker"
  | "aws-ec2";

export interface SkillItem {
  readonly id: string;
  readonly name: string;
  readonly logo: SkillLogoKey;
}

export interface SkillCategory {
  readonly id: string;
  readonly title: string;
  readonly items: readonly SkillItem[];
}

export const skillCategories: readonly SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    items: [
      { id: "nextjs", name: "Next.js", logo: "nextjs" },
      { id: "react", name: "React", logo: "react" },
      { id: "typescript", name: "TypeScript", logo: "typescript" },
      { id: "javascript", name: "JavaScript", logo: "javascript" },
      { id: "tailwindcss", name: "Tailwind CSS", logo: "tailwindcss" },
      { id: "shadcnui", name: "shadcn/ui", logo: "shadcnui" },
      { id: "framermotion", name: "Framer Motion", logo: "framermotion" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Database",
    items: [
      { id: "nodejs", name: "Node.js", logo: "nodejs" },
      { id: "express", name: "Express.js", logo: "express" },
      { id: "rest-apis", name: "REST APIs", logo: "rest-api" },
      { id: "postgresql", name: "PostgreSQL", logo: "postgresql" },
      { id: "mongodb", name: "MongoDB", logo: "mongodb" },
      { id: "supabase", name: "Supabase", logo: "supabase" },
      { id: "drizzle-orm", name: "Drizzle ORM", logo: "drizzle" },
      { id: "prisma", name: "Prisma", logo: "prisma" },
      {
        id: "auth",
        name: "Authentication & Authorization",
        logo: "auth",
      },
    ],
  },
  {
    id: "ai-automation",
    title: "AI Engineering & Automation",
    items: [
      { id: "llm-integrations", name: "LLM Integrations", logo: "llm" },
      {
        id: "rag",
        name: "Retrieval-Augmented Generation (RAG)",
        logo: "rag",
      },
      { id: "vector-databases", name: "Vector Databases", logo: "vector-db" },
      { id: "llm-tool-calling", name: "LLM Tool Calling", logo: "tool-calling" },
      { id: "ai-chatbots", name: "AI Chatbots", logo: "chatbots" },
      {
        id: "prompt-engineering",
        name: "Prompt Engineering",
        logo: "prompt-engineering",
      },
      { id: "google-gemini", name: "Google Gemini", logo: "gemini" },
      { id: "openai-api", name: "OpenAI API", logo: "openai" },
      { id: "hugging-face", name: "Hugging Face", logo: "huggingface" },
      { id: "n8n-automation", name: "n8n Automation", logo: "n8n" },
      { id: "python-automation", name: "Python Automation", logo: "python" },
    ],
  },
  {
    id: "tools-infra",
    title: "Tools, Deployment & Infrastructure",
    items: [
      { id: "git", name: "Git", logo: "git" },
      { id: "github", name: "GitHub", logo: "github" },
      { id: "postman", name: "Postman", logo: "postman" },
      { id: "vercel", name: "Vercel", logo: "vercel" },
      { id: "linux", name: "Linux", logo: "linux" },
      { id: "pm2", name: "PM2", logo: "pm2" },
      { id: "docker", name: "Docker", logo: "docker" },
      { id: "aws-ec2", name: "AWS EC2", logo: "aws-ec2" },
    ],
  },
];

// Preserved for search, llms-full.txt, and WebMCP consumers
export const skills = skillCategories.map((category) => ({
  title: category.title,
  tags: category.items.map((item) => item.name),
}));
