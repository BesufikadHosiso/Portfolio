"use client";

import { useEffect, useRef } from "react";
import { ProjectDetail } from "@/components/project/ProjectDetail";
import { content } from "@/data/content";
import type { Project } from "@/data/projects";

type ProjectModalProps = {
  project: Project;
  previousProject?: Project;
  nextProject?: Project;
  onClose: () => void;
  onNavigate: (slug: string) => void;
};

export function ProjectModal({
  project,
  previousProject,
  nextProject,
  onClose,
  onNavigate,
}: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastProjectSlugRef = useRef(project.slug);

  useEffect(() => {
    return () => {
      const slug = lastProjectSlugRef.current;
      const card = Array.from(
        document.querySelectorAll<HTMLElement>("[data-project-card]"),
      ).find((element) => element.dataset.projectCard === slug);

      if (card) {
        card.focus();
        return;
      }

      document.getElementById("projects")?.scrollIntoView({ block: "start" });
    };
  }, []);

  useEffect(() => {
    lastProjectSlugRef.current = project.slug;
    closeRef.current?.focus();
  }, [project.slug]);

  useEffect(() => {
    const html = document.documentElement;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = html.style.overflow;
    document.body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousBodyOverflow === "hidden" ? "" : previousBodyOverflow;
      html.style.overflow = previousHtmlOverflow === "hidden" ? "" : previousHtmlOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      id="project-dialog"
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-dialog-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        aria-label={content.actions.close}
        onClick={onClose}
        className="absolute inset-0 bg-text/25"
      />
      <div
        ref={panelRef}
        onMouseDown={(event) => event.stopPropagation()}
        className="relative z-10 flex max-h-[calc(100dvh-0.5rem)] w-full max-w-6xl flex-col overflow-hidden rounded-t-3xl border border-border bg-bg shadow-card sm:max-h-[calc(100dvh-3rem)] sm:rounded-3xl"
      >
        <div className="flex items-center justify-end border-b border-border bg-bg/95 px-5 py-4 sm:px-7">
          <button
            ref={closeRef}
            type="button"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onClose();
            }}
            aria-label={content.actions.close}
            className="relative z-20 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors duration-200 hover:bg-surface-muted"
          >
            <span aria-hidden="true" className="pointer-events-none text-lg leading-none">×</span>
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-6 sm:px-7 sm:py-8">
          <ProjectDetail
            key={project.slug}
            project={project}
            previousProject={previousProject}
            nextProject={nextProject}
            onNavigate={onNavigate}
          />
        </div>
      </div>
    </div>
  );
}
