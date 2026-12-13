import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechLogo, TechLogoSprite } from "@/components/sections/TechLogo";
import { skillCategories, type SkillItem } from "@/data/skills";
import { cn } from "@/lib/utils";
import styles from "./Skills.module.css";

const orderedTechnologies: readonly SkillItem[] = skillCategories.flatMap(
  (category) => category.items,
);

function TechnologyCard({ item }: Readonly<{ item: SkillItem }>) {
  return (
    <li className="w-[152px] shrink-0 sm:w-[172px]">
      <div className="flex h-full flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-card px-3.5 py-3.5 text-center transition-colors hover:border-foreground/25 sm:px-4 sm:py-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-muted/60 sm:h-11 sm:w-11">
          <TechLogo logo={item.logo} />
        </div>
        <span className="text-xs font-medium leading-tight text-foreground sm:text-[13px]">
          {item.name}
        </span>
      </div>
    </li>
  );
}

export function Skills() {
  return (
    <section id="skills" className={cn(styles.section, "section-padding bg-card/30")}>
      <TechLogoSprite />
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <SectionHeader
            title="Technical Expertise"
            subtitle="I work across modern frontend applications, backend APIs, databases, and AI integrations to build full-stack products, SaaS applications, and automated workflows."
          />
        </FadeIn>

        <FadeIn delay={0.08}>
          <div
            role="region"
            tabIndex={0}
            aria-label="Technical expertise technologies"
            className={cn(
              styles.viewport,
              "w-full py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            )}
          >
            <div className={styles.track}>
              <ul
                aria-label="Technologies"
                className={cn(
                  styles.primaryList,
                  "flex shrink-0 gap-2.5 pr-2.5 sm:gap-3 sm:pr-3",
                )}
              >
                {orderedTechnologies.map((item) => (
                  <TechnologyCard key={item.id} item={item} />
                ))}
              </ul>

              <ul
                aria-hidden="true"
                className={cn(
                  styles.duplicateList,
                  "flex shrink-0 gap-2.5 pr-2.5 sm:gap-3 sm:pr-3",
                )}
              >
                {orderedTechnologies.map((item) => (
                  <TechnologyCard key={`dup-${item.id}`} item={item} />
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
