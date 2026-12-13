"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { projects, PROJECTS_PAGE_SIZE, type Project } from "@/data/projects";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { ArrowUpRight, ChevronDown, ExternalLink } from "lucide-react";

const ProjectModal = dynamic(
  () =>
    import("@/components/ui/ProjectModal").then((m) => ({
      default: m.ProjectModal,
    })),
  { ssr: false },
);

function ProjectCardImage({ project }: { project: Project }) {
  const initials = project.initials ?? project.title.charAt(0);

  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-border bg-muted">
      <div
        className="absolute inset-0 z-0 opacity-20 transition-opacity duration-700 group-hover:opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {project.image ? (
        <div className="absolute inset-0 z-10 overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-background/10 transition-colors duration-700 group-hover:bg-transparent" />
        </div>
      ) : (
        <span
          aria-hidden="true"
          className="relative z-10 font-heading text-5xl font-bold text-foreground/20 transition-colors duration-500 group-hover:text-foreground/40 md:text-6xl"
        >
          {initials}
        </span>
      )}

      {project.live && (
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2 rounded-full bg-foreground px-3.5 py-1 text-xs font-bold tracking-wider text-background uppercase shadow-lg">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
          Live
        </div>
      )}
    </div>
  );
}

function ProjectCard({
  project,
  index,
  compact = false,
  onSelect,
}: {
  project: Project;
  index: number;
  compact?: boolean;
  onSelect: (project: Project) => void;
}) {
  const visibleTags = project.tags.slice(0, 3);

  return (
    <FadeIn delay={0.08 * index}>
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl">
        <ProjectCardImage project={project} />

        <div
          className={
            compact
              ? "flex flex-grow flex-col p-6"
              : "flex flex-grow flex-col p-6 md:p-8"
          }
        >
          <h3
            className={
              compact
                ? "font-heading text-xl font-bold text-foreground transition-colors group-hover:text-foreground/80"
                : "font-heading text-2xl font-bold text-foreground transition-colors group-hover:text-foreground/80 md:text-3xl"
            }
          >
            {project.title}
          </h3>
          {project.context && (
            <p className="mt-1.5 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
              {project.context}
            </p>
          )}
          <p
            className={
              compact
                ? "mt-3 mb-6 flex-grow text-sm leading-relaxed text-muted-foreground"
                : "mt-4 mb-6 flex-grow text-base leading-relaxed text-muted-foreground"
            }
          >
            {project.description}
          </p>

          <div className="mb-6 flex flex-wrap gap-2">
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold tracking-wider text-foreground/80 uppercase transition-colors group-hover:border-foreground/30"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold tracking-widest text-foreground uppercase transition-colors hover:text-muted-foreground"
            >
              View Details
              <ArrowUpRight size={15} aria-hidden />
            </button>

            <div className="flex items-center gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-muted-foreground uppercase transition-colors hover:text-foreground"
                >
                  <ExternalLink size={14} aria-hidden />
                  Live Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-muted-foreground uppercase transition-colors hover:text-foreground"
                >
                  <GitHubIcon size={14} />
                  Source Code
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </FadeIn>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [visibleCount, setVisibleCount] = useState(PROJECTS_PAGE_SIZE);

  const mainProjects = projects.filter((p) => p.group !== "other");
  const visibleProjects = mainProjects.slice(0, visibleCount);
  // const otherProjects = projects.filter((p) => p.group === "other");
  const hasMore = visibleCount < mainProjects.length;

  return (
    <section id="projects" className="section-padding bg-card/30">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <SectionHeader
            title="Featured Projects"
            subtitle="Selected personal SaaS builds and client work from Noorisys Technologies."
          />
        </FadeIn>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onSelect={setSelected}
            />
          ))}
        </div>

        {/* Other Projects & Experiments
        {otherProjects.length > 0 && (
          <div className="mt-16 border-t border-border pt-12">
            <FadeIn>
              <div className="mb-8">
                <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground md:text-xl">
                  Other Projects &amp; Experiments
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Earlier personal builds exploring Next.js workflows and AI integrations.
                </p>
              </div>
            </FadeIn>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  compact
                  onSelect={setSelected}
                />
              ))}
            </div>
          </div>
        )}
        */}

        {hasMore && (
          <FadeIn delay={0.2}>
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((count) =>
                    Math.min(count + PROJECTS_PAGE_SIZE, mainProjects.length),
                  )
                }
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border px-8 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-foreground focus-visible:outline-none"
              >
                View More Projects
                <ChevronDown size={16} />
              </button>
            </div>
          </FadeIn>
        )}
      </div>

      <ProjectModal
        project={selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
