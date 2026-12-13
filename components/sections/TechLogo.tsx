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
import type { SkillLogoKey } from "@/data/skills";
import { BRAND_ICONS, type BrandIconData, type BrandLogoKey } from "@/data/tech-icons";
import { cn } from "@/lib/utils";

type FallbackLogoKey = Exclude<SkillLogoKey, BrandLogoKey>;

const FALLBACK_ICONS: Record<FallbackLogoKey, LucideIcon> = {
  "rest-api": Braces,
  auth: ShieldCheck,
  llm: Cpu,
  rag: BookOpenCheck,
  "vector-db": Database,
  "tool-calling": Wrench,
  chatbots: MessageSquareCode,
  "prompt-engineering": Terminal,
  openai: Sparkles,
  "aws-ec2": Cloud,
};

const BRAND_ICON_ENTRIES = Object.entries(BRAND_ICONS) as [
  BrandLogoKey,
  BrandIconData,
][];

function isBrandLogoKey(logo: SkillLogoKey): logo is BrandLogoKey {
  return logo in BRAND_ICONS;
}

/**
 * Renders an SVG symbol sprite once so both the primary and duplicate
 * carousel lists reference shared vector paths via <use>.
 */
export function TechLogoSprite() {
  return (
    <svg
      aria-hidden="true"
      width={0}
      height={0}
      className="pointer-events-none absolute h-0 w-0 overflow-hidden"
    >
      <defs>
        {BRAND_ICON_ENTRIES.map(([key, icon]) => (
          <symbol key={key} id={`tech-${key}`} viewBox="0 0 24 24">
            <path d={icon.path} />
          </symbol>
        ))}
      </defs>
    </svg>
  );
}

interface TechLogoProps {
  logo: SkillLogoKey;
  className?: string;
}

export function TechLogo({ logo, className }: Readonly<TechLogoProps>) {
  if (!isBrandLogoKey(logo)) {
    const Icon = FALLBACK_ICONS[logo];
    return (
      <Icon
        aria-hidden="true"
        className={cn("h-6 w-6 text-foreground/85 sm:h-7 sm:w-7", className)}
        strokeWidth={1.75}
      />
    );
  }

  const icon: BrandIconData = BRAND_ICONS[logo];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cn(
        "h-6 w-6 shrink-0 sm:h-7 sm:w-7",
        icon.monochrome && "text-foreground",
        className,
      )}
      fill={icon.monochrome ? "currentColor" : `#${icon.hex}`}
    >
      <use href={`#tech-${logo}`} />
    </svg>
  );
}
