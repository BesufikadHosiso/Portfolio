"use client";

import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  onSelect: (slug: string) => void;
};

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const media = project.media[0];

  return (
    <a
      href={`#project-${project.slug}`}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        onSelect(project.slug);
      }}
      className="group block h-full w-full rounded-3xl focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-4"
      aria-label={`Open ${project.title} details`}
      aria-haspopup="dialog"
      aria-controls="project-dialog"
      data-project-card={project.slug}
    >
      <Card className="flex h-full flex-col overflow-hidden p-0">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface-muted">
          {media?.type === "image" ? (
            <Image
              src={media.src}
              alt={media.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
              className="object-cover transition duration-500 motion-safe:group-hover:scale-[1.02]"
            />
          ) : media?.type === "video" ? (
            <div className="relative h-full w-full">
              {media.poster ? (
                <Image
                  src={media.poster}
                  alt={media.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
                  className="object-cover transition duration-500 motion-safe:group-hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-accent-soft px-6">
                  <span className="font-mono text-sm text-text-secondary">Video project</span>
                </div>
              )}
              <div className="absolute inset-0 flex items-center justify-center bg-text/5">
                <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface/90 px-4 py-2 font-mono text-xs text-text shadow-card">
                  <span aria-hidden="true" className="text-accent">▶</span>
                  Demo
                </span>
              </div>
            </div>
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-accent-soft p-7">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Project</span>
              <div>
                <p className="max-w-xs text-2xl font-medium tracking-tight text-text">{project.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">{project.oneLineSummary}</p>
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                {project.role}
                {project.year ? ` · ${project.year}` : ""}
              </p>
              <h3 className="mt-3 wrap-break-word text-xl font-medium tracking-tight">{project.title}</h3>
            </div>
            <span
              aria-hidden="true"
              className="mt-1 inline-flex min-h-11 min-w-11 flex-none items-center justify-center rounded-full border border-border bg-surface-muted text-text-secondary transition duration-200 group-hover:border-accent/30 group-hover:text-accent"
            >
              ↗
            </span>
          </div>
          <p className="mt-3 wrap-break-word text-base leading-relaxed text-text-secondary">{project.oneLineSummary}</p>
          <ul className="mt-auto flex flex-wrap gap-2 pt-8">
            {project.tags.slice(0, 4).map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </a>
  );
}
