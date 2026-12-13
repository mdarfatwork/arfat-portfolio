import {
  BookOpenCheck,
  Braces,
  Cloud,
  Cpu,
  Database,
  MessageSquareCode,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  siDocker,
  siDrizzle,
  siExpress,
  siFramer,
  siGit,
  siGithub,
  siGooglegemini,
  siHuggingface,
  siJavascript,
  siLinux,
  siMongodb,
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siPm2,
  siPostgresql,
  siPostman,
  siPrisma,
  siPython,
  siReact,
  siShadcnui,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import type { SkillLogoKey } from "@/data/skills";
import { cn } from "@/lib/utils";

interface SimpleIconEntry {
  kind: "simple";
  icon: SimpleIcon;
  monochrome?: boolean;
}

interface FallbackIconEntry {
  kind: "fallback";
  Icon: LucideIcon;
}

type LogoEntry = SimpleIconEntry | FallbackIconEntry;

const LOGO_MAP: Record<SkillLogoKey, LogoEntry> = {
  nextjs: { kind: "simple", icon: siNextdotjs, monochrome: true },
  react: { kind: "simple", icon: siReact },
  typescript: { kind: "simple", icon: siTypescript },
  javascript: { kind: "simple", icon: siJavascript },
  tailwindcss: { kind: "simple", icon: siTailwindcss },
  shadcnui: { kind: "simple", icon: siShadcnui, monochrome: true },
  framermotion: { kind: "simple", icon: siFramer },
  nodejs: { kind: "simple", icon: siNodedotjs },
  express: { kind: "simple", icon: siExpress, monochrome: true },
  "rest-api": { kind: "fallback", Icon: Braces },
  postgresql: { kind: "simple", icon: siPostgresql },
  mongodb: { kind: "simple", icon: siMongodb },
  supabase: { kind: "simple", icon: siSupabase },
  drizzle: { kind: "simple", icon: siDrizzle },
  prisma: { kind: "simple", icon: siPrisma, monochrome: true },
  auth: { kind: "fallback", Icon: ShieldCheck },
  llm: { kind: "fallback", Icon: Cpu },
  rag: { kind: "fallback", Icon: BookOpenCheck },
  "vector-db": { kind: "fallback", Icon: Database },
  "tool-calling": { kind: "fallback", Icon: Wrench },
  chatbots: { kind: "fallback", Icon: MessageSquareCode },
  "prompt-engineering": { kind: "fallback", Icon: Terminal },
  gemini: { kind: "simple", icon: siGooglegemini },
  openai: { kind: "fallback", Icon: Sparkles },
  huggingface: { kind: "simple", icon: siHuggingface },
  n8n: { kind: "simple", icon: siN8n },
  python: { kind: "simple", icon: siPython },
  git: { kind: "simple", icon: siGit },
  github: { kind: "simple", icon: siGithub, monochrome: true },
  postman: { kind: "simple", icon: siPostman },
  vercel: { kind: "simple", icon: siVercel, monochrome: true },
  linux: { kind: "simple", icon: siLinux },
  pm2: { kind: "simple", icon: siPm2, monochrome: true },
  docker: { kind: "simple", icon: siDocker },
  "aws-ec2": { kind: "fallback", Icon: Cloud },
};

interface TechLogoProps {
  logo: SkillLogoKey;
  className?: string;
}

export function TechLogo({ logo, className }: Readonly<TechLogoProps>) {
  const entry = LOGO_MAP[logo];

  if (entry.kind === "fallback") {
    const { Icon } = entry;
    return (
      <Icon
        aria-hidden="true"
        className={cn("h-6 w-6 text-foreground/85 sm:h-7 sm:w-7", className)}
        strokeWidth={1.75}
      />
    );
  }

  const { icon, monochrome } = entry;

  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cn(
        "h-6 w-6 shrink-0 sm:h-7 sm:w-7",
        monochrome && "text-foreground",
        className,
      )}
      fill={monochrome ? "currentColor" : `#${icon.hex}`}
    >
      <path d={icon.path} />
    </svg>
  );
}
