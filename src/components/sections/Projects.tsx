import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <Section {...content.sections.projects} id="projects">
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.slug} as="li" index={index % 2} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
