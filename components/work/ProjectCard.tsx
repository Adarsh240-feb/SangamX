"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

const toneGradients: Record<NonNullable<Project["tone"]>, string> = {
  amber: "from-[#3a200d] via-[#1f1309] to-[#120c07]",
  copper: "from-[#4a2511] via-[#24140a] to-[#120c07]",
  espresso: "from-[#2d1e12] via-[#1a1109] to-[#0f0a06]",
  sand: "from-[#35291a] via-[#1d150d] to-[#120c07]",
};

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const href = project.liveUrl || "/contact";
  const isExternal = Boolean(project.liveUrl);
  const gradient = toneGradients[project.tone || "amber"];

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      data-cursor="VISIT"
      className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-card bg-background border border-cream/12 transition-all duration-350 ease-expo hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-[0_24px_50px_rgba(0,0,0,0.45)]"
    >
      {/* Visual Stage */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top transition-transform duration-500 ease-expo group-hover:scale-105"
          />
        ) : (
          /* Engineered Warm Editorial Preview Frame (zero external broken image requests) */
          <div
            className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br ${gradient} p-5 sm:p-6 transition-transform duration-500 ease-expo group-hover:scale-[1.03]`}
          >
            {/* Subtle Browser/App Chrome Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-cream/25" />
                <span className="h-2 w-2 rounded-full bg-cream/25" />
                <span className="h-2 w-2 rounded-full bg-accent/70" />
              </div>
              <span className="rounded-pill bg-background/60 border border-cream/10 px-2.5 py-0.5 font-mono text-[10px] text-muted">
                {project.year}
              </span>
            </div>

            {/* Center Editorial Stat + Title Display */}
            <div className="my-auto flex items-end justify-between gap-4 pt-4">
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-accent">
                  {project.category}
                </div>
                <div className="mt-1 condensed-display text-3xl sm:text-4xl text-cream tracking-wide">
                  {project.title}
                </div>
              </div>
              {project.stats?.[0] && (
                <div className="shrink-0 rounded-2xl bg-background/75 border border-cream/12 px-3.5 py-2 text-right backdrop-blur-sm">
                  <div className="condensed-display text-2xl sm:text-3xl text-accent leading-none">
                    {project.stats[0].value}
                  </div>
                  <div className="mt-1 font-mono text-[9px] uppercase tracking-wider text-muted">
                    {project.stats[0].label}
                  </div>
                </div>
              )}
            </div>

            {/* Deliverable Chips */}
            <div className="flex flex-wrap gap-1.5">
              {project.deliverables.slice(0, 2).map((item) => (
                <span
                  key={item}
                  className="rounded-pill bg-cream/10 px-2.5 py-0.5 text-[11px] font-medium text-cream/85"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Hover Reveal Bar (Hytz-style pill overlay) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-background/95 via-background/70 to-transparent px-5 pb-4 pt-10 opacity-0 translate-y-2 transition-all duration-300 ease-expo group-hover:opacity-100 group-hover:translate-y-0">
          <span className="rounded-pill bg-cream px-3.5 py-1 text-xs font-bold text-background">
            {project.tagline}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-grow flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider">
              <span className="text-accent">{project.number}</span>
              <span className="text-cream/25">/</span>
              <span className="text-muted">{project.category}</span>
            </div>

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-cream border border-cream/15 transition-all duration-300 ease-spring group-hover:bg-accent group-hover:text-background group-hover:border-accent group-hover:scale-105">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <h3 className="mt-3 text-xl sm:text-2xl font-extrabold tracking-tight text-cream group-hover:text-accent transition-colors duration-250">
            {project.title}
          </h3>

          <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Footer Stack Pills */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-cream/10">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-pill bg-surface px-2.5 py-0.5 font-mono text-[10px] font-medium text-muted border border-cream/10"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="rounded-pill bg-surface px-2 py-0.5 font-mono text-[10px] text-subtle">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>

          {project.isPlaceholder && (
            <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
              Editable sample
            </span>
          )}
        </div>
      </div>
    </a>
  );
}
