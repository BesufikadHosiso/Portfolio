import { Button } from "@/components/ui/Button";
import { ProjectGallery } from "@/components/ui/ProjectGallery";
import { Tag } from "@/components/ui/Tag";
import { content } from "@/data/content";
import type { Project } from "@/data/projects";

type ProjectDetailProps = {
  project: Project;
  previousProject?: Project;
  nextProject?: Project;
  onNavigate: (slug: string) => void;
};

export function ProjectDetail({
  project,
  previousProject,
  nextProject,
  onNavigate,
}: ProjectDetailProps) {
  return (
    <article>
      <div className="space-y-8">
        <header className="max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {project.role}
            {project.year ? ` · ${project.year}` : ""}
            {project.status ? ` · ${project.status}` : ""}
          </p>
          <h1
            id="project-dialog-title"
            className="mt-4 text-balance text-3xl font-medium tracking-tight sm:text-4xl"
          >
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-secondary">
            {project.oneLineSummary}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label={content.project.stackLabel}>
            {project.tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>

          {(project.links.live || project.links.github) ? (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.live ? (
                <Button href={project.links.live} external>
                  {content.actions.viewLive}
                </Button>
              ) : null}
              {project.links.github ? (
                <Button href={project.links.github} variant="secondary" external>
                  {content.actions.viewCode}
                </Button>
              ) : null}
            </div>
          ) : null}
        </header>

        <ProjectGallery title={project.title} media={project.media} />

        <div className="grid grid-cols-1 gap-10 border-t border-border pt-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Overview</p>
            <p className="mt-4 text-lg leading-relaxed text-text-secondary">{project.description}</p>

            {project.highlights.length > 0 ? (
              <div className="mt-10">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  {content.project.highlightsLabel}
                </h2>
                <ul className="mt-5 space-y-4">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-4 text-base leading-relaxed text-text-secondary">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="space-y-8 rounded-3xl border border-border bg-surface-muted p-7 sm:p-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                {content.project.roleLabel}
              </p>
              <p className="mt-2 text-base text-text">{project.role}</p>
            </div>
            {project.year ? (
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                  {content.project.yearLabel}
                </p>
                <p className="mt-2 text-base text-text">{project.year}</p>
              </div>
            ) : null}
            {project.status ? (
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                  {content.project.statusLabel}
                </p>
                <p className="mt-2 text-base text-text">{project.status}</p>
              </div>
            ) : null}
            {project.outcome ? (
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">Outcome</p>
                <p className="mt-2 text-base leading-relaxed text-text-secondary">{project.outcome}</p>
              </div>
            ) : null}
          </div>
        </div>

        {(previousProject || nextProject) ? (
          <nav
            aria-label="Project navigation"
            className="grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-2"
          >
            <div>
              {previousProject ? (
                <button
                  type="button"
                  onClick={() => onNavigate(previousProject.slug)}
                  className="group flex min-h-11 w-full flex-col rounded-2xl border border-border bg-surface p-5 text-left transition-colors duration-200 hover:bg-surface-muted"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                    {content.actions.previousProject}
                  </span>
                  <span className="mt-2 text-base font-medium text-text group-hover:text-accent">
                    {previousProject.title}
                  </span>
                </button>
              ) : null}
            </div>
            <div>
              {nextProject ? (
                <button
                  type="button"
                  onClick={() => onNavigate(nextProject.slug)}
                  className="group flex min-h-11 w-full flex-col rounded-2xl border border-border bg-surface p-5 text-left transition-colors duration-200 hover:bg-surface-muted sm:text-right"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                    {content.actions.nextProject}
                  </span>
                  <span className="mt-2 text-base font-medium text-text group-hover:text-accent">
                    {nextProject.title}
                  </span>
                </button>
              ) : null}
            </div>
          </nav>
        ) : null}
      </div>
    </article>
  );
}
