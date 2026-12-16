"use client";

import { useCallback, useEffect, useState } from "react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";
import { getAdjacentProjects, getProjectBySlug, projects } from "@/data/projects";

const PROJECT_HASH_PREFIX = "#project-";

function slugFromHash(hash: string): string | null {
  if (!hash.startsWith(PROJECT_HASH_PREFIX)) return null;

  try {
    const slug = decodeURIComponent(hash.slice(PROJECT_HASH_PREFIX.length));
    return getProjectBySlug(slug)?.slug ?? null;
  } catch {
    return null;
  }
}

export function Projects() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  useEffect(() => {
    const syncFromHash = () => setActiveSlug(slugFromHash(window.location.hash));
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
    };
  }, []);

  const openProject = useCallback(
    (slug: string) => {
      setActiveSlug(slug);

      const hash = `${PROJECT_HASH_PREFIX}${slug}`;
      if (activeSlug) {
        window.history.replaceState(null, "", hash);
      } else {
        window.history.pushState(null, "", hash);
      }
    },
    [activeSlug],
  );

  const closeProject = useCallback(() => {
    setActiveSlug(null);
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  }, []);

  const activeProject = activeSlug ? getProjectBySlug(activeSlug) : undefined;
  const adjacent = activeProject ? getAdjacentProjects(activeProject.slug) : undefined;

  return (
    <>
      <Section {...content.sections.projects} id="projects">
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.slug} as="li" index={index % 2} className="h-full min-w-0">
              <ProjectCard project={project} onSelect={openProject} />
            </Reveal>
          ))}
        </ul>
      </Section>

      {activeProject ? (
        <ProjectModal
          project={activeProject}
          previousProject={adjacent?.previous}
          nextProject={adjacent?.next}
          onClose={closeProject}
          onNavigate={openProject}
        />
      ) : null}
    </>
  );
}
