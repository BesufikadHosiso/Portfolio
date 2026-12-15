"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ProjectDetail } from "@/components/project/ProjectDetail";
import { content } from "@/data/content";
import type { Project } from "@/data/projects";

type ProjectModalProps = {
  project: Project;
  previousProject?: Project;
  nextProject?: Project;
};

export function ProjectModal({ project, previousProject, nextProject }: ProjectModalProps) {
  const router = useRouter();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closedRef = useRef(false);
  const [isOpen, setIsOpen] = useState(true);

  const unlockScroll = useCallback(() => {
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
  }, []);

  const close = useCallback(() => {
    if (closedRef.current) return;
    closedRef.current = true;
    setIsOpen(false);
    unlockScroll();
    const hasHistory = window.history.length > 1;
    const sameOriginReferrer = document.referrer.startsWith(window.location.origin);
    if (hasHistory && sameOriginReferrer) {
      router.back();
      return;
    }
    router.replace("/#projects");
  }, [router, unlockScroll]);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = html.style.overflow;
    document.body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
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
  }, [close]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <button
        type="button"
        aria-label={content.actions.close}
        onClick={close}
        className="absolute inset-0 bg-text/25"
      />
      <div
        ref={panelRef}
        onMouseDown={(event) => event.stopPropagation()}
        className="relative z-10 flex max-h-[calc(100dvh-0.5rem)] w-full max-w-6xl flex-col overflow-hidden rounded-t-3xl border border-border bg-bg shadow-card sm:max-h-[calc(100dvh-3rem)] sm:rounded-3xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-border bg-bg/95 px-5 py-4 sm:px-7">
          <a
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-11 items-center rounded-full px-2 text-sm text-text-secondary transition-colors duration-200 hover:text-text"
          >
            {content.actions.openFullPage}
          </a>
          <button
            ref={closeRef}
            type="button"
            onMouseDown={(event) => {
              event.preventDefault();
              event.stopPropagation();
              close();
            }}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
            }}
            aria-label={content.actions.close}
            className="relative z-20 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors duration-200 hover:bg-surface-muted"
          >
            <span aria-hidden="true" className="pointer-events-none text-lg leading-none">×</span>
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-6 sm:px-7 sm:py-8">
          <ProjectDetail project={project} previousProject={previousProject} nextProject={nextProject} compact />
        </div>
      </div>
    </div>
  );
}
