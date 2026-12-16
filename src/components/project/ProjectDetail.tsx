import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ProjectGallery } from "@/components/ui/ProjectGallery";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { JsonLd } from "@/components/seo/JsonLd";
import { content } from "@/data/content";
import { site, siteUrl } from "@/data/site";
import type { Project } from "@/data/projects";

type ProjectDetailProps = {
  project: Project;
  previousProject?: Project;
  nextProject?: Project;
  compact?: boolean;
};

export function ProjectDetail({ project, previousProject, nextProject, compact = false }: ProjectDetailProps) {
  const projectUrl = `${siteUrl}/projects/${project.slug}`;
  const image = project.media.find((item) => item.type === "image")?.src ?? project.media[0]?.poster;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      description: project.description,
      url: projectUrl,
      image: image ? `${siteUrl}${image}` : undefined,
      author: {
        "@type": "Person",
        name: site.name,
        url: siteUrl,
      },
      creator: {
        "@type": "Person",
        name: site.name,
        url: siteUrl,
      },
      keywords: project.tags.join(", "),
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projects",
          item: `${siteUrl}/#projects`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: project.title,
          item: projectUrl,
        },
      ],
    },
  ];

  return (
    <article className={compact ? "" : "pb-8"}>
      {!compact ? <JsonLd data={jsonLd} /> : null}
      <div className={compact ? "space-y-8" : "space-y-10"}>
        <header className="max-w-4xl">
          <Reveal index={0} disabled={compact}>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {project.role}
              {project.year ? ` · ${project.year}` : ""}
              {project.status ? ` · ${project.status}` : ""}
            </p>
          </Reveal>
          <Reveal index={1} disabled={compact}>
            <h1
              id={compact ? undefined : "content"}
              tabIndex={compact ? undefined : -1}
              className={`mt-4 text-balance font-medium tracking-tight ${
                compact ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl lg:text-6xl"
              }`}
            >
              {project.title}
            </h1>
          </Reveal>
          <Reveal index={2} disabled={compact}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-secondary">
              {project.oneLineSummary}
            </p>
          </Reveal>

          <Reveal index={3} disabled={compact}>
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
          </Reveal>
        </header>

        <Reveal index={4} disabled={compact}>
          <ProjectGallery title={project.title} media={project.media} />
        </Reveal>

        <div className="grid gap-10 border-t border-border pt-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <Reveal index={0} disabled={compact}>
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
          </Reveal>

          <Reveal index={1} disabled={compact}>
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
          </Reveal>
        </div>

        {(previousProject || nextProject) ? (
          <nav
            aria-label="Project navigation"
            className="grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
          >
            <Reveal index={0} disabled={compact}>
              <div>
                {previousProject ? (
                  <Link
                    href={`/projects/${previousProject.slug}`}
                    className="group flex min-h-11 flex-col rounded-2xl border border-border bg-surface p-5 transition-colors duration-200 hover:bg-surface-muted"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                      {content.actions.previousProject}
                    </span>
                    <span className="mt-2 text-base font-medium text-text group-hover:text-accent">
                      {previousProject.title}
                    </span>
                  </Link>
                ) : null}
              </div>
            </Reveal>
            <Reveal index={1} disabled={compact}>
              <div>
                {nextProject ? (
                  <Link
                    href={`/projects/${nextProject.slug}`}
                    className="group flex min-h-11 flex-col rounded-2xl border border-border bg-surface p-5 text-left transition-colors duration-200 hover:bg-surface-muted sm:text-right"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                      {content.actions.nextProject}
                    </span>
                    <span className="mt-2 text-base font-medium text-text group-hover:text-accent">
                      {nextProject.title}
                    </span>
                  </Link>
                ) : null}
              </div>
            </Reveal>
          </nav>
        ) : null}
      </div>
    </article>
  );
}
